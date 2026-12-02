import { NOT_DOING, PLAN } from '../data/content';

const CHAIN = [
  {
    n: '01',
    title: 'Blueprint Factory',
    text: 'Tira o custo do esqueleto e devolve o tempo do squad para a regra do cliente.',
    effect: 'CAPP cai',
  },
  {
    n: '02',
    title: 'Modo Auditoria',
    text: 'Transforma acurácia em artefato comercial: relatório mensal com trilha até o documento.',
    effect: 'preço sobe · churn cai',
  },
  {
    n: '03',
    title: 'Flywheel de Builders',
    text: 'Faz o sênior multiplicar em vez de virar gargalo de si mesmo.',
    effect: 'capacidade sem headcount',
  },
];

export default function Composicao() {
  return (
    <section id="composicao">
      <div className="wrap">
        <div className="eyebrow">
          <span className="idx">06</span>
          <span>composição e plano</span>
          <span className="line" />
          <span>90 dias</span>
        </div>

        <div className="section-head">
          <h2>Uma peça sem a outra não fecha.</h2>
          <p className="lead">
            A ordem importa: primeiro o custo, depois a prova, depois a gente. O plano de 90 dias
            mede antes de prometer e termina com uma decisão go/no-go baseada no mesmo número do
            começo.
          </p>
        </div>

        <div className="chain">
          {CHAIN.map((row) => (
            <div className="chain-row" key={row.n}>
              <div className="cn">{row.n}</div>
              <div className="ct">{row.title}</div>
              <div className="cd">{row.text}</div>
              <div className="ce">{row.effect}</div>
            </div>
          ))}
        </div>

        <div className="plan">
          {PLAN.map((phase) => (
            <div className="phase" key={phase.window}>
              <div className="pw">dias {phase.window}</div>
              <div className="pt">{phase.title}</div>
              <p>{phase.text}</p>
            </div>
          ))}
        </div>

        <div className="notdoing">
          <span className="nl">o que eu não faria</span>
          {NOT_DOING.map((item) => (
            <span className="item" key={item}>
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
