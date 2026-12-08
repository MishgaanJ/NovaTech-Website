import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import SectionHeader from '../ui/SectionHeader.jsx';
import Reveal from '../ui/Reveal.jsx';
import ContactForm from './ContactForm.jsx';
import { company } from '../../data/content.js';
import './Contact.css';

const details = [
  { icon: Mail, label: 'Email us', value: company.email, href: `mailto:${company.email}` },
  { icon: Phone, label: 'Call us', value: company.phone, href: `tel:${company.phone.replace(/[^+\d]/g, '')}` },
  { icon: MapPin, label: 'Visit us', value: company.address },
  { icon: Clock, label: 'Working hours', value: 'Mon to Fri, 9:00 to 18:00 CST' },
];

export default function Contact() {
  return (
    <section id="contact" className="section section--dark contact">
      <div className="contact__glow" aria-hidden="true" />
      <div className="container contact__grid">
        <div className="contact__info">
          <SectionHeader
            light
            align="left"
            eyebrow="Contact"
            title="Let's build something great together"
            description="Tell us about your project and we'll get back to you with a tailored plan, timeline and estimate within one business day."
          />

          <Reveal as="ul" className="contact__details" delay={100}>
            {details.map(({ icon: Icon, label, value, href }) => (
              <li key={label}>
                <div className="contact__icon">
                  <Icon size={20} aria-hidden="true" />
                </div>
                <div>
                  <span>{label}</span>
                  {href ? <a href={href}>{value}</a> : <p>{value}</p>}
                </div>
              </li>
            ))}
          </Reveal>
        </div>

        <Reveal delay={150}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
