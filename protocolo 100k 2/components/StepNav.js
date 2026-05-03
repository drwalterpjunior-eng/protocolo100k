// components/StepNav.js
const STEPS = [
  { num: 1, label: 'Simulador' },
  { num: 2, label: 'Orçamento' },
  { num: 3, label: 'Checklist' },
  { num: 4, label: 'Resultado' },
];

export default function StepNav({ currentStep, onStepClick }) {
  return (
    <div className="flex items-center justify-center gap-2 md:gap-4 py-6 px-4">
      {STEPS.map((step, i) => {
        const status = currentStep > i ? 'done' : currentStep === i ? 'active' : 'pending';
        return (
          <div key={step.num} className="flex items-center gap-2 md:gap-4">
            <button
              onClick={() => onStepClick(i)}
              className={`flex items-center gap-2 px-3 md:px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                status === 'active' ? 'step-active shadow-lg' :
                status === 'done' ? 'step-done cursor-pointer hover:opacity-80' :
                'step-pending cursor-default'
              }`}
            >
              <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                status === 'active' ? 'bg-navy-900 text-gold-400' :
                status === 'done' ? 'bg-white bg-opacity-20 text-white' :
                'bg-navy-800 text-blue-400'
              }`}>
                {status === 'done' ? '✓' : step.num}
              </span>
              <span className="hidden md:inline">{step.label}</span>
            </button>

            {i < STEPS.length - 1 && (
              <div className={`w-8 md:w-12 h-px transition-all duration-500 ${
                currentStep > i ? 'bg-emerald-500' : 'bg-navy-700'
              }`} />
            )}
          </div>
        );
      })}
    </div>
  );
}
