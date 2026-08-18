import { describe, it, expect } from 'vitest';
import { rowAmount } from './amount';
import { BillingRecordSchema } from '../types/schemas';

const row = (fields: Record<string, unknown>) =>
    BillingRecordSchema.parse({ PartnerId: 'p1', ...fields });

describe('rowAmount', () => {
    it('uses Amount when the import resolved it', () => {
        expect(rowAmount(row({ Total: '112.28', Subtotal: '112.28', Amount: '112.28' }))).toBe(112.28);
    });

    it('reports a genuine zero Total as 0 instead of falling through to Subtotal', () => {
        // The old `Total || Subtotal || 0` returned 41.5 here.
        expect(rowAmount(row({ Total: '0.00', Subtotal: '41.50', Amount: '0.00' }))).toBe(0);
    });

    it('falls back to Subtotal when the export carries no Total column', () => {
        expect(rowAmount(row({ Subtotal: '41.50', Amount: '41.50' }))).toBe(41.5);
    });

    it('keeps negative credit amounts intact', () => {
        expect(rowAmount(row({ Total: '-19.90', Subtotal: '-19.90', Amount: '-19.90' }))).toBe(-19.9);
    });

    it('falls back to the old precedence for rows stored before Amount existed', () => {
        expect(rowAmount({ Total: 112.28, Subtotal: 112.28, Amount: undefined })).toBe(112.28);
        expect(rowAmount({ Total: 0, Subtotal: 41.5, Amount: undefined })).toBe(41.5);
        expect(rowAmount({ Total: 0, Subtotal: 0, Amount: undefined })).toBe(0);
    });

    it('treats non-finite values as 0', () => {
        expect(rowAmount({ Total: NaN, Subtotal: NaN, Amount: NaN })).toBe(0);
    });
});

describe('BillingRecordSchema Amount', () => {
    it('leaves Amount undefined when absent so legacy rows stay detectable', () => {
        expect(row({ Total: '10.00', Subtotal: '10.00' }).Amount).toBeUndefined();
        expect(row({ Total: '10.00', Amount: '' }).Amount).toBeUndefined();
    });

    it('keeps a present zero distinguishable from absent', () => {
        expect(row({ Total: '0.00', Amount: '0E-20' }).Amount).toBe(0);
    });
});
