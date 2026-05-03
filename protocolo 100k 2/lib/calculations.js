// lib/calculations.js — Core calculation logic

export function calcFunnel({ listSize, agendamentoRate, comparecimentoRate, fechamentoRate, ticketMedio }) {
  const agendados = Math.round(listSize * (agendamentoRate / 100));
  const presentes = Math.round(agendados * (comparecimentoRate / 100));
  const vendas = Math.round(presentes * (fechamentoRate / 100));
  const faturamento = vendas * ticketMedio;

  return { agendados, presentes, vendas, faturamento };
}

export function calcInsights({ listSize, agendamentoRate, comparecimentoRate, fechamentoRate, ticketMedio, meta }) {
  const current = calcFunnel({ listSize, agendamentoRate, comparecimentoRate, fechamentoRate, ticketMedio });
  const insights = [];

  // How many sales needed to hit meta
  const vendasParaMeta = Math.ceil(meta / ticketMedio);
  insights.push({
    icon: '🎯',
    text: `Para bater R$${formatCurrency(meta)}, você precisa de ${vendasParaMeta} vendas com esse ticket médio.`,
    type: 'info',
  });

  // If increase fechamento by 10%
  const newFechamento = Math.min(fechamentoRate + 10, 100);
  const withMoreFechamento = calcFunnel({ listSize, agendamentoRate, comparecimentoRate, fechamentoRate: newFechamento, ticketMedio });
  const diffFechamento = withMoreFechamento.faturamento - current.faturamento;
  if (diffFechamento > 0) {
    insights.push({
      icon: '📈',
      text: `Se aumentar a taxa de fechamento em 10%, o faturamento sobe para R$${formatCurrency(withMoreFechamento.faturamento)} (+R$${formatCurrency(diffFechamento)}).`,
      type: 'growth',
    });
  }

  // If list grows by 50%
  const biggerList = Math.round(listSize * 1.5);
  const withBiggerList = calcFunnel({ listSize: biggerList, agendamentoRate, comparecimentoRate, fechamentoRate, ticketMedio });
  insights.push({
    icon: '👥',
    text: `Com uma lista de ${biggerList} pessoas, o potencial sobe para R$${formatCurrency(withBiggerList.faturamento)}.`,
    type: 'growth',
  });

  // Ticket increase
  const higherTicket = ticketMedio * 1.2;
  const withHigherTicket = calcFunnel({ listSize, agendamentoRate, comparecimentoRate, fechamentoRate, ticketMedio: higherTicket });
  insights.push({
    icon: '💰',
    text: `Aumentando o ticket médio para R$${formatCurrency(higherTicket)}, o faturamento vai para R$${formatCurrency(withHigherTicket.faturamento)}.`,
    type: 'growth',
  });

  // Meta gap
  const gap = meta - current.faturamento;
  if (gap > 0) {
    const extraVendas = Math.ceil(gap / ticketMedio);
    insights.push({
      icon: '⚡',
      text: `Você está R$${formatCurrency(gap)} abaixo da meta. Precisa de mais ${extraVendas} venda${extraVendas > 1 ? 's' : ''} para chegar lá.`,
      type: 'warning',
    });
  } else {
    insights.push({
      icon: '🏆',
      text: `Parabéns! Sua simulação já supera a meta em R$${formatCurrency(Math.abs(gap))}.`,
      type: 'success',
    });
  }

  return insights;
}

export function calcROI({ faturamentoReal, custoEvento }) {
  if (custoEvento === 0) return 0;
  return ((faturamentoReal - custoEvento) / custoEvento) * 100;
}

export function formatCurrency(value) {
  return new Intl.NumberFormat('pt-BR', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatCurrencyFull(value) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

export function getMetaStatus(faturamento, meta) {
  const ratio = faturamento / meta;
  if (ratio >= 1) return 'above';
  if (ratio >= 0.8) return 'near';
  return 'below';
}

export function getBudgetTier(budget) {
  if (budget <= 2000) return 'low';
  if (budget <= 5000) return 'medium';
  return 'high';
}

export const budgetSuggestions = {
  low: {
    label: 'Evento Simples & Eficiente',
    color: 'text-blue-300',
    icon: '☕',
    items: [
      'Café e agua para os pacientes',
      'Impressão simples da lista de presença',
      'Apresentação no notebook ou TV da sala',
      'Cadeiras organizadas em semicírculo',
      'Folder impresso com a proposta',
      'Foco total em conversão e script de vendas',
    ],
  },
  medium: {
    label: 'Evento Estruturado',
    color: 'text-gold-400',
    icon: '🥐',
    items: [
      'Coffee break organizado (pão de queijo, mini sanduíches, sucos)',
      'Materiais impressos profissionais (proposta, folder, contrato)',
      'Recepção com equipe bem treinada',
      'Apresentação em slides com casos reais',
      'Música ambiente leve',
      'Formulário de interesse digital',
      'Brindes simples (caneta, pasta)',
    ],
  },
  high: {
    label: 'Evento Premium',
    color: 'text-emerald-400',
    icon: '✨',
    items: [
      'Decoração temática e ambiente premium',
      'Coffee break sofisticado com garçons',
      'Kit boas-vindas personalizado (brinde + carta)',
      'Fotógrafo/filmagem para conteúdo de marketing',
      'Apresentação com projetor ou TV 65"',
      'Consultoria individual ao fim do evento',
      'Contrato e proposta premium impressa',
      'Experiência diferenciada do início ao fim',
    ],
  },
};

export const checklistItems = {
  antes: [
    { id: 'a1', text: 'Definir data e horário do evento' },
    { id: 'a2', text: 'Montar e higienizar a lista de pacientes' },
    { id: 'a3', text: 'Criar mensagem de convite personalizada' },
    { id: 'a4', text: 'Fazer primeiro contato (WhatsApp ou ligação)' },
    { id: 'a5', text: 'Confirmar agendamentos 48h antes' },
    { id: 'a6', text: 'Reconfirmar no dia anterior ao evento' },
    { id: 'a7', text: 'Preparar proposta e materiais de vendas' },
    { id: 'a8', text: 'Treinar equipe para recepção e condução' },
    { id: 'a9', text: 'Montar estrutura física do local' },
    { id: 'a10', text: 'Preparar condições especiais do evento' },
  ],
  durante: [
    { id: 'd1', text: 'Recepcionar pacientes pelo nome' },
    { id: 'd2', text: 'Registrar presença de todos os pacientes' },
    { id: 'd3', text: 'Iniciar no horário combinado' },
    { id: 'd4', text: 'Apresentar os benefícios do tratamento' },
    { id: 'd5', text: 'Mostrar casos reais e depoimentos' },
    { id: 'd6', text: 'Criar senso de urgência com oferta limitada' },
    { id: 'd7', text: 'Fazer atendimento individual para fechar' },
    { id: 'd8', text: 'Coletar dados de quem não fechou no dia' },
    { id: 'd9', text: 'Tirar fotos para conteúdo (com autorização)' },
  ],
  depois: [
    { id: 'p1', text: 'Enviar follow-up para quem não fechou' },
    { id: 'p2', text: 'Agendar consulta de planejamento com fechados' },
    { id: 'p3', text: 'Registrar todos os resultados no planejador' },
    { id: 'p4', text: 'Analisar o que funcionou e o que melhorar' },
    { id: 'p5', text: 'Publicar conteúdo do evento nas redes sociais' },
    { id: 'p6', text: 'Planejar próximo evento com base nos resultados' },
  ],
};

export const DEFAULT_STATE = {
  // Etapa 1 - Funil
  listSize: 100,
  agendamentoRate: 50,
  comparecimentoRate: 42,
  fechamentoRate: 30,
  ticketMedio: 5000,
  meta: 100000,

  // Etapa 2 - Orçamento
  budget: 2000,

  // Etapa 3 - Checklist
  checklist: {},

  // Etapa 4 - Resultado real
  realListSize: '',
  realAgendados: '',
  realPresentes: '',
  realVendas: '',
  realTicket: '',
  realCusto: '',

  // Nav
  currentStep: 0,
};
