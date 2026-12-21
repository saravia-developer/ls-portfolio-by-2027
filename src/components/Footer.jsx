import { profile } from "../config";

function Footer() {
  return (
    <footer className="footer section-wrap">
      <a className="brand" href="#inicio">
        <span className="brand__mark">&lt;/&gt;</span>
        <span>
          dev<span className="brand__dot">.</span>portfolio
        </span>
      </a>

      <span>Diseñado y desarrollado con intención.</span>

      <div></div>

      <a
        href="#inicio"
        className="footer__back-top"
        aria-label="Volver al inicio"
        title="Volver arriba"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 19V5" />
          <path d="m5 12 7-7 7 7" />
        </svg>
      </a>

      <small>
        © {new Date().getFullYear()} {profile.name}. Todos los derechos
        reservados.
      </small>
    </footer>
  );
}

export default Footer;
