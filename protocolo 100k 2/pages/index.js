// pages/index.js
import { useState, useEffect } from 'react';
import Head from 'next/head';
import Hero from '../components/Hero';
import StepNav from '../components/StepNav';
import Step1Funil from '../components/Step1Funil';
import Step2Orcamento from '../components/Step2Orcamento';
import Step3Checklist from '../components/Step3Checklist';
import Step4Resultado from '../components/Step4Resultado';
import { DEFAULT_STATE, calcFunnel } from '../lib/calculations';

const STORAGE_KEY = 'protocolo100k_data';

export default function Home() {
  const [state, setState] = useState(DEFAULT_STATE);
  const [started, setStarted] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [mounted, setMounted] = useState(false);

  // Load from localStorage
  useEffect(() => {
    setMounted(true);
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        setState(parsed);
        if (parsed.currentStep !== undefined) {
          setCurrentStep(parsed.currentStep);
          if (parsed.currentStep >= 0) setStarted(true);
        }
      }
    } catch (e) {
      console.error('Failed to load saved data', e);
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    if (!mounted) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...state, currentStep }));
    } catch (e) {}
  }, [state, currentStep, mounted]);

  // Keep faturamento in state for Step2
  useEffect(() => {
    const { agendados, presentes, vendas, faturamento } = calcFunnel({
      listSize: state.listSize,
      agendamentoRate: state.agendamentoRate,
      comparecimentoRate: state.comparecimentoRate,
      fechamentoRate: state.fechamentoRate,
      ticketMedio: state.ticketMedio,
    });
    setState((s) => ({ ...s, faturamento }));
  }, [state.listSize, state.agendamentoRate, state.comparecimentoRate, state.fechamentoRate, state.ticketMedio]);

  const handleStart = () => {
    setStarted(true);
    setCurrentStep(0);
  };

  const handleExportPDF = async () => {
    const { exportToPDF } = await import('../lib/exportPDF');
    exportToPDF(state);
  };

  const handleReset = () => {
    if (confirm('Resetar todos os dados?')) {
      setState(DEFAULT_STATE);
      setCurrentStep(0);
      setStarted(false);
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  return (
    <>
      <Head>
        <title>Planejador Protocolo 100K</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#040d1f" />
      </Head>

      {!started ? (
        <Hero onStart={handleStart} />
      ) : (
        <div className="min-h-screen" style={{ background: 'linear-gradient(180deg, #040d1f 0%, #071428 100%)' }}>
          {/* Top bar */}
          <div className="sticky top-0 z-50 border-b border-blue-900 border-opacity-60"
            style={{ background: 'rgba(4,13,31,0.95)', backdropFilter: 'blur(12px)' }}>
            <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-14">
              <button
                onClick={() => setStarted(false)}
                className="flex items-center gap-2 text-gold-400 font-bold text-sm hover:text-gold-300 transition-colors"
              >
                <span className="text-base">⚡</span>
                <span className="font-display">Protocolo 100K</span>
              </button>

              <StepNav currentStep={currentStep} onStepClick={(i) => i <= currentStep && setCurrentStep(i)} />

              <button
                onClick={handleReset}
                className="text-xs text-blue-600 hover:text-red-400 transition-colors hidden md:block"
              >
                Resetar
              </button>
            </div>
          </div>

          {/* Background decoration */}
          <div className="fixed inset-0 pointer-events-none overflow-hidden">
            <div className="absolute top-32 right-0 w-96 h-96 bg-gold-500 opacity-3 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-72 h-72 bg-blue-600 opacity-5 rounded-full blur-3xl" />
          </div>

          {/* Step content */}
          <div className="relative pt-6">
            {currentStep === 0 && (
              <Step1Funil
                state={state}
                setState={setState}
                onNext={() => setCurrentStep(1)}
              />
            )}
            {currentStep === 1 && (
              <Step2Orcamento
                state={state}
                setState={setState}
                onNext={() => setCurrentStep(2)}
                onBack={() => setCurrentStep(0)}
              />
            )}
            {currentStep === 2 && (
              <Step3Checklist
                state={state}
                setState={setState}
                onNext={() => setCurrentStep(3)}
                onBack={() => setCurrentStep(1)}
              />
            )}
            {currentStep === 3 && (
              <Step4Resultado
                state={state}
                setState={setState}
                onBack={() => setCurrentStep(2)}
                onExportPDF={handleExportPDF}
              />
            )}
          </div>

          {/* Mobile export button sticky */}
          {currentStep === 3 && (
            <div className="fixed bottom-4 right-4 md:hidden z-50">
              <button
                onClick={handleExportPDF}
                className="flex items-center gap-2 px-4 py-3 rounded-xl shadow-xl font-bold text-sm text-navy-950"
                style={{ background: 'linear-gradient(135deg, #f59e0b, #fbbf24)' }}
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                PDF
              </button>
            </div>
          )}
        </div>
      )}
    </>
  );
}
