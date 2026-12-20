import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

function Header({ props, scrolled, active }) {
  const [menuOpen, setMenuOpen] = useState(false);
  
  const closeMenu = () => setMenuOpen(false);

  const navItems = [
    ["inicio", "Inicio"],
    ["sobre-mi", "Sobre mí"],
    ["servicios", "Servicios"],
    ["tecnologias", "Tecnologías"],
    ["proyectos", "Proyectos"],
    ["contacto", "Contacto"],
  ];

  return (
    <header className={`header ${scrolled ? "header--scrolled" : ""}`}>
      <a className="brand" href="#inicio" onClick={closeMenu}>
        <span className="brand__mark">&lt;/&gt;</span>
        <span>
          dev<span className="brand__dot">.</span>portfolio
        </span>
      </a>
      <button
        className="menu-toggle"
        aria-label="Abrir menú"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <X /> : <Menu />}
      </button>
      <nav className={menuOpen ? "nav nav--open" : "nav"}>
        {navItems.map(([id, label]) => (
          <a
            key={id}
            className={
              active === id ? "nav__link nav__link--active" : "nav__link"
            }
            href={`#${id}`}
            onClick={closeMenu}
          >
            {label}
          </a>
        ))}
        <a className="nav__contact" href="#contacto" onClick={closeMenu}>
          Hablemos <ArrowUpRight size={15} />
        </a>
      </nav>
    </header>
  );
}

export default Header;
