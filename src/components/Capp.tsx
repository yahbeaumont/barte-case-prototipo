import { compactMoney, compute, DEFAULTS, money } from '../lib/finance';

export default function Capp() {
  const model = compute(DEFAULTS);
  const gap = model.cappDepois - DEFAULTS.cappMeta;

  return (
    <section id="capp">
      <div className="wrap">
        <div className="eyebrow">
          <span className="idx">02</span>
          <span>métrica-mãe</span>
          <span className="line" />
          <span>capp</span>
        </div>

        <div className="section-head">
          <h2>Custo por processo automatizado em produção.</h2>
          <p className="lead">
            Horas de squad, mais retrabalho, mais infraestrutura, dividido pelos processos que rodam
            trinta dias sem intervenção. É a métrica que não dá para maquiar: se o agente precisa de
            alguém toda semana, o processo não está em produção.
          </p>
        </div>

        <div className="lab">
          <div className="lab-head">
            <div>
              <div className="title">CAPP = (horas de squad + retrabalho + infra) ÷ processos estáveis</div>
              <div className="sub">
                Premissas base do modelo: 240h de squad a R$ {DEFAULTS.custoHora}/h,{' '}
                {(DEFAULTS.retrabalhoHoje * 100).toFixed(0)}% de retrabalho a{' '}
                {compactMoney(DEFAULTS.custoRetrabalho)}, {compactMoney(DEFAULTS.infraPorDeploy)} de
                infra por deploy.
              </div>
            </div>
            <span className="badge synthetic">cálculo próprio</span>
          </div>

          <div className="capp">
            <div>
              <div className="ck">hoje · por deploy</div>
              <div className="cv bad">{money(model.cappHoje)}</div>
              <div className="cs">
                {money(model.custoDeployHoje)} de squad + {money(model.retrabalhoHojeValor)} de
                retrabalho + {money(DEFAULTS.infraPorDeploy)} de infra
              </div>
            </div>
            <div className="arrow" aria-hidden="true">
              →
            </div>
            <div>
              <div className="ck">com blueprint · 65% menos horas</div>
              <div className="cv good">{money(model.cappDepois)}</div>
              <div className="cs">
                {Math.round(model.horasComBlueprint)}h de squad +{' '}
                {money(model.retrabalhoDepoisValor)} de retrabalho +{' '}
                {money(DEFAULTS.infraPorDeploy)} de infra
              </div>
            </div>
            <div className="target">
              <div className="ck">meta declarada · 12 meses</div>
              <div className="cv">{money(DEFAULTS.cappMeta)}</div>
              <div className="cs">
                A meta de R$ 12k exige cerca de {Math.round(model.horasParaMeta)}h por deploy nas
                premissas atuais.
              </div>
              <span className={`gap ${gap > 0 ? 'neg' : 'pos'}`}>
                {gap > 0 ? `faltam ${money(gap)}` : 'meta atingida'}
              </span>
            </div>
          </div>

          <div className="note">
            <div className="nt">reconciliação</div>
            <p>
              O material cita “R$ 41k → R$ 12k”. Os R$ 41k correspondem apenas ao custo de squad
              (240h × R$ {DEFAULTS.custoHora}); a definição declarada, que soma retrabalho e infra,
              resulta em {money(model.cappHoje)}. Já 85h a R$ {DEFAULTS.custoHora}/h dão{' '}
              {money(model.custoDeployComBlueprint)} de squad, e não R$ 12k. As duas pontas do
              número citado não fecham com a mesma régua — o que reforça a primeira entrega dos dias
              1–15: substituir hipótese por medição.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
