// components/Step2Orcamento.js
import { getBudgetTier, budgetSuggestions, formatCurrency } from '../lib/calculations';
import SliderField from './SliderField';

export default function Step2Orcamento({ state, setState, onNext, onBack }) {
  const { budget } = state;
  const tier = getBudgetTier(budget);
  const suggestion = budgetSuggestions[tier];

  const set = (key) => (val) => setState((s) => ({ ...s, [key]: val }));

  const quickBudgets = [1000, 2000, 3000, 5000, 10000];

  const tierBorderColor = {
    low: 'border-blue-500',
    medium: 'border-gold-400',
    high: 'border-emerald-400',
  };

  return (
    <div className="max-w-4xl mx-auto px-4 pb-12">
      <div className="text-center mb-10">
        <h2 className="font-display text-3xl md:text-4xl font-black text-white mb-3">
          Orçamento do Evento
        </h2>
        <p className="text-blue-300 opacity-80">Defina quanto você quer investir na estrutura do evento</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Budget input */}
        <div className="space-y-6">
          <div className="glass rounded-2xl p-6">
            <h3 className="text-sm font-semibold text-blue-300 uppercase tracking-wider mb-6">
              💸 Orçamento Disponível
            </h3>

            <SliderField
              label="Valor disponível"
              value={budget}
              min={500}
              max={15000}
              step={500}
              prefix="R$"
              onChange={set('budget')}
            />

            <div className="flex flex-wrap gap-2 mt-5">
              {quickBudgets.map((v) => (
                <button
                  key={v}
                  onClick={() => set('budget')(v)}
                  className={`py-2 px-4 rounded-xl text-sm font-semibold transition-all ${
                    budget === v
                      ? 'bg-gold-500 text-navy-950'
                      : 'glass-light text-blue-300 hover:text-gold-400'
                  }`}
                >
                  R${formatCurrency(v)}
                </button>
              ))}
            </div>
          </div>

          {/* Important message */}
          <div className="rounded-2xl p-5 border border-gold-500 border-opacity-30"
            style={{ background: 'linear-gradient(135deg, rgba(245,158,11,0.08), rgba(7,20,40,0.8))' }}>
            <div className="flex gap-3">
              <span className="text-2xl shrink-0">⚠️</span>
              <div>
                <p className="font-bold text-gold-400 mb-1">Lembre-se sempre:</p>
                <p className="text-sm text-blue-200 leading-relaxed">
                  O mais importante <strong className="text-white">não é o luxo do evento</strong> — é a{' '}
                  <strong className="text-gold-400">estrutura da lista, a oferta e a condução</strong>.
                  Um evento simples com lista quente e boa oferta bate um evento premium com lista fria.
                </p>
              </div>
            </div>
          </div>

          {/* Tier indicator */}
          <div className="glass rounded-2xl p-4">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-2xl">{suggestion.icon}</span>
              <div>
                <p className="font-bold text-white">{suggestion.label}</p>
                <p className={`text-sm font-medium ${suggestion.color}`}>
                  {tier === 'low' ? 'Até R$2.000' : tier === 'medium' ? 'R$2.001 – R$5.000' : 'Acima de R$5.000'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Suggestions */}
        <div>
          <div className={`glass rounded-2xl p-6 border-2 ${tierBorderColor[tier]} border-opacity-30 h-full`}>
            <h3 className="text-sm font-semibold text-blue-300 uppercase tracking-wider mb-5">
              📋 Sugestões para Esse Orçamento
            </h3>

            <ul className="space-y-3">
              {suggestion.items.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                    tier === 'low' ? 'bg-blue-500' :
                    tier === 'medium' ? 'bg-gold-500' : 'bg-emerald-500'
                  }`}>
                    <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-sm text-blue-200 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>

            {/* ROI projection */}
            <div className="mt-6 pt-4 border-t border-blue-900">
              <p className="text-xs text-blue-400 mb-1">ROI esperado com esse evento:</p>
              <p className="text-2xl font-bold text-emerald-400">
                {Math.round((state.faturamento || 30000) / budget)}x
              </p>
              <p className="text-xs text-blue-500 mt-1">
                Investindo R${formatCurrency(budget)} para faturar ~R${formatCurrency(state.faturamento || 30000)}
              </p>
            </div>
          </div>
        </div>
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
          Próximo: Checklist
          <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </button>
      </div>
    </div>
  );
}
