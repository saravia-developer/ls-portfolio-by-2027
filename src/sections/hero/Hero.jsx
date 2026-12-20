import { ArrowDown, ArrowRight, Braces, Code2, MessageCircle } from "lucide-react";
import { profile } from "../../config";

function Hero() {
  return (
    <section className="hero section-wrap" id="inicio">
      <div className="hero__copy">
        <div className="eyebrow">
          <span className="status-dot" /> SIEMPRE DISPONIBLE PARA NUEVOS PROYECTOS
        </div>
        <h1>
          Ideas que se convierten en{" "}
          <span className="gradient-text">soluciones digitales.</span>
        </h1>
        <p className="hero__lead">
          Soy <strong>{profile.name}</strong>, desarrollador{" "}
          <strong>Full Stack</strong>. Diseño y construyo experiencias web,
          tiendas online y sistemas personalizados que ayudan a los negocios a
          trabajar mejor.
        </p>
        <div className="hero__actions">
          <a className="button button--primary" href="#proyectos">
            Explorar proyectos <ArrowRight size={17} />
          </a>
          <a className="button button--ghost" href="#contacto">
            Conversemos <MessageCircle size={17} />
          </a>
        </div>
        <div className="hero__meta">
          <span>
            <Code2 size={15} /> Desarrollo de extremo a extremo
          </span>
          <span>
            <span className="meta-separator" /> {profile.location}
          </span>
        </div>
      </div>
      <div className="hero__visual">
        <div className="hero__orbit hero__orbit--one" />
        <div className="hero__orbit hero__orbit--two" />
        <div className="hero__photo-frame">
          <img
            src="/images/profile-2.png"
            alt="Retrato profesional del desarrollador"
          />
          <div className="photo-shade" />
        </div>
        <div className="floating-card floating-card--code">
          <span className="floating-card__icon">
            <Braces size={17} />
          </span>
          <span>
            <b>Clean code</b>
            <small>Construido con intención</small>
          </span>
        </div>
        <div className="floating-card floating-card--stack">
          <span className="stack-pulse" />
          <span>
            <b>Full Stack</b>
            <small>Frontend + Backend</small>
          </span>
        </div>
        <div className="hero__index">
          01 <span /> 07
        </div>
      </div>
      <a className="scroll-cue" href="#sobre-mi">
        <span>SCROLL PARA EXPLORAR</span>
        <ArrowDown size={15} />
      </a>
      <div className="hero__grid-bg" />
    </section>
  );
}

export default Hero;
