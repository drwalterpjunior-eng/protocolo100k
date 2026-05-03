// components/Step3Checklist.js
import { checklistItems } from '../lib/calculations';

const SECTIONS = [
  { key: 'antes', label: 'Antes do Evento', icon: '📅', color: 'text-blue-400', border: 'border-blue-500' },
  { key: 'durante', label: 'Durante o Evento', icon: '🎯', color: 'text-gold-400', border: 'border-gold-400' },
  { key: 'depois', label: 'Depois do Evento', icon: '📊', color: 'text-emerald-400', border: 'border-emerald-500' },
];

export default function Step3Checklist({ state, setState, onNext, onBack }) {
  const checklist = state.checklist || {};

  const toggle = (id) => {
    setState((s) => ({
      ...s,
      checklist: { ...s.checklist, [id]: !s.checklist[id] },
    }));
  };

  const totalItems = Object.values(checklistItems).flat().length;
  const doneItems = Object.values(checklist).filter(Boolean).length;
  const pct = Math.round((doneItems / totalItems) * 100);

  return (
    <div className="max-w-4xl mx-auto px-4 pb-12">
      <div className="text-center mb-8">
        <h2 className="font-display text-3xl md:text-4xl font-black text-white mb-3">
          Checklist de Execução
        </h2>
        <p className="text-blue-300 opacity-80">Marque os itens conforme você avança na preparação</p>
      </div>

      {/* Progress overall */}
      <div className="glass rounded-2xl p-5 mb-8">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-medium text-blue-300">Progresso geral</span>
          <span className="text-gold-400 font-bold">{doneItems}/{totalItems} itens</span>
        </div>
        <div className="h-3 bg-navy-800 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: `${pct}%`,
              background: pct === 100 ? '#10b981' : 'linear-gradient(90deg, #f59e0b, #fbbf24)',
            }}
          />
        </div>
        <p className="text-xs text-blue-400 mt-2 text-right">{pct}% concluído</p>
      </div>

      <div className="space-y-6">
        {SECTIONS.map((section) => {
          const items = checklistItems[section.key];
          const sectionDone = items.filter((item) => checklist[item.id]).length;

          return (
            <div key={section.key} className={`glass rounded-2xl p-6 border border-opacity-20 ${section.border}`}>
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{section.icon}</span>
                  <h3 className={`font-bold text-lg ${section.color}`}>{section.label}</h3>
                </div>
                <span className="glass-light rounded-full px-3 py-1 text-xs font-bold text-blue-300">
                  {sectionDone}/{items.length}
                </span>
              </div>

              <div className="space-y-2">
                {items.map((item) => (
                  <label
                    key={item.id}
                    className="flex items-start gap-3 p-3 rounded-xl cursor-pointer hover:bg-blue-900 hover:bg-opacity-20 transition-colors checkbox-item group"
                  >
                    <input
                      type="checkbox"
                      checked={!!checklist[item.id]}
                      onChange={() => toggle(item.id)}
                      className="mt-0.5 shrink-0"
                    />
                    <span className={`text-sm leading-relaxed transition-all ${
                      checklist[item.id] ? 'line-through text-blue-600' : 'text-blue-200'
                    }`}>
                      {item.text}
                    </span>
                    {checklist[item.id] && (
                      <span className="ml-auto text-emerald-400 text-xs shrink-0">✓ Feito</span>
                    )}
                  </label>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-10 flex justify-between">
        <button onClick={onBack} className="flex items-center gap-2 px-6 py-3 rounded-xl glass-light text-blue-300 hover:text-white transition-all">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
          </svg>
          Voltar
        </button>
        <button
          onClick={onNext}
          className="group flex items-center gap-3 px-8 py-4 rounded-xl font-bold text-navy-950 transition-all hover:scale-105"
          style={{ background: 'linear-gradient(135deg, #f59e0b, #fbbf24)' }}
        >
          Próximo: Resultado Real
          <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </button>
      </div>
    </div>
  );
}
