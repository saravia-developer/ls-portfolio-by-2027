import { ArrowUpRight } from "lucide-react";

function Service({ Icon, title, text, i }) {
  return (
    <article className="service-card" key={title}>
      <div className="service-card__top">
        <span className="service-card__icon">
          <Icon size={22} />
        </span>
        <span className="card-number">0{i + 1}</span>
      </div>
      <h3>{title}</h3>
      <p>{text}</p>
      <a href="#contacto" aria-label={`Consultar por ${title}`}>
        <ArrowUpRight size={19} />
      </a>
    </article>
  );
}

export default Service;