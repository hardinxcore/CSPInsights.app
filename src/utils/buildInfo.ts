/**
 * Identifies the running deployment. The values are substituted at build time
 * by `define` in vite.config.ts, so every push to main produces a footer that
 * points at the exact commit it was built from.
 */
export const APP_VERSION = __APP_VERSION__;
export const APP_COMMIT = __APP_COMMIT__;
export const APP_BUILD_TIME = __APP_BUILD_TIME__;

const REPO_URL = 'https://github.com/hardinxcore/cspinsights.app';

/** Link to the commit this build came from, or null when it could not be resolved. */
export const commitUrl = (commit: string = APP_COMMIT): string | null =>
    commit && commit !== 'unknown' ? `${REPO_URL}/commit/${commit}` : null;

/** Build timestamp as a readable UTC string, for the footer tooltip. */
export const formatBuildTime = (iso: string = APP_BUILD_TIME): string => {
    const date = new Date(iso);
    if (isNaN(date.getTime())) return 'unknown build time';
    const pad = (n: number) => String(n).padStart(2, '0');
    return `${pad(date.getUTCDate())}-${pad(date.getUTCMonth() + 1)}-${date.getUTCFullYear()} ${pad(date.getUTCHours())}:${pad(date.getUTCMinutes())} UTC`;
};
