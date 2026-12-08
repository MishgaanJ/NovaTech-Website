import SectionHeader from '../ui/SectionHeader.jsx';
import Reveal from '../ui/Reveal.jsx';
import ServiceCard from '../ui/ServiceCard.jsx';
import { services } from '../../data/content.js';
import './Services.css';

export default function Services() {
  return (
    <section id="services" className="section section--muted services">
      <div className="container">
        <SectionHeader
          eyebrow="Our services"
          title="Everything you need to build and scale"
          description="From the first line of code to global scale, our specialists cover the full lifecycle of modern digital products."
        />

        <div className="services__grid">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={(i % 3) * 100}>
              <ServiceCard {...service} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
