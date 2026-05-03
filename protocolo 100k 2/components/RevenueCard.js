// components/RevenueCard.js
import { useEffect, useState } from 'react';
import { formatCurrency, getMetaStatus } from '../lib/calculations';

function useCountUp(target, duration = 800) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    let startTime = null;
    const startValue = 0;

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrent(Math.round(startValue + (target - startValue) * eased));
      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  }, [target, duration]);

  return current;
}

export default function RevenueCard({ faturamento, ticketMedio, meta, vendas }) {
  const animatedValue = useCountUp(faturamento);
  const status = getMetaStatus(faturamento, meta);

  const statusConfig = {
    above: { label: 'Acima da Meta! 🎉', color: 'text-emerald-400', bg: 'bg-emerald-500', border: 'border-emerald-500' },
    near: { label: 'Próximo da Meta ⚡', color: 'text-gold-400', bg: 'bg-gold-500', border: 'border-gold-500' },
    below: { label: 'Abaixo da Meta', color: 'text-red-400', bg: 'bg-red-500', border: 'border-red-500' },
  };

  const cfg = statusConfig[status];
  const progressPct = Math.min((faturamento / meta) * 100, 100);

  return (
    <div className="relative rounded-2xl overflow-hidden glow-gold" style={{
      background: 'linear-gradient(135deg, #0d2048, #071428)',
      border: '1px solid rgba(251,191,36,0.3)',
    }}>
      {/* Top accent */}
      <div className="h-1 w-full" style={{ background: 'linear-gradient(90deg, #f59e0b, #fbbf24, #d97706)' }} />

      <div className="p-6 md:p-8">
        <div className="text-center mb-6">
          <p className="text-sm font-semibold text-gold-400 uppercase tracking-widest mb-3">
            Potencial de Faturamento do Seu Evento
          </p>

          <div className="font-display text-5xl md:text-7xl font-black text-shimmer mb-2">
            R${formatCurrency(animatedValue)}
          </div>

          <p className="text-blue-300 text-sm opacity-80">
            Baseado no seu ticket médio de <strong className="text-gold-400">R${formatCurrency(ticketMedio)}</strong> e nas taxas do funil
          </p>
        </div>

        {/* Meta progress */}
        <div className="mb-6">
          <div className="flex justify-between text-xs mb-2">
            <span className="text-blue-400">Progresso até a meta</span>
            <span className={cfg.color + ' font-bold'}>{progressPct.toFixed(0)}%</span>
          </div>
          <div className="h-2.5 bg-navy-800 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-1000 ${cfg.bg}`}
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <div className="flex justify-between text-xs mt-1.5">
            <span className="text-blue-600">R$0</span>
            <span className="text-blue-400">Meta: R${formatCurrency(meta)}</span>
          </div>
        </div>

        {/* Status badge */}
        <div className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl border ${cfg.border} border-opacity-30 bg-opacity-10 ${cfg.bg}`}>
          <span className={`font-bold text-sm ${cfg.color}`}>{cfg.label}</span>
        </div>

        {/* Mini stats */}
        <div className="grid grid-cols-3 gap-3 mt-6">
          {[
            { label: 'Vendas', value: vendas, suffix: '' },
            { label: 'Ticket Médio', value: `R$${formatCurrency(ticketMedio)}`, suffix: '' },
            { label: 'Meta', value: `R$${formatCurrency(meta)}`, suffix: '' },
          ].map((s) => (
            <div key={s.label} className="glass-light rounded-xl p-3 text-center">
              <div className="font-bold text-white text-sm">{s.value}</div>
              <div className="text-blue-400 text-xs mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
