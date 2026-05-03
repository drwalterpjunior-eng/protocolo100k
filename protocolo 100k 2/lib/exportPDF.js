// lib/exportPDF.js
/* eslint-disable */
import { calcFunnel, calcROI, formatCurrency, getBudgetTier, budgetSuggestions, checklistItems } from './calculations';

export async function exportToPDF(state) {
  const { jsPDF } = await import('jspdf');

  const {
    listSize, agendamentoRate, comparecimentoRate, fechamentoRate, ticketMedio, meta, budget,
    checklist = {},
    realListSize, realAgendados, realPresentes, realVendas, realTicket, realCusto,
  } = state;

  const { agendados, presentes, vendas, faturamento } = calcFunnel({
    listSize, agendamentoRate, comparecimentoRate, fechamentoRate, ticketMedio,
  });

  const realFaturamento = realVendas && realTicket ? Number(realVendas) * Number(realTicket) : null;
  const realLucro = realFaturamento && realCusto ? realFaturamento - Number(realCusto) : null;
  const roi = realFaturamento && realCusto ? calcROI({ faturamentoReal: realFaturamento, custoEvento: Number(realCusto) }) : null;

  const doc = new jsPDF({ orientation: 'p', unit: 'mm', format: 'a4' });
  const W = 210;
  const MARGIN = 15;
  let y = 20;

  // Colors
  const NAVY = [4, 13, 31];
  const GOLD = [245, 158, 11];
  const WHITE = [240, 244, 255];
  const BLUE_LIGHT = [100, 140, 200];
  const EMERALD = [16, 185, 129];
  const RED = [239, 68, 68];

  // Header
  doc.setFillColor(...NAVY);
  doc.rect(0, 0, W, 40, 'F');
  doc.setFillColor(...GOLD);
  doc.rect(0, 38, W, 2, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(...GOLD);
  doc.text('PLANEJADOR PROTOCOLO 100K', MARGIN, 18);

  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...BLUE_LIGHT);
  doc.text('Simulador Estratégico de Eventos para Clínicas Odontológicas', MARGIN, 27);
  doc.text(`Gerado em ${new Date().toLocaleDateString('pt-BR')}`, MARGIN, 34);

  y = 52;

  // Section helper
  const section = (title, icon = '') => {
    doc.setFillColor(13, 32, 72);
    doc.rect(MARGIN, y - 4, W - MARGIN * 2, 8, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(...GOLD);
    doc.text(`${icon} ${title}`.trim(), MARGIN + 3, y + 2);
    y += 10;
  };

  const row = (label, value, valueColor = WHITE) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(...BLUE_LIGHT);
    doc.text(label, MARGIN + 3, y);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...valueColor);
    doc.text(String(value), W - MARGIN - 3, y, { align: 'right' });
    y += 6;
  };

  const divider = () => {
    doc.setDrawColor(20, 45, 99);
    doc.line(MARGIN, y, W - MARGIN, y);
    y += 4;
  };

  // ── SECTION 1: Funil ──
  section('SIMULADOR DE FUNIL', '📊');

  row('Tamanho da lista', listSize);
  row('Taxa de agendamento', `${agendamentoRate}%`);
  row('Taxa de comparecimento', `${comparecimentoRate}%`);
  row('Taxa de fechamento', `${fechamentoRate}%`);
  divider();
  row('Agendados', agendados);
  row('Presentes', presentes);
  row('Vendas estimadas', vendas, EMERALD);
  y += 2;

  // Big revenue highlight
  doc.setFillColor(13, 32, 72);
  doc.roundedRect(MARGIN, y, W - MARGIN * 2, 20, 3, 3, 'F');
  doc.setDrawColor(...GOLD);
  doc.setLineWidth(0.5);
  doc.roundedRect(MARGIN, y, W - MARGIN * 2, 20, 3, 3, 'S');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...GOLD);
  doc.text('POTENCIAL DE FATURAMENTO', MARGIN + 5, y + 8);
  doc.setFontSize(16);
  doc.text(`R$ ${formatCurrency(faturamento)}`, W - MARGIN - 5, y + 12, { align: 'right' });
  doc.setFontSize(8);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...BLUE_LIGHT);
  doc.text(`Ticket médio: R$${formatCurrency(ticketMedio)} | Meta: R$${formatCurrency(meta)}`, MARGIN + 5, y + 17);
  y += 28;

  const status = faturamento >= meta ? 'ACIMA DA META ✓' : faturamento >= meta * 0.8 ? 'PRÓXIMO DA META ⚡' : 'ABAIXO DA META';
  const statusColor = faturamento >= meta ? EMERALD : faturamento >= meta * 0.8 ? GOLD : RED;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(...statusColor);
  doc.text(`Status: ${status}`, MARGIN + 3, y);
  y += 10;

  // ── SECTION 2: Orçamento ──
  const tier = getBudgetTier(budget);
  const suggestion = budgetSuggestions[tier];
  section('ORÇAMENTO DO EVENTO', '💸');
  row('Orçamento disponível', `R$${formatCurrency(budget)}`);
  row('Faixa do evento', suggestion.label);
  y += 2;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(...BLUE_LIGHT);
  doc.text('Sugestões:', MARGIN + 3, y);
  y += 5;

  suggestion.items.forEach((item) => {
    doc.setTextColor(...WHITE);
    doc.text(`• ${item}`, MARGIN + 6, y);
    y += 5;
    if (y > 270) { doc.addPage(); y = 20; }
  });

  y += 4;
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(8);
  doc.setTextColor(...GOLD);
  doc.text('"O mais importante não é o luxo do evento, é a estrutura da lista, oferta e condução."', MARGIN + 3, y, { maxWidth: W - MARGIN * 2 - 6 });
  y += 10;

  // ── SECTION 3: Checklist ──
  if (y > 230) { doc.addPage(); y = 20; }
  section('CHECKLIST DE EXECUÇÃO', '✓');

  ['antes', 'durante', 'depois'].forEach((phase) => {
    const phaseLabel = { antes: 'ANTES', durante: 'DURANTE', depois: 'DEPOIS' }[phase];
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(...BLUE_LIGHT);
    doc.text(phaseLabel, MARGIN + 3, y);
    y += 5;

    checklistItems[phase].forEach((item) => {
      const done = checklist[item.id];
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      const itemColor = done ? EMERALD : WHITE;
      doc.setTextColor(itemColor[0], itemColor[1], itemColor[2]);
      doc.text(`${done ? '☑' : '☐'} ${item.text}`, MARGIN + 6, y);
      y += 5;
      if (y > 270) { doc.addPage(); y = 20; }
    });
    y += 3;
  });

  // ── SECTION 4: Real results ──
  if (realVendas || realTicket) {
    if (y > 220) { doc.addPage(); y = 20; }
    section('RESULTADO REAL', '📈');

    if (realListSize) row('Lista real', realListSize);
    if (realAgendados) row('Agendados reais', realAgendados);
    if (realPresentes) row('Presentes reais', realPresentes);
    if (realVendas) row('Vendas reais', realVendas);
    if (realTicket) row('Ticket médio real', `R$${formatCurrency(Number(realTicket))}`);
    if (realCusto) row('Custo do evento', `R$${formatCurrency(Number(realCusto))}`);

    if (realFaturamento) {
      divider();
      row('Faturamento real', `R$${formatCurrency(realFaturamento)}`, EMERALD);
      if (realLucro !== null) row('Lucro estimado', `R$${formatCurrency(realLucro)}`, EMERALD);
      if (roi !== null) row('ROI do evento', `${roi.toFixed(0)}%`, GOLD);
    }
  }

  // Footer
  const pageCount = doc.internal.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFillColor(...NAVY);
    doc.rect(0, 285, W, 12, 'F');
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.setTextColor(...BLUE_LIGHT);
    doc.text('Planejador Protocolo 100K — Ferramenta estratégica para clínicas odontológicas', MARGIN, 291);
    doc.text(`Página ${i} de ${pageCount}`, W - MARGIN, 291, { align: 'right' });
  }

  doc.save('planejador-protocolo-100k.pdf');
}
