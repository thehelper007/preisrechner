import { h } from 'preact';

export function PriceDisplay({ price, compact }) {
  if (!price) return null;

  const hasDiscount = price.discountPercent > 0;

  if (compact) {
    return (
      <div class="sg-price-compact">
        <span class="sg-price-amount">&euro;{price.brutto}</span>
        <span class="sg-price-vat">inkl. USt.</span>
      </div>
    );
  }

  return (
    <div class="sg-price-display">
      <div class="sg-price-main">
        <span class="sg-price-amount">&euro;{price.brutto}</span>
        <span class="sg-price-vat">inkl. 20% USt.</span>
      </div>
      {hasDiscount && (
        <div class="sg-price-savings">
          <span class="sg-price-original">&euro;{price.originalBrutto}</span>
          <span class="sg-price-badge">
            Sie sparen &euro;{Math.round(price.discountAmount * (1 + 0.20))}
          </span>
        </div>
      )}
      {price.hours && price.cleaners && (
        <div class="sg-price-details">
          ~{price.hours}h &middot; {price.cleaners} Reinigungskr{price.cleaners > 1 ? 'äfte' : 'aft'}
          {price.cleaners !== price.recommendedCleaners && (
            <span class="sg-price-adjusted"> (angepasst)</span>
          )}
        </div>
      )}
    </div>
  );
}
