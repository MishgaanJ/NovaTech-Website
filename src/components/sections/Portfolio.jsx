import { ArrowRight } from 'lucide-react';
import SectionHeader from '../ui/SectionHeader.jsx';
import Reveal from '../ui/Reveal.jsx';
import Button from '../ui/Button.jsx';
import ProjectCard from '../ui/ProjectCard.jsx';
import { projects } from '../../data/content.js';
import './Portfolio.css';

export default function Portfolio() {
  return (
    <section id="portfolio" className="section portfolio">
      <div className="container">
        <SectionHeader
          eyebrow="Portfolio"
          title="Results we are proud of"
          description="A selection of recent engagements where our teams delivered measurable impact for clients across industries."
        />

        <div className="portfolio__grid">
          {projects.map((project, i) => (
            <Reveal key={project.title} delay={i * 120}>
              <ProjectCard {...project} />
            </Reveal>
          ))}
        </div>

        <Reveal className="portfolio__cta">
          <p>Have a project in mind?</p>
          <Button href="#contact" icon={ArrowRight}>
            Let&apos;s build it together
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
