# Planejador Protocolo 100K

Ferramenta visual e estratégica para dentistas simularem eventos de vendas.

## 🚀 Deploy na Vercel

### Opção 1 — Deploy direto (recomendado)
1. Crie uma conta em [vercel.com](https://vercel.com)
2. Clique em "New Project" → "Import Git Repository"
3. Faça upload da pasta ou conecte ao GitHub
4. Clique em **Deploy** — zero configuração necessária

### Opção 2 — Via CLI
```bash
npm i -g vercel
cd protocolo100k
vercel
```

## 💻 Rodar localmente
```bash
npm install
npm run dev
# Acesse http://localhost:3000
```

## 📁 Estrutura de pastas
```
protocolo100k/
├── pages/
│   ├── _app.js          # App wrapper
│   ├── _document.js     # Head/fonts
│   └── index.js         # Página principal
├── components/
│   ├── Hero.js           # Landing page
│   ├── StepNav.js        # Navegação entre etapas
│   ├── Step1Funil.js     # Simulador de funil
│   ├── Step2Orcamento.js # Orçamento do evento
│   ├── Step3Checklist.js # Checklist de execução
│   ├── Step4Resultado.js # Resultado real
│   ├── RevenueCard.js    # Card de faturamento
│   ├── FunnelViz.js      # Funil visual
│   ├── Insights.js       # Insights automáticos
│   └── SliderField.js    # Input de slider
├── lib/
│   ├── calculations.js   # Toda lógica de cálculo
│   └── exportPDF.js      # Geração de PDF
├── styles/
│   └── globals.css       # Estilos globais
├── tailwind.config.js
├── next.config.js
└── package.json
```

## ✏️ Como editar

### Valores padrão (percentuais e ticket)
Edite o objeto `DEFAULT_STATE` em `lib/calculations.js`:
```js
export const DEFAULT_STATE = {
  listSize: 100,          // Lista inicial
  agendamentoRate: 50,    // % de agendamento
  comparecimentoRate: 42, // % de comparecimento
  fechamentoRate: 30,     // % de fechamento
  ticketMedio: 5000,      // Ticket médio em R$
  meta: 100000,           // Meta de faturamento
  budget: 2000,           // Orçamento padrão
  ...
};
```

### Textos e headlines
- **Landing page**: edite `components/Hero.js`
- **Títulos das etapas**: edite cada `StepX.js`

### Checklist
Edite o objeto `checklistItems` em `lib/calculations.js`.

### Sugestões de orçamento
Edite `budgetSuggestions` em `lib/calculations.js`.

### Insights automáticos
Edite a função `calcInsights` em `lib/calculations.js`.

### Cores e visual
Edite `styles/globals.css` e `tailwind.config.js`.

## 🔧 Próximos passos para escalar
- Adicionar autenticação (NextAuth.js)
- Salvar no banco de dados (Supabase/PlanetScale)
- Dashboard multi-eventos
- Comparar histórico de eventos
- Integração com WhatsApp para convites
