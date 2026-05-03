// components/SliderField.js
export default function SliderField({ label, value, min, max, step = 1, onChange, suffix = '', prefix = '', hint }) {
  const pct = ((value - min) / (max - min)) * 100;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-blue-200">{label}</label>
        <div className="flex items-center gap-1 px-3 py-1 rounded-lg glass-light">
          <span className="text-gold-400 font-bold text-sm">{prefix}{typeof value === 'number' ? value.toLocaleString('pt-BR') : value}{suffix}</span>
        </div>
      </div>

      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full"
        style={{
          background: `linear-gradient(to right, #f59e0b ${pct}%, #142d63 ${pct}%)`,
        }}
      />

      <div className="flex justify-between text-xs text-blue-600">
        <span>{prefix}{min.toLocaleString('pt-BR')}{suffix}</span>
        <span>{prefix}{max.toLocaleString('pt-BR')}{suffix}</span>
      </div>

      {hint && (
        <p className="text-xs text-blue-400 opacity-70 italic">{hint}</p>
      )}
    </div>
  );
}
