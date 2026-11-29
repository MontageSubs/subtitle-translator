import { Releases, SystemStatusSnapshot } from "../types";
import { COMPONENT_DEFINITIONS } from "../arbitration/components";
import { STATUS_API_META } from "../publish/meta";

export const UNKNOWN_RELEASES: Releases = { app: { state: "unknown" }, appBeta: { state: "unknown" }, api: { state: "unknown" } };

export function createBaselineSnapshot(statusUrl: string, retentionDays = 90): SystemStatusSnapshot {
  return {
    meta: {
      generatedAt: new Date().toISOString(),
      ...STATUS_API_META,
      environment: "production",
      retentionDays,
      badgeUrl: `${statusUrl.replace(/\/+$/, "")}/badges/status/service.svg`,
    },
    summary: {
      overallStatus: "operational",
      rolling90dRatio: 100,
      rollingDays: retentionDays,
      activeIncidentsCount: 0,
      past24hAvailability: 100,
    },
    components: COMPONENT_DEFINITIONS.map(({ id, name, group }) => ({
      id,
      name,
      group,
      status: "operational",
      uptime90d: 100,
      history90d: [],
    })),
    incidents: [],
    externalReferences: [],
    endpoints: [],
    releases: UNKNOWN_RELEASES,
  };
}
