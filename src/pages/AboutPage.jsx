import { Link } from 'react-router-dom';
import { FiAward, FiCheckCircle, FiCompass, FiLayers } from 'react-icons/fi';

const PILLARS = [
  {
    icon: FiLayers,
    title: 'Enduring Fabrics',
    description:
      'We prioritize long-staple Supima cotton, European flax linen, worsted wool blends, and full-grain leathers built to outlast seasonal trends.',
  },
  {
    icon: FiCompass,
    title: 'Modern Tailored Fit',
    description:
      'Every garment is patterned for clean proportions—sharp shoulders, tapered lines, and comfortable stretch where movement matters most.',
  },
  {
    icon: FiAward,
    title: 'Honest Craftsmanship',
    description:
      'From corozo nut buttons to Goodyear-welted outsoles, small hardware details define how a piece looks and wears years later.',
  },
  {
    icon: FiCheckCircle,
    title: 'Effortless Shopping',
    description:
      'Straightforward sizing, transparent pricing, Cash on Delivery support, and 30-day exchanges make updating your wardrobe stress-free.',
  },
];

export default function AboutPage() {
  return (
    <div className="bg-base-100">
      {/* Intro Hero */}
      <section className="border-b border-base-300 bg-cream py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-olive">
                About MENZHUB
              </p>
              <h1 className="mt-2 font-serif text-3xl font-bold leading-tight text-charcoal sm:text-5xl">
                Designed For Confidence. Tailored For Everyday Life.
              </h1>
              <p className="mt-5 text-sm leading-relaxed text-neutral-600 sm:text-base">
                Founded with a straightforward belief—great menswear should feel effortless
                without compromising craft—MENZHUB curates timeless clothing, footwear, and
                accessories for men who value clarity over clutter.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:text-base">
                Whether you are dressing for a client presentation, weekend travel, or an
                evening out, our palette of charcoal, warm cream, and muted olive ensures
                every piece pairs naturally with the rest of your closet.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/products"
                  className="btn border-0 bg-charcoal px-6 text-white hover:bg-neutral-800"
                >
                  Explore Collection
                </Link>
                <Link
                  to="/contact"
                  className="btn btn-outline border-charcoal/30 text-charcoal hover:border-charcoal hover:bg-base-100 hover:text-charcoal"
                >
                  Contact Our Team
                </Link>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-base-300 bg-base-100">
              <img
                src={`${import.meta.env.BASE_URL}images/hero-2.jpg`}
                alt="Menzhub menswear tailoring flat-lay"
                className="aspect-[16/11] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="mx-auto max-w-5xl px-4 py-16 text-center sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-olive">
          Our Mission
        </p>
        <h2 className="mt-2 font-serif text-2xl font-bold text-charcoal sm:text-4xl">
          &ldquo;Your Style. Your Choice.&rdquo;
        </h2>
        <p className="mx-auto mt-4 max-w-3xl text-sm leading-relaxed text-neutral-600 sm:text-base">
          Our mission is to empower men to build a versatile, intentional wardrobe with
          fewer, better pieces. By focusing on neutral tones, reliable sizing, and durable
          stitching, MENZHUB helps you spend less time guessing what to wear and more time
          moving with confidence.
        </p>
      </section>

      {/* Why Choose Menzhub */}
      <section className="border-t border-base-300 bg-cream/60 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-olive">
              The Menzhub Standard
            </p>
            <h2 className="mt-1 font-serif text-2xl font-bold text-charcoal sm:text-3xl">
              Why Choose Menzhub
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-xl border border-base-300 bg-base-100 p-6"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-cream text-charcoal">
                    <Icon className="h-5 w-5 text-olive" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-charcoal">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
