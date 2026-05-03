// components/Insights.js
import { calcInsights } from '../lib/calculations';

export default function Insights({ params }) {
  const insights = calcInsights(params);

  const typeStyles = {
    info: 'border-blue-500 bg-blue-500',
    growth: 'border-emerald-500 bg-emerald-500',
    warning: 'border-gold-400 bg-gold-400',
    success: 'border-emerald-400 bg-emerald-400',
  };

  return (
    <div className="glass rounded-2xl p-6">
      <h3 className="text-sm font-semibold text-blue-300 uppercase tracking-wider mb-5">
        💡 Insights Automáticos
      </h3>

      <div className="space-y-3">
        {insights.map((insight, i) => {
          const style = typeStyles[insight.type] || typeStyles.info;
          return (
            <div
              key={i}
              className={`flex gap-3 p-4 rounded-xl border border-opacity-20 bg-opacity-10 ${style}`}
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <span className="text-xl shrink-0 mt-0.5">{insight.icon}</span>
              <p className="text-sm text-blue-100 leading-relaxed">{insight.text}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
