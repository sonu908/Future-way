import PropTypes from 'prop-types';
import {
  MapPinIcon,
  ClockIcon,
  ChatBubbleLeftRightIcon,
  GlobeAsiaAustraliaIcon,
} from '@heroicons/react/24/outline';
import Form from './Form/Form';

const HIGHLIGHTS = [
  {
    icon: ChatBubbleLeftRightIcon,
    title: 'Personalized 1-on-1 Counseling',
    description: 'Tailored guidance aligned with your goals and academic profile.',
  },
  {
    icon: GlobeAsiaAustraliaIcon,
    title: 'India & Global Admissions',
    description: 'Explore programs across 450+ institutes worldwide.',
  },
  {
    icon: ClockIcon,
    title: 'Fast Response Time',
    description: 'Our consultants will reach out to assist you promptly.',
  },
];

function ContactSection({ preselectedProgram, formRef }) {
  return (
    <section
      id="contact"
      className="scroll-mt-20 bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left info column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-bronze-dark">
              Contact Us
            </p>
            <h2 className="mt-3 font-display text-3xl tracking-tight text-ink sm:text-5xl">
              Get in <span className="text-bronze-dark">Touch</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
              Have questions or need assistance? We&apos;re here to help! Reach out to us for
              personalized support and information about our consultancy services.{' '}
              <strong className="font-semibold text-ink">
                Your future journey begins with a simple message.
              </strong>
            </p>

            {/* Editorial photo */}
            <div className="mt-8 overflow-hidden rounded-3xl bg-sand-light shadow-soft ring-1 ring-sand-border">
              <img
                src="https://images.unsplash.com/photo-1462536943532-57a629f6cc60?q=80&w=1200&auto=format&fit=crop"
                alt="Student reviewing academic plans and future study options"
                className="aspect-[16/10] w-full object-cover"
                loading="lazy"
              />
            </div>

            {/* Highlights */}
            <div className="mt-8 space-y-4">
              {HIGHLIGHTS.map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-4 rounded-2xl bg-sand-cream p-4 ring-1 ring-sand-border/80"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sand text-forest">
                    <item.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-ink">{item.title}</p>
                    <p className="mt-0.5 text-sm text-ink-muted">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Office address */}
            <div className="mt-6 flex items-start gap-4 rounded-2xl bg-sand p-5 ring-1 ring-sand-dark/50">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sand-cream text-forest">
                <MapPinIcon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-forest">
                  Visit Our Office
                </p>
                <address className="mt-1 text-sm not-italic leading-relaxed text-ink">
                  Sri Kumaran Medicals, Nearby Police Station, Kozinjampara, Palakkad 678555.
                </address>
              </div>
            </div>
          </div>

          {/* Right form column */}
          <div ref={formRef} className="scroll-mt-24 lg:col-span-7">
            <Form preselectedProgram={preselectedProgram} />
          </div>
        </div>
      </div>
    </section>
  );
}

ContactSection.propTypes = {
  preselectedProgram: PropTypes.string,
  formRef: PropTypes.oneOfType([
    PropTypes.func,
    PropTypes.shape({ current: PropTypes.any }),
  ]),
};

ContactSection.defaultProps = {
  preselectedProgram: '',
  formRef: null,
};

export default ContactSection;
