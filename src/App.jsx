import { useEffect, useState } from "react";
import {
  Check,
  MousePointer2,
  Workflow,
  Wrench,
} from "lucide-react";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Projects from "./sections/projects/Projects";
import Technologies from "./sections/tech/Technologies";
import Services from "./sections/services/Services";
import WhatsAppFloatingForm from "./components/WhatsAppFloatingForm/WhatsAppFloatingForm";
import Hero from "./sections/hero/Hero";
import Contact from "./sections/contact/Contact";



function App() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("inicio");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const ids = [
        "inicio",
        "sobre-mi",
        "servicios",
        "tecnologias",
        "proyectos",
        "proceso",
        "contacto",
      ];
      const current = ids
        .map((id) => document.getElementById(id))
        .filter(Boolean)
        .filter((el) => el.getBoundingClientRect().top <= 150)
        .pop();
      if (current) setActive(current.id);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);


  return (
    <>
      <Header scrolled={scrolled} active={active} />

      <main>
        <Hero />

        <section className="about section section-wrap" id="sobre-mi">
          <div className="section-kicker">01 / SOBRE MÍ</div>
          <div className="about__grid">
            <div>
              <h2>
                Desarrollo con visión de{" "}
                <span className="gradient-text">producto.</span>
              </h2>
            </div>
            <div className="about__body">
              <p className="large-copy">
                No se trata solo de escribir código. Se trata de entender un
                problema, diseñar una solución y construir tecnología que tenga
                sentido.
              </p>
              <p>
                Trabajo en el desarrollo de aplicaciones web desde el frontend
                hasta el backend. Me interesa especialmente crear sistemas que
                simplifiquen procesos, conecten información y puedan crecer
                junto con cada negocio.
              </p>
              <div className="about__signature">
                <span className="signature-line" />{" "}
                <span>De la idea a producción, paso a paso.</span>
              </div>
            </div>
          </div>
          <div className="about__stats">
            <div>
              <strong>01</strong>
              <span>Enfoque integral</span>
            </div>
            <div>
              <strong>02</strong>
              <span>Soluciones a medida</span>
            </div>
            <div>
              <strong>03</strong>
              <span>Aprendizaje continuo</span>
            </div>
          </div>
        </section>

        <Services />

        <Technologies />

        <Projects />

        <section className="process section section-wrap" id="proceso">
          <div className="section-kicker">05 / CÓMO TRABAJO</div>
          <div className="section-heading section-heading--compact">
            <h2>
              Un proceso claro.{" "}
              <span className="gradient-text">Mejores resultados.</span>
            </h2>
            <p>
              Cada proyecto necesita dirección, comunicación y una ejecución
              ordenada.
            </p>
          </div>
          <div className="process-line">
            {[
              {
                n: "01",
                t: "Entender",
                d: "Conocer el negocio, el problema y los objetivos.",
              },
              {
                n: "02",
                t: "Planificar",
                d: "Definir alcance, estructura y prioridades.",
              },
              {
                n: "03",
                t: "Construir",
                d: "Desarrollar, integrar y validar cada parte.",
              },
              {
                n: "04",
                t: "Entregar",
                d: "Publicar, documentar y acompañar la evolución.",
              },
            ].map((s, i) => (
              <article className="process-step" key={s.n}>
                <span className="process-step__number">{s.n}</span>
                <div className="process-step__icon">
                  {[<MousePointer2 />, <Workflow />, <Wrench />, <Check />][i]}
                </div>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </article>
            ))}
          </div>
        </section>

        <Contact />
      </main>

      <Footer />
      <WhatsAppFloatingForm phoneNumber={977587669} />
    </>
  );
}

export default App;
