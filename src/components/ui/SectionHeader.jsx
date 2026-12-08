import Reveal from './Reveal.jsx';
import './SectionHeader.css';

/** Eyebrow + title + description, used at the top of every section. */
export default function SectionHeader({ eyebrow, title, description, align = 'center', light = false }) {
  return (
    <Reveal
      className={`section-header section-header--${align} ${light ? 'section-header--light' : ''}`}
    >
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className="section-header__title">{title}</h2>
      {description && <p className="section-header__desc">{description}</p>}
    </Reveal>
  );
}
