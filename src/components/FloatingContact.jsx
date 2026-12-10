import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, MessageCircle, Headphones, X } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/petData';
import './FloatingContact.css';

export default function FloatingContact() {
  const [open, setOpen] = useState(false);

  const whatsappHref = buildWhatsAppUrl({
    message: 'Hello Kennel Petco! I would like to enquire about your services.',
  });

  return (
    <div
      className="kp-fab-wrap"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <AnimatePresence>
        {open && (
          <motion.div
            className="kp-fab-menu"
            initial={{ opacity: 0, y: 14, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.9 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
          >
            <a
              href={`tel:${BUSINESS_INFO.phones[0]}`}
              className="kp-fab-item is-call"
              aria-label={`Call ${BUSINESS_INFO.phones[0]}`}
            >
              <span className="kp-fab-item-label">Call Us</span>
              <span className="kp-fab-item-icon">
                <Phone size={18} />
              </span>
            </a>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="kp-fab-item is-wa"
              aria-label="Chat on WhatsApp"
            >
              <span className="kp-fab-item-label">WhatsApp</span>
              <span className="kp-fab-item-icon">
                <MessageCircle size={18} />
              </span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        className={`kp-fab-trigger ${open ? 'is-open' : ''}`}
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? 'Close quick contact options' : 'Open quick contact options'}
        aria-expanded={open}
      >
        {open ? <X size={22} /> : <Headphones size={22} />}
      </button>
    </div>
  );
}
