import {
  UserGroupIcon,
  GlobeAltIcon,
  ClipboardDocumentCheckIcon,
  BuildingLibraryIcon,
  ArrowTrendingUpIcon,
  CheckBadgeIcon,
} from '@heroicons/react/24/outline';

const SERVICES = [
  {
    id: 1,
    number: '01',
    title: 'Personalized Guidance',
    description:
      'Receive personalized counseling sessions tailored to your academic goals and preferences, ensuring a well-informed decision-making process.',
    icon: UserGroupIcon,
  },
  {
    id: 2,
    number: '02',
    title: 'Global Opportunities',
    description:
      'Explore a diverse range of international educational opportunities, gaining access to renowned institutions across the globe.',
    icon: GlobeAltIcon,
  },
  {
    id: 3,
    number: '03',
    title: 'Efficient Application Process',
    description:
      'Streamline the application process with our expert assistance, minimizing stress and maximizing the chances of successful admissions.',
    icon: ClipboardDocumentCheckIcon,
  },
  {
    id: 4,
    number: '04',
    title: 'Global Network of Educational Institutes',
    description:
      'Gain exposure to a vast network of over 450 prestigious educational institutes worldwide, offering a wide range of academic programs.',
    icon: BuildingLibraryIcon,
  },
  {
    id: 5,
    number: '05',
    title: 'Career Advancement Opportunities',
    description:
      'Elevate your career through higher education, unlocking opportunities for professional growth and advancement.',
    icon: ArrowTrendingUpIcon,
  },
  {
    id: 6,
    number: '06',
    title: 'Proven Success Record',
    description:
      'Rely on our track record of successful outcomes, with a focus on ensuring flourishing results for our clients.',
    icon: CheckBadgeIcon,
  },
];

function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-20 bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-bronze-dark">
              About Us
            </p>
            <h2 className="mt-3 font-display text-3xl tracking-tight text-ink sm:text-5xl">
              Shaping academic journeys with clarity &amp; care
            </h2>
          </div>
          <div className="lg:col-span-6">
            <p className="text-base leading-relaxed text-ink-muted sm:text-lg">
              Welcome to MyFutureWay Consultants, a leading immigration consultancy and services
              firm dedicated to guiding individuals towards pursuing higher education overseas. At
              Future Way, we believe in the transformative power of education and the endless
              possibilities it can unlock.
            </p>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="group relative flex flex-col rounded-2xl bg-sand-cream p-7 ring-1 ring-sand-border/80 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-card hover:ring-bronze/60"
            >
              <div className="flex items-start justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-sand text-forest transition-colors duration-300 group-hover:bg-bronze-dark group-hover:text-white">
                  <service.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <span className="font-display text-lg text-sand-dark transition-colors duration-300 group-hover:text-bronze">
                  {service.number}
                </span>
              </div>

              <h3 className="mt-6 text-xl font-bold tracking-tight text-ink">
                {service.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                {service.description}
              </p>

              <div
                className="mt-auto pt-6"
                aria-hidden="true"
              >
                <span className="block h-0.5 w-10 rounded-full bg-sand-dark transition-all duration-300 group-hover:w-20 group-hover:bg-bronze-dark" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
