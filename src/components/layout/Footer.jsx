import { Mail, Phone, MapPin, ArrowUp } from 'lucide-react';
import Logo from '../ui/Logo.jsx';
import SocialIcons from '../ui/SocialIcons.jsx';
import { company, footerColumns } from '../../data/content.js';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo light />
          <p>
            We design, build and scale digital products for ambitious companies, from first
            prototype to global platform.
          </p>
          <SocialIcons className="footer__social" />
        </div>

        {footerColumns.map((col) => (
          <div key={col.title} className="footer__col">
            <h3>{col.title}</h3>
            <ul>
              {col.links.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="footer__col">
          <h3>Get in touch</h3>
          <ul className="footer__contact">
            <li>
              <Mail size={16} aria-hidden="true" />
              <a href={`mailto:${company.email}`}>{company.email}</a>
            </li>
            <li>
              <Phone size={16} aria-hidden="true" />
              <a href={`tel:${company.phone.replace(/[^+\d]/g, '')}`}>{company.phone}</a>
            </li>
            <li>
              <MapPin size={16} aria-hidden="true" />
              <span>{company.address}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer__bottom">
        <p>
          &copy; {year} {company.name} {company.suffix}. All rights reserved.
        </p>
        <a href="#home" className="footer__top">
          Back to top <ArrowUp size={16} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
