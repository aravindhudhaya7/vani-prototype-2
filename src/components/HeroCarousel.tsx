'use client';

import { useEffect, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { heroSlides } from '@/data/vaniData';

interface HeroCarouselProps {
  onOpenModal: (kind: 'admission' | 'job') => void;
}

const SLIDE_DURATION = 6500;

export default function HeroCarousel({ onOpenModal }: HeroCarouselProps) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActive((idx) => (idx + 1) % heroSlides.length);
    }, SLIDE_DURATION);
    return () => clearInterval(timer);
  }, [paused]);

  const goTo = (idx: number) => {
    setActive(((idx % heroSlides.length) + heroSlides.length) % heroSlides.length);
  };

  const slide = heroSlides[active];

  return (
    <section
      id="hero"
      className="vv-hero d-flex flex-column justify-content-end"
      aria-label="Hero Banner"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Background slides */}
      <div className="position-absolute top-0 start-0 end-0 bottom-0" style={{ zIndex: 1 }}>
        {heroSlides.map((s, i) => {
          const isCurrent = i === active;
          return (
            <div
              key={s.id}
              className="position-absolute top-0 start-0 end-0 bottom-0"
              style={{
                opacity: isCurrent ? 1 : 0,
                transition: 'opacity 1s ease-out',
                zIndex: isCurrent ? 1 : 0,
              }}
            >
              {s.videoSrc && isCurrent ? (
                <video
                  src={s.videoSrc}
                  poster={s.image}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="vv-hero-media"
                />
              ) : (
                <img
                  src={s.image}
                  alt={s.alt}
                  className={`vv-hero-media ${isCurrent ? 'vv-hero-media--active' : ''}`}
                />
              )}
            </div>
          );
        })}
      </div>

      <div className="vv-hero-overlay" />
      <div className="vv-hero-grain" />

      {/* Foreground Content */}
      <div className="position-relative container-xxl px-3 px-md-4 px-xl-5 pb-4 pb-md-5 vv-hero-content" style={{ zIndex: 4 }}>
        <div className="row align-items-end g-4 pb-4 pb-md-5">
          <div className="col-12 col-lg-7">
            <div className="d-inline-flex align-items-center gap-2 mb-3 px-3 py-1 border border-white border-opacity-25" style={{ background: 'rgba(28, 20, 16, 0.45)', backdropFilter: 'blur(8px)' }}>
              <span className="rounded-circle bg-brand" style={{ width: 8, height: 8 }} />
              <span className="text-uppercase text-white fw-medium" style={{ fontSize: 12, letterSpacing: '0.16em' }}>
                Admissions Open 2027–28 · CBSE Aff. 1930186
              </span>
            </div>
            <h1 className="vv-hero-title text-white mb-3">{slide.headline}</h1>
            <p className="mb-0 text-white-50" style={{ maxWidth: 560, fontSize: 16, lineHeight: 1.65 }}>
              {slide.subheadline}
            </p>
          </div>

          <div className="col-12 col-lg-5 pe-lg-5">
            <div className="row g-3 align-items-end">
              <div className="col-12 col-sm-6">
                <button
                  type="button"
                  onClick={() => onOpenModal('admission')}
                  className="btn btn-paper w-100 d-flex align-items-center justify-content-between"
                >
                  <span>Admissions</span>
                  <ArrowUpRight size={16} />
                </button>
              </div>
              <div className="col-12 col-sm-6">
                <button
                  type="button"
                  onClick={() => onOpenModal('job')}
                  className="btn btn-outline-light-ed w-100 d-flex align-items-center justify-content-between"
                >
                  <span>Employment</span>
                  <ArrowUpRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Slider Forward & Backward Controls */}
        <div className="border-top border-white border-opacity-25 pt-3 d-flex align-items-center justify-content-between">
          <div className="fw-semibold" style={{ fontSize: 13, letterSpacing: '0.16em', fontVariantNumeric: 'tabular-nums' }}>
            <span className="text-brand">{String(active + 1).padStart(2, '0')}</span>
            <span className="text-white-50"> / {String(heroSlides.length).padStart(2, '0')}</span>
          </div>
          <div className="d-inline-flex align-items-center gap-2 pe-md-5">
            <button
              type="button"
              onClick={() => goTo(active - 1)}
              className="vv-circle-arrow vv-circle-arrow--dark"
              aria-label="Previous slide"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => goTo(active + 1)}
              className="vv-circle-arrow vv-circle-arrow--dark"
              aria-label="Next slide"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
