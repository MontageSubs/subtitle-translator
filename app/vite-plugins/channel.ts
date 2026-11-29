import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { PRODUCTION_CHANNEL, isChannelId, releaseVersion, resolveChannelProfile, type ChannelProfile } from "../src/config/channelProfile";

const APP_DIR = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const VERSION_PATTERN = /^\d+\.\d+\.\d+(?:-[0-9A-Za-z]+(?:[.-][0-9A-Za-z]+)*)?$/;
const MAX_VERSION_LENGTH = 32;

export interface BuildChannel extends ChannelProfile {
  version: string;
  outDir: string;
  cacheName: string;
}

function readAppVersion(): string {
  const { version } = JSON.parse(readFileSync(resolve(APP_DIR, "version.json"), "utf8")) as { version?: string };
  if (!version || version.length > MAX_VERSION_LENGTH || !VERSION_PATTERN.test(version)) {
    throw new Error(`app/version.json must hold major.minor.patch with an optional suffix such as -rc1, at most ${MAX_VERSION_LENGTH} characters, found "${version}"`);
  }
  return version;
}

export const browserProfile = ({ id, basePath, storageNamespace, indexable, heart, entries }: BuildChannel): ChannelProfile => ({ id, basePath, storageNamespace, indexable, heart, entries });

export function resolveBuildChannel(env: Record<string, string | undefined>): BuildChannel {
  const requested = env.APP_CHANNEL?.trim() || PRODUCTION_CHANNEL;
  if (!isChannelId(requested)) throw new Error(`APP_CHANNEL must be "production" or "beta", received "${requested}"`);
  const profile = resolveChannelProfile(requested, env.VITE_BASE_PATH || "/");
  return {
    ...profile,
    version: releaseVersion(requested, readAppVersion()),
    outDir: requested === PRODUCTION_CHANNEL ? "dist" : `dist-${requested}`,
    cacheName: `${profile.storageNamespace}:shell`,
  };
}
