import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Dog,
  Droplets,
  Syringe,
  Scissors,
  Sparkles,
  Footprints,
  Home,
  MessageCircle,
  Info,
} from 'lucide-react';
import {
  CORE_SERVICES,
  HOME_VISIT_SERVICE,
  BREED_CATEGORIES,
  buildWhatsAppUrl,
} from '../data/petData';
import './Services.css';

const SERVICE_ICONS = {
  'puppies-and-cats': Dog,
  'saline-therapy': Droplets,
  vaccination: Syringe,
  'nail-trimming': Scissors,
  'anal-gland-cleaning': Sparkles,
  'training-and-walking': Footprints,
};

const INITIAL_BREED_COUNT = 4;

export default function Services() {
  const [activeCategoryId, setActiveCategoryId] = useState('medium');
  const [showAllBreeds, setShowAllBreeds] = useState(false);

  const activeCategory =
    BREED_CATEGORIES.find((cat) => cat.id === activeCategoryId) || BREED_CATEGORIES[0];

  const visibleBreeds = showAllBreeds
    ? activeCategory.breeds
    : activeCategory.breeds.slice(0, INITIAL_BREED_COUNT);

  const hasMoreBreeds = activeCategory.breeds.length > INITIAL_BREED_COUNT;

  return (
    <section id="services" className="kp-services" aria-labelledby="services-heading">
      <div className="kp-container">
        {/* Section Header */}
        <motion.div
          className="kp-services-header"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <div className="kp-eyebrow kp-services-eyebrow">
              <span>02 — Services &amp; Breeds</span>
            </div>
            <h2 id="services-heading" className="kp-services-title">
              Complete Care,{' '}
              <span className="kp-services-title-accent">Tailored to Every Companion.</span>
            </h2>
          </div>

          <p className="kp-services-lead">
            From welcoming a healthy puppy or cat to routine hygiene, supportive wellness,
            and structured dog training — explore our core services and breed directory.
          </p>
        </motion.div>

        {/* Core Services Grid */}
        <div className="kp-services-grid">
          {CORE_SERVICES.map((service, index) => {
            const Icon = SERVICE_ICONS[service.id] || Dog;
            const waHref = buildWhatsAppUrl({
              message: `Hello Kennel Petco! I would like to enquire about: ${service.title}.`,
            });

            return (
              <motion.article
                key={service.id}
                className={`kp-service-card is-${service.accent}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                whileHover={{ y: -5 }}
              >
                <div className="kp-service-top">
                  <span className="kp-service-num">{service.number}</span>
                  <span className="kp-service-cat">{service.category}</span>
                </div>

                <div className="kp-service-icon-wrap">
                  <Icon size={24} />
                </div>

                <h3 className="kp-service-title">{service.title}</h3>
                <p className="kp-service-desc">{service.description}</p>

                <ul className="kp-service-list">
                  {service.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="kp-service-wa"
                >
                  <MessageCircle size={16} />
                  <span>Enquire on WhatsApp</span>
                </a>
              </motion.article>
            );
          })}
        </div>

        {/* Featured Home Visit Service (Dogs & Cats) */}
        <motion.article
          className="kp-home-visit-card"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <div className="kp-home-visit-left">
            <div className="kp-home-visit-badges">
              <span className="kp-service-num">{HOME_VISIT_SERVICE.number}</span>
              <span className="kp-home-visit-tag">{HOME_VISIT_SERVICE.category}</span>
            </div>

            <div className="kp-home-visit-title-row">
              <div className="kp-home-visit-icon">
                <Home size={24} />
              </div>
              <h3 className="kp-home-visit-title">{HOME_VISIT_SERVICE.title}</h3>
            </div>

            <p className="kp-home-visit-desc">{HOME_VISIT_SERVICE.description}</p>
          </div>

          <div className="kp-home-visit-right">
            <ul className="kp-home-visit-list">
              {HOME_VISIT_SERVICE.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <a
              href={buildWhatsAppUrl({
                message: `Hello Kennel Petco! I would like to book Home Visit Services for my Dog / Cat.`,
              })}
              target="_blank"
              rel="noopener noreferrer"
              className="kp-btn kp-btn-green kp-home-visit-btn"
            >
              <MessageCircle size={17} />
              <span>Book Home Visit</span>
            </a>
          </div>
        </motion.article>

        {/* Responsible Wellness Note */}
        <div className="kp-wellness-note" role="note">
          <Info size={18} />
          <p>
            <strong>Responsible Care Note:</strong> Canine vaccination and saline (fluid
            therapy) sessions are provided as supportive wellness care in alignment with
            veterinary guidance and individual pet needs.
          </p>
        </div>

        {/* Dog Breeds Directory */}
        <div className="kp-breeds-block">
          <div className="kp-breeds-header">
            <div>
              <span className="kp-breeds-kicker">BREED DIRECTORY</span>
              <h3 className="kp-breeds-title">Explore Breeds by Size &amp; Temperament</h3>
            </div>

            {/* Category Tabs */}
            <div className="kp-breed-tabs" role="tablist" aria-label="Dog Breed Categories">
              {BREED_CATEGORIES.map((cat) => {
                const isSelected = cat.id === activeCategoryId;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => {
                      setActiveCategoryId(cat.id);
                      setShowAllBreeds(false);
                    }}
                    className={`kp-breed-tab ${isSelected ? 'is-active' : ''}`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="kp-breed-tab-bg"
                        className="kp-breed-tab-bg"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      />
                    )}
                    <span className="kp-breed-tab-text">
                      {cat.label}
                      <span className="kp-breed-tab-count">{cat.breeds.length}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className={`kp-breed-panel is-${activeCategory.id}`}
            >
              <div className="kp-breed-panel-banner">
                <div>
                  <span className="kp-breed-panel-badge">{activeCategory.badge}</span>
                  <h4 className="kp-breed-panel-heading">{activeCategory.label}</h4>
                </div>
                <p className="kp-breed-panel-tagline">{activeCategory.tagline}</p>
              </div>

              <div className="kp-breed-grid">
                {visibleBreeds.map((breed, idx) => {
                  const breedWa = buildWhatsAppUrl({
                    message: `Hello Kennel Petco! I would like to enquire about ${activeCategory.label} companions.`,
                  });

                  return (
                    <motion.div
                      key={`${activeCategory.id}-${idx}`}
                      className="kp-breed-card"
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: Math.min(idx * 0.03, 0.35) }}
                    >
                      <div className="kp-breed-img-wrap">
                        <img
                          src={breed.image}
                          alt={`${activeCategory.label} companion at Kennel Petco`}
                          className="kp-breed-img"
                          loading="lazy"
                        />
                        <span className="kp-breed-size-tag">
                          {activeCategory.label.replace(' Breeds', '')}
                        </span>
                      </div>

                      <div className="kp-breed-info">
                        <a
                          href={breedWa}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="kp-breed-wa-btn"
                        >
                          <MessageCircle size={15} />
                          <span>Enquire</span>
                        </a>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {hasMoreBreeds && (
                <div className="kp-breed-more-wrap">
                  <button
                    type="button"
                    onClick={() => setShowAllBreeds((prev) => !prev)}
                    className="kp-btn kp-btn-primary"
                  >
                    {showAllBreeds
                      ? 'Show Less'
                      : `Show More (${activeCategory.breeds.length - INITIAL_BREED_COUNT} More)`}
                  </button>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
