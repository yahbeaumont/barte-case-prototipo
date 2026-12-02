/**
 * Modelo financeiro do case.
 *
 * Todas as entradas são hipóteses declaradas. O modelo calcula a partir delas
 * e compara o resultado com os valores citados no material original, para
 * expor divergências em vez de escondê-las.
 */

export type ScenarioKey = 'pessimista' | 'base' | 'otimista';

export interface ModelInputs {
  horasDeploy: number;
  custoHora: number;
  reducaoHoras: number; // 0..1
  deploysPorSquadMes: number;
  squads: number;
  deploysComBlueprint: number;
  retrabalhoHoje: number; // 0..1
  retrabalhoDepois: number; // 0..1
  custoRetrabalho: number;
  infraPorDeploy: number;
  precoProcessoAno: number;
  addonMes: number;
  contasAddon: number;
  margemAddon: number; // 0..1
  custoSuitePorProcesso: number;
  investBlueprint: number;
  investHarness: number;
  investFlywheel: number;
  rampaHoje: number;
  rampaNova: number;
  contratacoesAno: number;
  custoDiaBuilder: number;
  taxaRealizacao: number; // 0..1
  buildersPorFdeHoje: number;
  buildersPorFdeNovo: number;
  deploysPorBuilderAno: number;
  cappMeta: number;
}

export const DEFAULTS: ModelInputs = {
  horasDeploy: 240,
  custoHora: 171,
  reducaoHoras: 0.65,
  deploysPorSquadMes: 2,
  squads: 6,
  deploysComBlueprint: 60,
  retrabalhoHoje: 0.2,
  retrabalhoDepois: 0.05,
  custoRetrabalho: 25000,
  infraPorDeploy: 1200,
  precoProcessoAno: 120000,
  addonMes: 6000,
  contasAddon: 15,
  margemAddon: 0.85,
  custoSuitePorProcesso: 6000,
  investBlueprint: 132000,
  investHarness: 90000,
  investFlywheel: 70000,
  rampaHoje: 90,
  rampaNova: 35,
  contratacoesAno: 24,
  custoDiaBuilder: 700,
  taxaRealizacao: 0.6,
  buildersPorFdeHoje: 2,
  buildersPorFdeNovo: 4,
  deploysPorBuilderAno: 6,
  cappMeta: 12000,
};

export const PRESETS: Record<ScenarioKey, Partial<ModelInputs>> = {
  pessimista: {
    reducaoHoras: 0.5,
    deploysComBlueprint: 36,
    contasAddon: 8,
    margemAddon: 0.78,
    rampaNova: 45,
    taxaRealizacao: 0.45,
    precoProcessoAno: 100000,
    retrabalhoDepois: 0.09,
  },
  base: {},
  otimista: {
    reducaoHoras: 0.75,
    deploysComBlueprint: 90,
    contasAddon: 24,
    margemAddon: 0.88,
    rampaNova: 28,
    taxaRealizacao: 0.7,
    precoProcessoAno: 150000,
    retrabalhoDepois: 0.03,
  },
};

export interface ProposalResult {
  key: 'blueprint' | 'auditoria' | 'flywheel';
  name: string;
  investimento: number;
  retorno: number;
  roi: number;
  paybackMeses: number;
  cited: string;
  detail: Array<{ label: string; value: string }>;
}

export interface ModelResult {
  horasComBlueprint: number;
  custoDeployHoje: number;
  custoDeployComBlueprint: number;
  economiaPorDeploy: number;
  deploysAnoHoje: number;
  deploysAnoComBlueprint: number;
  cappHoje: number;
  cappDepois: number;
  cappGap: number;
  horasParaMeta: number;
  retrabalhoHojeValor: number;
  retrabalhoDepoisValor: number;
  receitaAddon: number;
  margemAddon: number;
  custoEvitado: number;
  investAuditoriaTotal: number;
  economiaRampaBruta: number;
  economiaRampaRealizada: number;
  deploysExtraPorFde: number;
  arrCapacidade: number;
  proposals: ProposalResult[];
  investTotal: number;
  retornoDeclarado: number;
  caixaComparavel: number;
  roiConsolidado: number;
  paybackConsolidado: number;
}

function safeDivide(a: number, b: number): number {
  return b === 0 ? 0 : a / b;
}

export function compute(input: ModelInputs): ModelResult {
  const horasComBlueprint = input.horasDeploy * (1 - input.reducaoHoras);
  const custoDeployHoje = input.horasDeploy * input.custoHora;
  const custoDeployComBlueprint = horasComBlueprint * input.custoHora;
  const economiaPorDeploy = custoDeployHoje - custoDeployComBlueprint;

  const deploysAnoHoje = input.squads * input.deploysPorSquadMes * 12;
  const deploysAnoComBlueprint = input.deploysComBlueprint;

  const retrabalhoHojeValor = input.retrabalhoHoje * input.custoRetrabalho;
  const retrabalhoDepoisValor = input.retrabalhoDepois * input.custoRetrabalho;

  const cappHoje = custoDeployHoje + retrabalhoHojeValor + input.infraPorDeploy;
  const cappDepois = custoDeployComBlueprint + retrabalhoDepoisValor + input.infraPorDeploy;
  const cappGap = cappDepois - input.cappMeta;

  // Horas de squad necessárias para bater a meta, mantendo retrabalho e infra.
  const horasParaMeta =
    (input.cappMeta - retrabalhoDepoisValor - input.infraPorDeploy) / Math.max(1, input.custoHora);

  const retornoBlueprint = economiaPorDeploy * input.deploysComBlueprint;

  const receitaAddon = input.addonMes * 12 * input.contasAddon;
  const margemAddon = receitaAddon * input.margemAddon;
  const investAuditoriaTotal = input.investHarness + input.custoSuitePorProcesso * input.contasAddon;
  const custoEvitado =
    input.deploysComBlueprint *
    Math.max(0, input.retrabalhoHoje - input.retrabalhoDepois) *
    input.custoRetrabalho;
  const retornoAuditoria = margemAddon + custoEvitado;

  const economiaRampaBruta =
    Math.max(0, input.rampaHoje - input.rampaNova) * input.custoDiaBuilder * input.contratacoesAno;
  const economiaRampaRealizada = economiaRampaBruta * input.taxaRealizacao;
  const deploysExtraPorFde =
    Math.max(0, input.buildersPorFdeNovo - input.buildersPorFdeHoje) * input.deploysPorBuilderAno;
  const arrCapacidade = deploysExtraPorFde * input.precoProcessoAno;

  const proposals: ProposalResult[] = [
    {
      key: 'blueprint',
      name: 'Blueprint Factory',
      investimento: input.investBlueprint,
      retorno: retornoBlueprint,
      roi: safeDivide(retornoBlueprint - input.investBlueprint, input.investBlueprint),
      paybackMeses: safeDivide(input.investBlueprint, retornoBlueprint / 12),
      cited: 'R$ 1,2M de retorno · payback ~6 semanas',
      detail: [
        { label: 'horas por deploy', value: `${input.horasDeploy}h → ${Math.round(horasComBlueprint)}h` },
        { label: 'custo por deploy', value: `R$ ${Math.round(custoDeployHoje / 1000)}k → R$ ${(custoDeployComBlueprint / 1000).toFixed(1)}k` },
        { label: 'economia por deploy', value: `R$ ${Math.round(economiaPorDeploy / 1000)}k` },
        { label: 'deploys no ano 1', value: `${input.deploysComBlueprint}` },
        { label: 'capacidade/ano (6 squads)', value: `${deploysAnoHoje} → ${input.squads * 6 * 12}` },
      ],
    },
    {
      key: 'auditoria',
      name: 'Modo Auditoria',
      investimento: investAuditoriaTotal,
      retorno: retornoAuditoria,
      roi: safeDivide(retornoAuditoria - investAuditoriaTotal, investAuditoriaTotal),
      paybackMeses: safeDivide(investAuditoriaTotal, input.addonMes * input.contasAddon),
      cited: 'R$ 1,08M de ARR · payback 2 meses',
      detail: [
        { label: 'receita do add-on', value: `R$ ${(receitaAddon / 1e6).toFixed(2)}M` },
        { label: 'margem do add-on', value: `R$ ${(margemAddon / 1e6).toFixed(2)}M` },
        { label: 'retrabalho evitado', value: `R$ ${(custoEvitado / 1000).toFixed(0)}k` },
        { label: 'investimento total', value: `R$ ${(investAuditoriaTotal / 1000).toFixed(0)}k` },
      ],
    },
    {
      key: 'flywheel',
      name: 'Flywheel de Builders',
      investimento: input.investFlywheel,
      retorno: economiaRampaRealizada,
      roi: safeDivide(economiaRampaRealizada - input.investFlywheel, input.investFlywheel),
      paybackMeses: safeDivide(input.investFlywheel, economiaRampaRealizada / 12),
      cited: 'R$ 550k realizado · payback 6 semanas',
      detail: [
        { label: 'dias de rampa', value: `${input.rampaHoje} → ${input.rampaNova}` },
        { label: 'economia por Builder', value: `R$ ${((input.rampaHoje - input.rampaNova) * input.custoDiaBuilder / 1000).toFixed(1)}k` },
        { label: 'economia bruta/ano', value: `R$ ${(economiaRampaBruta / 1000).toFixed(0)}k` },
        { label: 'capacidade por FDE', value: `+${deploysExtraPorFde} deploys/ano` },
      ],
    },
  ];

  const investTotal = proposals.reduce((sum, proposal) => sum + proposal.investimento, 0);
  // Soma declarada no material: economia de mão de obra + ARR (receita) + economia de rampa.
  const retornoDeclarado = retornoBlueprint + receitaAddon + economiaRampaRealizada;
  // Caixa comparável: economias e margem, sem contar receita bruta como retorno.
  const caixaComparavel = retornoBlueprint + margemAddon + economiaRampaRealizada - investTotal;

  return {
    horasComBlueprint,
    custoDeployHoje,
    custoDeployComBlueprint,
    economiaPorDeploy,
    deploysAnoHoje,
    deploysAnoComBlueprint,
    cappHoje,
    cappDepois,
    cappGap,
    horasParaMeta,
    retrabalhoHojeValor,
    retrabalhoDepoisValor,
    receitaAddon,
    margemAddon,
    custoEvitado,
    investAuditoriaTotal,
    economiaRampaBruta,
    economiaRampaRealizada,
    deploysExtraPorFde,
    arrCapacidade,
    proposals,
    investTotal,
    retornoDeclarado,
    caixaComparavel,
    roiConsolidado: safeDivide(caixaComparavel, investTotal),
    paybackConsolidado: safeDivide(investTotal, caixaComparavel / 12),
  };
}

export function money(value: number, digits = 0): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

export function compactMoney(value: number): string {
  const abs = Math.abs(value);
  if (abs >= 1_000_000) {
    return `R$ ${(value / 1_000_000).toLocaleString('pt-BR', { maximumFractionDigits: 2 })}M`;
  }
  if (abs >= 1_000) {
    return `R$ ${(value / 1_000).toLocaleString('pt-BR', { maximumFractionDigits: 0 })}k`;
  }
  return money(value);
}

export function months(value: number): string {
  if (!Number.isFinite(value) || value <= 0) return '—';
  if (value < 1) return `${Math.round(value * 4.33)} sem`;
  return `${value.toLocaleString('pt-BR', { maximumFractionDigits: 1 })} meses`;
}

export function pct(value: number, digits = 0): string {
  return `${(value * 100).toLocaleString('pt-BR', { maximumFractionDigits: digits })}%`;
}
