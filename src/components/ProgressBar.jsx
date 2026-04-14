import { h } from 'preact';

const STEPS = ['Service', 'Details', 'Kontakt'];

export function ProgressBar({ currentStep }) {
  return (
    <div class="sg-progress">
      {STEPS.map((label, i) => {
        const stepNum = i + 1;
        const isActive = stepNum === currentStep;
        const isDone = stepNum < currentStep;
        return (
          <div
            key={stepNum}
            class={`sg-progress-step ${isActive ? 'active' : ''} ${isDone ? 'done' : ''}`}
          >
            <div class="sg-progress-circle">
              {isDone ? '\u2713' : stepNum}
            </div>
            <span class="sg-progress-label">{label}</span>
          </div>
        );
      })}
    </div>
  );
}
