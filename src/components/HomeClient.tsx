'use client';

import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  MapPin,
  Phone,
  Mail,
  Clock,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Calendar,
} from 'lucide-react';
import NavbarHeader from './NavbarHeader';
import HeroCarousel from './HeroCarousel';
import AwardsWall from './AwardsWall';
import ModalsAndFloating from './ModalsAndFloating';
import CountUp from './CountUp';
import {
  schoolInfo,
  stats,
  chairmanData,
  founderTrustees,
  programs,
  upcomingEvents,
  newsItems,
  sisterInstitutions,
  facilities,
  testimonials,
  faqs,
} from '@/data/vaniData';

export default function HomeClient() {
  const [modalKind, setModalKind] = useState<'admission' | 'job' | null>(null);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [openFaq, setOpenFaq] = useState<number>(0);

  // News & Events horizontal auto-slider (matching vani-prototype RecentNewsRow)
  const newsTrackRef = useRef<HTMLDivElement>(null);
  const [newsPaused, setNewsPaused] = useState(false);

  // Testimonials horizontal auto-slider
  const testTrackRef = useRef<HTMLDivElement>(null);
  const [testPaused, setTestPaused] = useState(false);

  useEffect(() => {
    const els = document.querySelectorAll('.vv-reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const scrollNews = (dir: 'prev' | 'next') => {
    const track = newsTrackRef.current;
    if (!track) return;
    const step = Math.max(track.clientWidth * 0.34, 290);
    if (dir === 'next' && track.scrollLeft + track.clientWidth >= track.scrollWidth - 20) {
      track.scrollTo({ left: 0, behavior: 'smooth' });
    } else if (dir === 'prev' && track.scrollLeft <= 10) {
      track.scrollTo({ left: track.scrollWidth, behavior: 'smooth' });
    } else {
      track.scrollBy({ left: dir === 'next' ? step : -step, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    if (newsPaused) return;
    const timer = window.setInterval(() => scrollNews('next'), 4200);
    return () => window.clearInterval(timer);
  }, [newsPaused]);

  const scrollTestimonials = (dir: 'prev' | 'next') => {
    const nextIdx =
      dir === 'next'
        ? (activeTestimonial + 1) % testimonials.length
        : (activeTestimonial - 1 + testimonials.length) % testimonials.length;
    setActiveTestimonial(nextIdx);

    const track = testTrackRef.current;
    if (!track) return;
    const card = track.children[nextIdx] as HTMLElement | undefined;
    if (card) {
      const targetLeft = card.offsetLeft - (track.clientWidth - card.clientWidth) / 2;
      track.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
    }
  };

  useEffect(() => {
    if (testPaused) return;
    const timer = window.setInterval(() => {
      setActiveTestimonial((prev) => {
        const nextIdx = (prev + 1) % testimonials.length;
        const track = testTrackRef.current;
        if (track) {
          const card = track.children[nextIdx] as HTMLElement | undefined;
          if (card) {
            const targetLeft = card.offsetLeft - (track.clientWidth - card.clientWidth) / 2;
            track.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
          }
        }
        return nextIdx;
      });
    }, 4500);
    return () => window.clearInterval(timer);
  }, [testPaused]);

  return (
    <>
      <NavbarHeader
        onOpenModal={(k) => setModalKind(k)}
      />

      <main>
        {/* 1. HERO CAROUSEL */}
        <HeroCarousel onOpenModal={(k) => setModalKind(k)} />

        {/* 2. STATS STRIP — RUNNING COUNTERS */}
        <section className="bg-white border-top border-bottom border-faint py-4 py-md-5">
          <div className="container-xxl px-3 px-md-4 px-xl-5">
            <div className="row g-4 text-center text-md-start">
              {stats.map((st, idx) => (
                <div
                  key={st.label}
                  className={`col-6 col-md-3 ${idx < stats.length - 1 ? 'border-end-md border-faint' : ''}`}
                >
                  <div
                    className="font-display fw-semibold text-brand"
                    style={{ fontSize: 'clamp(2rem, 3.3vw, 2.9rem)', lineHeight: 1 }}
                  >
                    <CountUp target={st.target} suffix={st.suffix} />
                  </div>
                  <div
                    className="fw-semibold mt-2"
                    style={{
                      fontSize: 13.5,
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                      color: 'var(--ink)',
                    }}
                  >
                    {st.label}
                  </div>
                  <div className="text-ink-muted mt-1" style={{ fontSize: 13.5 }}>
                    {st.detail}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. FOUNDER TRUSTEES FIRST, THEN CHAIRMAN'S DESK */}
        <section id="about" className="vv-reveal py-5 border-bottom border-faint">
          <div className="container-xxl px-3 px-md-4 px-xl-5 py-md-4">
            {/* Our Esteemed Founder Trustees — FIRST (3 Photo Cards) */}
            <div className="mb-5 pb-5 border-bottom border-faint">
              <div className="text-center mx-auto mb-5" style={{ maxWidth: 680 }}>
                <div className="rule-number mb-3">Our Guiding Legacy</div>
                <h2 className="vv-section-title mb-2" style={{ color: 'var(--ink)' }}>
                  Our Esteemed Founder Trustees
                </h2>
                <p className="text-ink-muted mb-0" style={{ fontSize: 15.5 }}>
                  Honouring the visionary leaders whose values continue to inspire generations at Vani Vidyalaya.
                </p>
              </div>

              <div className="row g-4 justify-content-center">
                {founderTrustees.map((t) => (
                  <div key={t.name} className="col-12 col-sm-6 col-lg-4">
                    <div className="vv-trustee-card vv-bounce-card">
                      <div className="vv-trustee-photo-wrap">
                        <img src={t.photo} alt={t.name} loading="lazy" />
                      </div>
                      <div className="p-4 text-center border-top border-3 border-brand d-flex flex-column flex-grow-1">
                        <h3 className="font-display h5 mb-1" style={{ color: 'var(--ink)' }}>
                          {t.name}
                        </h3>
                        {t.credentials && (
                          <div className="text-ink-muted fw-medium mb-1" style={{ fontSize: 13 }}>
                            {t.credentials}
                          </div>
                        )}
                        <div
                          className="text-brand text-uppercase fw-semibold mt-auto pt-1"
                          style={{ fontSize: 12.5, letterSpacing: '0.12em' }}
                        >
                          {t.designation}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* From the Chairman's Desk — AFTER Founder Trustees (No Book a Campus Visit button) */}
            <div className="row g-5 align-items-center pt-2">
              <div className="col-12 col-lg-5">
                <div className="position-relative">
                  <div
                    className="position-absolute"
                    style={{
                      inset: '-14px 14px 14px -14px',
                      border: '2px solid var(--brand)',
                      opacity: 0.45,
                      zIndex: 0,
                    }}
                  />
                  <div className="position-relative overflow-hidden bg-white shadow" style={{ zIndex: 1, aspectRatio: '4 / 5' }}>
                    <img
                      src={chairmanData.photo}
                      alt={chairmanData.name}
                      className="w-100 h-100"
                      style={{ objectFit: 'cover', objectPosition: 'center top' }}
                    />
                  </div>
                </div>
              </div>

              <div className="col-12 col-lg-7 ps-lg-5">
                <div className="rule-number mb-3">{chairmanData.eyebrow}</div>
                <h2 className="vv-section-title mb-4" style={{ color: 'var(--ink)' }}>
                  Strong Foundations. <span className="text-brand">Future-Ready</span> Learners.
                </h2>
                <blockquote className="border-start border-3 border-brand ps-4 my-4">
                  <p className="font-display mb-0" style={{ fontSize: 'clamp(1.15rem, 1.8vw, 1.45rem)', lineHeight: 1.55, color: 'var(--ink)' }}>
                    “{chairmanData.message}”
                  </p>
                </blockquote>
                <p className="text-ink-muted mb-4" style={{ lineHeight: 1.75, fontSize: 15.5 }}>
                  {chairmanData.subMessage}
                </p>
                <div className="pt-3 border-top border-faint">
                  <div className="font-display fw-semibold" style={{ fontSize: 22, color: 'var(--ink)' }}>
                    {chairmanData.name}
                  </div>
                  <div className="text-brand fw-semibold text-uppercase mt-1" style={{ letterSpacing: '0.14em', fontSize: 12.5 }}>
                    {chairmanData.designation}
                  </div>
                  <div className="text-ink-muted mt-1" style={{ fontSize: 14 }}>
                    {chairmanData.organization}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. PROGRAMS OF STUDY */}
        <section id="programs" className="vv-reveal py-5">
          <div className="container-xxl px-3 px-md-4 px-xl-5 py-md-4">
            <div className="d-flex flex-column flex-md-row align-items-md-end justify-content-between gap-3 mb-5">
              <div>
                <div className="rule-number mb-3">Programs of Study</div>
                <h2 className="vv-section-title mb-0" style={{ color: 'var(--ink)' }}>
                  A continuous arc, Pre-KG through XII.
                </h2>
              </div>
              <p className="text-ink-muted mb-0" style={{ maxWidth: 380, fontSize: 15 }}>
                NEP 2020-aligned CBSE curriculum blending strong academics with arts, sports, robotics, and values.
              </p>
            </div>

            <div className="row g-4">
              {programs.map((prog) => (
                <div key={prog.number} className="col-12 col-sm-6 col-xl-3">
                  <div className="h-100 bg-white border border-faint d-flex flex-column vv-hover-card vv-bounce-card">
                    <div className="vv-card-img-wrap" style={{ aspectRatio: '4 / 3' }}>
                      <img src={prog.image} alt={prog.alt} loading="lazy" />
                      <span
                        className="position-absolute top-0 start-0 m-3 px-2 py-1 text-white fw-semibold"
                        style={{ background: 'var(--brand)', fontSize: 12, letterSpacing: '0.1em' }}
                      >
                        {prog.number}
                      </span>
                    </div>
                    <div className="p-4 d-flex flex-column flex-grow-1">
                      <div className="text-brand text-uppercase fw-semibold mb-1" style={{ fontSize: 12, letterSpacing: '0.12em' }}>
                        {prog.gradeRange}
                      </div>
                      <h3 className="font-display vv-card-title h5 mb-2" style={{ color: 'var(--ink)' }}>
                        {prog.title}
                      </h3>
                      <p className="text-ink-muted flex-grow-1 mb-3" style={{ lineHeight: 1.6, fontSize: 14.5 }}>
                        {prog.description}
                      </p>
                      <div className="d-flex flex-wrap gap-2 pt-3 border-top border-faint">
                        {prog.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-1 text-uppercase"
                            style={{
                              background: 'var(--brand-soft)',
                              color: 'var(--brand-dark)',
                              fontSize: 12,
                              fontWeight: 600,
                              letterSpacing: '0.04em',
                            }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. UPCOMING EVENTS (DARK EDITORIAL BAND) */}
        <section id="events" className="vv-reveal position-relative overflow-hidden bg-ink text-white py-5">
          <img
            src="/assets/campus/flag-hoisting.webp"
            alt=""
            aria-hidden="true"
            className="position-absolute top-0 start-0 w-100 h-100"
            style={{ objectFit: 'cover', opacity: 0.14 }}
          />
          <div className="position-relative container-xxl px-3 px-md-4 px-xl-5 py-md-5" style={{ zIndex: 2 }}>
            <div className="d-flex flex-column flex-md-row align-items-md-end justify-content-between gap-3 mb-5">
              <div>
                <div className="rule-number rule-number--light mb-3">Upcoming Events</div>
                <h2 className="vv-section-title text-white mb-0">
                  What’s on this term.
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setModalKind('admission')}
                className="btn btn-outline-light-ed align-self-start align-self-md-auto"
              >
                Request Calendar
              </button>
            </div>

            <div className="border-top border-white border-opacity-15">
              {upcomingEvents.map((ev) => (
                <div
                  key={ev.title}
                  className="vv-clickable-row row align-items-center g-3 py-4 border-bottom border-white border-opacity-15"
                >
                  <div className="col-auto text-center" style={{ minWidth: 92 }}>
                    <div className="font-display lh-1 text-brand" style={{ fontSize: 40 }}>
                      {ev.day}
                    </div>
                    <div className="text-uppercase text-white-50 mt-1" style={{ fontSize: 12, letterSpacing: '0.14em' }}>
                      {ev.month} {ev.year}
                    </div>
                  </div>
                  <div className="col">
                    <span
                      className="text-uppercase fw-semibold d-inline-block mb-1"
                      style={{ fontSize: 12, letterSpacing: '0.14em', color: '#ffb178' }}
                    >
                      {ev.category} · {ev.venue}
                    </span>
                    <h3 className="font-display h4 text-white mb-1">{ev.title}</h3>
                    <p className="text-white-50 mb-0" style={{ fontSize: 14.5 }}>
                      {ev.description}
                    </p>
                  </div>
                  <div className="col-12 col-md-auto">
                    <button
                      type="button"
                      onClick={() => setModalKind('admission')}
                      className="btn btn-link text-white text-decoration-none p-0 d-inline-flex align-items-center gap-2 text-uppercase"
                      style={{ fontSize: 12, letterSpacing: '0.14em' }}
                    >
                      <span>Details</span>
                      <ArrowRight size={15} className="text-brand" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. INTERACTIVE WALL OF PRIDE (BRICK MUSEUM GALLERY) */}
        <AwardsWall />

        {/* 7. NEWS & EVENTS (EXACT vani-prototype RecentNewsRow DESIGN) */}
        <section
          id="news"
          className="vv-reveal py-5 border-bottom border-faint bg-white"
          onMouseEnter={() => setNewsPaused(true)}
          onMouseLeave={() => setNewsPaused(false)}
        >
          <div className="container-xxl px-3 px-md-4 px-xl-5 py-md-4">
            <div className="row align-items-end g-3 mb-4">
              <div className="col-lg-8">
                <div className="rule-number mb-2">News &amp; Events</div>
                <h2 className="vv-section-title mb-0" style={{ color: 'var(--ink)' }}>
                  Latest <span className="text-brand">Happenings</span> at Campus
                </h2>
              </div>
              <div className="col-lg-4 text-lg-end">
                <div className="d-inline-flex gap-2">
                  <button
                    type="button"
                    onClick={() => scrollNews('prev')}
                    className="vv-circle-arrow"
                    aria-label="Previous news story"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollNews('next')}
                    className="vv-circle-arrow"
                    aria-label="Next news story"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            </div>

            <div
              ref={newsTrackRef}
              className="vv-auto-track"
              role="region"
              aria-label="Latest news and events carousel"
            >
              {newsItems.map((item) => (
                <div key={item.id} className="vv-news-slide">
                  <article className="vv-news-story vv-bounce-card">
                    <div className="vv-news-img-wrap">
                      <img src={item.image} alt={item.alt} loading="lazy" />
                    </div>

                    <div
                      className="d-flex align-items-center gap-2 mb-2 fw-semibold text-brand"
                      style={{ fontSize: 13 }}
                    >
                      <span className="d-inline-flex align-items-center gap-1">
                        <Calendar size={14} />
                        {item.date}
                      </span>
                      <span className="text-ink-muted">&bull;</span>
                      <span className="text-uppercase" style={{ letterSpacing: '0.06em', fontSize: 12 }}>
                        {item.category}
                      </span>
                    </div>

                    <h3 className="font-display h5 fw-semibold mb-2" style={{ lineHeight: 1.32, color: 'var(--ink)' }}>
                      {item.title}
                    </h3>

                    <p className="text-ink-muted mb-3 flex-grow-1" style={{ fontSize: 14.5, lineHeight: 1.6 }}>
                      {item.excerpt}
                    </p>

                    <button
                      type="button"
                      onClick={() => setModalKind('admission')}
                      className="btn btn-link p-0 text-decoration-none fw-semibold d-inline-flex align-items-center gap-2 mt-auto align-self-start"
                      style={{ fontSize: 14, color: 'var(--ink)' }}
                    >
                      <span>Read More</span>
                      <ArrowRight size={15} className="text-brand" />
                    </button>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 8. MEENAKSHI GROUP OF SCHOOLS (CARD DESIGN — BIG LOGO TOP, YEAR/NAME/PLACE BOTTOM) */}
        <section id="group" className="vv-reveal position-relative overflow-hidden bg-ink text-white py-5">
          <img
            src="/assets/campus/achievers.webp"
            alt=""
            aria-hidden="true"
            className="position-absolute top-0 start-0 w-100 h-100"
            style={{ objectFit: 'cover', opacity: 0.12 }}
          />
          <div className="position-relative container-xxl px-3 px-md-4 px-xl-5 py-md-5" style={{ zIndex: 2 }}>
            <div className="text-center mx-auto mb-5" style={{ maxWidth: 700 }}>
              <div className="rule-number rule-number--light mb-3">Legacy Since 1983</div>
              <h2 className="vv-section-title text-white mb-3">
                Meenakshi Group of Schools
              </h2>
              <p className="text-white-50 mb-0" style={{ fontSize: 15.5, lineHeight: 1.65 }}>
                Part of the esteemed Meenakshi Ammal Trust family of educational institutions dedicated to excellence across Tamil Nadu.
              </p>
            </div>

            <div className="row g-4 row-cols-1 row-cols-sm-2 row-cols-lg-3 row-cols-xl-5 justify-content-center">
              {sisterInstitutions.map((inst) => (
                <div key={inst.shortCode} className="col">
                  <div className="vv-sister-card vv-bounce-card">
                    <div className="vv-sister-logo-box">
                      <img src={inst.logo} alt={inst.name} loading="lazy" />
                    </div>
                    <div
                      className="text-brand text-uppercase fw-semibold mb-1"
                      style={{ fontSize: 12.5, letterSpacing: '0.1em' }}
                    >
                      {inst.since}
                    </div>
                    <h3
                      className="font-display fw-semibold mb-2 flex-grow-1"
                      style={{ fontSize: 15, lineHeight: 1.4, color: 'var(--ink)' }}
                    >
                      {inst.name}
                    </h3>
                    <div className="text-ink-muted d-inline-flex align-items-center gap-1 mt-auto" style={{ fontSize: 13 }}>
                      <MapPin size={13} className="text-brand flex-shrink-0" />
                      <span>{inst.location}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 9. CAMPUS FACILITIES */}
        <section id="facilities" className="vv-reveal py-5 border-bottom border-faint">
          <div className="container-xxl px-3 px-md-4 px-xl-5 py-md-4">
            <div className="row align-items-end g-3 mb-5">
              <div className="col-12 col-lg-8">
                <div className="rule-number mb-3">Our Facilities</div>
                <h2 className="vv-section-title mb-0" style={{ color: 'var(--ink)' }}>
                  Spaces built for curiosity &amp; discovery.
                </h2>
              </div>
              <div className="col-12 col-lg-4 text-lg-end">
                <p className="text-ink-muted mb-0" style={{ fontSize: 15 }}>
                  Modern laboratories, curated library collections, and expansive athletic arenas in K.K. Nagar West.
                </p>
              </div>
            </div>

            <div className="row g-4">
              {facilities.map((fac) => (
                <div key={fac.number} className="col-12 col-md-6 col-lg-4">
                  <div className="h-100 bg-white border border-faint vv-hover-card vv-bounce-card d-flex flex-column">
                    <div className="vv-card-img-wrap" style={{ aspectRatio: '16 / 10' }}>
                      <img src={fac.image} alt={fac.alt} loading="lazy" />
                      <span
                        className="position-absolute bottom-0 start-0 px-3 py-1 text-white fw-semibold"
                        style={{ background: 'var(--ink)', fontSize: 12, letterSpacing: '0.12em' }}
                      >
                        {fac.number} · {fac.category}
                      </span>
                    </div>
                    <div className="p-4 flex-grow-1">
                      <h3 className="font-display vv-card-title h5 mb-2" style={{ color: 'var(--ink)' }}>
                        {fac.title}
                      </h3>
                      <p className="text-ink-muted mb-0" style={{ lineHeight: 1.65, fontSize: 14.5 }}>
                        {fac.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 10. TESTIMONIALS — AUTO SLIDE + FORWARD & BACKWARD BUTTONS */}
        <section
          id="testimonials"
          className="vv-reveal py-5 border-bottom border-faint"
          onMouseEnter={() => setTestPaused(true)}
          onMouseLeave={() => setTestPaused(false)}
        >
          <div className="container-xxl px-3 px-md-4 px-xl-5 py-md-4">
            <div className="row align-items-end g-3 mb-4">
              <div className="col-md-8">
                <div className="rule-number mb-2">Community Voices</div>
                <h2 className="vv-section-title mb-0" style={{ color: 'var(--ink)' }}>
                  What our community says.
                </h2>
              </div>
              <div className="col-md-4 text-md-end">
                <div className="d-inline-flex gap-2">
                  <button
                    type="button"
                    onClick={() => scrollTestimonials('prev')}
                    className="vv-circle-arrow"
                    aria-label="Previous testimonial"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollTestimonials('next')}
                    className="vv-circle-arrow"
                    aria-label="Next testimonial"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            </div>

            <div className="vv-test-wrap">
              <div ref={testTrackRef} className="vv-test-strip">
                {testimonials.map((t, i) => {
                  const isActive = i === activeTestimonial;
                  return (
                    <div
                      key={t.name}
                      className="vv-test-card vv-bounce-card bg-white p-4 p-md-5 border d-flex flex-column"
                      onClick={() => setActiveTestimonial(i)}
                      style={{
                        borderColor: isActive ? 'var(--brand)' : 'var(--faint)',
                        opacity: isActive ? 1 : 0.78,
                      }}
                    >
                      <p
                        className="font-display flex-grow-1 mb-4"
                        style={{ fontSize: 18, lineHeight: 1.65, color: 'var(--ink)' }}
                      >
                        “{t.quote}”
                      </p>
                      <div className="d-flex align-items-center gap-3 pt-3 border-top border-faint">
                        <img
                          src={t.photo}
                          alt={t.name}
                          className="rounded-circle border border-2"
                          style={{
                            width: 52,
                            height: 52,
                            objectFit: 'cover',
                            borderColor: isActive ? 'var(--brand)' : 'var(--border)',
                          }}
                        />
                        <div>
                          <div className="fw-semibold" style={{ fontSize: 15, color: 'var(--ink)' }}>
                            {t.name}
                          </div>
                          <div className="text-ink-muted" style={{ fontSize: 13 }}>
                            {t.designation}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="d-flex justify-content-center gap-2 mt-2">
              {testimonials.map((t, i) => (
                <button
                  key={t.name}
                  type="button"
                  aria-label={`View testimonial ${i + 1}`}
                  onClick={() => {
                    setActiveTestimonial(i);
                    const track = testTrackRef.current;
                    const card = track?.children[i] as HTMLElement | undefined;
                    if (track && card) {
                      const targetLeft = card.offsetLeft - (track.clientWidth - card.clientWidth) / 2;
                      track.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
                    }
                  }}
                  style={{
                    width: i === activeTestimonial ? 26 : 8,
                    height: 8,
                    borderRadius: 999,
                    border: 0,
                    padding: 0,
                    background: i === activeTestimonial ? 'var(--brand)' : 'var(--border)',
                  }}
                />
              ))}
            </div>
          </div>
        </section>

        {/* 11. ADMISSIONS CTA & FAQ */}
        <section id="admissions" className="vv-reveal py-5">
          <div className="container-xxl px-3 px-md-4 px-xl-5 py-md-4">
            <div className="row g-5 align-items-start">
              <div className="col-12 col-lg-5">
                <div className="p-4 p-md-5 bg-ink text-white h-100">
                  <div className="rule-number rule-number--light mb-3">Admissions 2027–28</div>
                  <h2 className="font-display h2 text-white mb-3">
                    Begin the conversation. We’d love to meet your family.
                  </h2>
                  <p className="text-white-50 mb-4" style={{ lineHeight: 1.7, fontSize: 15 }}>
                    Visit our co-educational CBSE campus in K.K. Nagar West, Chennai to experience our classrooms, labs, and vibrant school culture firsthand.
                  </p>
                  <div className="d-flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => setModalKind('admission')}
                      className="btn btn-brand d-inline-flex align-items-center gap-2"
                    >
                      <span>Enquire Now</span>
                      <ArrowUpRight size={15} />
                    </button>
                    <a href={schoolInfo.phoneHref} className="btn btn-outline-light-ed">
                      Call {schoolInfo.phone}
                    </a>
                  </div>
                </div>
              </div>

              <div className="col-12 col-lg-7">
                <div className="rule-number mb-3">Admissions FAQ</div>
                <h3 className="font-display h3 mb-4" style={{ color: 'var(--ink)' }}>
                  Frequently Asked Questions
                </h3>
                <div className="accordion" id="vvFaq">
                  {faqs.map((item, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div className="accordion-item" key={item.q}>
                        <h4 className="accordion-header">
                          <button
                            type="button"
                            onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                            className={`accordion-button fw-medium ${isOpen ? '' : 'collapsed'}`}
                            aria-expanded={isOpen}
                            style={{ fontSize: 15.5 }}
                          >
                            <span className="flex-grow-1 pe-2">{item.q}</span>
                            <ChevronDown
                              size={18}
                              className="text-brand flex-shrink-0"
                              style={{
                                transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                                transition: 'transform 0.28s var(--bounce)',
                              }}
                            />
                          </button>
                        </h4>
                        {isOpen && (
                          <div className="accordion-body text-ink-muted" style={{ lineHeight: 1.7, fontSize: 15 }}>
                            {item.a}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 12. FOOTER — ONLY LOGO WITH WHITE BG (+25px larger: 75px), NO MGI LOGO, CLICKABLE ADDRESS */}
      <footer id="footer" className="bg-ink text-white pt-5 pb-4 border-top border-3 border-brand">
        <div className="container-xxl px-3 px-md-4 px-xl-5">
          <div className="row g-5 pb-5 border-bottom border-white border-opacity-10">
            <div className="col-12 col-lg-4">
              <a href="#hero" className="d-inline-block mb-3" aria-label="Vani Vidyalaya Home">
                <img
                  src={schoolInfo.logo}
                  alt="Vani Vidyalaya"
                  className="vv-footer-logo"
                />
              </a>
              <div className="d-flex flex-wrap align-items-center gap-3">
                <p className="text-white-50 mb-0" style={{ lineHeight: 1.7, fontSize: 14.5 }}>
                  Senior Secondary &amp; Junior College · {schoolInfo.affiliation} · Affiliation No. {schoolInfo.affiliationNo} · School Code: {schoolInfo.schoolCode}.
                </p>
                <div className="d-inline-flex align-items-center gap-2 mt-1" aria-label="Social media links">
                  <a
                    href={schoolInfo.socials.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Vani Vidyalaya on Facebook"
                    className="vv-social-btn vv-social-btn--fb"
                    title="Facebook"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.99 3.66 9.12 8.44 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99C18.34 21.12 22 16.99 22 12z" />
                    </svg>
                  </a>
                  <a
                    href={schoolInfo.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Vani Vidyalaya on Instagram"
                    className="vv-social-btn vv-social-btn--ig"
                    title="Instagram"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41 1.27-.06 1.65-.07 4.85-.07M12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63c-.79.31-1.46.72-2.12 1.38A5.9 5.9 0 0 0 .63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.31.79.72 1.46 1.38 2.12a5.9 5.9 0 0 0 2.13 1.39c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.9 5.9 0 0 0 2.12-1.39 5.9 5.9 0 0 0 1.39-2.12c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.9 5.9 0 0 0-1.39-2.12A5.9 5.9 0 0 0 19.86.63c-.76-.3-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32zm0 10.16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm7.85-10.4a1.44 1.44 0 1 1-2.88 0 1.44 1.44 0 0 1 2.88 0z" />
                    </svg>
                  </a>
                  <a
                    href={schoolInfo.socials.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Vani Vidyalaya on WhatsApp"
                    className="vv-social-btn vv-social-btn--wa"
                    title="WhatsApp"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.01c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.93-4.37-.15-.19-1.18-1.57-1.18-2.99 0-1.42.75-2.12 1.01-2.41.27-.29.58-.36.77-.36h.55c.18 0 .42-.07.65.5.24.58.82 2 .89 2.14.07.15.12.32.02.51-.1.19-.15.32-.29.48-.15.17-.31.38-.44.51-.15.15-.3.3-.13.59.17.29.75 1.24 1.62 2.01 1.11.99 2.05 1.3 2.34 1.44.29.15.46.12.63-.07.17-.19.72-.84.92-1.13.19-.29.39-.24.65-.15.27.1 1.69.8 1.98.94.29.15.48.22.55.34.08.13.08.71-.16 1.39z" />
                    </svg>
                  </a>
                  <a
                    href={schoolInfo.socials.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Vani Vidyalaya on YouTube"
                    className="vv-social-btn vv-social-btn--yt"
                    title="YouTube"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81zM9.55 15.57V8.43L15.82 12l-6.27 3.57z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            <div className="col-12 col-sm-6 col-md-4 col-lg-2">
              <h5 className="text-uppercase fw-semibold mb-3" style={{ fontSize: 12.5, letterSpacing: '0.16em', color: '#ffb178' }}>
                Explore
              </h5>
              <ul className="list-unstyled d-flex flex-column gap-2">
                <li><a href="#about" className="vv-footer-link">Trustees &amp; Chairman</a></li>
                <li><a href="#programs" className="vv-footer-link">Programs</a></li>
                <li><a href="#events" className="vv-footer-link">Upcoming Events</a></li>
                <li><a href="#awards" className="vv-footer-link">Wall of Pride</a></li>
                <li><a href="#facilities" className="vv-footer-link">Facilities</a></li>
                <li><a href="#news" className="vv-footer-link">News &amp; Events</a></li>
              </ul>
            </div>

            <div className="col-12 col-sm-6 col-md-4 col-lg-3">
              <h5 className="text-uppercase fw-semibold mb-3" style={{ fontSize: 12.5, letterSpacing: '0.16em', color: '#ffb178' }}>
                Contact Us
              </h5>
              <ul className="list-unstyled d-flex flex-column gap-3 text-white-50" style={{ fontSize: 14 }}>
                <li>
                  <a
                    href={schoolInfo.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="vv-footer-link d-inline-flex gap-2 align-items-start"
                    title="Open location in Google Maps"
                  >
                    <MapPin size={16} className="text-brand flex-shrink-0 mt-1" />
                    <span>{schoolInfo.addressLine1}<br />{schoolInfo.addressLine2}</span>
                  </a>
                </li>
                <li>
                  <a href={schoolInfo.phoneHref} className="vv-footer-link d-inline-flex gap-2 align-items-center text-white">
                    <Phone size={15} className="text-brand flex-shrink-0" />
                    <span>{schoolInfo.phone}</span>
                  </a>
                </li>
                <li>
                  <a href={schoolInfo.emailHref} className="vv-footer-link d-inline-flex gap-2 align-items-center text-break">
                    <Mail size={15} className="text-brand flex-shrink-0" />
                    <span>{schoolInfo.email}</span>
                  </a>
                </li>
                <li className="d-flex gap-2 align-items-center">
                  <Clock size={15} className="text-brand flex-shrink-0" />
                  <span>{schoolInfo.hours}</span>
                </li>
              </ul>
            </div>

            <div className="col-12 col-md-4 col-lg-3">
              <h5 className="text-uppercase fw-semibold mb-3" style={{ fontSize: 12.5, letterSpacing: '0.16em', color: '#ffb178' }}>
                We Are Here
              </h5>
              <div className="vv-map-frame border border-white border-opacity-15">
                <iframe
                  src={schoolInfo.mapEmbedUrl}
                  title="Vani Vidyalaya Chennai Location Map"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
              <a
                href={schoolInfo.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="vv-footer-link d-inline-flex align-items-center gap-1 mt-2 text-brand fw-semibold"
                style={{ fontSize: 13 }}
              >
                <span>Open in Google Maps</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>

          <div className="d-flex flex-column flex-sm-row align-items-center justify-content-between gap-2 pt-4 pe-sm-5 text-white-50" style={{ fontSize: 13.5 }}>
            <div>© {new Date().getFullYear()} {schoolInfo.fullName}. All rights reserved.</div>
            <div>
              <a
                href={schoolInfo.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="vv-footer-link"
                style={{ fontSize: 13.5 }}
              >
                K.K Nagar West, Chennai-78
              </a>{' '}
              · CBSE Aff. No. {schoolInfo.affiliationNo}
            </div>
          </div>
        </div>
      </footer>

      <ModalsAndFloating
        modalKind={modalKind}
        onCloseModal={() => setModalKind(null)}
      />
    </>
  );
}
