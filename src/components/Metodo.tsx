import { METHOD_NOTES } from '../data/content';

export default function Metodo() {
  return (
    <section id="metodo">
      <div className="wrap">
        <div className="eyebrow">
          <span className="idx">08</span>
          <span>método e limites</span>
          <span className="line" />
          <span>o que isto é e o que não é</span>
        </div>

        <div className="section-head">
          <h2>Uma demonstração, não um produto em produção.</h2>
          <p className="lead">
            Este site existe para tornar o argumento verificável: mostrar a lógica de decisão do
            harness e a aritmética do modelo. Ele não é um sistema financeiro, não processa
            pagamentos e não representa um cliente real.
          </p>
        </div>

        <div className="grid-2">
          {METHOD_NOTES.map((note, index) => (
            <div className="cell" key={note}>
              <div className="k">{String(index + 1).padStart(2, '0')} · nota de método</div>
              <p>{note}</p>
            </div>
          ))}
        </div>

        <p className="small" style={{ marginTop: 28, maxWidth: '88ch' }}>
          O material de origem cita números públicos de cases e benchmarks de mercado. Eles são
          reproduzidos aqui como citação, não como verificação independente: não foram auditados
          nesta entrega. Onde a proposta depende de um número interno da Barte — CAPP baseline, taxa
          de reuso, elasticidade de preço do add-on e custo real de rampa — o texto trata
          explicitamente como hipótese a medir nos primeiros quinze dias.
        </p>
      </div>
    </section>
  );
}
