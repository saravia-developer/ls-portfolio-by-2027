function Technology({ group, items, i }) {
  return (
    <article className="tech-card" key={group}>
      <div className="tech-card__head">
        <span>0{i + 1}</span>
        <h3>{group}</h3>
      </div>
      <div className="tech-tags">
        {items.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
    </article>
  );
}

export default Technology;