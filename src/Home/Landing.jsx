import { useCallback, useEffect, useRef, useState } from 'react';
import Navbar from './Navbar';
import Hero from './Hero';
import AboutSection from './AboutSection';
import MottoSection from './MottoSection';
import Features from './Features/Features';
import ContactSection from './ContactSection';
import Footer from './Footer/Footer';

const SECTION_IDS = ['home', 'about', 'motto', 'why-us', 'contact'];

function Landing() {
  const [activeSection, setActiveSection] = useState('home');
  const [preselectedProgram, setPreselectedProgram] = useState('');
  const formRef = useRef(null);

  const navigateToSection = useCallback((id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(id);
    }
  }, []);

  const handleSelectProgram = useCallback((program) => {
    setPreselectedProgram(program);
    if (formRef.current) {
      formRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection('contact');
    } else {
      navigateToSection('contact');
    }
  }, [navigateToSection]);

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    if (elements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-sand-cream text-ink">
      <Navbar activeSection={activeSection} onNavigate={navigateToSection} />
      <main>
        <Hero
          onContactClick={() => navigateToSection('contact')}
          onExploreClick={() => navigateToSection('about')}
        />
        <AboutSection />
        <MottoSection />
        <Features onSelectProgram={handleSelectProgram} />
        <ContactSection preselectedProgram={preselectedProgram} formRef={formRef} />
      </main>
      <Footer onNavigate={navigateToSection} />
    </div>
  );
}

export default Landing;
