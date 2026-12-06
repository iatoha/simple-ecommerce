import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { HERO_SLIDES } from '../data/products';

export default function HeroCarousel() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Automatically rotate slides every 5.5 seconds unless the user hovers over the hero.
  useEffect(() => {
    if (isPaused) return;
    const intervalId = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => window.clearInterval(intervalId);
  }, [isPaused]);

  function handlePrev() {
    setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }

  function handleNext() {
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  }

  return (
    <section
      className="relative overflow-hidden bg-charcoal"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-label="Featured seasonal collections"
    >
      <div className="relative h-[460px] w-full sm:h-[540px] lg:h-[600px]">
        {HERO_SLIDES.map((slide, index) => {
          const isCurrent = index === activeSlide;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-700 ${
                isCurrent ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
              aria-hidden={!isCurrent}
            >
              <img
                src={slide.image}
                alt={slide.title}
                className="h-full w-full object-cover object-center"
              />
              {/* Editorial dark scrim to ensure crisp text contrast */}
              <div className="absolute inset-0 bg-gradient-to-r from-charcoal/85 via-charcoal/55 to-charcoal/20" />

              <div className="relative mx-auto flex h-full max-w-7xl items-center px-4 sm:px-6 lg:px-8">
                <div className="max-w-xl text-white">
                  <span className="inline-block rounded-full border border-cream/30 bg-charcoal/60 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-cream">
                    {slide.badge}
                  </span>
                  <h1 className="mt-4 font-serif text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
                    {slide.title}
                  </h1>
                  <p className="mt-4 text-sm leading-relaxed text-neutral-200 sm:text-base">
                    {slide.subtitle}
                  </p>
                  <div className="mt-7 flex flex-wrap items-center gap-4">
                    <Link
                      to={slide.ctaLink}
                      className="btn border-0 bg-cream px-6 text-charcoal hover:bg-white"
                    >
                      {slide.ctaText}
                      <FiArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      to="/about"
                      className="btn btn-outline border-white/50 text-white hover:border-white hover:bg-white/10"
                    >
                      Our Craft
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {/* Slide navigation controls */}
        <button
          type="button"
          onClick={handlePrev}
          className="btn btn-circle btn-sm absolute left-4 top-1/2 z-20 -translate-y-1/2 border-0 bg-charcoal/65 text-white hover:bg-charcoal"
          aria-label="Previous slide"
        >
          <FiChevronLeft className="h-5 w-5" />
        </button>

        <button
          type="button"
          onClick={handleNext}
          className="btn btn-circle btn-sm absolute right-4 top-1/2 z-20 -translate-y-1/2 border-0 bg-charcoal/65 text-white hover:bg-charcoal"
          aria-label="Next slide"
        >
          <FiChevronRight className="h-5 w-5" />
        </button>

        {/* Slide dots */}
        <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2.5">
          {HERO_SLIDES.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                index === activeSlide ? 'w-8 bg-cream' : 'w-2.5 bg-white/45 hover:bg-white/80'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
