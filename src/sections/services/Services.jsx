import { services } from "../../utils/services";
import Service from "./components/Service";

function Services() {
  return (
    <section className="services section section-wrap" id="servicios">
      <div className="section-heading">
        <div>
          <div className="section-kicker">02 / QUÉ HAGO</div>
          <h2>
            Servicios para{" "}
            <span className="gradient-text">construir mejor.</span>
          </h2>
        </div>
        <p>
          Soluciones digitales pensadas alrededor de tus objetivos, tus usuarios
          y la forma en que funciona tu negocio.
        </p>
      </div>
      <div className="service-grid">
        {services.map(({ icon, title, text }, i) => (
          <Service key={title} Icon={icon} title={title} text={text} i={i} />
        ))}
      </div>
    </section>
  );
}

export default Services;