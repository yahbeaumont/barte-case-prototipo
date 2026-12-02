const LINKS = [
  { href: '#diagnostico', label: 'Diagnóstico' },
  { href: '#harness', label: 'Harness' },
  { href: '#modelo', label: 'Modelo' },
  { href: '#propostas', label: 'Propostas' },
  { href: '#defesa', label: 'FAQ' },
];

export default function Nav() {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <div className="brand">
          <b>barte</b>
          <span>ai services · case</span>
        </div>
        <nav className="nav" aria-label="Seções do documento">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <a className="nav-cta" href="#tese">
          Resumo
        </a>
      </div>
    </header>
  );
}
