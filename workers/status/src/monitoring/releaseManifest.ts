export const RELEASE_MANIFEST_FILE = "build.json";
export const RELEASE_HEADER_END = ',"files":';

const RELEASE_VERSION_PATTERN = /^\d+\.\d+\.\d+(?:-beta)?$/;

export interface ReleaseHeader {
  channel: string;
  version: string;
}

export const isReleaseVersion = (value: unknown): value is string => typeof value === "string" && RELEASE_VERSION_PATTERN.test(value);

export function readReleaseHeader(manifest: string): ReleaseHeader | null {
  const end = manifest.indexOf(RELEASE_HEADER_END);
  if (end < 0) return null;
  try {
    const { channel, version } = JSON.parse(`${manifest.slice(0, end)}}`) as Partial<ReleaseHeader>;
    return typeof channel === "string" && isReleaseVersion(version) ? { channel, version } : null;
  } catch {
    return null;
  }
}
