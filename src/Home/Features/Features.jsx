import PropTypes from 'prop-types';
import { ArrowRightIcon } from '@heroicons/react/24/outline';

const FEATURES = [
  {
    name: 'Global Network',
    description:
      'Representing 450+ institutes worldwide, offering diverse academic programs for both local and international education.',
  },
  {
    name: 'Tailored Services',
    description:
      'MyFutureWay provides personalized services, including visa assistance, extensions, and admissions, catering to individual needs.',
  },
  {
    name: 'Customized Counseling',
    description:
      'Adopting a personalized approach, our one-on-one counseling sessions guide academic decisions for both national and international studies.',
  },
  {
    name: 'Empowering Success',
    description:
      'Dedicated to domestic and global success, MyFutureWay empowers individuals with knowledge, support, and informed decision-making.',
  },
  {
    name: 'Inclusive Opportunities',
    description:
      'MyFutureWay facilitates academic and career paths, fostering growth locally and internationally.',
  },
  {
    name: 'Expert Guidance',
    description:
      'Expert counseling and support for navigating educational journeys, fostering success both nationally and internationally.',
  },
];

const PROGRAMS = [
  'Diploma',
  'Bachelors Degree',
  'Masters Degree',
  'Medical',
  'Engineering',
];

const GALLERY_IMAGES = [
  {
    src: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&auto=format&fit=crop&q=80',
    alt: 'University graduates celebrating their achievement by tossing graduation caps',
    aspect: 'aspect-[4/5]',
  },
  {
    src: 'https://images.unsplash.com/photo-1607013407627-6ee814329547?w=800&auto=format&fit=crop&q=80',
    alt: 'Happy students smiling together on graduation day in academic gowns',
    aspect: 'aspect-[4/3]',
  },
  {
    src: 'https://images.unsplash.com/photo-1606761568499-6d2451b23c66?w=800&auto=format&fit=crop&q=80',
    alt: 'Students attending a lecture inside a modern university auditorium',
    aspect: 'aspect-[4/3]',
  },
  {
    src: 'https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?w=800&auto=format&fit=crop&q=80',
    alt: 'Historic college campus hall and study environment',
    aspect: 'aspect-[4/5]',
  },
];

function Features({ onSelectProgram }) {
  return (
    <section
      id="why-us"
      className="scroll-mt-20 bg-sand-cream py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Text column */}
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-bronze-dark">
              The myFutureWay Advantage
            </p>
            <h2 className="mt-3 font-display text-3xl tracking-tight text-ink sm:text-5xl">
              Why us?
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ink-muted sm:text-lg">
              At MyFutureWay Consultants, we stand out as the preferred choice for those seeking
              higher education due to our commitment to providing comprehensive guidance tailored to
              both global and local educational aspirations. Our seasoned professionals bring a
              wealth of expertise, ensuring a smooth and successful immigration process for those
              looking to study abroad or within India.
            </p>

            <dl className="mt-10 grid grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2">
              {FEATURES.map((feature) => (
                <div
                  key={feature.name}
                  className="border-t-2 border-sand-dark pt-4 transition-colors duration-200 hover:border-bronze-dark"
                >
                  <dt className="text-base font-bold tracking-tight text-ink">
                    {feature.name}
                  </dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                    {feature.description}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Quick program selector */}
            <div className="mt-10 rounded-2xl bg-white p-5 ring-1 ring-sand-border">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-bronze-dark">
                Programs we guide you into
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {PROGRAMS.map((program) => (
                  <button
                    key={program}
                    type="button"
                    onClick={() => onSelectProgram(program)}
                    className="group inline-flex items-center gap-1.5 rounded-full bg-sand-light px-3.5 py-2 text-xs font-semibold text-ink ring-1 ring-sand-border transition-all duration-200 hover:bg-sand hover:ring-bronze-dark sm:text-sm"
                  >
                    {program}
                    <ArrowRightIcon
                      className="h-3.5 w-3.5 text-bronze-dark transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Staggered photo collage */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-4 sm:gap-5">
              <div className="flex flex-col gap-4 sm:gap-5">
                <div className="overflow-hidden rounded-2xl bg-sand-light shadow-soft ring-1 ring-sand-border">
                  <img
                    src={GALLERY_IMAGES[0].src}
                    alt={GALLERY_IMAGES[0].alt}
                    className={`${GALLERY_IMAGES[0].aspect} w-full object-cover transition-transform duration-500 hover:scale-105`}
                    loading="lazy"
                  />
                </div>
                <div className="overflow-hidden rounded-2xl bg-sand-light shadow-soft ring-1 ring-sand-border">
                  <img
                    src={GALLERY_IMAGES[2].src}
                    alt={GALLERY_IMAGES[2].alt}
                    className={`${GALLERY_IMAGES[2].aspect} w-full object-cover transition-transform duration-500 hover:scale-105`}
                    loading="lazy"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-4 pt-6 sm:gap-5 sm:pt-10">
                <div className="overflow-hidden rounded-2xl bg-sand-light shadow-soft ring-1 ring-sand-border">
                  <img
                    src={GALLERY_IMAGES[1].src}
                    alt={GALLERY_IMAGES[1].alt}
                    className={`${GALLERY_IMAGES[1].aspect} w-full object-cover transition-transform duration-500 hover:scale-105`}
                    loading="lazy"
                  />
                </div>
                <div className="overflow-hidden rounded-2xl bg-sand-light shadow-soft ring-1 ring-sand-border">
                  <img
                    src={GALLERY_IMAGES[3].src}
                    alt={GALLERY_IMAGES[3].alt}
                    className={`${GALLERY_IMAGES[3].aspect} w-full object-cover transition-transform duration-500 hover:scale-105`}
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

Features.propTypes = {
  onSelectProgram: PropTypes.func.isRequired,
};

export default Features;
