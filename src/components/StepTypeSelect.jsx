import { h } from 'preact';
import { CLEANING_TYPES } from '../data/pricing.js';
import { CleaningTypeCard } from './CleaningTypeCard.jsx';

export function StepTypeSelect({ cleaningType, onSelect, onNext }) {
  return (
    <div class="sg-step">
      <h2 class="sg-step-title">Welche Reinigung benötigen Sie?</h2>
      <div class="sg-type-grid">
        {CLEANING_TYPES.map((type) => (
          <CleaningTypeCard
            key={type.id}
            type={type}
            selected={cleaningType === type.id}
            onSelect={(id) => {
              onSelect(id);
              onNext();
            }}
          />
        ))}
      </div>
    </div>
  );
}
