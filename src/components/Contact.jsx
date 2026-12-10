import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Phone,
  MapPin,
  MessageCircle,
  Send,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  CORE_SERVICES,
  buildWhatsAppUrl,
} from '../data/petData';
import SocialLinks from './SocialLinks';
import './Contact.css';

const ENQUIRY_SERVICES = CORE_SERVICES.map((srv) =>
  srv.id === 'puppies-and-cats'
    ? { ...srv, title: 'All Types of Dog Puppies Available' }
    : srv
);

const INITIAL_FORM = {
  fullName: '',
  phone: '',
  petType: '',
  breed: '',
  service: ENQUIRY_SERVICES[0].title,
  message: '',
};

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [handoffState, setHandoffState] = useState(null); // { url: string, blocked: boolean }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!form.petType.trim()) {
      nextErrors.petType = 'Please select a pet type.';
    }
    if (!form.service.trim()) {
      nextErrors.service = 'Please select an interested service.';
    }
    if (!form.message.trim()) {
      nextErrors.message = 'Please enter a brief message about your enquiry.';
    }
    return nextErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const preparedText = [
      `Hello Kennel Petco!`,
      ``,
      `*New Website Enquiry*`,
      `Name: ${form.fullName.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Pet Type: ${form.petType.trim()}`,
      `Breed: ${form.breed.trim() || 'Not specified'}`,
      `Interested Service: ${form.service.trim()}`,
      `Message: ${form.message.trim()}`,
    ].join('\n');

    const waUrl = buildWhatsAppUrl({
      phone: BUSINESS_INFO.whatsappPrimary,
      message: preparedText,
    });

    const opened = window.open(waUrl, '_blank', 'noopener,noreferrer');
    setForm(INITIAL_FORM);
    setErrors({});
    setHandoffState({
      url: waUrl,
      blocked: !opened,
    });
  };

  return (
    <section id="contact" className="kp-contact" aria-labelledby="contact-heading">
      <div className="kp-container kp-contact-grid">
        {/* Left: Direct Info Card */}
        <motion.div
          className="kp-contact-info"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <div className="kp-eyebrow kp-contact-eyebrow">
            <span>04 — Get In Touch</span>
          </div>

          <h2 id="contact-heading" className="kp-contact-title">
            Let’s Talk About Your{' '}
            <span className="kp-contact-title-accent">Pet’s Needs.</span>
          </h2>

          <p className="kp-contact-copy">
            Have a question about an available dog or puppy, or want to schedule grooming,
            vaccination, or dog walking? Fill out the enquiry form to prepare your
            WhatsApp message directly with our team.
          </p>

          <div className="kp-contact-cards">
            <div className="kp-info-tile">
              <div className="kp-info-icon is-red">
                <Phone size={20} />
              </div>
              <div>
                <span className="kp-info-label">Call Us Directly</span>
                <div className="kp-info-phones">
                  <a href="tel:9903475280">{BUSINESS_INFO.phones[0]}</a>
                  <span>/</span>
                  <a href="tel:7980658911">{BUSINESS_INFO.phones[1]}</a>
                </div>
              </div>
            </div>

            <div className="kp-info-tile">
              <div className="kp-info-icon is-green">
                <MessageCircle size={20} />
              </div>
              <div>
                <span className="kp-info-label">WhatsApp Enquiry</span>
                <a
                  href={buildWhatsAppUrl({
                    message: 'Hello Kennel Petco! I have a question about your services.',
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="kp-info-link"
                >
                  Chat on +91 {BUSINESS_INFO.phones[0]}
                </a>
              </div>
            </div>

            <div className="kp-info-tile">
              <div className="kp-info-icon is-gold">
                <MapPin size={20} />
              </div>
              <div>
                <span className="kp-info-label">Visit Kennel Petco</span>
                <p className="kp-info-text">{BUSINESS_INFO.address}</p>
              </div>
            </div>

            <div className="kp-contact-socials">
              <span className="kp-info-label">Follow Us</span>
              <SocialLinks variant="light" />
            </div>
          </div>
        </motion.div>

        {/* Right: WhatsApp Enquiry Form */}
        <motion.div
          className="kp-contact-form-wrap"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <form onSubmit={handleSubmit} className="kp-form" noValidate>
            <h3 className="kp-form-heading">Send a WhatsApp Enquiry</h3>

            {handoffState && (
              <div
                className={`kp-form-notice ${handoffState.blocked ? 'is-warning' : 'is-success'}`}
                role="status"
              >
                {handoffState.blocked ? (
                  <AlertCircle size={20} />
                ) : (
                  <CheckCircle2 size={20} />
                )}
                <div>
                  <p className="kp-notice-title">
                    Your enquiry is ready in WhatsApp.
                  </p>
                  <p className="kp-notice-desc">
                    Please tap <strong>Send</strong> inside WhatsApp to deliver your
                    message to Kennel Petco.{' '}
                    <a
                      href={handoffState.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="kp-notice-link"
                    >
                      Open WhatsApp again
                    </a>
                  </p>
                </div>
              </div>
            )}

            <div className="kp-form-row">
              <div className="kp-field">
                <label htmlFor="fullName" className="kp-label">
                  Full Name <span aria-hidden="true">*</span>
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  value={form.fullName}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className={`kp-input ${errors.fullName ? 'has-error' : ''}`}
                  required
                />
                {errors.fullName && (
                  <span className="kp-error-msg">{errors.fullName}</span>
                )}
              </div>

              <div className="kp-field">
                <label htmlFor="phone" className="kp-label">
                  Phone Number <span aria-hidden="true">*</span>
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="e.g. 9876543210"
                  className={`kp-input ${errors.phone ? 'has-error' : ''}`}
                  required
                />
                {errors.phone && (
                  <span className="kp-error-msg">{errors.phone}</span>
                )}
              </div>
            </div>

            <div className="kp-form-row">
              <div className="kp-field">
                <label htmlFor="petType" className="kp-label">
                  Dog / Puppy Type <span aria-hidden="true">*</span>
                </label>
                <input
                  id="petType"
                  name="petType"
                  type="text"
                  value={form.petType}
                  onChange={handleChange}
                  placeholder="e.g. Dog, Puppy"
                  className={`kp-input ${errors.petType ? 'has-error' : ''}`}
                  required
                />
                {errors.petType && (
                  <span className="kp-error-msg">{errors.petType}</span>
                )}
              </div>

              <div className="kp-field">
                <label htmlFor="breed" className="kp-label">
                  Dog Breed
                </label>
                <input
                  id="breed"
                  name="breed"
                  type="text"
                  value={form.breed}
                  onChange={handleChange}
                  placeholder="Enter dog breed name"
                  className="kp-input"
                />
              </div>
            </div>

            <div className="kp-field">
              <label htmlFor="service" className="kp-label">
                Interested Dog Service <span aria-hidden="true">*</span>
              </label>
              <select
                id="service"
                name="service"
                value={form.service}
                onChange={handleChange}
                className={`kp-input ${errors.service ? 'has-error' : ''}`}
                required
              >
                {ENQUIRY_SERVICES.map((srv) => (
                  <option key={srv.id} value={srv.title}>
                    {srv.title}
                  </option>
                ))}
              </select>
              {errors.service && (
                <span className="kp-error-msg">{errors.service}</span>
              )}
            </div>

            <div className="kp-field">
              <label htmlFor="message" className="kp-label">
                Message <span aria-hidden="true">*</span>
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                value={form.message}
                onChange={handleChange}
                placeholder="Tell us what you are looking for..."
                className={`kp-input kp-textarea ${errors.message ? 'has-error' : ''}`}
                required
              />
              {errors.message && (
                <span className="kp-error-msg">{errors.message}</span>
              )}
            </div>

            <button type="submit" className="kp-btn kp-btn-green kp-form-submit">
              <Send size={18} />
              <span>Continue to WhatsApp Enquiry</span>
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
