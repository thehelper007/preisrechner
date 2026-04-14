import { h } from 'preact';

export function CleaningTypeCard({ type, selected, onSelect }) {
  return (
    <button
      class={`sg-type-card ${selected ? 'selected' : ''}`}
      onClick={() => onSelect(type.id)}
      type="button"
    >
      <div class="sg-type-icon">{type.icon}</div>
      <div class="sg-type-info">
        <h3 class="sg-type-name">{type.name}</h3>
        <p class="sg-type-desc">{type.description}</p>
        <ul class="sg-type-bullets">
          {type.bullets.map((b, i) => (
            <li key={i}>{b}</li>
          ))}
        </ul>
      </div>
    </button>
  );
}
