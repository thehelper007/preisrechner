import { describe, it, expect } from 'vitest';
import {
  calculatePrice,
  sqmToTierIndex,
  BASE_PRICES,
  SQM_TIERS,
  RENOVATION_RATE_NETTO,
  HOURS_DATA,
  CLEANERS_DATA,
  MATTRESS_SIZES,
  MATTRESS_BOTH_SIDES_MARKUP,
  VAT_RATE,
} from '../src/data/pricing.js';

describe('sqmToTierIndex', () => {
  it('returns null for invalid inputs', () => {
    expect(sqmToTierIndex(null)).toBeNull();
    expect(sqmToTierIndex(0)).toBeNull();
    expect(sqmToTierIndex(-5)).toBeNull();
    expect(sqmToTierIndex(261)).toBeNull();
  });

  it('maps sqm to correct tiers', () => {
    expect(sqmToTierIndex(30)).toBe(0);  // up to 50
    expect(sqmToTierIndex(50)).toBe(0);  // up to 50
    expect(sqmToTierIndex(51)).toBe(1);  // 50-60
    expect(sqmToTierIndex(60)).toBe(1);  // 50-60
    expect(sqmToTierIndex(61)).toBe(2);  // 60-70
    expect(sqmToTierIndex(85)).toBe(4);  // 80-90
    expect(sqmToTierIndex(100)).toBe(5); // 90-100
    expect(sqmToTierIndex(150)).toBe(10); // 140-150
    expect(sqmToTierIndex(260)).toBe(21); // 250-260
  });
});

describe('calculatePrice', () => {
  it('returns null for missing inputs', () => {
    expect(calculatePrice(null, 50, 'once')).toBeNull();
    expect(calculatePrice('basic', null, 'once')).toBeNull();
    expect(calculatePrice('basic', 0, 'once')).toBeNull();
  });

  it('calculates basic cleaning, 50 sqm, one-time', () => {
    const result = calculatePrice('basic', 50, 'once');
    expect(result.netto).toBe(90);
    expect(result.brutto).toBe(108);
    expect(result.discountPercent).toBe(0);
    expect(result.tierIndex).toBe(0);
  });

  it('calculates general cleaning, 95 sqm, one-time', () => {
    const result = calculatePrice('general', 95, 'once');
    // 95 sqm → tier 5 (90-100)
    expect(result.tierIndex).toBe(5);
    expect(result.netto).toBe(305);
    expect(result.brutto).toBe(366);
  });

  it('calculates deep cleaning, 255 sqm, one-time', () => {
    const result = calculatePrice('deep', 255, 'once');
    // 255 → tier 21 (250-260)
    expect(result.tierIndex).toBe(21);
    expect(result.netto).toBe(1400);
    expect(result.brutto).toBe(1680);
  });

  it('calculates renovation as hourly (rate × hours × cleaners)', () => {
    const result = calculatePrice('renovation', 50, 'once');
    // tier 0 → deep hours=5, deep cleaners=2
    const expected = RENOVATION_RATE_NETTO * HOURS_DATA.deep[0] * CLEANERS_DATA.deep[0];
    expect(result.netto).toBe(Math.round(expected));
    expect(result.brutto).toBe(Math.round(expected * (1 + VAT_RATE)));
  });

  it('applies weekly 10% discount', () => {
    const result = calculatePrice('basic', 50, 'weekly');
    expect(result.netto).toBe(81);
    expect(result.discountAmount).toBe(9);
    expect(result.brutto).toBe(Math.round(81 * 1.20));
    expect(result.originalNetto).toBe(90);
  });

  it('applies biweekly 5% discount', () => {
    const result = calculatePrice('general', 75, 'biweekly');
    // 75 → tier 3 (70-80), price=245
    expect(result.netto).toBe(233);
    expect(result.discountAmount).toBe(12);
  });

  it('applies monthly 3% discount', () => {
    const result = calculatePrice('deep', 145, 'monthly');
    // 145 → tier 10 (140-150), price=815
    expect(result.netto).toBe(791);
    expect(result.discountAmount).toBe(24);
  });

  it('includes hours and recommended cleaners', () => {
    const result = calculatePrice('basic', 50, 'once');
    expect(result.hours).toBe(2);
    expect(result.cleaners).toBe(1);
    expect(result.recommendedCleaners).toBe(1);
  });

  it('adjusts hours when customer selects more cleaners (price stays same)', () => {
    // basic 95sqm → tier 5, hours=3, cleaners=2
    const base = calculatePrice('basic', 95, 'once', [], null);
    const custom = calculatePrice('basic', 95, 'once', [], 4);
    // Price must be the same
    expect(custom.brutto).toBe(base.brutto);
    expect(custom.netto).toBe(base.netto);
    // Hours should halve (2 recommended → 4 selected → hours = 3 * 2/4 = 1.5)
    expect(custom.hours).toBe(1.5);
    expect(custom.cleaners).toBe(4);
  });

  it('handles all tiers for all types without error', () => {
    const types = ['basic', 'general', 'deep', 'renovation'];
    for (const type of types) {
      for (let sqm = 20; sqm <= 260; sqm += 30) {
        const result = calculatePrice(type, sqm, 'once');
        expect(result).not.toBeNull();
        expect(result.brutto).toBeGreaterThan(0);
      }
    }
  });

  it('defaults to no discount for unknown frequency', () => {
    const result = calculatePrice('basic', 50, 'nonexistent');
    expect(result.netto).toBe(90);
    expect(result.discountAmount).toBe(0);
  });
});

describe('extras pricing', () => {
  it('adds flat extra (oven) to price', () => {
    const extras = [{ id: 'oven', type: 'flat' }];
    const base = calculatePrice('basic', 50, 'once', []);
    const withExtra = calculatePrice('basic', 50, 'once', extras);
    // Oven = 29.17 netto → brutto diff ≈ 35
    expect(withExtra.brutto).toBeGreaterThan(base.brutto);
    expect(withExtra.extrasTotal).toBe(Math.round(29.17));
  });

  it('adds hourly extra (ironing 2h) to price', () => {
    const extras = [{ id: 'ironing', type: 'hourly', hours: 2 }];
    const withExtra = calculatePrice('basic', 50, 'once', extras);
    // Ironing = 23.33/hr × 2 = 46.66 netto
    expect(withExtra.extrasTotal).toBe(Math.round(23.33 * 2));
  });

  it('adds window washing (per cleaner) to price', () => {
    const extras = [{ id: 'windows', type: 'hourly', hours: 2 }];
    // basic 95sqm → tier 5, recommended 2 cleaners
    const result = calculatePrice('basic', 95, 'once', extras, null);
    // Windows = 30/hr × 2h × 2 cleaners = 120 netto
    expect(result.extrasTotal).toBe(120);
  });

  it('adds upholstery items to price', () => {
    const extras = [{
      id: 'upholstery',
      type: 'upholstery',
      items: [
        { variant: '3seater', qty: 1 },
        { variant: 'armchair', qty: 2 },
      ],
    }];
    const result = calculatePrice('basic', 50, 'once', extras);
    // 3-seater=75 + armchair=25×2=50 → 125 netto
    expect(result.extrasTotal).toBe(125);
  });

  it('adds mattress (one side) to price', () => {
    const extras = [{ id: 'mattress', type: 'mattress', size: '140x200', sides: 1 }];
    const result = calculatePrice('basic', 50, 'once', extras);
    // 140×200 = €110 brutto → netto = 110/1.20 ≈ 91.67, rounded = 92
    expect(result.extrasTotal).toBe(Math.round(110 / 1.20));
  });

  it('adds mattress (both sides, +25%) to price', () => {
    const extras = [{ id: 'mattress', type: 'mattress', size: '140x200', sides: 2 }];
    const result = calculatePrice('basic', 50, 'once', extras);
    // 110 × 1.25 = 137.50 brutto → netto = 137.50/1.20 ≈ 114.58, rounded = 115
    expect(result.extrasTotal).toBe(Math.round(137.5 / 1.20));
  });

  it('combines multiple extras correctly', () => {
    const extras = [
      { id: 'oven', type: 'flat' },
      { id: 'ironing', type: 'hourly', hours: 1 },
    ];
    const result = calculatePrice('basic', 50, 'once', extras);
    // oven=29.17 + ironing=23.33 = 52.50 → rounded 53
    expect(result.extrasTotal).toBe(Math.round(29.17 + 23.33));
  });

  it('applies frequency discount to base + extras total', () => {
    const extras = [{ id: 'oven', type: 'flat' }];
    const result = calculatePrice('basic', 50, 'weekly', extras);
    // Base=90 + oven=29.17 = 119.17 → 10% off = ~12, after = ~107
    expect(result.discountAmount).toBe(Math.round(119.17 * 0.10));
    expect(result.netto).toBe(Math.round(119.17) - result.discountAmount);
  });
});
