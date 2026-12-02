import { useMemo, useState } from 'react';
import {
  buildLedger,
  evaluate,
  formatBRL,
  formatPct,
  GATE_TARGETS,
  truthLabel,
  type HarnessConfig,
} from '../lib/ledger';

type Filter = 'all' | 'auto' | 'review' | 'fp';

const DEFAULT_CONFIG: HarnessConfig = {
  threshold: 0.85,
  cpf: true,
  fuzzy: true,
  dateTolerance: true,
  duplicateGuard: true,
};

const FILTERS: Array<{ key: Filter; label: string }> = [
  { key: 'all', label: 'todos' },
  { key: 'auto', label: 'auto-aprovados' },
  { key: 'review', label: 'revisão humana' },
  { key: 'fp', label: 'falsos positivos' },
];

const TOGGLES: Array<{ key: keyof Pick<HarnessConfig, 'cpf' | 'fuzzy' | 'dateTolerance' | 'duplicateGuard'>; label: string }> = [
  { key: 'cpf', label: 'critério CPF' },
  { key: 'fuzzy', label: 'nome aproximado' },
  { key: 'dateTolerance', label: 'tolerância de data D+3' },
  { key: 'duplicateGuard', label: 'guarda de duplicidade' },
];

export default function Harness() {
  const [seed, setSeed] = useState(20260115);
  const [config, setConfig] = useState<HarnessConfig>(DEFAULT_CONFIG);
  const [filter, setFilter] = useState<Filter>('all');
  const [visible, setVisible] = useState(12);

  const ledger = useMemo(() => buildLedger(seed), [seed]);
  const result = useMemo(() => evaluate(ledger, config), [ledger, config]);

  const duplicateCount = useMemo(
    () => ledger.filter((item) => item.truth === 'duplicate').length,
    [ledger],
  );
  const dateShiftCount = useMemo(
    () => ledger.filter((item) => item.truth === 'date_shift').length,
    [ledger],
  );

  const rows = useMemo(() => {
    switch (filter) {
      case 'auto':
        return result.items.filter((item) => item.decision === 'auto');
      case 'review':
        return result.items.filter((item) => item.decision === 'review');
      case 'fp':
        return result.items.filter((item) => item.decision === 'auto' && !item.isTruePair);
      default:
        return result.items;
    }
  }, [filter, result.items]);

  const insight = (() => {
    if (!config.duplicateGuard) {
      return `Com a guarda desligada, ${duplicateCount} duplicidades passam com confiança alta e entram no automático. A precisão cai para ${formatPct(
        result.precision,
      )} e o gate bloqueia — é o pagamento duplicado que ninguém vê na planilha.`;
    }
    if (!config.dateTolerance) {
      return `Sem tolerância, ${dateShiftCount} pares com deslocamento de 1 a 3 dias vão para revisão. O recall cai para ${formatPct(
        result.recall,
      )} e o gate bloqueia de novo: o PIX de sexta cai na segunda.`;
    }
    if (!config.cpf || !config.fuzzy) {
      return `Critérios de identificação desligados reduzem a evidência disponível: a cobertura fica em ${formatPct(
        result.coverage,
      )} e a precisão em ${formatPct(result.precision)}. Menos sinal não é mais segurança — é mais fila.`;
    }
    if (result.gate.pass) {
      return `Com a configuração padrão o gate aprova: ${formatPct(result.coverage)} de cobertura, ${formatPct(
        result.precision,
      )} de precisão e ${formatBRL(result.risk)} em risco. Mexa nos critérios para ver o gate bloquear.`;
    }
    return `A configuração atual não passa no gate: ${result.gate.rules
      .filter((rule) => !rule.pass)
      .map((rule) => `${rule.label.toLowerCase()} em ${rule.value}`)
      .join(', ')}.`;
  })();

  const toggle = (key: (typeof TOGGLES)[number]['key']) => {
    setConfig((current) => ({ ...current, [key]: !current[key] }));
  };

  return (
    <section id="harness">
      <div className="wrap">
        <div className="eyebrow">
          <span className="idx">03</span>
          <span>laboratório 01</span>
          <span className="line" />
          <span>harness de eval</span>
        </div>

        <div className="section-head">
          <h2>Replay de conciliação com gate de deploy.</h2>
          <p className="lead">
            Trezentos e sessenta lançamentos de um extrato sintético de doze meses, com gabarito
            manual da tesouraria. O agente concilia, o harness compara com o gabarito e decide se o
            deploy passa. Cada mudança de critério recalcula cobertura, precisão, recall e valor em
            risco.
          </p>
        </div>

        <div className="lab">
          <div className="lab-head">
            <div>
              <div className="title">Amostra {seed} · {result.total} lançamentos</div>
              <div className="sub">
                dados sintéticos com semente fixa · mesma lógica de cascata do case Buser · nenhuma
                conexão bancária
              </div>
            </div>
            <span className="badge synthetic">dados sintéticos</span>
          </div>

          <div className="controls">
            <div>
              <div className="ctrl-label">
                <label htmlFor="threshold">limiar de auto-aprovação</label>
                <b>{config.threshold.toFixed(2).replace('.', ',')}</b>
              </div>
              <input
                id="threshold"
                type="range"
                min={0.55}
                max={0.99}
                step={0.01}
                value={config.threshold}
                onChange={(event) =>
                  setConfig((current) => ({ ...current, threshold: Number(event.target.value) }))
                }
              />
              <div className="ticks">
                <span>0,55</span>
                <span>0,77</span>
                <span>0,99</span>
              </div>
            </div>

            <div>
              <div className="ctrl-label">
                <span>critérios de conciliação</span>
                <span className="small">altere e veja o gate</span>
              </div>
              <div className="toggles">
                {TOGGLES.map((item) => (
                  <label className="toggle" data-on={config[item.key]} key={item.key}>
                    <input
                      type="checkbox"
                      checked={config[item.key]}
                      onChange={() => toggle(item.key)}
                    />
                    <span className="dot" aria-hidden="true" />
                    <span>{item.label}</span>
                  </label>
                ))}
              </div>
              <div className="btn-row" style={{ marginTop: 12 }}>
                <button
                  type="button"
                  className="btn ghost"
                  onClick={() => setConfig(DEFAULT_CONFIG)}
                >
                  restaurar padrão
                </button>
                <button
                  type="button"
                  className="btn"
                  onClick={() => {
                    setSeed((current) => current + 1);
                    setVisible(12);
                  }}
                >
                  nova amostra
                </button>
              </div>
            </div>
          </div>

          <div className="gate">
            <div className={`gate-state ${result.gate.pass ? 'pass' : 'block'}`}>
              <div className="verdict">
                <span aria-hidden="true">{result.gate.pass ? '✓' : '✕'}</span>
                {result.gate.pass ? 'deploy aprovado' : 'deploy bloqueado'}
              </div>
              <div className="caption">
                {result.gate.pass
                  ? 'Todos os limites do gate foram cumpridos nesta amostra.'
                  : 'O harness barra o go-live até que os limites abaixo sejam cumpridos.'}
              </div>
            </div>
            <div className="gate-rules">
              {result.gate.rules.map((rule) => (
                <div className="gate-rule" data-pass={rule.pass} key={rule.key}>
                  <div className="rl">{rule.label}</div>
                  <div className="rv">{rule.value}</div>
                  <div className="rt">alvo {rule.target}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="kpis">
            <div className="kpi">
              <div className="kl">cobertura automática</div>
              <div className="kv">{formatPct(result.coverage)}</div>
              <div className="ks">
                {result.auto} de {result.total} lançamentos
              </div>
            </div>
            <div className="kpi">
              <div className="kl">precisão no que foi automático</div>
              <div className="kv">{formatPct(result.precision)}</div>
              <div className="ks">{result.falsePositives} falsos positivos</div>
            </div>
            <div className="kpi">
              <div className="kl">recall sobre os pares reais</div>
              <div className="kv">{formatPct(result.recall)}</div>
              <div className="ks">{result.truePairs} pares reais na amostra</div>
            </div>
            <div className="kpi">
              <div className="kl">valor em risco</div>
              <div className="kv">{formatBRL(result.risk, true)}</div>
              <div className="ks">
                limite {formatBRL(GATE_TARGETS.risk, true)}
              </div>
            </div>
          </div>

          <div className="table-block">
            <div className="block-head">
              <div>
                <div className="bt">Por tipo de ocorrência</div>
                <div className="bs">onde o agente erra, e por quanto</div>
              </div>
            </div>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>categoria</th>
                    <th className="num">casos</th>
                    <th className="num">auto</th>
                    <th className="num">acerto</th>
                    <th className="num">erro</th>
                    <th className="num">R$ em risco</th>
                  </tr>
                </thead>
                <tbody>
                  {result.categories.map((row) => (
                    <tr key={row.key}>
                      <td>{row.label}</td>
                      <td className="num">{row.cases}</td>
                      <td className="num">{row.auto}</td>
                      <td className="num">{row.correct}</td>
                      <td className="num">{row.wrong}</td>
                      <td className="num">{row.risk ? formatBRL(row.risk) : '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="table-block">
            <div className="block-head">
              <div>
                <div className="bt">Fila do replay</div>
                <div className="bs">
                  {rows.length} lançamentos · {result.blockedByGuard} bloqueados pela guarda
                </div>
              </div>
              <div className="filters" role="group" aria-label="Filtrar fila do replay">
                {FILTERS.map((item) => (
                  <button
                    type="button"
                    className="chip"
                    key={item.key}
                    aria-pressed={filter === item.key}
                    onClick={() => {
                      setFilter(item.key);
                      setVisible(12);
                    }}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>crédito</th>
                    <th>fornecedor</th>
                    <th>bilhete</th>
                    <th className="num">valor</th>
                    <th className="num">conf.</th>
                    <th>critério</th>
                    <th>gabarito</th>
                    <th>decisão</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.slice(0, visible).map((row) => {
                    const falsePositive = row.decision === 'auto' && !row.isTruePair;
                    return (
                      <tr key={row.id}>
                        <td className="mono">{row.credit}</td>
                        <td>{row.supplier}</td>
                        <td className="mono">{row.ticket}</td>
                        <td className="num">{formatBRL(row.amount)}</td>
                        <td className="num">{row.score.toFixed(2).replace('.', ',')}</td>
                        <td className="muted">{row.driver}</td>
                        <td>{truthLabel(row.truth)}</td>
                        <td>
                          {falsePositive ? (
                            <span className="pill fp">falso positivo</span>
                          ) : row.decision === 'auto' ? (
                            <span className="pill auto">auto</span>
                          ) : (
                            <span className="pill review">revisão</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                  {rows.length === 0 && (
                    <tr>
                      <td colSpan={8} className="muted" style={{ padding: '22px 14px' }}>
                        Nenhum lançamento neste filtro com a configuração atual.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="more-row">
              <span className="small">
                exibindo {Math.min(visible, rows.length)} de {rows.length}
              </span>
              {visible < rows.length && (
                <button
                  type="button"
                  className="btn ghost"
                  onClick={() => setVisible((current) => current + 24)}
                >
                  mostrar mais
                </button>
              )}
            </div>
          </div>

          <div className="note">
            <div className="nt">o que este protótipo prova</div>
            <p>{insight}</p>
          </div>
        </div>

        <details className="formula" style={{ marginTop: 24 }}>
          <summary>
            <span className="plus">+</span>
            <span>Como o score e o gate são calculados</span>
          </summary>
          <div className="formula-body">
            <div className="f">
              <div className="fk">score</div>
              <div className="fv">
                0,42 de base + 0,18 se o CPF confere + 0,16 × similaridade de nome + 0,10 se a data
                está dentro da tolerância + 0,10 se o valor é exato + ruído de 0 a −0,12, limitado a
                0,99.
              </div>
            </div>
            <div className="f">
              <div className="fk">divergências</div>
              <div className="fv">
                valor divergente subtrai 0,30; data fora da tolerância subtrai 0,22. Critério
                desligado não soma evidência — não vira aprovação.
              </div>
            </div>
            <div className="f">
              <div className="fk">guarda de duplicidade</div>
              <div className="fv">
                é regra de bloqueio, não peso: com a guarda ligada, um par duplicado nunca passa de
                0,30 e vai para revisão, por mais alto que seja o resto do score.
              </div>
            </div>
            <div className="f">
              <div className="fk">gate</div>
              <div className="fv">
                precisão ≥ 99%, recall ≥ 90%, cobertura ≥ 80% e valor em risco ≤ R$ 15.000. Todos
                precisam passar ao mesmo tempo.
              </div>
            </div>
            <div className="f">
              <div className="fk">limite</div>
              <div className="fv">
                os 360 lançamentos são gerados por um PRNG determinístico e as etiquetas de gabarito
                são conhecidas pelo gerador. Isso mede a lógica de decisão, não a qualidade de um
                modelo real.
              </div>
            </div>
          </div>
        </details>
      </div>
    </section>
  );
}
