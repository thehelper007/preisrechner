import { h } from 'preact';
import { useState } from 'preact/hooks';
import { usePrice } from '../hooks/usePrice.js';
import { PriceDisplay } from './PriceDisplay.jsx';

export function StepContact({ cleaningType, sqm, cleaners, frequency, extras, config, onBack }) {
  const price = usePrice(cleaningType, sqm, frequency, extras, cleaners);
  const [form, setForm] = useState({ name: '', email: '', date: '', phone: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  const updateField = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    try {
      const payload = {
        ...form,
        cleaningType,
        sqm,
        cleaners: price?.cleaners,
        frequency,
        extras,
        priceNetto: price?.netto,
        priceBrutto: price?.brutto,
      };

      const endpoint = config?.apiEndpoint || '/api/lead';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error('Network error');
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  if (status === 'sent') {
    return (
      <div class="sg-step sg-success">
        <div class="sg-success-icon">&#10003;</div>
        <h2 class="sg-step-title">Vielen Dank!</h2>
        <p class="sg-success-text">
          Wir melden uns innerhalb von 30 Minuten bei Ihnen, um den Termin zu bestätigen.
        </p>
      </div>
    );
  }

  return (
    <div class="sg-step">
      <button class="sg-back-btn" onClick={onBack} type="button">
        &larr; Zurück
      </button>

      <h2 class="sg-step-title">Termin anfragen</h2>

      <PriceDisplay price={price} />

      <form class="sg-form" onSubmit={handleSubmit}>
        <div class="sg-field">
          <label class="sg-label" for="sg-name">Name *</label>
          <input
            id="sg-name"
            type="text"
            class="sg-input"
            value={form.name}
            onInput={updateField('name')}
            required
            placeholder="Ihr Name"
          />
        </div>

        <div class="sg-field">
          <label class="sg-label" for="sg-email">E-Mail *</label>
          <input
            id="sg-email"
            type="email"
            class="sg-input"
            value={form.email}
            onInput={updateField('email')}
            required
            placeholder="ihre@email.com"
          />
        </div>

        <div class="sg-field">
          <label class="sg-label" for="sg-date">Wunschtermin</label>
          <input
            id="sg-date"
            type="date"
            class="sg-input"
            value={form.date}
            onInput={updateField('date')}
          />
        </div>

        <div class="sg-field">
          <label class="sg-label" for="sg-phone">Telefon <span class="sg-optional">(optional)</span></label>
          <input
            id="sg-phone"
            type="tel"
            class="sg-input"
            value={form.phone}
            onInput={updateField('phone')}
            placeholder="+43..."
          />
        </div>

        <div class="sg-trust-badge">
          Festpreisgarantie &mdash; keine versteckten Kosten
        </div>

        <button
          class="sg-cta-btn"
          type="submit"
          disabled={status === 'sending'}
        >
          {status === 'sending' ? 'Wird gesendet...' : 'Anfrage senden'}
        </button>

        {status === 'error' && (
          <p class="sg-error">
            Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut oder rufen Sie uns direkt an.
          </p>
        )}
      </form>
    </div>
  );
}
