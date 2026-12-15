import { technologyGroups } from "../data/technologies";

export default function Technologies() {
  return (
    <section
      className="section technologies"
      id="tecnologias"
      aria-labelledby="technologies-title"
    >
      <div className="section-heading">
        <div>
          <p className="eyebrow">BASE TÉCNICA</p>
          <h2 id="technologies-title">
            Tecnologias & ferramentas<span className="accent">.</span>
          </h2>
        </div>
      </div>
      {technologyGroups.map(({ title, icon: Icon, badges }) => (
        <div className="tech-row" key={title}>
          <h3>
            <span aria-hidden="true">
              <Icon size={16} style={{ verticalAlign: "text-bottom" }} />
            </span>{" "}
            {title}
          </h3>
          <ul className="tags">
            {badges.map(({ name, src }) => (
              <li key={name}>
                <img src={src} alt={name} height="28" loading="lazy" />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
