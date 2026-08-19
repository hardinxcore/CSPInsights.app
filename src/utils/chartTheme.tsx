import type { CSSProperties, ReactNode } from 'react';

/**
 * Shared recharts theming. These were duplicated per chart, and the copies
 * drifted: some tooltips carried a hardcoded white background, and legends
 * inherited the series colour as their label colour, which leaves the darker
 * palette entries unreadable on the dark surfaces.
 */
export const chartAxisStyle: CSSProperties = { fontSize: 11, fill: 'var(--text-tertiary)' };

export const chartGridStyle = { stroke: 'var(--border-color)', strokeDasharray: '3 3' };

export const chartTooltipStyle = {
    contentStyle: {
        background: 'var(--bg-secondary)',
        border: '1px solid var(--border-color)',
        borderRadius: '8px',
        fontSize: '0.82rem',
        color: 'var(--text-primary)',
    } as CSSProperties,
    labelStyle: { color: 'var(--text-primary)', fontWeight: 600 } as CSSProperties,
    itemStyle: { color: 'var(--text-secondary)' } as CSSProperties,
    cursor: { fill: 'var(--bg-tertiary)' },
};

/**
 * Keeps the legend swatch in the series colour while the label follows the
 * theme, so it stays legible in both light and dark mode.
 */
export const legendFormatter = (value: ReactNode): ReactNode => (
    <span style={{ color: 'var(--text-secondary)' }}>{value}</span>
);
