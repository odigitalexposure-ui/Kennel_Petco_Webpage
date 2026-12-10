import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, MessageCircle, Phone } from 'lucide-react';
import { BRAND_ASSETS, BUSINESS_INFO, buildWhatsAppUrl } from '../data/petData';
import './Navbar.css';

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ activeSection, onSelectSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    document.body.style.overflow = '';
    setMobileOpen(false);
    if (onSelectSection) {
      onSelectSection(id);
    }

    requestAnimationFrame(() => {
      const target = document.getElementById(id);
      if (!target) return;
      const navOffset = id === 'home' ? 0 : 74;
      const top = Math.max(
        0,
        target.getBoundingClientRect().top + window.scrollY - navOffset
      );
      window.scrollTo({ top, behavior: 'smooth' });
      window.history.replaceState(null, '', `#${id}`);
    });
  };

  const whatsappHref = buildWhatsAppUrl({
    message: 'Hello Kennel Petco! I would like to enquire about your pet care services.',
  });

  return (
    <header className={`kp-navbar ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="kp-container kp-navbar-inner">
        {/* Brand Logo */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, 'home')}
          className="kp-brand"
          aria-label="Kennel Petco Home"
        >
          <span className="kp-brand-logo-wrap">
            <img
              src={BRAND_ASSETS.logo}
              alt="Kennel Petco Logo"
              className="kp-brand-logo"
              width="44"
              height="44"
            />
          </span>
          <span className="kp-brand-text">
            <span className="kp-brand-kennel">KENNEL</span>
            <span className="kp-brand-petco">petco</span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="kp-nav-links" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleNavClick(e, link.id)}
                className={`kp-nav-link ${isActive ? 'is-active' : ''}`}
                aria-current={isActive ? 'page' : undefined}
              >
                {isActive && (
                  <motion.span
                    layoutId="kp-active-nav-pill"
                    className="kp-nav-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="kp-nav-label">{link.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="kp-nav-actions">
          <a
            href={`tel:${BUSINESS_INFO.phones[0]}`}
            className="kp-nav-call"
            aria-label="Call Kennel Petco"
            title="Call Kennel Petco"
          >
            <Phone size={18} />
          </a>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="kp-btn kp-btn-green kp-nav-wa"
          >
            <MessageCircle size={17} />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            className="kp-hamburger"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="kp-mobile-drawer"
          >
            <nav className="kp-mobile-nav" aria-label="Mobile Navigation">
              {NAV_LINKS.map((link, idx) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={(e) => handleNavClick(e, link.id)}
                    className={`kp-mobile-link ${isActive ? 'is-active' : ''}`}
                  >
                    <span className="kp-mobile-index">0{idx + 1}</span>
                    <span>{link.label}</span>
                  </a>
                );
              })}
            </nav>

            <div className="kp-mobile-footer">
              <div className="kp-mobile-phones">
                <Phone size={16} />
                <span>{BUSINESS_INFO.phones.join(' / ')}</span>
              </div>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="kp-btn kp-btn-green kp-mobile-wa"
                onClick={() => setMobileOpen(false)}
              >
                <MessageCircle size={18} />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
