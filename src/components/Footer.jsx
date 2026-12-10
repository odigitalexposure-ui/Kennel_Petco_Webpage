import { Phone, MapPin, MessageCircle } from 'lucide-react';
import { BRAND_ASSETS, BUSINESS_INFO, buildWhatsAppUrl } from '../data/petData';
import SocialLinks from './SocialLinks';
import './Footer.css';

const QUICK_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
];

export default function Footer() {
  const handleScroll = (e, id) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="kp-footer">
      <div className="kp-container">
        <div className="kp-footer-grid">
          {/* LEFT: Logo, Brand Name, Short Business Description */}
          <div className="kp-footer-col">
            <div className="kp-footer-brand">
              <img
                src={BRAND_ASSETS.logo}
                alt="Kennel Petco Logo"
                className="kp-footer-logo"
                width="48"
                height="48"
                loading="lazy"
              />
              <div>
                <span className="kp-footer-kennel">KENNEL</span>
                <span className="kp-footer-petco">petco</span>
              </div>
            </div>
            <p className="kp-footer-desc">
              Complete Pet Care Services at Pailan, D H Road, Kolkata — offering healthy dog
              puppies and cats, supportive fluid therapy, vaccination, nail trimming,
              anal gland cleaning, and dog training &amp; walking.
            </p>
            <span className="kp-footer-tagline">{BUSINESS_INFO.tagline}</span>
          </div>

          {/* MIDDLE: Navigation Links */}
          <div className="kp-footer-col">
            <h3 className="kp-footer-heading">Explore</h3>
            <ul className="kp-footer-links">
              {QUICK_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => handleScroll(e, link.id)}
                    className="kp-footer-link"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* RIGHT: Phone Numbers, Address, WhatsApp */}
          <div className="kp-footer-col">
            <h3 className="kp-footer-heading">Contact Details</h3>
            <ul className="kp-footer-contact-list">
              <li>
                <Phone size={17} />
                <div>
                  <a href="tel:9903475280">{BUSINESS_INFO.phones[0]}</a>
                  <span> / </span>
                  <a href="tel:7980658911">{BUSINESS_INFO.phones[1]}</a>
                </div>
              </li>
              <li>
                <MapPin size={17} />
                <span>{BUSINESS_INFO.address}</span>
              </li>
              <li>
                <MessageCircle size={17} />
                <a
                  href={buildWhatsAppUrl({
                    message: 'Hello Kennel Petco! I would like to connect with you.',
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp: +91 {BUSINESS_INFO.phones[0]}
                </a>
              </li>
            </ul>

            <div className="kp-footer-socials">
              <SocialLinks variant="dark" />
            </div>
          </div>
        </div>

        {/* Bottom Bar with Required Developer Credit */}
        <div className="kp-footer-bottom">
          <p className="kp-footer-copy">
            &copy; {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <p className="kp-footer-credit">
            Design &amp; Developed by
            <a
              href="https://www.teamdeoskolkata.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold hover:text-red-700 transition-colors duration-300 ml-1"
            >
              Digital Exposure Online Services
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
