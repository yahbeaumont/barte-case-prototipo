export default function Footer() {
  return (
    <footer>
      <div className="wrap footer-inner">
        <div className="fl">
          <p className="footer-note">
            Case de contratação para Forward Deployed Engineer Sênior. Dados sintéticos, hipóteses
            declaradas e nenhuma conexão com sistemas financeiros reais.
          </p>
          <nav className="social-links" aria-label="Redes sociais">
            <a
              className="social-link"
              href="https://x.com/beaumonthay"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X: @beaumonthay"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M18.901 1.153h3.68l-8.04 9.188 9.46 12.506h-7.406l-5.8-7.584-6.64 7.584H.473l8.598-9.823L0 1.153h7.594l5.24 6.93 6.067-6.93zM17.61 20.644h2.04L6.485 3.24H4.298z"
                />
              </svg>
              <span>@beaumonthay</span>
            </a>
            <a
              className="social-link"
              href="https://instagram.com/yahbeaumont"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram: yahbeaumont"
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle className="social-icon-dot" cx="18" cy="6" r="1" />
              </svg>
              <span>yahbeaumont</span>
            </a>
            <a
              className="social-link"
              href="https://github.com/yahbeaumont"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub: yahbeaumont"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.726-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.729.083-.729 1.205.084 1.84 1.237 1.84 1.237 1.07 1.833 2.807 1.303 3.492.996.108-.775.418-1.305.762-1.604-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.468-2.38 1.235-3.22-.124-.303-.535-1.523.117-3.176 0 0 1.008-.322 3.3 1.23.96-.267 1.985-.4 3.005-.405 1.02.005 2.045.138 3.005.405 2.29-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.873.119 3.176.77.84 1.232 1.91 1.232 3.22 0 4.61-2.805 5.625-5.475 5.92.43.372.823 1.103.823 2.222 0 1.604-.015 2.896-.015 3.29 0 .32.216.694.825.576A12.005 12.005 0 0 0 24 12.297c0-6.627-5.373-12-12-12"
                />
              </svg>
              <span>yahbeaumont</span>
            </a>
          </nav>
        </div>
        <div className="fm">
          harness · eval · blueprints
          <br />
          CAPP R$ 41k → R$ 12k · hipótese
          <br />
          2026
        </div>
      </div>
    </footer>
  );
}
