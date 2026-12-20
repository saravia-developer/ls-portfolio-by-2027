import { technologies } from "../../utils/technologies";
import Technology from "./components/Technology";

function Technologies() {
  return (
    <section className="tech section section-wrap" id="tecnologias">
      <div className="section-kicker">03 / STACK TECNOLÓGICO</div>
      <div className="section-heading section-heading--compact">
        <h2>
          Las herramientas detrás de{" "}
          <span className="gradient-text">cada solución.</span>
        </h2>
        <p>
          Una selección de tecnologías con las que trabajo para construir
          productos mantenibles y escalables.
        </p>
      </div>
      <div className="tech-grid">
        {technologies.map(([group, ...items], i) => (
          <Technology key={i} i={i} group={group} items={items} />
        ))}
      </div>
    </section>
  );
}

export default Technologies;