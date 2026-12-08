import { ArrowRight } from 'lucide-react';

/** Card describing a single service offering. */
export default function ServiceCard({ icon: Icon, title, text, index }) {
  return (
    <article className="service-card">
      <span className="service-card__number" aria-hidden="true">
        {String(index + 1).padStart(2, '0')}
      </span>
      <div className="service-card__icon">
        <Icon size={26} aria-hidden="true" />
      </div>
      <h3 className="service-card__title">{title}</h3>
      <p className="service-card__text">{text}</p>
      <a href="#contact" className="service-card__link" aria-label={`Talk to us about ${title}`}>
        Learn more <ArrowRight size={16} aria-hidden="true" />
      </a>
    </article>
  );
}
