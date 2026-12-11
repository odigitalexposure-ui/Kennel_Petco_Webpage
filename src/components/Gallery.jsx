import { useState, useEffect, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  X,
  Expand,
  Images,
  Play,
  Film,
} from "lucide-react";
import {
  DYNAMIC_GALLERY_IMAGES,
  DYNAMIC_GALLERY_VIDEOS,
} from "../data/petData";
import { DogAnimation } from "./animations/DogAnimation";
import "./Gallery.css";

const FILTER_TABS = [
  "All",
  "Puppies",
  "Breeds",
  "Care & Grooming",
  "Kennel Life",
];
const INITIAL_IMAGE_COUNT = 8;
const INITIAL_VIDEO_COUNT = 8;

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [showAllImages, setShowAllImages] = useState(false);
  const [showAllVideos, setShowAllVideos] = useState(false);
  const [lightboxState, setLightboxState] = useState(null); // { items, index }

  const filteredImages = useMemo(() => {
    if (selectedCategory === "All") return DYNAMIC_GALLERY_IMAGES;
    return DYNAMIC_GALLERY_IMAGES.filter(
      (img) => img.category === selectedCategory,
    );
  }, [selectedCategory]);

  const showVideosBlock = selectedCategory === "All";

  const visibleImages = showAllImages
    ? filteredImages
    : filteredImages.slice(0, INITIAL_IMAGE_COUNT);

  const visibleVideos = showAllVideos
    ? DYNAMIC_GALLERY_VIDEOS
    : DYNAMIC_GALLERY_VIDEOS.slice(0, INITIAL_VIDEO_COUNT);

  const hasMoreImages = filteredImages.length > INITIAL_IMAGE_COUNT;
  const hasMoreVideos = DYNAMIC_GALLERY_VIDEOS.length > INITIAL_VIDEO_COUNT;

  const openImageLightbox = (index) => {
    setLightboxState({ items: filteredImages, index });
  };

  const openVideoLightbox = (index) => {
    setLightboxState({ items: DYNAMIC_GALLERY_VIDEOS, index });
  };

  const closeLightbox = useCallback(() => {
    setLightboxState(null);
  }, []);

  const showPrev = useCallback(() => {
    setLightboxState((prev) => {
      if (!prev) return null;
      const nextIndex =
        (prev.index - 1 + prev.items.length) % prev.items.length;
      return { ...prev, index: nextIndex };
    });
  }, []);

  const showNext = useCallback(() => {
    setLightboxState((prev) => {
      if (!prev) return null;
      const nextIndex = (prev.index + 1) % prev.items.length;
      return { ...prev, index: nextIndex };
    });
  }, []);

  useEffect(() => {
    if (!lightboxState) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxState, closeLightbox, showPrev, showNext]);

  const activeLightboxItem = lightboxState
    ? lightboxState.items[lightboxState.index]
    : null;

  return (
    <section
      id="gallery"
      className="kp-gallery"
      aria-labelledby="gallery-heading"
    >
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
              Life Inside{" "}
              <span className="kp-gallery-title-italic">Kennel Petco.</span>
            </h2>
          </div>

          <div
            className="kp-gallery-filters"
            role="tablist"
            aria-label="Gallery Categories"
          >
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
                    setShowAllImages(false);
                    setShowAllVideos(false);
                    setLightboxState(null);
                  }}
                  className={`kp-gallery-filter-btn ${active ? "is-active" : ""}`}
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

        {/* Photos Grid */}
        {filteredImages.length > 0 && (
          <>
            <div className="kp-gallery-masonry">
              {visibleImages.map((item, idx) => (
                <motion.button
                  key={item.id}
                  type="button"
                  className={`kp-gallery-item ${idx % 5 === 0 ? "is-tall" : ""}`}
                  onClick={() => openImageLightbox(idx)}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: 0.4,
                    delay: Math.min((idx % 8) * 0.04, 0.25),
                  }}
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

            {hasMoreImages && (
              <div className="kp-gallery-more-wrap">
                <button
                  type="button"
                  onClick={() => setShowAllImages((prev) => !prev)}
                  className="kp-btn kp-btn-cream"
                >
                  {showAllImages
                    ? "Show Fewer Photos"
                    : `View All ${filteredImages.length} Photos`}
                </button>
              </div>
            )}
          </>
        )}

        {/* Videos Section Below Images */}
        {showVideosBlock && DYNAMIC_GALLERY_VIDEOS.length > 0 && (
          <div className="kp-gallery-videos-section">
            <div className="kp-gallery-videos-header">
              <div className="kp-eyebrow kp-gallery-eyebrow">
                <Film size={14} />
                <span>Video Showcase ({DYNAMIC_GALLERY_VIDEOS.length})</span>
              </div>
              <h3 className="kp-gallery-videos-title">
                Puppies &amp; Dogs in Motion
              </h3>
            </div>

            <div className="kp-gallery-videos-grid">
              {visibleVideos.map((vid, idx) => (
                <motion.button
                  key={vid.id}
                  type="button"
                  className="kp-gallery-item kp-gallery-video-card"
                  onClick={() => openVideoLightbox(idx)}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: 0.4,
                    delay: Math.min((idx % 8) * 0.04, 0.25),
                  }}
                  aria-label={`Play ${vid.alt}`}
                >
                  <video
                    src={`${vid.src}#t=0.5`}
                    preload="metadata"
                    muted
                    playsInline
                    className="kp-gallery-img kp-gallery-video"
                  />
                  <span className="kp-gallery-play-badge" aria-hidden="true">
                    <Play size={20} fill="currentColor" />
                  </span>
                  <div className="kp-gallery-overlay">
                    <span className="kp-gallery-cat">Video</span>
                    <span className="kp-gallery-expand" aria-hidden="true">
                      <Play size={15} fill="currentColor" />
                    </span>
                  </div>
                </motion.button>
              ))}
            </div>

            {hasMoreVideos && (
              <div className="kp-gallery-more-wrap">
                <button
                  type="button"
                  onClick={() => setShowAllVideos((prev) => !prev)}
                  className="kp-btn kp-btn-cream"
                >
                  {showAllVideos
                    ? "Show Fewer Videos"
                    : `View All ${DYNAMIC_GALLERY_VIDEOS.length} Videos`}
                </button>
              </div>
            )}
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
            aria-label="Media Lightbox Viewer"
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
                aria-label="Previous item"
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
                {activeLightboxItem.mediaType === "video" ? (
                  <video
                    src={activeLightboxItem.src}
                    controls
                    autoPlay
                    playsInline
                    className="kp-lightbox-img kp-lightbox-video"
                  />
                ) : (
                  <img
                    src={activeLightboxItem.src}
                    alt={activeLightboxItem.alt}
                    className="kp-lightbox-img"
                  />
                )}
              </motion.div>

              <button
                type="button"
                className="kp-lightbox-nav kp-lightbox-next"
                onClick={showNext}
                aria-label="Next item"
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
