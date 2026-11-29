import { ProbeResult, ReleaseReading } from "../types";
import { logDiagnostic } from "../logger";
import { egressFreshFetch } from "../upstream/egress";
import { RELEASE_HEADER_END, RELEASE_MANIFEST_FILE, readReleaseHeader, type ReleaseHeader } from "./releaseManifest";
import { classifyFailedStatus, runProbe } from "./probeRunner";

const HEADER_SCAN_LIMIT_CHARS = 65_536;
const PROBE_RETRIES = 1;

interface ReleaseTarget {
  componentId: string;
  manifestUrl: string;
  channel: "production" | "beta";
  whenMissing: "not_deployed" | "unknown";
}

async function downloadReleaseHeader(response: Response): Promise<ReleaseHeader | null> {
  if (!response.body) return null;
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let head = "";
  while (head.length < HEADER_SCAN_LIMIT_CHARS && !head.includes(RELEASE_HEADER_END)) {
    const { done, value } = await reader.read();
    if (done) break;
    head += decoder.decode(value, { stream: true });
  }
  await reader.cancel().catch(() => undefined);
  return readReleaseHeader(head);
}

async function probeRelease({ componentId, manifestUrl, channel, whenMissing }: ReleaseTarget): Promise<ReleaseReading> {
  let reading: ReleaseReading = { state: "offline" };
  await runProbe({
    logTag: "ProbeRelease",
    failureLabel: componentId,
    componentId,
    retries: PROBE_RETRIES,
    attempt: async ({ signal, attempt, elapsed }) => {
      const response = await egressFreshFetch(`${manifestUrl}?_t=${Date.now()}`, { signal });
      const { status } = response;
      const header = status === 200 ? await downloadReleaseHeader(response) : null;
      if (status !== 200) await response.body?.cancel().catch(() => undefined);
      const unreachable = status >= 500;
      if (header?.channel === channel) reading = { state: "released", version: header.version };
      else if (!unreachable) reading = { state: status === 404 ? whenMissing : "unknown" };

      const success = reading.state === "released" || reading.state === "not_deployed";
      const result: ProbeResult = {
        componentId,
        success,
        httpStatus: status,
        latencyMs: elapsed(),
        ...(!success && { detail: status === 200 ? "invalid_release_header" : `HTTP ${status}`, errorType: status === 200 ? "schema_error" : classifyFailedStatus(status) }),
      };
      logDiagnostic("ProbeRelease", `Attempt: ${attempt} | Target: ${manifestUrl} | Status: ${status} | State: ${reading.state}`);
      return { result, abort: !unreachable };
    },
  });
  return reading;
}

export async function probeAppReleases(servingSiteUrl: string | null): Promise<{ app: ReleaseReading; appBeta: ReleaseReading }> {
  if (!servingSiteUrl) return { app: { state: "offline" }, appBeta: { state: "offline" } };
  const base = `${servingSiteUrl.replace(/\/+$/, "")}/`;
  const [app, appBeta] = await Promise.all([
    probeRelease({ componentId: "app_release", manifestUrl: `${base}${RELEASE_MANIFEST_FILE}`, channel: "production", whenMissing: "unknown" }),
    probeRelease({ componentId: "app_beta_release", manifestUrl: `${base}beta/${RELEASE_MANIFEST_FILE}`, channel: "beta", whenMissing: "not_deployed" }),
  ]);
  return { app, appBeta };
}
