import { describe, it, expect } from 'vitest';
import { APP_BUILD_TIME, APP_COMMIT, APP_VERSION, commitUrl, formatBuildTime } from './buildInfo';

describe('build stamp', () => {
    it('is substituted at build time', () => {
        expect(APP_VERSION).toMatch(/^\d+\.\d+\.\d+/);
        expect(APP_COMMIT).toMatch(/^([0-9a-f]{7}|unknown)$/);
        expect(new Date(APP_BUILD_TIME).getTime()).not.toBeNaN();
    });
});

describe('commitUrl', () => {
    it('points at the commit the build came from', () => {
        expect(commitUrl('aa95d06')).toBe('https://github.com/hardinxcore/cspinsights.app/commit/aa95d06');
    });

    it('returns null when the commit could not be resolved', () => {
        expect(commitUrl('unknown')).toBeNull();
        expect(commitUrl('')).toBeNull();
    });
});

describe('formatBuildTime', () => {
    it('renders the timestamp in UTC', () => {
        expect(formatBuildTime('2026-08-18T16:08:13.000Z')).toBe('18-08-2026 16:08 UTC');
        expect(formatBuildTime('2026-01-05T09:03:00.000Z')).toBe('05-01-2026 09:03 UTC');
    });

    it('degrades gracefully on an unparseable timestamp', () => {
        expect(formatBuildTime('not a date')).toBe('unknown build time');
    });
});
