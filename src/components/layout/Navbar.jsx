import { useEffect, useState } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import Logo from '../ui/Logo.jsx';
import Button from '../ui/Button.jsx';
import useScrollSpy from '../../hooks/useScrollSpy.js';
import { navLinks } from '../../data/content.js';
import './Navbar.css';

const sectionIds = navLinks.map((link) => link.id);

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const activeId = useScrollSpy(sectionIds);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock page scroll while the mobile menu is open; close it with Escape.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  // Close the mobile menu if the viewport grows to desktop size.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 900px)');
    const onChange = (e) => e.matches && setOpen(false);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const close = () => setOpen(false);
  const isSolid = scrolled || open;

  return (
    <header className={`navbar ${isSolid ? 'navbar--solid' : ''}`}>
      <nav className="navbar__inner container" aria-label="Primary">
        <Logo light={!isSolid} onClick={close} />

        <ul id="primary-menu" className={`navbar__links ${open ? 'is-open' : ''}`}>
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className={`navbar__link ${activeId === link.id ? 'is-active' : ''}`}
                aria-current={activeId === link.id ? 'page' : undefined}
                onClick={close}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="navbar__mobile-cta">
            <Button href="#contact" size="lg" icon={ArrowRight} onClick={close}>
              Get a free consultation
            </Button>
          </li>
        </ul>

        <div className="navbar__actions">
          <Button href="#contact" className="navbar__cta" icon={ArrowRight}>
            Get started
          </Button>
          <button
            type="button"
            className="navbar__toggle"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="primary-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>
    </header>
  );
}
