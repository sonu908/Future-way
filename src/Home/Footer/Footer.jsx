import PropTypes from 'prop-types';
import { FaInstagram, FaLinkedin, FaTwitter } from 'react-icons/fa';
import logo from '../../assets/logo.png';

const QUICK_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'motto', label: 'Our Motto' },
  { id: 'why-us', label: 'Why Us' },
  { id: 'contact', label: 'Contact' },
];

const SOCIAL_LINKS = [
  { label: 'Instagram', icon: FaInstagram, href: 'https://instagram.com' },
  { label: 'LinkedIn', icon: FaLinkedin, href: 'https://linkedin.com' },
  { label: 'Twitter', icon: FaTwitter, href: 'https://twitter.com' },
];

function Footer({ onNavigate }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-forest-deep text-sand-light">
      {/* Subtle champagne top rule */}
      <div className="h-1 bg-gradient-to-r from-sand-dark via-sand to-sand-dark" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-3 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-sand"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-sand p-1.5 shadow-sm">
                <img src={logo} className="h-full w-full object-contain" alt="myfutureway logo" />
              </span>
              <span className="font-abrill-fatface text-2xl tracking-wide text-sand-cream">
                my<span className="text-sand">future</span>way.
              </span>
            </button>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-sand-light/80">
              Guiding ambitious students toward higher education across 450+ renowned institutions
              in India and worldwide.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest-ink text-sand ring-1 ring-sand/20 transition-all duration-200 hover:bg-sand hover:text-ink"
                >
                  <social.icon className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-sand">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className="text-sm text-sand-light/80 transition-colors hover:text-sand"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Address */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-sand">
              Office Address
            </h3>
            <address className="mt-4 text-sm not-italic leading-relaxed text-sand-light/80">
              SRI KUMARAN MEDICALS,
              <br />
              NEARBY POLICE STATIONS,
              <br />
              KOZINJAMPARA, PALAKKAD 678555.
            </address>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-sand/15 pt-8 text-xs text-sand-light/70 sm:flex-row">
          <p>
            © 2024–{currentYear}{' '}
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="font-semibold text-sand hover:underline"
            >
              myfutureway
            </button>
            . All Rights Reserved.
          </p>
          <p>&ldquo;A bright future begins here&rdquo;</p>
        </div>
      </div>
    </footer>
  );
}

Footer.propTypes = {
  onNavigate: PropTypes.func.isRequired,
};

export default Footer;
