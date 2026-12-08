import { ArrowUpRight } from 'lucide-react';

/** Portfolio case-study card with an illustrated preview. */
export default function ProjectCard({ title, category, text, metrics, tags, theme }) {
  return (
    <article className={`project-card project-card--${theme}`}>
      <div className="project-card__media" aria-hidden="true">
        <div className="project-card__screen">
          <div className="project-card__screen-top">
            <span />
            <span />
            <span />
          </div>
          <div className="project-card__screen-body">
            <div className="project-card__sidebar" />
            <div className="project-card__content">
              <div className="project-card__line project-card__line--wide" />
              <div className="project-card__tiles">
                <span />
                <span />
                <span />
              </div>
              <div className="project-card__line" />
              <div className="project-card__line project-card__line--short" />
            </div>
          </div>
        </div>
      </div>

      <div className="project-card__body">
        <span className="project-card__category">{category}</span>
        <h3 className="project-card__title">{title}</h3>
        <p className="project-card__text">{text}</p>

        <dl className="project-card__metrics">
          {metrics.map((m) => (
            <div key={m.label}>
              <dt>{m.label}</dt>
              <dd>{m.value}</dd>
            </div>
          ))}
        </dl>

        <div className="project-card__footer">
          <ul className="project-card__tags" aria-label="Technologies">
            {tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
          <a href="#contact" className="project-card__link" aria-label={`Discuss a project like ${title}`}>
            <ArrowUpRight size={20} aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}
