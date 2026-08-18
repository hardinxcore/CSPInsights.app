import type { BillingRecord } from '../types/BillingData';

/**
 * The billed amount of a billing row.
 *
 * Partner Center exports do not all carry a Total column: license-based recon
 * files do, some usage exports only carry Subtotal. The import step therefore
 * records which column was present in `Amount`, so a row whose Total is
 * genuinely 0.00 is reported as 0 instead of silently falling through to
 * Subtotal — which is what the previous `Total || Subtotal || 0` did.
 *
 * `Amount` is absent on rows that were persisted (IndexedDB, backups) before
 * it was computed at import time; those fall back to the old precedence so
 * existing data keeps reading the same as before.
 */
export const rowAmount = (row: Pick<BillingRecord, 'Amount' | 'Total' | 'Subtotal'>): number => {
    if (typeof row.Amount === 'number' && Number.isFinite(row.Amount)) return row.Amount;

    const total = row.Total;
    if (typeof total === 'number' && Number.isFinite(total) && total !== 0) return total;

    const subtotal = row.Subtotal;
    return typeof subtotal === 'number' && Number.isFinite(subtotal) ? subtotal : 0;
};
