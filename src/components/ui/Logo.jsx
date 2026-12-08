import { company } from '../../data/content.js';

/** Brand mark + wordmark. `light` renders white text for dark backgrounds. */
export default function Logo({ light = false, onClick }) {
  return (
    <a
      href="#home"
      className="logo"
      onClick={onClick}
      aria-label={`${company.name} ${company.suffix}, back to top`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.6rem',
        fontWeight: 800,
        fontSize: '1.2rem',
        letterSpacing: '-0.02em',
        color: light ? 'var(--white)' : 'var(--navy-900)',
      }}
    >
      <svg width="34" height="34" viewBox="0 0 32 32" aria-hidden="true">
        <defs>
          <linearGradient id="logo-gradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#3b82f6" />
            <stop offset="1" stopColor="#1e40af" />
          </linearGradient>
        </defs>
        <rect width="32" height="32" rx="8" fill="url(#logo-gradient)" />
        <path
          d="M9 23V9l14 14V9"
          fill="none"
          stroke="#fff"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span>
        {company.name}
        <span style={{ color: 'var(--blue-500)', fontWeight: 600 }}> {company.suffix}</span>
      </span>
    </a>
  );
}
