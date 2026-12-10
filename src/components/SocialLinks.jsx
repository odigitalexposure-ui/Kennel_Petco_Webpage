import { BUSINESS_INFO } from '../data/petData';
import './SocialLinks.css';

function FacebookLogo() {
  return (
    <svg viewBox="0 0 36 36" width="28" height="28" aria-hidden="true">
      <circle cx="18" cy="18" r="18" fill="#1877F2" />
      <path
        fill="#FFFFFF"
        d="M20.4 29v-9.9h3.3l.5-3.9h-3.8v-2.5c0-1.1.3-1.9 1.9-1.9h2V7.3c-.4 0-1.6-.1-3-.1-3 0-5 1.8-5 5.1v2.9H13v3.9h3.3V29h4.1z"
      />
    </svg>
  );
}

function YouTubeLogo() {
  return (
    <svg viewBox="0 0 36 26" width="30" height="22" aria-hidden="true">
      <path
        fill="#FF0000"
        d="M35.2 4.1A4.5 4.5 0 0 0 32 .9C29.2.1 18 .1 18 .1S6.8.1 4 .9A4.5 4.5 0 0 0 .8 4.1C0 6.9 0 13 0 13s0 6.1.8 8.9A4.5 4.5 0 0 0 4 25.1C6.8 25.9 18 25.9 18 25.9s11.2 0 14-.8a4.5 4.5 0 0 0 3.2-3.2c.8-2.8.8-8.9.8-8.9s0-6.1-.8-8.9z"
      />
      <path fill="#FFFFFF" d="M14.4 18.5 23.8 13l-9.4-5.5v11z" />
    </svg>
  );
}

function InstagramLogo() {
  return (
    <svg viewBox="0 0 36 36" width="28" height="28" aria-hidden="true">
      <defs>
        <linearGradient id="kp-ig-grad" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FD5949" />
          <stop offset="50%" stopColor="#D6249F" />
          <stop offset="100%" stopColor="#285AEB" />
        </linearGradient>
      </defs>
      <rect width="36" height="36" rx="9" fill="url(#kp-ig-grad)" />
      <rect
        x="7.5"
        y="7.5"
        width="21"
        height="21"
        rx="6"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.3"
      />
      <circle
        cx="18"
        cy="18"
        r="5"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.3"
      />
      <circle cx="24.5" cy="11.5" r="1.4" fill="#FFFFFF" />
    </svg>
  );
}

const LOGOS = {
  facebook: FacebookLogo,
  youtube: YouTubeLogo,
  instagram: InstagramLogo,
};

export default function SocialLinks({ variant = 'light' }) {
  return (
    <div className={`kp-social-links is-${variant}`} aria-label="Social Media Links">
      {BUSINESS_INFO.socials.map((social) => {
        const Logo = LOGOS[social.id];
        return (
          <a
            key={social.id}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            className="kp-social-btn"
            aria-label={`Visit Kennel Petco on ${social.name}`}
            title={social.name}
          >
            {Logo && <Logo />}
          </a>
        );
      })}
    </div>
  );
}
