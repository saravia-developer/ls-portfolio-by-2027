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
      <a href="#inicio">Volver arriba ↑</a>
      <small>
        © {new Date().getFullYear()} {profile.name}. Todos los derechos
        reservados.
      </small>
    </footer>
  );
}

export default Footer;