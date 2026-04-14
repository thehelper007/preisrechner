// Preisdaten vom Shine Guards Preisblatt
// Alle internen Preise sind NETTO (EUR). BRUTTO = NETTO × 1.20 (20% österr. USt.)

export const VAT_RATE = 0.20;

// Baureinigung Stundensatz (netto pro Stunde pro Reinigungskraft)
export const RENOVATION_RATE_NETTO = 30;

// ── Quadratmeter-Stufen (10 m² Schritte) ─────────────────────────
export const SQM_TIERS = [
  { label: 'Bis 50 m²', min: 0, max: 50 },
  { label: '50 – 60 m²', min: 50, max: 60 },
  { label: '60 – 70 m²', min: 60, max: 70 },
  { label: '70 – 80 m²', min: 70, max: 80 },
  { label: '80 – 90 m²', min: 80, max: 90 },
  { label: '90 – 100 m²', min: 90, max: 100 },
  { label: '100 – 110 m²', min: 100, max: 110 },
  { label: '110 – 120 m²', min: 110, max: 120 },
  { label: '120 – 130 m²', min: 120, max: 130 },
  { label: '130 – 140 m²', min: 130, max: 140 },
  { label: '140 – 150 m²', min: 140, max: 150 },
  { label: '150 – 160 m²', min: 150, max: 160 },
  { label: '160 – 170 m²', min: 160, max: 170 },
  { label: '170 – 180 m²', min: 170, max: 180 },
  { label: '180 – 190 m²', min: 180, max: 190 },
  { label: '190 – 200 m²', min: 190, max: 200 },
  { label: '200 – 210 m²', min: 200, max: 210 },
  { label: '210 – 220 m²', min: 210, max: 220 },
  { label: '220 – 230 m²', min: 220, max: 230 },
  { label: '230 – 240 m²', min: 230, max: 240 },
  { label: '240 – 250 m²', min: 240, max: 250 },
  { label: '250 – 260 m²', min: 250, max: 260 },
];

/**
 * Ordnet einen exakten m²-Wert dem richtigen SQM_TIERS-Index zu.
 * Gibt null zurück wenn m² ungültig oder außerhalb des Bereichs.
 */
export function sqmToTierIndex(sqm) {
  if (sqm == null || sqm < 1) return null;
  if (sqm <= 50) return 0;
  if (sqm > 260) return null;
  return Math.ceil((sqm - 50) / 10);
}

// ── NETTO Grundpreise pro m²-Stufe ─────────────────────────────────
export const BASE_PRICES = {
  basic:   [90, 100, 110, 130, 150, 170, 190, 210, 230, 250, 270, 290, 310, 330, 350, 370, 390, 410, 430, 450, 470, 490],
  general: [150, 185, 215, 245, 275, 305, 340, 370, 400, 430, 460, 490, 525, 555, 585, 615, 645, 675, 705, 740, 765, 785],
  deep:    [270, 325, 380, 435, 490, 540, 595, 650, 705, 760, 815, 865, 925, 975, 1025, 1085, 1125, 1200, 1250, 1300, 1350, 1400],
};

// ── Stundenaufwand pro m²-Stufe ────────────────────────────────────
export const HOURS_DATA = {
  basic:   [2, 3, 4, 5, 6, 3, 3.75, 4, 4.5, 5, 5.25, 6, 5.5, 7, 4, 4.5, 5, 5.25, 6, 5.5, 7, 3.5],
  general: [5, 4, 4.75, 5.5, 6, 6.5, 7.25, 8, 5.5, 6, 6.5, 7, 7.5, 8, 6, 6.5, 7, 7.5, 8, 8, 6.5, 7],
  deep:    [5, 6.5, 8, 5.5, 6.5, 7, 5.5, 6.5, 7, 7.5, 8, 7, 7.5, 8, 6.5, 7, 7.5, 8, 7, 7.5, 8, 7],
};

// ── Empfohlene Reinigungskräfte pro m²-Stufe ────────────────────────
export const CLEANERS_DATA = {
  basic:   [1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 4],
  general: [1, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 5, 5],
  deep:    [2, 2, 2, 3, 3, 3, 4, 4, 4, 4, 4, 5, 5, 5, 6, 6, 6, 6, 7, 7, 7, 8],
};

// ── Häufigkeitsrabatte ──────────────────────────────────────────────
export const FREQUENCY_DISCOUNTS = {
  once:      { label: 'Einmalig', discount: 0 },
  weekly:    { label: 'Wöchentlich', discount: 0.10, badge: '-10%' },
  biweekly:  { label: '2-wöchentlich', discount: 0.05, badge: '-5%' },
  monthly:   { label: 'Monatlich', discount: 0.03, badge: '-3%' },
};

// ── Extras ──────────────────────────────────────────────────────────

// Pauschal-Extras — fester Nettopreis, ein/aus
export const FLAT_EXTRAS = [
  { id: 'oven',      name: 'Backofen',        netto: 29.17, icon: '🍳', availableFor: ['basic', 'renovation'] },
  { id: 'hood',      name: 'Dunstabzug',      netto: 29.17, icon: '🔥', availableFor: ['basic', 'renovation'] },
  { id: 'microwave', name: 'Mikrowelle',       netto: 18.33, icon: '📡', availableFor: ['basic', 'renovation'] },
  { id: 'fridge',    name: 'Kühlschrank',      netto: 29.17, icon: '🧊', availableFor: ['basic', 'renovation'] },
];

// Stunden-Extras — netto pro Stunde, Kunde wählt 1–4 Stunden
export const HOURLY_EXTRAS = [
  { id: 'kitchen_cabinets',  name: 'Küchenschränke',       nettoPerHour: 23.33, icon: '🗄️', availableFor: ['basic', 'general', 'renovation'] },
  { id: 'bathroom_cabinets', name: 'Badezimmerschränke',   nettoPerHour: 23.33, icon: '🚿', availableFor: ['basic', 'general', 'deep', 'renovation'] },
  { id: 'ironing',           name: 'Bügeln',               nettoPerHour: 23.33, icon: '♨️', availableFor: ['basic', 'general', 'deep', 'renovation'] },
  { id: 'wardrobe',          name: 'Kleiderschrank',       nettoPerHour: 23.33, icon: '👔', availableFor: ['basic', 'general', 'deep', 'renovation'] },
  { id: 'windows',           name: 'Fensterreinigung',     nettoPerHour: 30,    icon: '🪟', availableFor: ['basic', 'renovation'], perCleaner: true },
];

// Polstermöbel-Varianten — Nettopreise
export const UPHOLSTERY_VARIANTS = [
  { id: '2seater',  name: '2-Sitzer (≤1,6m)', netto: 65 },
  { id: '3seater',  name: '3-Sitzer (≤2m)',   netto: 75 },
  { id: '4seater',  name: '4-Sitzer (≤2,5m)', netto: 85 },
  { id: 'lshaped',  name: 'L-Form / Ecksofa', netto: 95 },
  { id: 'xl',       name: 'XL Großsofa',      netto: 120 },
  { id: 'armchair', name: 'Sessel',            netto: 25 },
  { id: 'carpet',   name: 'Teppich',           netto: 40 },
];

export const UPHOLSTERY_AVAILABLE_FOR = ['basic', 'general', 'renovation'];

// Matratzengrößen — Bruttopreise (vom CMO vorgegeben); USt. bereits enthalten
export const MATTRESS_SIZES = [
  { id: '80x200',  name: '80 × 200 cm',  brutto: 70 },
  { id: '90x200',  name: '90 × 200 cm',  brutto: 80 },
  { id: '100x200', name: '100 × 200 cm', brutto: 90 },
  { id: '120x200', name: '120 × 200 cm', brutto: 100 },
  { id: '140x200', name: '140 × 200 cm', brutto: 110 },
  { id: '160x200', name: '160 × 200 cm', brutto: 120 },
  { id: '180x200', name: '180 × 200 cm', brutto: 130 },
  { id: '200x200', name: '200 × 200 cm', brutto: 140 },
];

export const MATTRESS_BOTH_SIDES_MARKUP = 0.25; // +25%
export const MATTRESS_AVAILABLE_FOR = ['basic', 'general', 'deep', 'renovation'];

// ── Reinigungsarten ─────────────────────────────────────────────────
export const CLEANING_TYPES = [
  {
    id: 'basic',
    name: 'Unterhaltsreinigung',
    description: 'Regelmäßige Standardreinigung',
    bullets: [
      'Staubsaugen & Wischen aller Böden',
      'Küchen- & Badoberflächen',
      'Staub wischen auf erreichbaren Flächen',
    ],
    icon: '✨',
  },
  {
    id: 'general',
    name: 'Grundreinigung',
    description: 'Gründliche Komplettreinigung',
    bullets: [
      'Alles aus Unterhaltsreinigung, plus:',
      'Küchengeräte & Dunstabzug innen',
      'Fensterreinigung (innen)',
      'Bügeln & Balkon aufräumen',
    ],
    icon: '🏠',
  },
  {
    id: 'deep',
    name: 'Intensivreinigung',
    description: 'Tiefenreinigung jeder Ecke',
    bullets: [
      'Alles aus Grundreinigung, plus:',
      'Fensterreinigung (außen)',
      'Alle Schränke & Geräte innen',
      'Polster- & Teppichfleckenentfernung',
    ],
    icon: '💪',
  },
  {
    id: 'renovation',
    name: 'Baureinigung',
    description: 'Bezugsfertig nach Umbau',
    bullets: [
      'Bauschutt entfernen',
      'Getrockneten Kleber & Farbe entfernen',
      'Komplette Tiefenreinigung aller Flächen',
    ],
    icon: '🚧',
  },
];

// ── Preisberechnung ─────────────────────────────────────────────────

function calculateExtraNetto(extra, cleanerCount) {
  switch (extra.type) {
    case 'flat': {
      const def = FLAT_EXTRAS.find((e) => e.id === extra.id);
      return def ? def.netto : 0;
    }
    case 'hourly': {
      const def = HOURLY_EXTRAS.find((e) => e.id === extra.id);
      if (!def) return 0;
      const hours = extra.hours || 1;
      if (def.perCleaner) return def.nettoPerHour * hours * cleanerCount;
      return def.nettoPerHour * hours;
    }
    case 'upholstery': {
      if (!extra.items || extra.items.length === 0) return 0;
      return extra.items.reduce((sum, item) => {
        const variant = UPHOLSTERY_VARIANTS.find((v) => v.id === item.variant);
        return sum + (variant ? variant.netto * (item.qty || 1) : 0);
      }, 0);
    }
    case 'mattress': {
      const size = MATTRESS_SIZES.find((s) => s.id === extra.size);
      if (!size) return 0;
      const brutto = extra.sides === 2
        ? Math.round(size.brutto * (1 + MATTRESS_BOTH_SIDES_MARKUP) * 100) / 100
        : size.brutto;
      return brutto / (1 + VAT_RATE);
    }
    default:
      return 0;
  }
}

export function calculatePrice(cleaningType, sqm, frequencyKey, selectedExtras = [], selectedCleaners = null) {
  if (!cleaningType || sqm == null) return null;

  const tierIndex = sqmToTierIndex(sqm);
  if (tierIndex === null) return null;

  const baseType = cleaningType === 'renovation' ? 'deep' : cleaningType;

  const recommendedCleaners = CLEANERS_DATA[baseType]?.[tierIndex];
  const baseHours = HOURS_DATA[baseType]?.[tierIndex];
  if (recommendedCleaners == null || baseHours == null) return null;

  const cleaners = selectedCleaners || recommendedCleaners;

  let netto;
  if (cleaningType === 'renovation') {
    netto = RENOVATION_RATE_NETTO * baseHours * recommendedCleaners;
  } else {
    netto = BASE_PRICES[cleaningType][tierIndex];
    if (netto === undefined) return null;
  }

  const extrasTotal = selectedExtras.reduce(
    (sum, extra) => sum + calculateExtraNetto(extra, cleaners),
    0
  );
  netto += extrasTotal;

  const freq = FREQUENCY_DISCOUNTS[frequencyKey] || FREQUENCY_DISCOUNTS.once;
  const discountAmount = Math.round(netto * freq.discount);
  const nettoAfterDiscount = netto - discountAmount;
  const brutto = Math.round(nettoAfterDiscount * (1 + VAT_RATE));

  const adjustedHours = Math.round((baseHours * recommendedCleaners / cleaners) * 100) / 100;

  return {
    netto: Math.round(nettoAfterDiscount),
    brutto,
    originalNetto: Math.round(netto),
    originalBrutto: Math.round(netto * (1 + VAT_RATE)),
    discountPercent: freq.discount,
    discountAmount,
    extrasTotal: Math.round(extrasTotal),
    hours: adjustedHours,
    cleaners,
    recommendedCleaners,
    tierIndex,
  };
}
