import { PROPOSALS } from '../data/content';

export default function Propostas() {
  return (
    <section id="propostas">
      <div className="wrap">
        <div className="eyebrow">
          <span className="idx">05</span>
          <span>as três propostas</span>
          <span className="line" />
          <span>uma peça sem a outra não fecha</span>
        </div>

        <div className="section-head">
          <h2>Reduzir o custo por entrega, comprovar a qualidade e formar pessoas para escalar.</h2>
          <p className="lead">
            Cada proposta ataca uma parte diferente da mesma aritmética. Nenhuma funciona sozinha:
            sem a auditoria, o blueprint vira commodity insegura; sem o flywheel, as duas dependem de
            um sênior por projeto; sem o blueprint, a auditoria fica cara de rodar.
          </p>
        </div>

        <div className="proposals">
          {PROPOSALS.map((proposal) => (
            <article className="proposal" key={proposal.id}>
              <div className="pi">{proposal.index}</div>
              <h3>{proposal.title}</h3>
              <div className="thesis">{proposal.thesis}</div>
              <p className="body">{proposal.body}</p>
              <dl>
                {proposal.metrics.map((metric) => (
                  <div key={metric.label}>
                    <dt>{metric.label}</dt>
                    <dd>{metric.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="guard">{proposal.guardrail}</div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
