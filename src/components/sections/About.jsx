import { CircleCheck, Award } from 'lucide-react';
import SectionHeader from '../ui/SectionHeader.jsx';
import Reveal from '../ui/Reveal.jsx';
import Button from '../ui/Button.jsx';
import { aboutValues, aboutHighlights } from '../../data/content.js';
import './About.css';

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container about__grid">
        <div className="about__intro">
          <SectionHeader
            align="left"
            eyebrow="About us"
            title="A technology partner that thinks like a founder"
            description="For over a decade, NovaTech Solutions has helped companies turn bold ideas into reliable products. We combine product strategy, world-class design and senior engineering into one accountable team."
          />

          <Reveal as="ul" className="about__highlights" delay={100}>
            {aboutHighlights.map((item) => (
              <li key={item}>
                <CircleCheck size={20} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </Reveal>

          <Reveal className="about__cta" delay={200}>
            <Button href="#services" variant="ghost" size="lg">
              Explore our services
            </Button>
          </Reveal>
        </div>

        <div className="about__side">
          <Reveal className="about__badge">
            <Award size={28} aria-hidden="true" />
            <div>
              <strong>12+ years</strong>
              <span>of building software that matters</span>
            </div>
          </Reveal>

          <div className="about__values">
            {aboutValues.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 90}>
                <div className="value-card">
                  <div className="value-card__icon">
                    <Icon size={22} aria-hidden="true" />
                  </div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
