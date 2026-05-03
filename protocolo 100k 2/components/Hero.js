// components/Hero.js
export default function Hero({ onStart }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 relative overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: 'linear-gradient(rgba(251,191,36,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(251,191,36,0.3) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold-500 opacity-5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-blue-600 opacity-10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 text-center max-w-3xl mx-auto">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 text-gold-400 text-sm font-medium">
          <span className="w-2 h-2 bg-gold-400 rounded-full animate-pulse" />
          Planejador Estratégico para Dentistas
        </div>

        {/* Main headline */}
        <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-black leading-tight mb-6">
          Descubra quanto sua{' '}
          <span className="text-shimmer">clínica pode faturar</span>{' '}
          com um evento simples
        </h1>

        {/* Subheadline */}
        <p className="text-lg md:text-xl text-blue-200 opacity-80 mb-12 max-w-2xl mx-auto leading-relaxed">
          Simule seu funil, defina seu ticket médio e veja o potencial de
          faturamento do seu <strong className="text-gold-400">Protocolo 100K</strong> em poucos minutos.
        </p>

        {/* CTA */}
        <button
          onClick={onStart}
          className="group relative inline-flex items-center gap-3 px-10 py-5 rounded-2xl font-bold text-lg text-navy-950 overflow-hidden transition-all duration-300 hover:scale-105 glow-gold"
          style={{ background: 'linear-gradient(135deg, #f59e0b, #fbbf24, #d97706)' }}
        >
          <span className="relative z-10">Começar planejamento</span>
          <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform relative z-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
          <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity" />
        </button>

        {/* Stats row */}
        <div className="mt-16 grid grid-cols-3 gap-4 max-w-lg mx-auto">
          {[
            { label: 'Ticket médio', value: 'R$ 5–30K' },
            { label: 'Meta possível', value: 'R$ 100K' },
            { label: 'Em 1 evento', value: '1 dia' },
          ].map((stat) => (
            <div key={stat.label} className="glass rounded-xl p-4 text-center">
              <div className="text-gold-400 font-bold text-lg">{stat.value}</div>
              <div className="text-blue-200 text-xs mt-1 opacity-70">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <span className="text-xs text-blue-300">Role para ver mais</span>
        <div className="w-px h-8 bg-blue-300 animate-pulse" />
      </div>
    </div>
  );
}
