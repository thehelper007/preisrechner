import { h } from 'preact';
import { useState } from 'preact/hooks';
import {
  FREQUENCY_DISCOUNTS,
  CLEANING_TYPES,
  FLAT_EXTRAS,
  HOURLY_EXTRAS,
  UPHOLSTERY_VARIANTS,
  UPHOLSTERY_AVAILABLE_FOR,
  MATTRESS_SIZES,
  MATTRESS_BOTH_SIDES_MARKUP,
  MATTRESS_AVAILABLE_FOR,
  CLEANERS_DATA,
  HOURS_DATA,
  VAT_RATE,
  sqmToTierIndex,
} from '../data/pricing.js';
import { usePrice } from '../hooks/usePrice.js';
import { PriceDisplay } from './PriceDisplay.jsx';

export function StepSizeFreq({ cleaningType, sqm, cleaners, frequency, extras, onChange, onNext, onBack }) {
  const isOneTimeOnly = cleaningType === 'renovation';
  const effectiveFrequency = isOneTimeOnly ? 'once' : frequency;
  const price = usePrice(cleaningType, sqm, effectiveFrequency, extras, cleaners);
  const selectedType = CLEANING_TYPES.find((t) => t.id === cleaningType);

  const tierIndex = sqmToTierIndex(sqm);
  const baseType = cleaningType === 'renovation' ? 'deep' : cleaningType;
  const recommendedCleaners = tierIndex !== null ? (CLEANERS_DATA[baseType]?.[tierIndex] || 1) : 1;
  const effectiveCleaners = cleaners || recommendedCleaners;

  const availableFlat = FLAT_EXTRAS.filter((e) => e.availableFor.includes(cleaningType));
  const availableHourly = HOURLY_EXTRAS.filter((e) => e.availableFor.includes(cleaningType));
  const showUpholstery = UPHOLSTERY_AVAILABLE_FOR.includes(cleaningType);
  const showMattress = MATTRESS_AVAILABLE_FOR.includes(cleaningType);
  const hasAnyExtras = availableFlat.length > 0 || availableHourly.length > 0 || showUpholstery || showMattress;

  const findExtra = (id) => extras.find((e) => e.id === id);

  const toggleFlat = (extraId) => {
    const exists = findExtra(extraId);
    if (exists) {
      onChange({ extras: extras.filter((e) => e.id !== extraId) });
    } else {
      onChange({ extras: [...extras, { id: extraId, type: 'flat' }] });
    }
  };

  const toggleHourly = (extraId) => {
    const exists = findExtra(extraId);
    if (exists) {
      onChange({ extras: extras.filter((e) => e.id !== extraId) });
    } else {
      onChange({ extras: [...extras, { id: extraId, type: 'hourly', hours: 1 }] });
    }
  };

  const setHourlyHours = (extraId, hours) => {
    onChange({
      extras: extras.map((e) => (e.id === extraId ? { ...e, hours } : e)),
    });
  };

  const upholsteryExtra = findExtra('upholstery');

  const addUpholsteryItem = (variantId) => {
    if (upholsteryExtra) {
      const items = upholsteryExtra.items || [];
      const existing = items.find((i) => i.variant === variantId);
      const newItems = existing
        ? items.map((i) => (i.variant === variantId ? { ...i, qty: i.qty + 1 } : i))
        : [...items, { variant: variantId, qty: 1 }];
      onChange({
        extras: extras.map((e) =>
          e.id === 'upholstery' ? { ...e, items: newItems } : e
        ),
      });
    } else {
      onChange({
        extras: [...extras, { id: 'upholstery', type: 'upholstery', items: [{ variant: variantId, qty: 1 }] }],
      });
    }
  };

  const removeUpholsteryItem = (variantId) => {
    if (!upholsteryExtra) return;
    const items = (upholsteryExtra.items || [])
      .map((i) => (i.variant === variantId ? { ...i, qty: i.qty - 1 } : i))
      .filter((i) => i.qty > 0);
    if (items.length === 0) {
      onChange({ extras: extras.filter((e) => e.id !== 'upholstery') });
    } else {
      onChange({
        extras: extras.map((e) =>
          e.id === 'upholstery' ? { ...e, items } : e
        ),
      });
    }
  };

  const getUpholsteryQty = (variantId) => {
    if (!upholsteryExtra) return 0;
    return (upholsteryExtra.items || []).find((i) => i.variant === variantId)?.qty || 0;
  };

  const mattressExtra = findExtra('mattress');

  const setMattress = (size, sides) => {
    const newExtra = { id: 'mattress', type: 'mattress', size, sides };
    if (mattressExtra) {
      onChange({ extras: extras.map((e) => (e.id === 'mattress' ? newExtra : e)) });
    } else {
      onChange({ extras: [...extras, newExtra] });
    }
  };

  const removeMattress = () => {
    onChange({ extras: extras.filter((e) => e.id !== 'mattress') });
  };

  const [expandedSections, setExpandedSections] = useState({});
  const toggleSection = (key) => setExpandedSections((s) => ({ ...s, [key]: !s[key] }));

  return (
    <div class="sg-step">
      <button class="sg-back-btn" onClick={onBack} type="button">
        &larr; Zurück
      </button>

      <h2 class="sg-step-title">
        {selectedType?.icon} {selectedType?.name}
      </h2>

      {/* ── m² Eingabe ── */}
      <div class="sg-section">
        <label class="sg-label">Wohnungsgröße (m&sup2;)</label>
        <div class="sg-sqm-input-wrap">
          <input
            type="number"
            class="sg-input sg-sqm-input"
            min="20"
            max="260"
            step="1"
            placeholder="z.B. 85"
            value={sqm || ''}
            onInput={(e) => {
              const val = e.target.value === '' ? null : parseInt(e.target.value, 10);
              onChange({ sqm: val, cleaners: null });
            }}
          />
          <span class="sg-sqm-unit">m&sup2;</span>
        </div>
      </div>

      {/* ── Reinigungskräfte ── */}
      {sqm && tierIndex !== null && (
        <div class="sg-section">
          <label class="sg-label">Anzahl Reinigungskräfte</label>
          <div class="sg-stepper">
            <button
              class="sg-stepper-btn"
              type="button"
              disabled={effectiveCleaners <= 1}
              onClick={() => onChange({ cleaners: Math.max(1, effectiveCleaners - 1) })}
            >
              &minus;
            </button>
            <span class="sg-stepper-value">{effectiveCleaners}</span>
            <button
              class="sg-stepper-btn"
              type="button"
              onClick={() => onChange({ cleaners: effectiveCleaners + 1 })}
            >
              +
            </button>
            {cleaners && cleaners !== recommendedCleaners && (
              <button
                class="sg-stepper-reset"
                type="button"
                onClick={() => onChange({ cleaners: null })}
              >
                Zurücksetzen auf {recommendedCleaners}
              </button>
            )}
          </div>
        </div>
      )}

      {/* ── Häufigkeit ── */}
      {!isOneTimeOnly && (
        <div class="sg-section">
          <label class="sg-label">Wie oft?</label>
          <div class="sg-freq-group">
            {Object.entries(FREQUENCY_DISCOUNTS).map(([key, val]) => (
              <button
                key={key}
                class={`sg-freq-btn ${frequency === key ? 'selected' : ''}`}
                onClick={() => onChange({ frequency: key })}
                type="button"
              >
                <span class="sg-freq-label">{val.label}</span>
                {val.badge && <span class="sg-freq-badge">{val.badge}</span>}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ── Extras ── */}
      {hasAnyExtras && (
        <div class="sg-section">
          <label class="sg-label">Zusatzleistungen?</label>

          {availableFlat.length > 0 && (
            <div class="sg-extras-subsection">
              <div class="sg-extras-grid">
                {availableFlat.map((extra) => {
                  const isActive = !!findExtra(extra.id);
                  return (
                    <button
                      key={extra.id}
                      class={`sg-extra-card ${isActive ? 'active' : ''}`}
                      onClick={() => toggleFlat(extra.id)}
                      type="button"
                    >
                      <span class="sg-extra-icon">{extra.icon}</span>
                      <span class="sg-extra-name">{extra.name}</span>
                      <span class="sg-extra-price">+&euro;{Math.round(extra.netto * (1 + VAT_RATE))}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {availableHourly.length > 0 && (
            <div class="sg-extras-subsection">
              <div class="sg-extras-sublabel">Stundenleistungen</div>
              <div class="sg-extras-grid">
                {availableHourly.map((extra) => {
                  const sel = findExtra(extra.id);
                  const isActive = !!sel;
                  const brutto = Math.round(extra.nettoPerHour * (1 + VAT_RATE));
                  return (
                    <div key={extra.id} class={`sg-extra-card sg-extra-hourly ${isActive ? 'active' : ''}`}>
                      <button
                        class="sg-extra-card-toggle"
                        onClick={() => toggleHourly(extra.id)}
                        type="button"
                      >
                        <span class="sg-extra-icon">{extra.icon}</span>
                        <span class="sg-extra-name">{extra.name}</span>
                        <span class="sg-extra-price">
                          &euro;{brutto}/Std.{extra.perCleaner ? '/Kraft' : ''}
                        </span>
                      </button>
                      {isActive && (
                        <div class="sg-hour-stepper">
                          <button
                            class="sg-stepper-btn sg-stepper-btn-sm"
                            type="button"
                            disabled={(sel.hours || 1) <= 1}
                            onClick={() => setHourlyHours(extra.id, Math.max(1, (sel.hours || 1) - 1))}
                          >
                            &minus;
                          </button>
                          <span class="sg-stepper-value-sm">{sel.hours || 1}h</span>
                          <button
                            class="sg-stepper-btn sg-stepper-btn-sm"
                            type="button"
                            disabled={(sel.hours || 1) >= 8}
                            onClick={() => setHourlyHours(extra.id, Math.min(8, (sel.hours || 1) + 1))}
                          >
                            +
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {showUpholstery && (
            <div class="sg-extras-subsection">
              <button
                class={`sg-expand-btn ${expandedSections.upholstery ? 'expanded' : ''} ${upholsteryExtra ? 'has-items' : ''}`}
                onClick={() => toggleSection('upholstery')}
                type="button"
              >
                <span>🛋️ Polsterreinigung</span>
                {upholsteryExtra && (
                  <span class="sg-expand-badge">
                    {(upholsteryExtra.items || []).reduce((s, i) => s + i.qty, 0)} Stk.
                  </span>
                )}
                <span class="sg-expand-arrow">{expandedSections.upholstery ? '▲' : '▼'}</span>
              </button>
              {expandedSections.upholstery && (
                <div class="sg-item-picker">
                  {UPHOLSTERY_VARIANTS.map((v) => {
                    const qty = getUpholsteryQty(v.id);
                    return (
                      <div key={v.id} class="sg-item-row">
                        <span class="sg-item-name">{v.name}</span>
                        <span class="sg-item-price">&euro;{Math.round(v.netto * (1 + VAT_RATE))}</span>
                        <div class="sg-item-qty">
                          <button
                            class="sg-stepper-btn sg-stepper-btn-sm"
                            type="button"
                            disabled={qty <= 0}
                            onClick={() => removeUpholsteryItem(v.id)}
                          >
                            &minus;
                          </button>
                          <span class="sg-stepper-value-sm">{qty}</span>
                          <button
                            class="sg-stepper-btn sg-stepper-btn-sm"
                            type="button"
                            onClick={() => addUpholsteryItem(v.id)}
                          >
                            +
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {showMattress && (
            <div class="sg-extras-subsection">
              <button
                class={`sg-expand-btn ${expandedSections.mattress ? 'expanded' : ''} ${mattressExtra ? 'has-items' : ''}`}
                onClick={() => toggleSection('mattress')}
                type="button"
              >
                <span>🛏️ Matratzenreinigung</span>
                {mattressExtra && (
                  <span class="sg-expand-badge">
                    {MATTRESS_SIZES.find((s) => s.id === mattressExtra.size)?.name}
                    {mattressExtra.sides === 2 ? ' (beidseitig)' : ''}
                  </span>
                )}
                <span class="sg-expand-arrow">{expandedSections.mattress ? '▲' : '▼'}</span>
              </button>
              {expandedSections.mattress && (
                <div class="sg-mattress-picker">
                  <div class="sg-mattress-sizes">
                    {MATTRESS_SIZES.map((s) => (
                      <button
                        key={s.id}
                        class={`sg-mattress-size-btn ${mattressExtra?.size === s.id ? 'selected' : ''}`}
                        type="button"
                        onClick={() => setMattress(s.id, mattressExtra?.sides || 1)}
                      >
                        <span class="sg-mattress-size-name">{s.name}</span>
                        <span class="sg-mattress-size-price">&euro;{s.brutto}</span>
                      </button>
                    ))}
                  </div>
                  {mattressExtra && (
                    <div class="sg-mattress-sides">
                      <button
                        class={`sg-side-btn ${mattressExtra.sides === 1 ? 'selected' : ''}`}
                        type="button"
                        onClick={() => setMattress(mattressExtra.size, 1)}
                      >
                        Eine Seite
                      </button>
                      <button
                        class={`sg-side-btn ${mattressExtra.sides === 2 ? 'selected' : ''}`}
                        type="button"
                        onClick={() => setMattress(mattressExtra.size, 2)}
                      >
                        Beide Seiten (+25%)
                      </button>
                      <button
                        class="sg-remove-btn"
                        type="button"
                        onClick={removeMattress}
                      >
                        Entfernen
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* ── Preis & CTA ── */}
      {price && (
        <div class="sg-price-section">
          <PriceDisplay price={price} />
          <div class="sg-trust-badge">
            Festpreisgarantie &mdash; keine versteckten Kosten
          </div>
          <button class="sg-cta-btn" onClick={onNext} type="button">
            Termin anfragen
          </button>
        </div>
      )}
    </div>
  );
}
