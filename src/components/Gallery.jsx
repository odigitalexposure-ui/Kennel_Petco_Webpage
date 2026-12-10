import { useState, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, Expand, Images } from 'lucide-react';
import { DYNAMIC_GALLERY_IMAGES } from '../data/petData';
import { DogAnimation } from './animations/DogAnimation';
import './Gallery.css';

const FILTER_TABS = ['All', 'Puppies', 'Breeds', 'Care & Grooming', 'Kennel Life'];
const INITIAL_VISIBLE_COUNT = 16;

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showAll, setShowAll] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredImages = useMemo(() => {
    if (selectedCategory === 'All') return DYNAMIC_GALLERY_IMAGES;
    return DYNAMIC_GALLERY_IMAGES.filter((img) => img.category === selectedCategory);
  }, [selectedCategory]);

  const visibleImages = showAll
    ? filteredImages
    : filteredImages.slice(0, INITIAL_VISIBLE_COUNT);

  const hasMore = filteredImages.length > INITIAL_VISIBLE_COUNT;

  const openLightbox = (index) => {
    setLightboxIndex(index);
  };

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredImages.length) % filteredImages.length
    );
  }, [filteredImages.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredImages.length
    );
  }, [filteredImages.length]);

  useEffect(() => {
    if (lightboxIndex === null) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activeLightboxItem =
    lightboxIndex !== null ? filteredImages[lightboxIndex] : null;

  return (
    <section id="gallery" className="kp-gallery" aria-labelledby="gallery-heading">
      <div className="kp-container">
        {/* Header */}
        <motion.div
          className="kp-gallery-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <div className="kp-eyebrow kp-gallery-eyebrow">
              <Images size={14} />
              <span>03 — Visual Moments</span>
            </div>
            <h2 id="gallery-heading" className="kp-gallery-title">
              Life Inside{' '}
              <span className="kp-gallery-title-italic">Kennel Petco.</span>
            </h2>
          </div>

          <div className="kp-gallery-filters" role="tablist" aria-label="Gallery Categories">
            {FILTER_TABS.map((tab) => {
              const active = selectedCategory === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedCategory(tab);
                    setShowAll(false);
                    setLightboxIndex(null);
                  }}
                  className={`kp-gallery-filter-btn ${active ? 'is-active' : ''}`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Cute Anime Dogs Animation */}
        <div className="kp-gallery-dogs">
          <DogAnimation />
        </div>

        {/* Masonry / Editorial Grid */}
        <div className="kp-gallery-masonry">
          {visibleImages.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              className={`kp-gallery-item ${idx % 5 === 0 ? 'is-tall' : ''}`}
              onClick={() => openLightbox(idx)}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.4, delay: Math.min((idx % 8) * 0.04, 0.25) }}
              aria-label={`Open ${item.alt} in lightbox`}
            >
              <img
                src={item.src}
                alt={item.alt}
                className="kp-gallery-img"
                loading="lazy"
              />
              <div className="kp-gallery-overlay">
                <span className="kp-gallery-cat">{item.category}</span>
                <span className="kp-gallery-expand" aria-hidden="true">
                  <Expand size={16} />
                </span>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Show More / Less */}
        {hasMore && (
          <div className="kp-gallery-more-wrap">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="kp-btn kp-btn-cream"
            >
              {showAll
                ? 'Show Fewer Photos'
                : `View All ${filteredImages.length} Photos`}
            </button>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeLightboxItem && (
          <motion.div
            className="kp-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            role="dialog"
            aria-modal="true"
            aria-label="Image Lightbox Viewer"
            onClick={closeLightbox}
          >
            <div
              className="kp-lightbox-inner"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="kp-lightbox-close"
                onClick={closeLightbox}
                aria-label="Close lightbox"
              >
                <X size={22} />
              </button>

              <button
                type="button"
                className="kp-lightbox-nav kp-lightbox-prev"
                onClick={showPrev}
                aria-label="Previous image"
              >
                <ChevronLeft size={26} />
              </button>

              <motion.div
                key={activeLightboxItem.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.2 }}
                className="kp-lightbox-stage"
              >
                <img
                  src={activeLightboxItem.src}
                  alt={activeLightboxItem.alt}
                  className="kp-lightbox-img"
                />
              </motion.div>

              <button
                type="button"
                className="kp-lightbox-nav kp-lightbox-next"
                onClick={showNext}
                aria-label="Next image"
              >
                <ChevronRight size={26} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
