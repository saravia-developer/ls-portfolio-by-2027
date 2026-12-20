function Project({ project }) {
  const { title, description, category, number, tags, status } = project;

  return (
    <article className="project-card" key={project.number}>
      <div className={`project-visual project-visual--${project.visual}`}>
        {/* <div className="mock-window">
          <div className="mock-window__bar">
            <i />
            <i />
            <i />
            <span>
              {project.visual === "petlu"
                ? "petlu.app"
                : project.visual === "commerce"
                  ? "store.dashboard"
                  : "booking.panel"}
            </span>
          </div>
          <div className="mock-window__body">
            {project.visual === "petlu" ? (
              <>
                <div className="mock-sidebar">
                  <b>p.</b>
                  <i />
                  <i />
                  <i />
                  <i />
                </div>
                <div className="mock-content">
                  <small>RESUMEN GENERAL</small>
                  <b>Panel de gestión</b>
                  <div className="mock-metrics">
                    <i />
                    <i />
                    <i />
                  </div>
                  <div className="mock-chart">
                    <span />
                    <span />
                    <span />
                    <span />
                    <span />
                    <span />
                    <span />
                  </div>
                </div>
              </>
            ) : project.visual === "commerce" ? (
              <>
                <div className="mock-store-head">
                  <b>
                    SHOP<span>.</span>
                  </b>
                  <i />
                  <i />
                  <i />
                </div>
                <div className="mock-products">
                  <i />
                  <i />
                  <i />
                </div>
                <div className="mock-store-line" />
              </>
            ) : (
              <>
                <div className="mock-booking-head">
                  <b>Agenda de reservas</b>
                  <span>＋ Nueva reserva</span>
                </div>
                <div className="mock-calendar">
                  {Array.from({ length: 21 }, (_, i) => (
                    <i key={i} />
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
        <span className="visual-glow" /> */}
        <img src={project.image} alt={project.title} width="100%" />
      </div>
      <div className="project-info">
        <div className="project-info__top">
          <span>{project.category}</span>
          <span className="project-number">{project.number}</span>
        </div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="project-tags">
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        {/* <div className="project-status">
          <span className="status-dot" />
          {project.status}
        </div> */}
      </div>
    </article>
  );
}

export default Project;