/**
 * Motor do harness de conciliação.
 *
 * Todos os dados são sintéticos e gerados localmente com semente fixa.
 * Nenhuma informação de cliente, extrato bancário ou sistema financeiro real
 * é usada. O objetivo é demonstrar como critérios de conciliação alteram
 * cobertura, precisão, recall e exposição financeira antes de um go-live.
 */

export type Truth =
  | 'match'
  | 'date_shift'
  | 'duplicate'
  | 'wrong_supplier'
  | 'tax'
  | 'beneficiary'
  | 'amount';

export interface Signals {
  cpf: boolean;
  nameSim: number;
  dateDelta: number;
  amountDelta: number;
  duplicate: boolean;
  noise: number;
}

export interface LedgerItem {
  id: string;
  credit: string;
  ticket: string;
  supplier: string;
  category: string;
  amount: number;
  dueDate: string;
  paidDate: string;
  truth: Truth;
  signals: Signals;
}

export interface HarnessConfig {
  threshold: number;
  cpf: boolean;
  fuzzy: boolean;
  dateTolerance: boolean;
  duplicateGuard: boolean;
}

export type Decision = 'auto' | 'review';

export interface EvaluatedItem extends LedgerItem {
  score: number;
  decision: Decision;
  correct: boolean;
  isTruePair: boolean;
  driver: string;
}

export interface CategoryRow {
  key: Truth;
  label: string;
  cases: number;
  auto: number;
  correct: number;
  wrong: number;
  risk: number;
}

export interface GateRule {
  key: string;
  label: string;
  target: string;
  value: string;
  pass: boolean;
}

export interface HarnessResult {
  items: EvaluatedItem[];
  total: number;
  auto: number;
  autoCorrect: number;
  falsePositives: number;
  truePairs: number;
  coverage: number;
  precision: number;
  recall: number;
  risk: number;
  blockedByGuard: number;
  gate: { pass: boolean; rules: GateRule[] };
  categories: CategoryRow[];
}

export const GATE_TARGETS = {
  precision: 0.99,
  recall: 0.9,
  coverage: 0.8,
  risk: 15000,
};

const SUPPLIERS = [
  'Alvorada Insumos',
  'Norte Log',
  'Cedro Serviços',
  'Pilar Facilities',
  'Ipê Tecnologia',
  'Serra Distribuidora',
  'Aurora Gráfica',
  'Vale Peças',
  'Maré Transportes',
  'Campo Verde Alimentos',
  'Lume Energia',
  'Bravo Seguros',
];

const CATEGORIES = [
  'contas a pagar',
  'compras',
  'fiscal',
  'conciliação',
  'contas a receber',
  'fechamento',
];

const TRUTH_LABEL: Record<Truth, string> = {
  match: 'par correto',
  date_shift: 'data divergente',
  duplicate: 'duplicidade',
  wrong_supplier: 'fornecedor trocado',
  tax: 'retenção errada',
  beneficiary: 'beneficiário divergente',
  amount: 'valor divergente',
};

export function truthLabel(truth: Truth): string {
  return TRUTH_LABEL[truth];
}

/** PRNG determinístico (mulberry32). Mesma semente, mesma amostra. */
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a += 0x6d2b79f5;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pad(value: number, size = 2): string {
  return String(value).padStart(size, '0');
}

function addDays(date: Date, days: number): Date {
  const next = new Date(date.getTime());
  next.setDate(next.getDate() + days);
  return next;
}

function iso(date: Date): string {
  return `${pad(date.getDate())}/${pad(date.getMonth() + 1)}/${date.getFullYear()}`;
}

/** Distribuição de casos: maioria de pares corretos e erros plausíveis em cauda longa. */
const MIX: Array<[Truth, number]> = [
  ['match', 300],
  ['date_shift', 28],
  ['duplicate', 12],
  ['wrong_supplier', 8],
  ['tax', 6],
  ['amount', 4],
  ['beneficiary', 2],
];

export function buildLedger(seed: number): LedgerItem[] {
  const rnd = mulberry32(seed);
  const items: LedgerItem[] = [];
  const start = new Date(2025, 0, 6);

  let index = 0;
  for (const [truth, count] of MIX) {
    for (let i = 0; i < count; i += 1) {
      index += 1;
      const supplier = SUPPLIERS[Math.floor(rnd() * SUPPLIERS.length)];
      const category = CATEGORIES[Math.floor(rnd() * CATEGORIES.length)];
      const amount = Math.round((800 + rnd() * 42000) / 10) * 10;
      const due = addDays(start, Math.floor(rnd() * 330));

      const baseSignals: Signals = {
        cpf: true,
        nameSim: 0.9 + rnd() * 0.1,
        dateDelta: 0,
        amountDelta: 0,
        duplicate: false,
        noise: (rnd() - 0.75) * 0.16,
      };

      let signals: Signals = baseSignals;
      let paidOffset = 0;

      switch (truth) {
        case 'date_shift':
          paidOffset = 1 + Math.floor(rnd() * 3);
          signals = { ...baseSignals, dateDelta: paidOffset, noise: (rnd() - 0.7) * 0.12 };
          break;
        case 'duplicate':
          signals = { ...baseSignals, duplicate: true, nameSim: 0.97 + rnd() * 0.03, noise: 0.02 };
          break;
        case 'wrong_supplier':
          signals = {
            ...baseSignals,
            cpf: false,
            nameSim: 0.55 + rnd() * 0.18,
            noise: (rnd() - 0.4) * 0.06,
          };
          break;
        case 'tax':
          signals = {
            ...baseSignals,
            amountDelta: Math.round(80 + rnd() * 900),
            nameSim: 0.94 + rnd() * 0.06,
          };
          break;
        case 'amount':
          signals = {
            ...baseSignals,
            amountDelta: Math.round(400 + rnd() * 3200),
            nameSim: 0.9 + rnd() * 0.08,
          };
          break;
        case 'beneficiary':
          // CPF confere, mas a conta de destino é outra: o erro que passa pelo filtro óbvio.
          signals = { ...baseSignals, cpf: true, nameSim: 0.96 + rnd() * 0.04, noise: 0.01 };
          break;
        default:
          break;
      }

      const paid = addDays(due, paidOffset);

      items.push({
        id: `L${pad(index, 3)}`,
        credit: `CR-${pad(1400 + index, 5)}`,
        ticket: `BOL-${pad(71000 + Math.floor(rnd() * 28000), 6)}`,
        supplier,
        category,
        amount,
        dueDate: iso(due),
        paidDate: iso(paid),
        truth,
        signals,
      });
    }
  }

  // Ordena por data de vencimento para a fila parecer um extrato real.
  return items.sort((a, b) => {
    const [da, ma, ya] = a.dueDate.split('/').map(Number);
    const [db, mb, yb] = b.dueDate.split('/').map(Number);
    return ya * 10000 + ma * 100 + da - (yb * 10000 + mb * 100 + db);
  });
}

function clip(value: number): number {
  return Math.max(0.02, Math.min(0.99, value));
}

export function scoreItem(item: LedgerItem, config: HarnessConfig): number {
  const { signals } = item;
  let score = 0.42;

  if (config.cpf) score += signals.cpf ? 0.18 : 0;

  if (config.fuzzy) score += 0.16 * signals.nameSim;

  if (config.dateTolerance) {
    score += signals.dateDelta <= 3 ? 0.1 : -0.22;
  } else {
    score += signals.dateDelta === 0 ? 0.1 : -0.22;
  }

  score += signals.amountDelta === 0 ? 0.1 : -0.3;

  if (signals.duplicate && !config.duplicateGuard) score += 0.02;

  score += signals.noise;

  // A guarda de duplicidade é uma regra de bloqueio, não um peso de evidência:
  // quando ligada, o par duplicado nunca é auto-aprovado, por mais alto que seja o score.
  if (signals.duplicate && config.duplicateGuard) return Math.min(0.3, clip(score));

  return clip(score);
}

function driverFor(item: LedgerItem, config: HarnessConfig): string {
  const { signals } = item;
  if (signals.duplicate) return config.duplicateGuard ? 'guarda de duplicidade' : 'sem guarda de duplicidade';
  if (signals.amountDelta !== 0) return 'valor divergente';
  if (signals.dateDelta !== 0) return config.dateTolerance ? 'data D+3' : 'data sem tolerância';
  if (!signals.cpf) return config.fuzzy ? 'nome aproximado' : 'CPF divergente';
  return 'CPF + valor + data';
}

export function evaluate(items: LedgerItem[], config: HarnessConfig): HarnessResult {
  const evaluated: EvaluatedItem[] = items.map((item) => {
    const score = scoreItem(item, config);
    const decision: Decision = score >= config.threshold ? 'auto' : 'review';
    const isTruePair = item.truth === 'match' || item.truth === 'date_shift';
    return {
      ...item,
      score,
      decision,
      isTruePair,
      correct: decision === 'auto' && isTruePair,
      driver: driverFor(item, config),
    };
  });

  const auto = evaluated.filter((item) => item.decision === 'auto');
  const autoCorrect = auto.filter((item) => item.isTruePair).length;
  const falsePositives = auto.length - autoCorrect;
  const truePairs = evaluated.filter((item) => item.isTruePair).length;

  const coverage = evaluated.length ? auto.length / evaluated.length : 0;
  const precision = auto.length ? autoCorrect / auto.length : 1;
  const recall = truePairs ? autoCorrect / truePairs : 0;
  const risk = auto
    .filter((item) => !item.isTruePair)
    .reduce((sum, item) => sum + item.amount, 0);

  const blockedByGuard = evaluated.filter(
    (item) => item.signals.duplicate && config.duplicateGuard,
  ).length;

  const rules: GateRule[] = [
    {
      key: 'precision',
      label: 'Precisão no automático',
      target: `≥ ${(GATE_TARGETS.precision * 100).toFixed(0)}%`,
      value: `${(precision * 100).toFixed(1)}%`,
      pass: precision >= GATE_TARGETS.precision,
    },
    {
      key: 'recall',
      label: 'Recall sobre pares reais',
      target: `≥ ${(GATE_TARGETS.recall * 100).toFixed(0)}%`,
      value: `${(recall * 100).toFixed(1)}%`,
      pass: recall >= GATE_TARGETS.recall,
    },
    {
      key: 'coverage',
      label: 'Cobertura automática',
      target: `≥ ${(GATE_TARGETS.coverage * 100).toFixed(0)}%`,
      value: `${(coverage * 100).toFixed(1)}%`,
      pass: coverage >= GATE_TARGETS.coverage,
    },
    {
      key: 'risk',
      label: 'Valor em risco',
      target: '≤ R$ 15.000',
      value: formatBRL(risk, true),
      pass: risk <= GATE_TARGETS.risk,
    },
  ];

  const categories: CategoryRow[] = (Object.keys(TRUTH_LABEL) as Truth[]).map((key) => {
    const group = evaluated.filter((item) => item.truth === key);
    const groupAuto = group.filter((item) => item.decision === 'auto');
    const groupCorrect = groupAuto.filter((item) => item.isTruePair).length;
    const wrong = groupAuto.length - groupCorrect;
    return {
      key,
      label: TRUTH_LABEL[key],
      cases: group.length,
      auto: groupAuto.length,
      correct: groupCorrect,
      wrong,
      risk: groupAuto
        .filter((item) => !item.isTruePair)
        .reduce((sum, item) => sum + item.amount, 0),
    };
  });

  return {
    items: evaluated,
    total: evaluated.length,
    auto: auto.length,
    autoCorrect,
    falsePositives,
    truePairs,
    coverage,
    precision,
    recall,
    risk,
    blockedByGuard,
    gate: { pass: rules.every((rule) => rule.pass), rules },
    categories,
  };
}

export function formatBRL(value: number, compact = false): string {
  if (compact && Math.abs(value) >= 1000) {
    return `R$ ${(value / 1000).toLocaleString('pt-BR', {
      minimumFractionDigits: 1,
      maximumFractionDigits: 1,
    })} mil`;
  }
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0,
  });
}

export function formatPct(value: number, digits = 1): string {
  return `${(value * 100).toLocaleString('pt-BR', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })}%`;
}
