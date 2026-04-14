import { useMemo } from 'preact/hooks';
import { calculatePrice } from '../data/pricing.js';

export function usePrice(cleaningType, sqm, frequencyKey, extras = [], cleaners = null) {
  return useMemo(
    () => calculatePrice(cleaningType, sqm, frequencyKey, extras, cleaners),
    [cleaningType, sqm, frequencyKey, extras, cleaners]
  );
}
