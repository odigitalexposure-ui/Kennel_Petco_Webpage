import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Services from '../components/Services';
import Gallery from '../components/Gallery';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import DogAmbientDrift from '../components/DogAmbientDrift';
import FloatingContact from '../components/FloatingContact';
import BackToTop from '../components/BackToTop';

const SECTION_IDS = ['home', 'about', 'services', 'gallery', 'contact'];

export default function Home() {
  const [activeSection, setActiveSection] = useState(() => {
    const initialHash = window.location.hash.replace('#', '');
    return SECTION_IDS.includes(initialHash) ? initialHash : 'home';
  });

  useEffect(() => {
    const updateActiveSection = () => {
      const scrollBottom = window.innerHeight + window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      if (scrollBottom >= docHeight - 40) {
        setActiveSection('contact');
        return;
      }

      const probe = window.scrollY + 140;
      let current = SECTION_IDS[0];

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= probe) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    const initialHash = window.location.hash.replace('#', '');
    if (SECTION_IDS.includes(initialHash)) {
      const target = document.getElementById(initialHash);
      if (target) {
        const navOffset = initialHash === 'home' ? 0 : 74;
        window.scrollTo({
          top: Math.max(0, target.offsetTop - navOffset),
          behavior: 'auto',
        });
      }
    }

    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, []);

  const isDarkSection =
    activeSection === 'home' || activeSection === 'gallery';

  return (
    <div className="kp-page">
      <DogAmbientDrift isDarkBackground={isDarkSection} />
      <Navbar activeSection={activeSection} onSelectSection={setActiveSection} />
      <main>
        <Hero />
        <About />
        <Services />
        <Gallery />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
      <FloatingContact />
    </div>
  );
}
