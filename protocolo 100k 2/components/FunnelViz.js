// components/FunnelViz.js
import { formatCurrency } from '../lib/calculations';

export default function FunnelViz({ listSize, agendados, presentes, vendas, faturamento }) {
  const stages = [
    { label: 'Lista', value: listSize, color: '#3b82f6', pct: 100 },
    { label: 'Agendados', value: agendados, color: '#8b5cf6', pct: listSize > 0 ? (agendados / listSize) * 100 : 0 },
    { label: 'Presentes', value: presentes, color: '#f59e0b', pct: listSize > 0 ? (presentes / listSize) * 100 : 0 },
    { label: 'Vendas', value: vendas, color: '#10b981', pct: listSize > 0 ? (vendas / listSize) * 100 : 0 },
  ];

  return (
    <div className="glass rounded-2xl p-6">
      <h3 className="text-sm font-semibold text-blue-300 uppercase tracking-wider mb-6">Funil Visual</h3>

      <div className="space-y-3">
        {stages.map((stage, i) => (
          <div key={stage.label} className="relative">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-sm font-medium text-blue-200">{stage.label}</span>
              <div className="flex items-center gap-3">
                <span className="text-xs text-blue-400">{stage.pct.toFixed(0)}%</span>
                <span className="font-bold text-white" style={{ color: stage.color }}>
                  {stage.value.toLocaleString('pt-BR')}
                </span>
              </div>
            </div>
            <div className="h-3 bg-navy-800 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full funnel-bar transition-all duration-700"
                style={{
                  width: `${stage.pct}%`,
                  background: `linear-gradient(90deg, ${stage.color}88, ${stage.color})`,
                  boxShadow: `0 0 8px ${stage.color}55`,
                }}
              />
            </div>

            {i < stages.length - 1 && (
              <div className="flex items-center justify-center mt-2 mb-1">
                <svg className="w-4 h-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Flow summary */}
      <div className="mt-6 pt-4 border-t border-blue-900">
        <div className="flex items-center flex-wrap gap-1 text-xs text-center justify-center text-blue-300">
          {stages.map((s, i) => (
            <span key={s.label} className="flex items-center gap-1">
              <span className="font-bold" style={{ color: s.color }}>{s.value}</span>
              <span>{s.label.toLowerCase()}</span>
              {i < stages.length - 1 && <span className="text-blue-600 mx-1">→</span>}
            </span>
          ))}
          <span className="text-blue-600 mx-1">→</span>
          <span className="font-bold text-gold-400">R${formatCurrency(faturamento)}</span>
        </div>
      </div>
    </div>
  );
}
