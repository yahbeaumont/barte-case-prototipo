import { useMemo, useState } from 'react';
import {
  compactMoney,
  compute,
  DEFAULTS,
  money,
  months,
  pct,
  PRESETS,
  type ModelInputs,
  type ScenarioKey,
} from '../lib/finance';

type SliderKey = keyof ModelInputs;

interface SliderSpec {
  key: SliderKey;
  label: string;
  min: number;
  max: number;
  step: number;
  format: (value: number) => string;
}

const asMoney = (value: number) => money(value);
const asCompact = (value: number) => compactMoney(value);
const asPercent = (value: number) => pct(value, 0);
const asHours = (value: number) => `${Math.round(value)}h`;
const asDays = (value: number) => `${Math.round(value)} dias`;
const asInt = (value: number) => `${Math.round(value)}`;

const GROUPS: Array<{ title: string; sliders: SliderSpec[] }> = [
  {
    title: 'Operação',
    sliders: [
      { key: 'horasDeploy', label: 'horas de squad por deploy', min: 120, max: 360, step: 10, format: asHours },
      { key: 'custoHora', label: 'custo da hora de squad', min: 70, max: 220, step: 1, format: asMoney },
      { key: 'reducaoHoras', label: 'redução de horas com blueprint', min: 0.3, max: 0.85, step: 0.05, format: asPercent },
      { key: 'deploysComBlueprint', label: 'deploys cobertos no ano 1', min: 20, max: 144, step: 4, format: asInt },
      { key: 'squads', label: 'squads ativos', min: 2, max: 12, step: 1, format: asInt },
    ],
  },
  {
    title: 'Retrabalho e risco',
    sliders: [
      { key: 'retrabalhoHoje', label: 'retrabalho hoje', min: 0.05, max: 0.35, step: 0.01, format: asPercent },
      { key: 'retrabalhoDepois', label: 'retrabalho com eval bloqueante', min: 0.01, max: 0.15, step: 0.01, format: asPercent },
      { key: 'custoRetrabalho', label: 'custo por incidente', min: 10000, max: 50000, step: 1000, format: asCompact },
      { key: 'infraPorDeploy', label: 'infra por deploy', min: 0, max: 5000, step: 100, format: asMoney },
      { key: 'cappMeta', label: 'meta de CAPP', min: 6000, max: 20000, step: 1000, format: asCompact },
    ],
  },
  {
    title: 'Receita',
    sliders: [
      { key: 'precoProcessoAno', label: 'preço por processo/ano', min: 60000, max: 300000, step: 10000, format: asCompact },
      { key: 'addonMes', label: 'add-on de auditoria/mês', min: 0, max: 15000, step: 500, format: asMoney },
      { key: 'contasAddon', label: 'contas com o add-on', min: 0, max: 40, step: 1, format: asInt },
      { key: 'margemAddon', label: 'margem do add-on', min: 0.5, max: 0.95, step: 0.01, format: asPercent },
      { key: 'custoSuitePorProcesso', label: 'suíte de eval por processo', min: 0, max: 15000, step: 1000, format: asCompact },
    ],
  },
  {
    title: 'Pessoas',
    sliders: [
      { key: 'rampaHoje', label: 'rampa hoje', min: 45, max: 120, step: 5, format: asDays },
      { key: 'rampaNova', label: 'rampa com flywheel', min: 15, max: 60, step: 5, format: asDays },
      { key: 'contratacoesAno', label: 'contratações por ano', min: 4, max: 48, step: 4, format: asInt },
      { key: 'taxaRealizacao', label: 'realização da economia de rampa', min: 0.3, max: 0.9, step: 0.05, format: asPercent },
      { key: 'custoDiaBuilder', label: 'custo/dia do Builder', min: 400, max: 1200, step: 50, format: asMoney },
    ],
  },
];

const CAPITAL: SliderSpec[] = [
  { key: 'investBlueprint', label: 'Blueprint Factory', min: 60000, max: 240000, step: 6000, format: asCompact },
  { key: 'investHarness', label: 'harness de auditoria', min: 40000, max: 200000, step: 5000, format: asCompact },
  { key: 'investFlywheel', label: 'flywheel de Builders', min: 30000, max: 160000, step: 5000, format: asCompact },
];

const SCENARIOS: Array<{ key: ScenarioKey; label: string }> = [
  { key: 'pessimista', label: 'pessimista' },
  { key: 'base', label: 'base' },
  { key: 'otimista', label: 'otimista' },
];

export default function Modelo() {
  const [inputs, setInputs] = useState<ModelInputs>(DEFAULTS);
  const [scenario, setScenario] = useState<ScenarioKey | null>('base');

  const model = useMemo(() => compute(inputs), [inputs]);

  const update = (key: SliderKey, value: number) => {
    setInputs((current) => ({ ...current, [key]: value }));
    setScenario(null);
  };

  const applyScenario = (key: ScenarioKey) => {
    setInputs({ ...DEFAULTS, ...PRESETS[key] });
    setScenario(key);
  };

  const cappGap = model.cappDepois - inputs.cappMeta;

  return (
    <section id="modelo">
      <div className="wrap">
        <div className="eyebrow">
          <span className="idx">04</span>
          <span>laboratório 02</span>
          <span className="line" />
          <span>modelo aberto</span>
        </div>

        <div className="section-head">
          <h2>As premissas, uma por uma.</h2>
          <p className="lead">
            Nenhum número aqui é fato interno da Barte. Cada controle é uma hipótese declarada e
            cada resultado é calculado a partir dela, com a fórmula à vista. Mexa nas premissas para
            ver onde a tese resiste e onde ela depende de uma suposição frágil.
          </p>
        </div>

        <div className="lab">
          <div className="lab-head">
            <div>
              <div className="title">Modelo determinístico · 22 premissas</div>
              <div className="sub">
                {scenario
                  ? `cenário ${scenario} · valores padrão do material`
                  : 'configuração personalizada'}
              </div>
            </div>
            <div className="btn-row">
              <div className="segmented" role="group" aria-label="Cenário do modelo">
                {SCENARIOS.map((item) => (
                  <button
                    type="button"
                    key={item.key}
                    aria-pressed={scenario === item.key}
                    onClick={() => applyScenario(item.key)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                className="btn ghost"
                onClick={() => {
                  setInputs(DEFAULTS);
                  setScenario('base');
                }}
              >
                restaurar
              </button>
            </div>
          </div>

          <div className="capp">
            <div>
              <div className="ck">CAPP hoje · calculado</div>
              <div className="cv bad">{money(model.cappHoje)}</div>
              <div className="cs">
                {money(model.custoDeployHoje)} de squad + {money(model.retrabalhoHojeValor)} de
                retrabalho + {money(inputs.infraPorDeploy)} de infra
              </div>
            </div>
            <div className="arrow" aria-hidden="true">
              →
            </div>
            <div>
              <div className="ck">CAPP com blueprint · calculado</div>
              <div className="cv good">{money(model.cappDepois)}</div>
              <div className="cs">
                {Math.round(model.horasComBlueprint)}h de squad +{' '}
                {money(model.retrabalhoDepoisValor)} de retrabalho +{' '}
                {money(inputs.infraPorDeploy)} de infra
              </div>
            </div>
            <div className="target">
              <div className="ck">meta declarada</div>
              <div className="cv">{money(inputs.cappMeta)}</div>
              <div className="cs">
                Exige {Math.round(model.horasParaMeta)}h por deploy nas premissas atuais.
              </div>
              <span className={`gap ${cappGap > 0 ? 'neg' : 'pos'}`}>
                {cappGap > 0 ? `faltam ${money(cappGap)}` : 'meta atingida'}
              </span>
            </div>
          </div>

          <div className="premises">
            {GROUPS.map((group) => (
              <div className="premise-col" key={group.title}>
                <h4>{group.title}</h4>
                {group.sliders.map((slider) => (
                  <div className="premise" key={slider.key}>
                    <div className="pl">
                      <label htmlFor={`in-${slider.key}`}>{slider.label}</label>
                      <span className="pv">{slider.format(inputs[slider.key])}</span>
                    </div>
                    <input
                      id={`in-${slider.key}`}
                      type="range"
                      min={slider.min}
                      max={slider.max}
                      step={slider.step}
                      value={inputs[slider.key]}
                      onChange={(event) => update(slider.key, Number(event.target.value))}
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>

          <div className="premises strip">
            {CAPITAL.map((slider) => (
              <div className="premise-col" key={slider.key}>
                <div className="premise" style={{ marginBottom: 0 }}>
                  <div className="pl">
                    <label htmlFor={`in-${slider.key}`}>investimento · {slider.label}</label>
                    <span className="pv">{slider.format(inputs[slider.key])}</span>
                  </div>
                  <input
                    id={`in-${slider.key}`}
                    type="range"
                    min={slider.min}
                    max={slider.max}
                    step={slider.step}
                    value={inputs[slider.key]}
                    onChange={(event) => update(slider.key, Number(event.target.value))}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="table-block">
            <div className="block-head">
              <div>
                <div className="bt">Retorno das três propostas</div>
                <div className="bs">recalculado a partir das premissas acima</div>
              </div>
              <span className="badge synthetic">valores citados entre parênteses</span>
            </div>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>proposta</th>
                    <th className="num">investimento</th>
                    <th className="num">retorno ano 1</th>
                    <th className="num">ROI</th>
                    <th className="num">payback</th>
                  </tr>
                </thead>
                <tbody>
                  {model.proposals.map((proposal) => (
                    <tr key={proposal.key}>
                      <td>
                        <strong style={{ fontWeight: 500 }}>{proposal.name}</strong>
                        <div className="small">{proposal.cited}</div>
                      </td>
                      <td className="num">{money(proposal.investimento)}</td>
                      <td className="num">{money(proposal.retorno)}</td>
                      <td className="num">{pct(proposal.roi, 0)}</td>
                      <td className="num">{months(proposal.paybackMeses)}</td>
                    </tr>
                  ))}
                  <tr>
                    <td>
                      <strong style={{ fontWeight: 500 }}>Total</strong>
                      <div className="small">material: R$ 382k de investimento</div>
                    </td>
                    <td className="num">{money(model.investTotal)}</td>
                    <td className="num">{money(model.retornoDeclarado)}</td>
                    <td className="num">{pct(model.roiConsolidado, 0)}</td>
                    <td className="num">{months(model.paybackConsolidado)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="more-row">
              <span className="small">
                O total de retorno soma economia de mão de obra, ARR bruto do add-on e economia de
                rampa — grandezas diferentes. O caixa comparável, que troca ARR por margem e
                desconta o investimento, é {money(model.caixaComparavel)}.
              </span>
            </div>
          </div>

          <div className="table-block">
            <div className="block-head">
              <div>
                <div className="bt">Reconciliação com o material original</div>
                <div className="bs">onde os números citados não fecham entre si</div>
              </div>
            </div>
            <div style={{ padding: '0 26px 26px' }}>
              <div className="recon" style={{ borderTop: 'none' }}>
                <div className="recon-item" style={{ paddingTop: 0 }}>
                  <div className="rn">01</div>
                  <div>
                    <div className="rt">CAPP: definição e valores usam réguas diferentes</div>
                    <div className="small" style={{ marginTop: 4 }}>
                      citado: R$ 41k → R$ 12k
                    </div>
                  </div>
                  <div className="rx">
                    R$ 41k é apenas custo de squad (240h × R$ {inputs.custoHora}). A definição
                    declarada soma retrabalho e infra: {money(model.cappHoje)} →{' '}
                    {money(model.cappDepois)}. Para bater R$ {inputs.cappMeta / 1000}k seriam
                    necessárias cerca de {Math.round(model.horasParaMeta)}h por deploy.
                  </div>
                </div>

                <div className="recon-item">
                  <div className="rn">02</div>
                  <div>
                    <div className="rt">Blueprint: retorno com outra taxa horária</div>
                    <div className="small" style={{ marginTop: 4 }}>
                      citado: R$ 1,2M · calculado: {compactMoney(model.proposals[0].retorno)}
                    </div>
                  </div>
                  <div className="rx">
                    {inputs.deploysComBlueprint} deploys ×{' '}
                    {Math.round(inputs.horasDeploy - model.horasComBlueprint)}h economizadas × R${' '}
                    {inputs.custoHora} dão {money(model.proposals[0].retorno)}. Os R$ 1,2M citados
                    implicam cerca de R$ 128/h — taxa diferente da usada no CAPP.
                  </div>
                </div>

                <div className="recon-item">
                  <div className="rn">03</div>
                  <div>
                    <div className="rt">Auditoria: retrabalho evitado não fecha com a conta</div>
                    <div className="small" style={{ marginTop: 4 }}>
                      citado: R$ 300k · calculado: {compactMoney(model.custoEvitado)}
                    </div>
                  </div>
                  <div className="rx">
                    De {pct(inputs.retrabalhoHoje, 0)} para {pct(inputs.retrabalhoDepois, 0)} em{' '}
                    {inputs.deploysComBlueprint} deploys são{' '}
                    {Math.round(
                      (inputs.retrabalhoHoje - inputs.retrabalhoDepois) *
                        inputs.deploysComBlueprint,
                    )}{' '}
                    incidentes evitados × {compactMoney(inputs.custoRetrabalho)} ={' '}
                    {compactMoney(model.custoEvitado)}. Os R$ 300k citados exigiriam 12 incidentes
                    ou um custo unitário maior.
                  </div>
                </div>

                <div className="recon-item">
                  <div className="rn">04</div>
                  <div>
                    <div className="rt">Total de R$ 2,83M mistura retorno com receita</div>
                    <div className="small" style={{ marginTop: 4 }}>
                      citado: R$ 2,83M · comparável: {compactMoney(model.caixaComparavel)}
                    </div>
                  </div>
                  <div className="rx">
                    A soma declarada junta economia de mão de obra (
                    {compactMoney(model.proposals[0].retorno)}), ARR bruto do add-on (
                    {compactMoney(model.receitaAddon)}) e economia de rampa (
                    {compactMoney(model.economiaRampaRealizada)}). ARR não é caixa do ano: trocando
                    por margem ({compactMoney(model.margemAddon)}) e descontando{' '}
                    {compactMoney(model.investTotal)} de investimento, o consolidado comparável é{' '}
                    {compactMoney(model.caixaComparavel)}.
                  </div>
                </div>

                <div className="recon-item">
                  <div className="rn">05</div>
                  <div>
                    <div className="rt">FAQ anuncia 15 objeções e lista 18</div>
                    <div className="small" style={{ marginTop: 4 }}>
                      anexo “defesa”
                    </div>
                  </div>
                  <div className="rx">
                    O material abre com “15 objeções e a resposta curta” e em seguida lista 18, em
                    quatro blocos. A seção de defesa deste site mantém as 18, com a contagem
                    corrigida.
                  </div>
                </div>
              </div>
            </div>
          </div>

          <details className="formula">
            <summary>
              <span className="plus">+</span>
              <span>Fórmulas usadas no modelo</span>
            </summary>
            <div className="formula-body" style={{ paddingLeft: 26, paddingRight: 26 }}>
              <div className="f">
                <div className="fk">CAPP</div>
                <div className="fv">
                  (horas × custo/hora) + (retrabalho % × custo do incidente) + infra por deploy
                </div>
              </div>
              <div className="f">
                <div className="fk">Blueprint</div>
                <div className="fv">
                  retorno = (custo do deploy hoje − custo com blueprint) × deploys cobertos; payback
                  = investimento ÷ (retorno ÷ 12)
                </div>
              </div>
              <div className="f">
                <div className="fk">Auditoria</div>
                <div className="fv">
                  investimento = harness + (suíte por processo × contas); retorno = margem do add-on
                  + retrabalho evitado; payback = investimento ÷ receita mensal do add-on
                </div>
              </div>
              <div className="f">
                <div className="fk">Flywheel</div>
                <div className="fv">
                  economia = (rampa hoje − rampa nova) × custo/dia × contratações × realização;
                  capacidade = (Builders por FDE novo − atual) × deploys por Builder × preço
                </div>
              </div>
              <div className="f">
                <div className="fk">fixos fora do painel</div>
                <div className="fv">
                  {inputs.deploysPorSquadMes} deploys por squad/mês, {inputs.buildersPorFdeHoje}{' '}
                  Builders por FDE hoje e {inputs.buildersPorFdeNovo} no flywheel,{' '}
                  {inputs.deploysPorBuilderAno} deploys por Builder/ano
                </div>
              </div>
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}
