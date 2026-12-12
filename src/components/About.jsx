import { motion } from 'framer-motion';
import { HeartHandshake, ShieldCheck, Sparkles, Stethoscope } from 'lucide-react';
import { DYNAMIC_GALLERY_IMAGES, BUSINESS_INFO } from '../data/petData';
import './About.css';

const CARE_VALUES = [
  {
    icon: HeartHandshake,
    title: 'Compassionate Handling',
    text: 'Every puppy, dog, and cat is cared for with patience, gentle hands, and calm reassurance.',
  },
  {
    icon: ShieldCheck,
    title: 'Clean & Hygienic Spaces',
    text: 'Sanitized grooming tools, fresh bedding, and tidy kennel routines keep companions comfortable.',
  },
  {
    icon: Stethoscope,
    title: 'Responsible Wellness Support',
    text: 'From scheduled vaccinations to supportive saline hydration, care is approached thoughtfully and responsibly.',
  },
  {
    icon: Sparkles,
    title: 'Honest Breed Guidance',
    text: 'We help families choose a companion whose energy, size, and coat care match their everyday home life.',
  },
];

export default function About() {
  const mainPhoto = DYNAMIC_GALLERY_IMAGES[1]?.src || DYNAMIC_GALLERY_IMAGES[0]?.src;
  const secondaryPhoto = DYNAMIC_GALLERY_IMAGES[24]?.src || DYNAMIC_GALLERY_IMAGES[2]?.src;

  return (
    <section id="about" className="kp-about" aria-labelledby="about-heading">
      <div className="kp-container kp-about-grid">
        {/* Left: Asymmetric Editorial Collage */}
        <motion.div
          className="kp-about-visual"
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <div className="kp-about-frame-main">
            <img
              src={mainPhoto}
              alt="Puppy cared for at Kennel Petco"
              className="kp-about-img-main"
              loading="lazy"
            />
          </div>

          <div className="kp-about-frame-accent">
            <img
              src={secondaryPhoto}
              alt="Blue-eyed Husky puppy at Kennel Petco"
              className="kp-about-img-accent"
              loading="lazy"
            />
          </div>

          <div className="kp-about-badge">
            <span className="kp-about-badge-kicker">PAILAN, D H ROAD, KOLKATA</span>
            <p className="kp-about-badge-text">{BUSINESS_INFO.subTagline}</p>
          </div>
        </motion.div>

        {/* Right: Narrative & Values */}
        <motion.div
          className="kp-about-body"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }}
        >
          <div className="kp-about-top-tags">
            <div className="kp-eyebrow kp-about-eyebrow">
              <span>01 — About Kennel Petco</span>
            </div>
            <div className="kp-about-exp-pill">
              <span className="kp-about-exp-num">25 Years</span>
              <span className="kp-about-exp-label">Experience</span>
            </div>
            <div className="kp-about-home-pill">
              <span>Home Visits • Dogs &amp; Cats</span>
            </div>
          </div>

          <h2 id="about-heading" className="kp-about-title">
            Warm, Attentive Pet Care Built Around{' '}
            <span className="kp-about-title-italic">Trust &amp; Wellbeing.</span>
          </h2>

          <blockquote className="kp-about-quote">
            “Healthy Pets, Happy Homes, Better Lives — because every companion deserves
            thoughtful care from day one.”
          </blockquote>

          <p className="kp-about-copy">
            Backed by <strong>25 years of dedicated experience</strong> and located at{' '}
            <strong>Pailan, D H Road, Kolkata</strong>, <strong>Kennel Petco</strong> brings
            together healthy dog puppies, cats, routine hygiene, wellness support, and
            structured dog training under one welcoming roof. We also provide{' '}
            <strong>home visit services for both dogs and cats</strong> so your companions
            can receive calm, attentive care right at your doorstep.
          </p>

          <div className="kp-about-values">
            {CARE_VALUES.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="kp-value-card">
                  <div className="kp-value-icon">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3 className="kp-value-title">{item.title}</h3>
                    <p className="kp-value-text">{item.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
