import { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { Dialog } from '@headlessui/react';
import { Bars3Icon, XMarkIcon, ArrowUpRightIcon } from '@heroicons/react/24/outline';
import logo from '../assets/logo.png';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'motto', label: 'Our Motto' },
  { id: 'why-us', label: 'Why Us' },
];

function Navbar({ activeSection, onNavigate }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-sand-cream/95 backdrop-blur-md shadow-soft border-b border-sand-border/80'
          : 'bg-sand-cream/85 backdrop-blur-sm border-b border-sand/50'
      }`}
    >
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8"
        aria-label="Primary navigation"
      >
        {/* Brand */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="group flex items-center gap-2.5 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-bronze"
          aria-label="myfutureway home"
        >
          <span className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl bg-sand p-1 ring-1 ring-sand-dark/60 transition-transform duration-300 group-hover:scale-105">
            <img src={logo} alt="myfutureway logo" className="h-full w-full object-contain" />
          </span>
          <span className="font-abrill-fatface text-xl tracking-wide text-ink sm:text-2xl">
            my<span className="text-bronze-dark">future</span>way<span className="text-forest">.</span>
          </span>
        </button>

        {/* Desktop links */}
        <div className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-sand text-ink shadow-sm'
                    : 'text-ink-muted hover:bg-sand-light hover:text-ink'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Desktop CTA */}
        <div className="hidden lg:flex lg:items-center">
          <button
            type="button"
            onClick={() => handleNavClick('contact')}
            className="inline-flex items-center gap-1.5 rounded-full bg-sand px-5 py-2.5 text-sm font-semibold text-ink ring-1 ring-sand-dark/70 transition-all duration-200 hover:bg-bronze-dark hover:text-white hover:ring-bronze-dark hover:shadow-glow focus:outline-none focus-visible:ring-2 focus-visible:ring-forest"
          >
            Contact Us
            <ArrowUpRightIcon className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-xl bg-sand-light p-2.5 text-ink ring-1 ring-sand-border transition-colors hover:bg-sand lg:hidden"
          onClick={() => setMobileMenuOpen(true)}
          aria-label="Open main menu"
        >
          <Bars3Icon className="h-6 w-6" aria-hidden="true" />
        </button>
      </nav>

      {/* Mobile drawer */}
      <Dialog as="div" className="lg:hidden" open={mobileMenuOpen} onClose={setMobileMenuOpen}>
        <div className="fixed inset-0 z-50 bg-ink/30 backdrop-blur-sm" aria-hidden="true" />
        <Dialog.Panel className="fixed inset-y-0 right-0 z-50 flex w-full max-w-xs flex-col bg-sand-cream px-6 py-6 shadow-2xl ring-1 ring-sand-border">
          <div className="flex items-center justify-between border-b border-sand pb-5">
            <button
              type="button"
              onClick={() => handleNavClick('home')}
              className="flex items-center gap-2.5"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sand p-1 ring-1 ring-sand-dark/60">
                <img src={logo} alt="myfutureway logo" className="h-full w-full object-contain" />
              </span>
              <span className="font-abrill-fatface text-lg text-ink">
                my<span className="text-bronze-dark">future</span>way<span className="text-forest">.</span>
              </span>
            </button>
            <button
              type="button"
              className="rounded-xl p-2 text-ink-muted transition-colors hover:bg-sand-light hover:text-ink"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close menu"
            >
              <XMarkIcon className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-6 flex flex-1 flex-col gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-base font-semibold transition-colors ${
                    isActive
                      ? 'bg-sand text-ink'
                      : 'text-ink-muted hover:bg-sand-light hover:text-ink'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="h-2 w-2 rounded-full bg-forest" aria-hidden="true" />
                  )}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-bronze-dark px-5 py-3.5 text-base font-semibold text-white shadow-soft transition-colors hover:bg-forest-deep"
            >
              Get in Touch
              <ArrowUpRightIcon className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <p className="border-t border-sand pt-4 text-xs text-ink-muted">
            Higher Education &amp; Overseas Study Consultancy
          </p>
        </Dialog.Panel>
      </Dialog>
    </header>
  );
}

Navbar.propTypes = {
  activeSection: PropTypes.string.isRequired,
  onNavigate: PropTypes.func.isRequired,
};

export default Navbar;
