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
    </section>
  );
}

export default Projects;
