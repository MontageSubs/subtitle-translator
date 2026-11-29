import { Env, isTursoConfigured, resolveMaintenanceDocUrl, resolveSiteConfig, resolveTursoConfig, SiteConfig } from "../config";
import { orderEndpoints, recommendedUrlOf, resolveEndpoints, resolveServiceEndpoint } from "../endpoints/resolve";
import { probeAppReleases } from "../monitoring/releaseProbe";
import { ensureTrackingStart, initDatabaseSchema, pruneExpiredMetrics } from "../data/turso";
import { arbitrateSystemStatus } from "../arbitration/arbitrator";
import { assessReachability } from "../signals/reachability";
import { evaluateMaintenanceSchedule } from "../incidents/maintenance";
import { runAllProviders, ProviderReport } from "../providers/index";
import { buildSiteAssets } from "../publish/assets";
import { deployAssets } from "../publish/pages";
import { logCycleSummary, logDiagnostic, logSystemError, setDebugMode } from "../logger";
import { Incident, ReleaseReading, ServiceEndpoint, TursoConfig } from "../types";
import { STATUS_DISPLAY_DAYS, collectCycleInputs } from "./inputs";

export interface CycleOptions {
  purgeCutoffSec?: number;
  runRetentionPrune?: boolean;
  manualIncident?: Incident;
}

const todayIsoDate = (): string => new Date().toISOString().slice(0, 10);

const apiReleaseOf = (version: string | null): ReleaseReading => (version ? { state: "released", version } : { state: "unknown" });

const describeError = (error: unknown): string => (error instanceof Error ? error.message : String(error));

async function prepareDatabase(
  turso: TursoConfig,
  ctx: ExecutionContext,
  options: CycleOptions,
  cycleErrors: string[],
): Promise<void> {
  if (!isTursoConfigured(turso)) return;

  await initDatabaseSchema(turso).catch((error) => {
    cycleErrors.push(`Turso schema init failed: ${describeError(error)}`);
    logSystemError("TursoSchemaInit", error);
  });
  await ensureTrackingStart(turso, todayIsoDate()).catch((error) => logSystemError("TursoEnsureTrackingStart", error));
  if (options.runRetentionPrune !== false) {
    ctx.waitUntil(pruneExpiredMetrics(turso).catch((error) => logSystemError("TursoPruneExpiredMetrics", error)));
  }
}

function mergeIncidents(published: Incident[] | undefined, manual?: Incident): Incident[] {
  const merged = (Array.isArray(published) ? published : []).filter(Boolean);
  if (!manual) return merged;
  const index = merged.findIndex((incident) => incident.id === manual.id);
  if (index >= 0) merged[index] = manual;
  else merged.push(manual);
  return merged;
}

function applyRecommendedWebApp(site: SiteConfig, webApp: ServiceEndpoint | undefined): SiteConfig {
  if (!webApp || webApp.recommendedSource === "primary") return site;
  const overridesFeedback = site.feedbackUrl === `${site.mainSiteUrl}docs/feedback/`;
  const recommendedUrl = recommendedUrlOf(webApp);
  return {
    ...site,
    mainSiteUrl: recommendedUrl,
    feedbackUrl: overridesFeedback ? `${recommendedUrl}docs/feedback/` : site.feedbackUrl,
  };
}

export async function runStatusCycle(env: Env, ctx: ExecutionContext, options: CycleOptions = {}): Promise<void> {
  const startedAt = Date.now();
  const cycleErrors: string[] = [];
  setDebugMode(env.LOG_DEBUG === "1");

  const turso = resolveTursoConfig(env);
  const site = resolveSiteConfig(env);

  logDiagnostic(
    "CycleStart",
    `Config overview: Project="${env.PAGES_PROJECT || ""}" | StatusURL="${site.statusUrl}" | MainSite="${site.mainSiteUrl}" | TursoConfigured=${isTursoConfigured(turso)} | PagesTokenConfigured=${Boolean(env.PAGES_TOKEN)} | D1Configured=${Boolean(env.DB)}`,
  );

  await prepareDatabase(turso, ctx, options, cycleErrors);

  const inputs = await collectCycleInputs(
    env,
    turso,
    site,
    resolveMaintenanceDocUrl(site.githubRepoUrl),
    cycleErrors,
  );

  const statusDistributionProbe = inputs.statusSiteProbes.primary;
  const isFirstTrackedDay = !inputs.firstSeenDate || inputs.firstSeenDate === new Date().toISOString().slice(0, 10);
  const statusDistributionColdStart = !statusDistributionProbe.success && statusDistributionProbe.httpStatus === 404 && isFirstTrackedDay;
  if (!statusDistributionProbe.success && !statusDistributionColdStart) {
    cycleErrors.push(
      `Status distribution probe failed: ${statusDistributionProbe.detail || statusDistributionProbe.errorType}`,
    );
  }

  const nowUtc = new Date();
  const reachabilitySignals = assessReachability({
    mainSiteUrl: site.mainSiteUrl,
    statusUrl: site.statusUrl,
    webAppProbes: inputs.webAppProbes,
    statusSiteProbes: inputs.statusSiteProbes,
  });

  const serviceEndpoint = resolveServiceEndpoint(inputs.sharedConfig.serviceEndpoints);
  const endpoints = orderEndpoints([...resolveEndpoints(site, inputs.webAppProbes, inputs.statusSiteProbes), ...(serviceEndpoint ? [serviceEndpoint] : [])]);
  const webAppEndpoint = endpoints.find((endpoint) => endpoint.id === "web_app");
  const isMainSiteAvailable = inputs.webAppProbes.primary.success || webAppEndpoint?.recommendedSource !== "primary";
  const servingSite = applyRecommendedWebApp(site, webAppEndpoint);

  const [providerReports, appReleases] = await Promise.all([
    runAllProviders(env, {
      windowMetrics: inputs.windowMetrics,
      sharedState: new Map<string, any>(),
      paSessionToken: inputs.sharedConfig.paSessionToken,
    }),
    probeAppReleases(isMainSiteAvailable ? servingSite.mainSiteUrl : null),
  ]);
  const existingIncidents = mergeIncidents(inputs.publishedSnapshot?.incidents, options.manualIncident);
  const snapshot = arbitrateSystemStatus({
    windowMetrics: inputs.windowMetrics,
    dayWindowMetrics: inputs.dayWindowMetrics,
    historyOverrides: inputs.historyOverrides,
    statusDistributionProbe,
    providerReports,
    reachabilitySignals,
    endpoints,
    releases: { ...appReleases, api: apiReleaseOf(inputs.sharedConfig.apiVersion) },
    maintenanceResult: evaluateMaintenanceSchedule(inputs.maintenanceItems, nowUtc, {
      storedIncidents: existingIncidents,
      retentionDays: STATUS_DISPLAY_DAYS,
      appendUpdates: !options.manualIncident,
    }),
    existingIncidents,
    statusDistributionColdStart,
    nowUtc,
    statusUrl: site.statusUrl,
    firstSeenDate: inputs.firstSeenDate || nowUtc.toISOString().slice(0, 10),
    retentionDays: STATUS_DISPLAY_DAYS,
    purgeCutoffSec: options.purgeCutoffSec,
  });

  const assets = buildSiteAssets(
    snapshot,
    {
      ...servingSite,
      feedbackUrl: isMainSiteAvailable ? servingSite.feedbackUrl : `${site.githubRepoUrl}/issues`,
      isMainSiteAvailable,
    },
    { total: inputs.translationStats.total, last24h: inputs.translationStats.last24h, updatedAt: startedAt },
  );

  const canDeploy = Boolean(inputs.publishedSnapshot) || statusDistributionColdStart;
  if (!canDeploy) cycleErrors.push("Published snapshot unavailable; deployment skipped to preserve incident history");

  logCycleSummary(
    Date.now() - startedAt,
    snapshot.summary.overallStatus,
    snapshot.summary.activeIncidentsCount,
    cycleErrors,
  );

  if (canDeploy) await deployAssets(env, assets).catch((error) => logSystemError("PagesDeployment", error));
}
