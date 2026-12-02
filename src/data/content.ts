export interface Proposal {
  id: string;
  index: string;
  title: string;
  thesis: string;
  body: string;
  metrics: Array<{ label: string; value: string; note?: string }>;
  guardrail: string;
}

export const PROPOSALS: Proposal[] = [
  {
    id: 'blueprint',
    index: '01',
    title: 'Blueprint Factory',
    thesis: 'O 40º deploy custa um quarto do primeiro.',
    body:
      'Os seis processos do site já são cerca de 80% iguais entre clientes. Um blueprint parametrizado reúne contrato de dados, política de confiança, pontos de aprovação, testes de conformidade e checklist de integração. O FDE deixa de escrever o esqueleto e passa o tempo na regra do cliente, na exceção e na integração com o SAP da vez.',
    metrics: [
      { label: 'horas por deploy', value: '240h → 85h', note: 'redução de 65%' },
      { label: 'custo por deploy', value: 'R$ 41k → R$ 14k', note: 'R$ 171/h carregado' },
      { label: 'TTV', value: '30–45 → 5–8 dias', note: 'argumento comercial' },
      { label: 'investimento', value: 'R$ 132k', note: '8 semanas + tooling' },
    ],
    guardrail: 'Blueprint só nasce de deploy real e precisa de 3 reusos em 90 dias. Sem reuso, é deletado.',
  },
  {
    id: 'auditoria',
    index: '02',
    title: 'Modo Auditoria',
    thesis: 'Vender confiança, não automação.',
    body:
      'Um harness que roda antes do go-live e todo mês depois: replay dos 12 meses históricos do cliente contra o agente, suíte de falhas específicas de finanças, limiares por tipo de decisão e relatório mensal de confiabilidade com trilha até o documento. Uma saída é interna — regressão no CI, bloqueio de deploy. A outra é do cliente: o Relatório de Confiabilidade e Economia que o CFO leva ao conselho e ao auditor.',
    metrics: [
      { label: 'add-on', value: 'R$ 6k/mês', note: 'por conta enterprise' },
      { label: 'ARR com 15 contas', value: 'R$ 1,08M', note: 'a 85% de margem' },
      { label: 'retrabalho', value: '20% → 5%', note: 'R$ 25k por incidente' },
      { label: 'investimento', value: 'R$ 180k', note: 'harness + suítes' },
    ],
    guardrail: 'Se a taxa de exceção não cair 30% em 60 dias nas contas piloto, o limiar está mal calibrado.',
  },
  {
    id: 'flywheel',
    index: '03',
    title: 'Flywheel de Builders',
    thesis: 'Transformar o FDE em multiplicador.',
    body:
      'A vaga diz que o FDE desenvolve Builders, então isso precisa de sistema: rampa graduada de seis semanas em shadow → pair → own, com entrega em produção em cada degrau; agente interno de contexto sobre blueprints, pós-mortems e decisões de arquitetura; rubrica de review e marketplace de componentes para que o padrão de qualidade seja explícito.',
    metrics: [
      { label: 'rampa', value: '90 → 35 dias', note: '55 dias evitados' },
      { label: 'economia por Builder', value: 'R$ 38,5k', note: 'R$ 700/dia carregado' },
      { label: 'realizado com 24 contratações', value: 'R$ 550k', note: '60% de realização' },
      { label: 'investimento', value: 'R$ 70k', note: 'currículo + agente' },
    ],
    guardrail: 'Se a rampa média não cair abaixo de 50 dias em duas coortes, o currículo ensina ferramenta e não julgamento.',
  },
];

export const DIAGNOSTIC = {
  headline: 'A Barte venceu a prova técnica. Agora é limitada pela entrega.',
  facts: [
    { value: '14', label: 'vagas abertas, 7 em tecnologia e AI Services' },
    { value: '14%', label: 'dos CFOs confiam em IA de ponta a ponta, no benchmark citado' },
    { value: '240h', label: 'de squad por processo novo, com preço que não acompanha' },
  ],
  cases: [
    { name: 'Buser', result: '30h → segundos', detail: '94,8% automático · 99,3% de acurácia' },
    { name: 'Sallve', result: '20 → 5 dias', detail: 'fechamento em 2 meses' },
    { name: 'Comp', result: 'R$ 970 mil', detail: 'de inadimplência encontrada' },
  ],
  bottlenecks: [
    {
      title: 'Custo linear, receita por resultado',
      text: 'Cada processo novo consome 200–250h de squad. O preço não sobe na mesma proporção, porque o resultado entregue é o mesmo.',
    },
    {
      title: 'TTV como argumento comercial',
      text: 'De 2 a 8 semanas separam a Barte de um concorrente que entrega em 5 dias. Em venda enterprise, prazo é argumento antes de ser métrica.',
    },
    {
      title: 'A confiança é o gargalo',
      text: '96% dos CFOs querem IA rodando o braço e 14% confiam de ponta a ponta. A prova é feita à mão, por case, e não escala.',
    },
    {
      title: 'O FDE vira gargalo de si mesmo',
      text: 'Sem componente reutilizável, cada FDE resolve o mesmo problema pela quinta vez com outro nome, e o conhecimento morre no projeto.',
    },
  ],
};

export const PLAN = [
  {
    window: '01–15',
    title: 'Baseline sem maquiagem',
    text: 'Sombra em 2 deploys ao vivo. Instrumentar o CAPP com o custo real de squad, retrabalho e infra. Escolher os 2 processos de maior volume para o primeiro blueprint.',
  },
  {
    window: '16–45',
    title: 'Primeiros blueprints em produção',
    text: 'Blueprints 1 e 2 rodando em 2 clientes reais. Primeira suíte de eval em replay no processo mais crítico. Publicar a rubrica de review.',
  },
  {
    window: '46–75',
    title: 'Primeira coorte e primeiro relatório',
    text: 'Coorte de 4 Builders. Primeiro Relatório de Confiabilidade entregue a um CFO. Medir o CAPP de novo, com a mesma régua do dia 1.',
  },
  {
    window: '76–90',
    title: 'Go/no-go com números',
    text: 'Decisão com os números na mesa. Se o CAPP não caiu 25%, o desenho está errado — muda-se o desenho, não a meta.',
  },
];

export interface FaqItem {
  q: string;
  a: string;
}

export interface FaqGroup {
  id: string;
  label: string;
  items: FaqItem[];
}

export const FAQ: FaqGroup[] = [
  {
    id: 'blueprint',
    label: 'Contra a 01 · Blueprint Factory',
    items: [
      {
        q: 'Blueprint engessa e o cliente é sempre diferente.',
        a: 'O blueprint cobre o esqueleto, não a regra. O que sobra é justamente o que o cliente paga caro. E blueprint sem 3 reusos morre em 90 dias.',
      },
      {
        q: 'Isso comoditiza a entrega e derruba o preço.',
        a: 'Derruba o preço do esqueleto e sobe o do julgamento. Fee fixo na porta, outcome no expansion — a tese de preço continua de pé.',
      },
      {
        q: 'Vira um time de plataforma e a gente perde o contato com o cliente.',
        a: 'Blueprint só nasce de deploy real e é mantido por quem está no cliente. Plataforma é função, não sala.',
      },
      {
        q: 'Não temos braço para construir 6 blueprints agora.',
        a: 'Dois, não seis. Os de maior volume. O resto entra por reuso, não por projeto.',
      },
      {
        q: 'O cliente sente que recebeu algo pronto de prateleira.',
        a: 'Sente o contrário: recebe em 7 dias o que o concorrente promete em 45. E a parte específica dele é que fica no palco.',
      },
    ],
  },
  {
    id: 'auditoria',
    label: 'Contra a 02 · Modo Auditoria',
    items: [
      {
        q: 'Eval é overhead de engenharia, não produto.',
        a: 'É produto quando o comprador tem 14% de confiança. O relatório é o artefato comercial, não o dashboard.',
      },
      {
        q: 'O cliente não paga por relatório.',
        a: 'Não paga por relatório, paga por seguro. R$ 6k/mês contra o risco de um pagamento duplicado de R$ 200k é fácil de assinar.',
      },
      {
        q: 'Avaliação dá falso positivo e trava deploy.',
        a: 'Limiar por tipo de decisão, não global. Bloqueia pagamento e provisionamento; sinaliza classificação. E falso positivo é medido, não tolerado.',
      },
      {
        q: 'Quem garante que o eval está certo?',
        a: 'O gabarito é a conciliação manual do próprio cliente nos 12 meses de replay. A régua é dele, não nossa.',
      },
      {
        q: 'Isso não atrasa o go-live?',
        a: 'Atrasa 3 dias e evita os 20% de deploys com retrabalho a R$ 25k. O TTV líquido cai.',
      },
    ],
  },
  {
    id: 'flywheel',
    label: 'Contra a 03 · Flywheel',
    items: [
      {
        q: 'Rampa é custo de RH, não de engenharia.',
        a: 'É custo de entrega. Builder que não sobe segura squad inteiro. O FDE é dono do resultado, então é dono da rampa.',
      },
      {
        q: 'Sênior não tem tempo de mentorar.',
        a: 'Tem quando o andaime existe. Mentorar sobre blueprint é 20 minutos; sobre folha em branco é o dia inteiro.',
      },
      {
        q: 'Agente interno de contexto vira lixo desatualizado.',
        a: 'Só indexa o que passa por review e é versionado com o blueprint. Documento morto não entra.',
      },
      {
        q: 'Vamos formar gente para o mercado.',
        a: 'Todo mundo na Barte com 2 anos é sócio com stock options. Formar aqui é reter aqui.',
      },
      {
        q: 'Preferimos contratar sênior em vez de formar.',
        a: 'Sênior não escala sozinho e custa 2x. O flywheel é o que permite contratar sênior sem que ele vire gargalo.',
      },
    ],
  },
  {
    id: 'tres',
    label: 'Contra as três',
    items: [
      {
        q: 'Isso é muito projeto para um FDE.',
        a: 'É o escopo da vaga: harness, eval, limites de atuação, formar Builders, componente reutilizável. As três são a versão operacional do job description.',
      },
      {
        q: 'Os números são chute.',
        a: 'São hipótese calibrada por cases públicos, e eu digo isso em toda página. A primeira entrega dos dias 1–15 é substituir hipótese por medição.',
      },
      {
        q: 'Por que não fazemos isso sem contratar?',
        a: 'Podem. Mas o CAPP já está drenando margem agora e as 7 vagas de tech mostram que o volume vem. Cada mês sem isso é capacidade queimada.',
      },
    ],
  },
];

export const FAQ_COUNT = FAQ.reduce((sum, group) => sum + group.items.length, 0);

export const NOT_DOING = [
  'Plataforma de agentes genérica',
  'Trocar cobrança por resultado por licença',
  'Autonomia sem eval',
  'Time de plataforma separado do cliente',
];

export const METHOD_NOTES = [
  'O harness usa um extrato sintético com semente fixa. Nenhum dado de cliente, conta ou transação real é usado, e nenhuma conexão bancária existe.',
  'A “nova amostra” troca a semente do gerador. Ela não simula um cliente novo nem importa dados.',
  'O modelo financeiro é determinístico: parte das premissas declaradas e aplica as fórmulas mostradas em cada painel. Não há otimização nem previsão estatística.',
  'Os valores citados no material original aparecem como referência ao lado dos recalculados. Onde os dois divergem, a divergência está listada na seção de reconciliação.',
];
