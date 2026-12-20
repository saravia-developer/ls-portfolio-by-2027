import { Sparkles } from "lucide-react";
import { projects } from "../../utils/projects";
import Project from "./components/Project";

function Projects() {
  return (
    <section className="projects section section-wrap" id="proyectos">
      <div className="section-heading">
        <div>
          <div className="section-kicker">04 / TRABAJO SELECCIONADO</div>
          <h2>
            Proyectos con <span className="gradient-text">propósito.</span>
          </h2>
        </div>
        <p>
          Una muestra de productos, desarrollos e implementaciones en los que he
          trabajado.
        </p>
      </div>
      <div className="project-list">
        {projects.map((project) => (
          <Project key={project.number} project={project} />
        ))}
      </div>
      <p className="projects-note">
        <Sparkles size={15} /> Los proyectos se presentan como casos de trabajo.
        Los enlaces públicos y capturas reales se pueden incorporar cuando estén
        disponibles.
      </p>
    </section>
  );
}

export default Projects;
