import { h } from 'preact';
import { useState } from 'preact/hooks';
import { ProgressBar } from './components/ProgressBar.jsx';
import { StepTypeSelect } from './components/StepTypeSelect.jsx';
import { StepSizeFreq } from './components/StepSizeFreq.jsx';
import { StepContact } from './components/StepContact.jsx';

export function App({ config }) {
  const [state, setState] = useState({
    step: 1,
    cleaningType: null,
    sqm: null,
    cleaners: null, // null = use recommended
    frequency: 'once',
    extras: [],
  });

  const setStep = (step) => setState((s) => ({ ...s, step }));
  const setCleaningType = (cleaningType) => setState((s) => ({ ...s, cleaningType, extras: [], cleaners: null }));
  const updateDetails = (updates) => setState((s) => ({ ...s, ...updates }));

  return (
    <div class="sg-calculator">
      <div class="sg-header">
        <h1 class="sg-title">Reinigungspreisrechner</h1>
        <p class="sg-subtitle">Ihr Sofortpreis in 3 einfachen Schritten</p>
      </div>

      <ProgressBar currentStep={state.step} />

      <div class="sg-body">
        {state.step === 1 && (
          <StepTypeSelect
            cleaningType={state.cleaningType}
            onSelect={setCleaningType}
            onNext={() => setStep(2)}
          />
        )}
        {state.step === 2 && (
          <StepSizeFreq
            cleaningType={state.cleaningType}
            sqm={state.sqm}
            cleaners={state.cleaners}
            frequency={state.frequency}
            extras={state.extras}
            onChange={updateDetails}
            onNext={() => setStep(3)}
            onBack={() => setStep(1)}
          />
        )}
        {state.step === 3 && (
          <StepContact
            cleaningType={state.cleaningType}
            sqm={state.sqm}
            cleaners={state.cleaners}
            frequency={state.frequency}
            extras={state.extras}
            config={config}
            onBack={() => setStep(2)}
          />
        )}
      </div>
    </div>
  );
}
