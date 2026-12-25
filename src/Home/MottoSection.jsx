import {
  AcademicCapIcon,
  GlobeAltIcon,
  BuildingLibraryIcon,
  FlagIcon,
} from '@heroicons/react/24/outline';

const MOTTOS = [
  {
    name: 'Navigating Dreams, Connecting Futures',
    description:
      'Our commitment is to guide individuals towards their dreams, forging connections that shape successful futures through quality higher education consultancy.',
    icon: AcademicCapIcon,
  },
  {
    name: 'Empowering Ambitions, Embracing Global Excellence',
    description:
      'myFutureWay Consultants empowers ambitions by embracing global excellence, ensuring that our clients receive world-class education and professional growth opportunities.',
    icon: BuildingLibraryIcon,
  },
  {
    name: 'Beyond Borders, Boundless Opportunities',
    description:
      'We transcend borders to unlock boundless opportunities, providing comprehensive consultancy services that open doors to a world of educational and career possibilities.',
    icon: GlobeAltIcon,
  },
  {
    name: 'Your Journey, Our Expertise',
    description:
      'At myFutureWay Consultants, your educational journey is our expertise. We stand as dedicated partners, offering personalized guidance and unwavering support for a seamless and successful path ahead.',
    icon: FlagIcon,
  },
];

function MottoSection() {
  return (
    <section
      id="motto"
      className="relative scroll-mt-20 overflow-hidden bg-sand py-20 sm:py-28"
    >
      {/* Subtle decorative ring */}
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border-[40px] border-sand-light/40"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full border-[32px] border-sand-dark/25"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-forest">
            Our Guiding Principles
          </p>
          <h2 className="mt-3 font-display text-3xl tracking-tight text-ink sm:text-5xl">
            Our Motto
          </h2>
          <p className="mt-5 text-base leading-relaxed text-ink/80 sm:text-lg">
            At MyFutureWay Consultants, our guiding principles are encapsulated in four core
            mottos reflecting our commitment to excellence, fostering connections, and creating
            boundless opportunities for every student.
          </p>
        </div>

        <dl className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-16">
          {MOTTOS.map((motto) => (
            <div
              key={motto.name}
              className="group relative flex flex-col gap-4 rounded-2xl bg-sand-cream/95 p-7 shadow-soft ring-1 ring-sand-dark/40 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-card sm:flex-row sm:items-start sm:gap-5 sm:p-8"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-sand text-forest ring-1 ring-sand-dark/50 transition-colors duration-300 group-hover:bg-forest group-hover:text-sand-cream">
                <motto.icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <dt className="text-lg font-bold tracking-tight text-ink sm:text-xl">
                  {motto.name}
                </dt>
                <dd className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-base">
                  {motto.description}
                </dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export default MottoSection;
