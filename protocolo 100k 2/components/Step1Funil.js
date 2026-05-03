// components/Step1Funil.js
import { calcFunnel, formatCurrency } from '../lib/calculations';
import SliderField from './SliderField';
import FunnelViz from './FunnelViz';
import RevenueCard from './RevenueCard';
import Insights from './Insights';

export default function Step1Funil({ state, setState, onNext }) {
  const { listSize, agendamentoRate, comparecimentoRate, fechamentoRate, ticketMedio, meta } = state;

  const { agendados, presentes, vendas, faturamento } = calcFunnel({
    listSize, agendamentoRate, comparecimentoRate, fechamentoRate, ticketMedio,
  });

  const set = (key) => (val) => setState((s) => ({ ...s, [key]: val }));

  return (
    <div className="max-w-6xl mx-auto px-4 pb-12">
      <div className="text-center mb-10">
        <h2 className="font-display text-3xl md:text-4xl font-black text-white mb-3">
          Simulador de Funil
        </h2>
        <p className="text-blue-300 opacity-80">Ajuste os parâmetros e veja o resultado em tempo real</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Left: inputs */}
        <div className="space-y-6">
          {/* Funil inputs */}
          <div className="glass rounded-2xl p-6 space-y-6">
            <h3 className="text-sm font-semibold text-blue-300 uppercase tracking-wider">
              📊 Parâmetros do Funil
            </h3>

            <SliderField
              label="Quantidade de pessoas na lista"
              value={listSize}
              min={10}
              max={500}
              step={5}
              onChange={set('listSize')}
            />

            <SliderField
              label="Taxa de agendamento"
              value={agendamentoRate}
              min={5}
              max={100}
              suffix="%"
              onChange={set('agendamentoRate')}
              hint="Quantos % da lista você consegue agendar?"
            />

            <SliderField
              label="Taxa de comparecimento"
              value={comparecimentoRate}
              min={5}
              max={100}
              suffix="%"
              onChange={set('comparecimentoRate')}
              hint="Dos agendados, quantos % comparecem de fato?"
            />

            <SliderField
              label="Taxa de fechamento"
              value={fechamentoRate}
              min={5}
              max={100}
              suffix="%"
              onChange={set('fechamentoRate')}
              hint="Dos presentes, quantos % fecham o tratamento?"
            />
          </div>

          {/* Ticket médio */}
          <div className="glass rounded-2xl p-6">
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-sm font-semibold text-blue-300 uppercase tracking-wider">
                💎 Ticket Médio
              </h3>
              <div className="glass-light rounded-lg px-2 py-1">
                <span className="text-xs text-blue-400">Por paciente</span>
              </div>
            </div>

            <p className="text-xs text-blue-400 mb-4 p-3 rounded-lg bg-blue-900 bg-opacity-30 border border-blue-800">
              💡 <strong className="text-blue-300">Ticket médio</strong> é o valor médio que cada paciente paga pelo tratamento. Ex: lentes, implante, protocolo.
            </p>

            <SliderField
              label="Ticket Médio"
              value={ticketMedio}
              min={1000}
              max={30000}
              step={500}
              prefix="R$"
              onChange={set('ticketMedio')}
            />

            <div className="grid grid-cols-3 gap-2 mt-4">
              {[3000, 5000, 8000, 10000, 15000, 20000].map((v) => (
                <button
                  key={v}
                  onClick={() => set('ticketMedio')(v)}
                  className={`py-2 px-3 rounded-lg text-xs font-semibold transition-all ${
                    ticketMedio === v
                      ? 'bg-gold-500 text-navy-950'
                      : 'glass-light text-blue-300 hover:text-gold-400 hover:border-gold-500'
                  }`}
                >
                  R${(v / 1000).toFixed(0)}K
                </button>
              ))}
            </div>
          </div>

          {/* Meta */}
          <div className="glass rounded-2xl p-6">
            <h3 className="text-sm font-semibold text-blue-300 uppercase tracking-wider mb-4">
              🎯 Meta de Faturamento
            </h3>

            <SliderField
              label="Meta desejada"
              value={meta}
              min={10000}
              max={500000}
              step={5000}
              prefix="R$"
              onChange={set('meta')}
            />

            <div className="grid grid-cols-4 gap-2 mt-4">
              {[50000, 100000, 150000, 200000].map((v) => (
                <button
                  key={v}
                  onClick={() => set('meta')(v)}
                  className={`py-2 px-2 rounded-lg text-xs font-semibold transition-all ${
                    meta === v
                      ? 'bg-emerald-500 text-white'
                      : 'glass-light text-blue-300 hover:text-emerald-400'
                  }`}
                >
                  R${v / 1000}K
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right: results */}
        <div className="space-y-6">
          <RevenueCard
            faturamento={faturamento}
            ticketMedio={ticketMedio}
            meta={meta}
            vendas={vendas}
          />

          <FunnelViz
            listSize={listSize}
            agendados={agendados}
            presentes={presentes}
            vendas={vendas}
            faturamento={faturamento}
          />

          <Insights params={{ listSize, agendamentoRate, comparecimentoRate, fechamentoRate, ticketMedio, meta }} />
        </div>
      </div>

      <div className="mt-10 flex justify-end">
        <button
          onClick={onNext}
          className="group flex items-center gap-3 px-8 py-4 rounded-xl font-bold text-navy-950 transition-all hover:scale-105"
          style={{ background: 'linear-gradient(135deg, #f59e0b, #fbbf24)' }}
        >
          Próximo: Orçamento do Evento
          <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </button>
      </div>
    </div>
  );
}
