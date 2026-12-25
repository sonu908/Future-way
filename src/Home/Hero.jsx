import PropTypes from 'prop-types';
import {
  ArrowRightIcon,
  AcademicCapIcon,
  GlobeAltIcon,
  SparklesIcon,
} from '@heroicons/react/24/outline';

const STATS = [
  { value: '450+', label: 'Partner Institutes' },
  { value: 'Global & India', label: 'Study Destinations' },
  { value: '1-on-1', label: 'Expert Counseling' },
];

function Hero({ onContactClick, onExploreClick }) {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-sand-cream pt-28 pb-16 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28"
    >
      {/* Subtle ambient accent glow */}
      <div
        className="pointer-events-none absolute -top-32 right-0 h-[520px] w-[520px] rounded-full bg-sand/45 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 -left-24 h-72 w-72 rounded-full bg-sand/30 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left content */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full bg-sand-light px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-bronze-dark ring-1 ring-sand-border">
              <SparklesIcon className="h-3.5 w-3.5 text-forest" aria-hidden="true" />
              Higher Education &amp; Immigration Consultancy
            </div>

            <h1 className="mt-6 font-abrill-fatface text-5xl leading-[1.08] tracking-tight text-ink sm:text-6xl lg:text-7xl">
              my
              <span className="relative isolate inline-block text-bronze-dark">
                <span className="relative z-10">future</span>
                <span
                  className="absolute inset-x-0 bottom-1 z-0 h-3 rounded-sm bg-sand sm:h-4"
                  aria-hidden="true"
                />
              </span>
              way<span className="text-forest">.</span>
            </h1>

            <p className="mt-5 font-display text-2xl italic text-bronze-dark sm:text-3xl">
              &ldquo;A bright future begins here&rdquo;
            </p>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
              Welcome to <strong className="font-semibold text-ink">myFutureWay Consultants</strong>.
              We specialize in guiding individuals toward higher education — connecting you with
              renowned institutions so your educational dreams become a reality.
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={onContactClick}
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-bronze-dark px-7 py-3.5 text-sm font-semibold text-white shadow-card transition-all duration-200 hover:bg-forest-deep hover:shadow-glow focus:outline-none focus-visible:ring-2 focus-visible:ring-forest sm:text-base"
              >
                Start Your Journey
                <ArrowRightIcon
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
              <button
                type="button"
                onClick={onExploreClick}
                className="inline-flex items-center justify-center rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-ink ring-1 ring-sand-border transition-all duration-200 hover:bg-sand-light hover:ring-bronze sm:text-base"
              >
                Explore Services
              </button>
            </div>

            {/* Stats */}
            <dl className="mt-12 grid grid-cols-1 gap-4 border-t border-sand-border pt-8 sm:grid-cols-3 sm:gap-6">
              {STATS.map((stat) => (
                <div key={stat.label} className="flex flex-col">
                  <dt className="font-display text-2xl text-ink sm:text-3xl">{stat.value}</dt>
                  <dd className="mt-0.5 text-xs font-medium uppercase tracking-wider text-bronze-dark">
                    {stat.label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right visual */}
          <div className="relative lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Offset champagne accent backdrop */}
              <div
                className="absolute -right-3 -bottom-3 h-full w-full rounded-3xl bg-sand ring-1 ring-sand-dark/50 sm:-right-4 sm:-bottom-4"
                aria-hidden="true"
              />

              <div className="relative overflow-hidden rounded-3xl bg-sand-light shadow-soft ring-1 ring-sand-border">
                <img
                  src="https://images.unsplash.com/photo-1528980917907-8df7f48f6f2a?q=80&w=1200&auto=format&fit=crop"
                  alt="University campus architecture representing global higher education pathways"
                  className="aspect-[4/5] w-full object-cover object-center sm:aspect-[4/4] lg:aspect-[4/5]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent" />
              </div>

              {/* Floating badge - top left */}
              <div className="absolute -left-3 top-6 hidden items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 shadow-card ring-1 ring-sand-border backdrop-blur-sm sm:flex lg:-left-8">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sand text-forest">
                  <GlobeAltIcon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-bold text-ink">Worldwide Network</p>
                  <p className="text-xs text-ink-muted">450+ prestigious institutes</p>
                </div>
              </div>

              {/* Floating badge - bottom right */}
              <div className="mt-4 flex items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 shadow-card ring-1 ring-sand-border backdrop-blur-sm sm:absolute sm:-right-4 sm:bottom-6 sm:mt-0 lg:-right-6">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sand text-forest">
                  <AcademicCapIcon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-bold text-ink">Personalized Guidance</p>
                  <p className="text-xs text-ink-muted">Admissions &amp; visa support</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

Hero.propTypes = {
  onContactClick: PropTypes.func.isRequired,
  onExploreClick: PropTypes.func.isRequired,
};

export default Hero;
