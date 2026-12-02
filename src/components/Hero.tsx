export default function Hero() {
  return (
    <section className="hero" id="tese">
      <div className="wrap">
        <div className="hero-top">
          <span>resumo executivo · 1 página</span>
          <span>proposta de atuação · FDE sênior</span>
        </div>

        <h1>
          A Barte venceu a prova técnica. Agora é limitada pela <em>entrega</em>.
        </h1>

        <div className="hero-sub">
          <p>
            Três mecanismos para reduzir o custo de colocar um processo financeiro em produção —
            e para provar a redução com evidência auditável. O gargalo não é demanda: é o custo de
            repetir o mesmo método, cliente após cliente, sem transformá-lo em componente.
          </p>

          <dl className="hero-meta">
            <div>
              <dt>função</dt>
              <dd>Forward Deployed Engineer Sênior</dd>
            </div>
            <div>
              <dt>escopo do case</dt>
              <dd>harness · eval · blueprints · Builders</dd>
            </div>
            <div>
              <dt>métrica-mãe</dt>
              <dd>CAPP — custo por processo automatizado</dd>
            </div>
            <div>
              <dt>natureza dos dados</dt>
              <dd>sintéticos e hipóteses declaradas</dd>
            </div>
          </dl>
        </div>

        <div className="hero-stats">
          <div className="hero-stat">
            <span className="tag">citado no material</span>
            <div className="n mono">240h</div>
            <div className="l">de squad por processo novo, com preço que não acompanha</div>
          </div>
          <div className="hero-stat">
            <span className="tag">baseline estimado</span>
            <div className="n mono">R$ 41k</div>
            <div className="l">de custo de squad por deploy — antes de retrabalho e infra</div>
          </div>
          <div className="hero-stat">
            <span className="tag">meta de 12 meses</span>
            <div className="n mono">R$ 12k</div>
            <div className="l">de CAPP, com acurácia auditada e não com fé</div>
          </div>
          <div className="hero-stat">
            <span className="tag">distância de confiança</span>
            <div className="n mono">14%</div>
            <div className="l">dos CFOs confiam em IA de ponta a ponta, no benchmark citado</div>
          </div>
        </div>
      </div>
    </section>
  );
}
