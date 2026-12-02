import { FAQ, FAQ_COUNT } from '../data/content';

export default function Faq() {
  let counter = 0;

  return (
    <section id="defesa">
      <div className="wrap">
        <div className="eyebrow">
          <span className="idx">07</span>
          <span>perguntas frequentes</span>
          <span className="line" />
          <span>{FAQ_COUNT} objeções</span>
        </div>

        <div className="section-head">
          <h2>Como as propostas funcionam na prática?</h2>
          <p className="lead">
            Entenda como cada proposta se aplica, quais cuidados ela exige e como as premissas podem ser verificadas no piloto.
          </p>
        </div>

        <div className="faq">
          {FAQ.map((group) => (
            <div className="faq-group" key={group.id}>
              <div className="faq-group-head">
                <span>{group.label}</span>
                <span>{group.items.length} objeções</span>
              </div>
              {group.items.map((item) => {
                counter += 1;
                return (
                  <details className="item" key={item.q}>
                    <summary>
                      <span className="qn">{String(counter).padStart(2, '0')}</span>
                      <span>“{item.q}”</span>
                      <span className="plus" aria-hidden="true">
                        +
                      </span>
                    </summary>
                    <div className="answer">
                      <p>{item.a}</p>
                    </div>
                  </details>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
