import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, MapPin, Phone, X } from "lucide-react";
import { HERO_SLIDES, BUSINESS_INFO, BRAND_ASSETS } from "../data/petData";
import { DogAnimation } from "./animations/DogAnimation";
import "./Hero.css";

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [curtainRevealed, setCurtainRevealed] = useState(false);
  const [popupOpen, setPopupOpen] = useState(false);

  useEffect(() => {
    const revealTimer = setTimeout(() => {
      setCurtainRevealed(true);
    }, 150);

    const popupTimer = setTimeout(() => {
      setPopupOpen(true);
    }, 5000);

    return () => {
      clearTimeout(revealTimer);
      clearTimeout(popupTimer);
    };
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const closePopup = useCallback(() => {
    setPopupOpen(false);
  }, []);

  useEffect(() => {
    if (!popupOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") closePopup();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [popupOpen, closePopup]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const activeSlide = HERO_SLIDES[currentSlide];

  return (
    <section id="home" className="kp-hero" aria-label="Kennel Petco Hero">
      {/* Initial Curtain Reveal */}
      <AnimatePresence>
        {!curtainRevealed && (
          <motion.div
            className="kp-hero-curtain"
            initial={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
            aria-hidden="true"
          >
            <div className="kp-curtain-inner">
              <img
                src={BRAND_ASSETS.logo}
                alt=""
                className="kp-curtain-logo"
                width="72"
                height="72"
              />
              <span className="kp-curtain-label">KENNEL PETCO</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Content */}
      <div className="kp-container kp-hero-content">
        {/* Cute Anime Dogs Animation */}
        <div className="kp-hero-dogs">
          <DogAnimation size={145} mobileSize={105} />
        </div>
        <div className="kp-hero-desktop-grid">
          <motion.div
            className="kp-hero-copy"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.85,
              delay: 0.35,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div className="kp-hero-text-group">
              <h1 className="kp-hero-title">
                Every Paw Deserves{" "}
                <span className="kp-hero-title-accent">Exceptional Care.</span>
              </h1>

              <p className="kp-hero-subtitle">
                Complete Pet Care, Grooming, Wellness &amp; Training — All Under
                One Roof.
              </p>
            </div>

            <div className="kp-hero-cta-row">
              <button
                type="button"
                onClick={() => scrollToSection("services")}
                className="kp-btn kp-btn-primary"
              >
                <span>Explore Services</span>
                <ArrowRight size={18} />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection("contact")}
                className="kp-btn kp-btn-outline-light"
              >
                <span>Contact Us</span>
              </button>
            </div>
          </motion.div>

          {/* Card-Based Slider (after heading on mobile, right column on desktop) */}
          <motion.div
            className="kp-hero-card-slider"
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              duration: 0.85,
              delay: 0.4,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div className="kp-hero-card-frame">
              <AnimatePresence initial={false} mode="sync">
                <motion.div
                  key={`card-${activeSlide.src}`}
                  className="kp-hero-card-slide"
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                >
                  <img
                    src={activeSlide.src}
                    alt={activeSlide.alt}
                    className={`kp-hero-card-img ${activeSlide.isBanner ? "is-banner" : ""}`}
                    loading="eager"
                    fetchPriority="high"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

        {/* Bottom Editorial Strip */}
        <motion.div
          className="kp-hero-bottom"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
        >
          <div className="kp-hero-meta">
            <span className="kp-hero-meta-item">
              <MapPin size={16} />
              <span>{BUSINESS_INFO.address}</span>
            </span>
            <span className="kp-hero-meta-sep" aria-hidden="true">
              •
            </span>
            <span className="kp-hero-meta-item">
              <Phone size={16} />
              <a href="tel:9903475280">{BUSINESS_INFO.phones[0]}</a>
              <span>/</span>
              <a href="tel:7980658911">{BUSINESS_INFO.phones[1]}</a>
            </span>
          </div>
        </motion.div>
      </div>

      {/* Welcome Banner Popup Modal */}
      <AnimatePresence>
        {popupOpen && (
          <motion.div
            className="kp-banner-popup"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label="Kennel Petco Welcome Banner"
            onClick={closePopup}
          >
            <motion.div
              className="kp-banner-popup-card"
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 10 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="kp-banner-popup-close"
                onClick={closePopup}
                aria-label="Close popup"
              >
                <X size={20} />
              </button>
              <img
                src={BRAND_ASSETS.banner}
                alt="Kennel Petco — Complete Pet Care Services"
                className="kp-banner-popup-img"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
