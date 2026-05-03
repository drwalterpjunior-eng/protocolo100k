// components/Step4Resultado.js
import { calcFunnel, calcROI, formatCurrency } from '../lib/calculations';

function RealInput({ label, value, onChange, prefix = '', placeholder = '' }) {
  return (
    <div>
      <label className="block text-xs font-medium text-blue-300 mb-1.5">{label}</label>
      <div className="relative">
        {prefix && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-400 text-sm">{prefix}</span>
        )}
        <input
          type="number"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`w-full ${prefix ? 'pl-8' : ''}`}
          min="0"
        />
      </div>
    </div>
  );
}

function CompareRow({ label, previsto, real, format = (v) => v }) {
  const hasReal = real !== '' && real !== null && real !== undefined && !isNaN(Number(real));
  const diff = hasReal ? Number(real) - previsto : null;
  const isPositive = diff >= 0;

  return (
    <div className="grid grid-cols-3 gap-3 py-3 border-b border-blue-900 border-opacity-50 last:border-0">
      <span className="text-sm text-blue-300">{label}</span>
      <span className="text-sm font-bold text-center text-white">{format(previsto)}</span>
      <div className="text-center">
        {hasReal ? (
          <div className="space-y-0.5">
            <span className={`text-sm font-bold block ${isPositive ? 'text-emerald-400' : 'text-red-400'}`}>
              {format(Number(real))}
            </span>
            <span className={`text-xs ${isPositive ? 'text-emerald-500' : 'text-red-500'}`}>
              {isPositive ? '+' : ''}{format(diff)}
            </span>
          </div>
        ) : (
          <span className="text-blue-600 text-sm">—</span>
        )}
      </div>
    </div>
  );
}

export default function Step4Resultado({ state, setState, onBack, onExportPDF }) {
  const {
    listSize, agendamentoRate, comparecimentoRate, fechamentoRate, ticketMedio,
    realListSize, realAgendados, realPresentes, realVendas, realTicket, realCusto,
  } = state;

  const { agendados, presentes, vendas, faturamento } = calcFunnel({
    listSize, agendamentoRate, comparecimentoRate, fechamentoRate, ticketMedio,
  });

  const realFaturamento = realVendas && realTicket ? Number(realVendas) * Number(realTicket) : null;
  const realLucro = realFaturamento && realCusto ? realFaturamento - Number(realCusto) : null;
  const roi = realFaturamento && realCusto ? calcROI({ faturamentoReal: realFaturamento, custoEvento: Number(realCusto) }) : null;

  const set = (key) => (val) => setState((s) => ({ ...s, [key]: val }));

  const hasAnyReal = realListSize || realAgendados || realPresentes || realVendas || realTicket;

  return (
    <div className="max-w-4xl mx-auto px-4 pb-12">
      <div className="text-center mb-8">
        <h2 className="font-display text-3xl md:text-4xl font-black text-white mb-3">
          Resultado Real
        </h2>
        <p className="text-blue-300 opacity-80">Preencha após o evento para comparar previsto vs realizado</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        {/* Real inputs */}
        <div className="glass rounded-2xl p-6">
          <h3 className="text-sm font-semibold text-blue-300 uppercase tracking-wider mb-5">
            📝 Dados Reais do Evento
          </h3>

          <div className="space-y-4">
            <RealInput label="Lista real (pessoas contatadas)" value={realListSize} onChange={set('realListSize')} placeholder={listSize.toString()} />
            <RealInput label="Agendados reais" value={realAgendados} onChange={set('realAgendados')} placeholder={agendados.toString()} />
            <RealInput label="Presentes reais" value={realPresentes} onChange={set('realPresentes')} placeholder={presentes.toString()} />
            <RealInput label="Vendas reais" value={realVendas} onChange={set('realVendas')} placeholder={vendas.toString()} />
            <RealInput label="Ticket médio real" value={realTicket} onChange={set('realTicket')} prefix="R$" placeholder={ticketMedio.toString()} />
            <RealInput label="Custo do evento" value={realCusto} onChange={set('realCusto')} prefix="R$" placeholder={state.budget.toString()} />
          </div>
        </div>

        {/* Results */}
        <div className="space-y-4">
          {/* ROI card */}
          {realFaturamento && (
            <div className="rounded-2xl p-5 text-center"
              style={{ background: 'linear-gradient(135deg, rgba(16,185,129,0.15), rgba(7,20,40,0.9))', border: '1px solid rgba(16,185,129,0.3)' }}>
              <p className="text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-2">Faturamento Real</p>
              <p className="font-display text-4xl font-black text-emerald-400 mb-1">
                R${formatCurrency(realFaturamento)}
              </p>
              {realLucro && (
                <p className="text-sm text-emerald-300">Lucro estimado: R${formatCurrency(realLucro)}</p>
              )}
              {roi !== null && (
                <div className="mt-3 pt-3 border-t border-emerald-800">
                  <p className="text-3xl font-bold text-gold-400">{roi.toFixed(0)}% ROI</p>
                  <p className="text-xs text-emerald-500 mt-1">Retorno sobre o investimento</p>
                </div>
              )}
            </div>
          )}

          {!realFaturamento && (
            <div className="glass rounded-2xl p-6 flex flex-col items-center justify-center text-center min-h-40">
              <span className="text-4xl mb-3">📊</span>
              <p className="text-blue-400 text-sm">Preencha os dados reais para ver os resultados e o ROI do evento.</p>
            </div>
          )}

          {/* Comparison */}
          {hasAnyReal && (
            <div className="glass rounded-2xl p-5">
              <h3 className="text-sm font-semibold text-blue-300 uppercase tracking-wider mb-4">
                Previsto vs Real
              </h3>
              <div className="grid grid-cols-3 gap-3 mb-2">
                <span className="text-xs text-blue-500" />
                <span className="text-xs font-semibold text-center text-blue-400">Previsto</span>
                <span className="text-xs font-semibold text-center text-gold-400">Real</span>
              </div>
              <CompareRow label="Lista" previsto={listSize} real={realListSize} format={(v) => v.toLocaleString('pt-BR')} />
              <CompareRow label="Agendados" previsto={agendados} real={realAgendados} format={(v) => v.toLocaleString('pt-BR')} />
              <CompareRow label="Presentes" previsto={presentes} real={realPresentes} format={(v) => v.toLocaleString('pt-BR')} />
              <CompareRow label="Vendas" previsto={vendas} real={realVendas} format={(v) => v.toLocaleString('pt-BR')} />
              <CompareRow label="Faturamento" previsto={faturamento} real={realFaturamento} format={(v) => `R$${formatCurrency(v)}`} />
            </div>
          )}
        </div>
      </div>

      {/* Export */}
      <div className="glass rounded-2xl p-6 text-center">
        <p className="text-sm text-blue-300 mb-4">
          Seu planejamento está completo! Exporte para salvar ou compartilhar.
        </p>
        <button
          onClick={onExportPDF}
          className="group inline-flex items-center gap-3 px-8 py-4 rounded-xl font-bold text-navy-950 transition-all hover:scale-105 glow-gold"
          style={{ background: 'linear-gradient(135deg, #f59e0b, #fbbf24, #d97706)' }}
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          Baixar Planejamento em PDF
        </button>
      </div>

      <div className="mt-6 flex justify-start">
        <button onClick={onBack} className="flex items-center gap-2 px-6 py-3 rounded-xl glass-light text-blue-300 hover:text-white transition-all">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
          </svg>
          Voltar
        </button>
      </div>
    </div>
  );
}
