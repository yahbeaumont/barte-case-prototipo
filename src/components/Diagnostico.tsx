import { DIAGNOSTIC } from '../data/content';

export default function Diagnostico() {
  return (
    <section id="diagnostico">
      <div className="wrap">
        <div className="eyebrow">
          <span className="idx">01</span>
          <span>diagnóstico</span>
          <span className="line" />
          <span>o ativo é o método</span>
        </div>

        <div className="section-head">
          <h2>O produto já provou que funciona. O que não escala é a forma de entregá-lo.</h2>
          <p className="lead">
            Buser, Sallve e Comp mostram resultado concreto em produção financeira. O problema é que
            a prova mora na cabeça de meia dúzia de pessoas — e cada novo cliente exige refazer o
            caminho desde a folha em branco.
          </p>
        </div>

        <div className="cases">
          {DIAGNOSTIC.cases.map((item) => (
            <div className="case" key={item.name}>
              <div className="name">{item.name}</div>
              <div className="res">{item.result}</div>
              <div className="det">{item.detail}</div>
            </div>
          ))}
        </div>

        <div className="grid-2">
          {DIAGNOSTIC.bottlenecks.map((item, index) => (
            <div className="cell" key={item.title}>
              <div className="k">{String(index + 1).padStart(2, '0')} · gargalo</div>
              <h3>{item.title}</h3>
              <p style={{ marginTop: 10 }}>{item.text}</p>
            </div>
          ))}
        </div>

        <p className="lead" style={{ marginTop: 40, maxWidth: '78ch' }}>
          O ativo defensável não é o agente. É o método de colocar um agente em produção financeira
          sem quebrar a empresa do cliente. Enquanto ele não vira componente, cada FDE resolve o
          mesmo problema pela quinta vez com outro vocabulário — e o conhecimento morre no projeto.
        </p>
      </div>
    </section>
  );
}
