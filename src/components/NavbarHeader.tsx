'use client';

import { useEffect, useState } from 'react';
import {
  Phone,
  Menu,
  X,
  ArrowUpRight,
  MapPin,
  Clock,
  Mail,
} from 'lucide-react';
import { schoolInfo } from '@/data/vaniData';

interface NavbarHeaderProps {
  onOpenModal: (kind: 'admission' | 'job') => void;
}

const mainLinks = [
  { label: 'About', href: '#about' },
  { label: 'Programs', href: '#programs' },
  { label: 'Events', href: '#events' },
  { label: 'Gallery', href: '#awards' },
  { label: 'News', href: '#news' },
  { label: 'Facilities', href: '#facilities' },
];

const drawerLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'Trustees & Chairman', href: '#about' },
  { label: 'Learning Pathways', href: '#programs' },
  { label: 'Upcoming Events', href: '#events' },
  { label: 'Wall of Pride', href: '#awards' },
  { label: 'News & Events', href: '#news' },
  { label: 'Meenakshi Group of Schools', href: '#group' },
  { label: 'Campus Facilities', href: '#facilities' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Admissions & FAQ', href: '#admissions' },
  { label: 'Contact Us', href: '#footer' },
];

export default function NavbarHeader({ onOpenModal }: NavbarHeaderProps) {
  const [pastBanner, setPastBanner] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const hero = document.getElementById('hero');
      const threshold = hero ? Math.max(240, hero.offsetHeight - 110) : 520;
      setPastBanner(window.scrollY > threshold);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  return (
    <>
      <header className={`vv-header ${pastBanner ? 'is-past-banner' : ''}`}>
        {/* Top Utility Navbar — Desktop ONLY, smoothly hides after scrolling past hero banner */}
        <div className="vv-topbar d-none d-lg-block">
          <div
            className="container-xxl px-3 px-md-4 px-xl-5 d-flex align-items-center justify-content-between gap-3"
            style={{ height: 44 }}
          >
            {/* Left: Phone + Email */}
            <div className="d-flex align-items-center gap-3 flex-shrink-0">
              <a href={schoolInfo.phoneHref} className="fw-medium">
                <Phone size={13} className="text-brand" />
                <span>{schoolInfo.phone}</span>
              </a>
              <a href={schoolInfo.emailHref} className="fw-medium">
                <Mail size={13} className="text-brand" />
                <span>{schoolInfo.email}</span>
              </a>
            </div>

            {/* Center: Marquee */}
            <div className="vv-top-marquee flex-grow-1 mx-2" aria-label="Admissions announcement">
              <div className="vv-top-marquee-track">
                <span>{schoolInfo.marqueeText}</span>
                <span>{schoolInfo.marqueeText}</span>
                <span>{schoolInfo.marqueeText}</span>
                <span>{schoolInfo.marqueeText}</span>
              </div>
            </div>

            {/* Right: Clickable Address | CBSE Aff. No. */}
            <div className="d-flex align-items-center gap-2 flex-shrink-0" style={{ fontSize: 12 }}>
              <a
                href={schoolInfo.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Open Vani Vidyalaya location in Google Maps"
              >
                <MapPin size={13} className="text-brand" />
                <span>{schoolInfo.fullAddress}</span>
              </a>
              <span style={{ opacity: 0.45 }}>|</span>
              <span className="text-white-50 text-nowrap">
                CBSE Aff. No. {schoolInfo.affiliationNo}
              </span>
            </div>
          </div>
        </div>

        {/* Main Navbar — turns crisp WHITE when scrolled past hero banner */}
        <nav className="vv-mainnav" aria-label="Main navigation">
          <div className="container-xxl px-3 px-md-4 px-xl-5 d-flex align-items-center justify-content-between gap-2 py-2">
            {/* Vani Logo with white bg & proper padding */}
            <a
              href="#hero"
              className="vv-logo-box d-inline-flex align-items-center text-decoration-none"
              aria-label="Vani Vidyalaya Home"
            >
              <img
                src={schoolInfo.logo}
                alt="Vani Vidyalaya logo"
                className="vv-logo-img"
              />
            </a>

            {/* Desktop Nav Links */}
            <div className="d-none d-lg-flex align-items-center gap-4">
              {mainLinks.map((link) => (
                <a key={link.href} href={link.href} className="vv-nav-link">
                  {link.label}
                </a>
              ))}
            </div>

            {/* Right Slot: MGI Logo with white bg on desktop | Menu toggle on mobile/tablet ONLY */}
            <div className="d-flex align-items-center flex-shrink-0">
              <a
                href="#group"
                className="vv-mgi-box d-none d-lg-inline-flex align-items-center text-decoration-none"
                title="Meenakshi Group of Schools"
              >
                <img
                  src={schoolInfo.mgiLogo}
                  alt="Meenakshi Group of Institutions"
                  className="vv-mgi-nav-logo"
                />
              </a>

              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                aria-label="Open navigation menu"
                className="vv-menu-btn btn d-inline-flex d-lg-none align-items-center justify-content-center p-0"
              >
                <Menu size={20} />
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Slide-out Navigation Drawer (Mobile/Tablet) — MGI logo with white bg (+30px larger) */}
      <div
        className={`vv-drawer-backdrop ${drawerOpen ? 'open' : ''}`}
        onClick={() => setDrawerOpen(false)}
      />
      <aside className={`vv-drawer ${drawerOpen ? 'open' : ''}`} aria-hidden={!drawerOpen}>
        <div className="d-flex align-items-center justify-content-between gap-3 px-4 py-3 border-bottom border-white border-opacity-10">
          <div className="vv-drawer-logo-box d-inline-flex align-items-center">
            <img
              src={schoolInfo.mgiLogo}
              alt="Meenakshi Group of Institutions"
              className="vv-drawer-mgi-logo"
            />
          </div>
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => setDrawerOpen(false)}
            className="btn rounded-circle border border-white border-opacity-25 text-white d-inline-flex align-items-center justify-content-center flex-shrink-0"
            style={{ width: 42, height: 42 }}
          >
            <X size={19} />
          </button>
        </div>

        <div className="flex-grow-1 overflow-y-auto row g-0">
          <div className="col-12 col-md-7 px-4 px-md-5 py-4">
            <div className="text-uppercase mb-3 fw-semibold" style={{ letterSpacing: '0.2em', color: '#ffb178', fontSize: 12 }}>
              Site Map
            </div>
            <ul className="list-unstyled mb-0">
              {drawerLinks.map((item) => (
                <li key={item.label} className="border-bottom border-white border-opacity-10">
                  <a
                    href={item.href}
                    onClick={() => setDrawerOpen(false)}
                    className="d-flex align-items-center justify-content-between py-3 text-decoration-none text-white vv-drawer-link"
                    style={{ fontFamily: '"Roboto Slab", Georgia, serif', fontSize: 18 }}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight size={16} className="text-brand" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div
            className="col-12 col-md-5 px-4 py-4 border-start border-white border-opacity-10 d-flex flex-column justify-content-between gap-4"
            style={{ backgroundColor: 'rgba(255, 129, 44, 0.06)' }}
          >
            <div className="d-flex flex-column gap-4" style={{ fontSize: 14 }}>
              <div>
                <div className="text-uppercase mb-2 fw-semibold" style={{ letterSpacing: '0.18em', color: '#ffb178', fontSize: 12 }}>
                  Visit Campus
                </div>
                <a
                  href={schoolInfo.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white-50 text-decoration-none d-flex gap-2"
                >
                  <MapPin size={16} className="text-brand flex-shrink-0 mt-1" />
                  <span>{schoolInfo.fullAddress}</span>
                </a>
              </div>
              <div>
                <div className="text-uppercase mb-2 fw-semibold" style={{ letterSpacing: '0.18em', color: '#ffb178', fontSize: 12 }}>
                  Office Hours
                </div>
                <p className="mb-0 text-white-50 d-flex gap-2 align-items-center">
                  <Clock size={16} className="text-brand flex-shrink-0" />
                  <span>{schoolInfo.hours}</span>
                </p>
              </div>
              <div>
                <div className="text-uppercase mb-2 fw-semibold" style={{ letterSpacing: '0.18em', color: '#ffb178', fontSize: 12 }}>
                  Admissions Desk
                </div>
                <p className="mb-1 text-white d-flex gap-2 align-items-center">
                  <Phone size={15} className="text-brand flex-shrink-0" />
                  <a href={schoolInfo.phoneHref} className="text-white text-decoration-none">{schoolInfo.phone}</a>
                </p>
                <p className="mb-0 text-white-50 d-flex gap-2 align-items-center">
                  <Mail size={15} className="text-brand flex-shrink-0" />
                  <a href={schoolInfo.emailHref} className="text-white-50 text-decoration-none">{schoolInfo.email}</a>
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setDrawerOpen(false);
                onOpenModal('admission');
              }}
              className="btn btn-brand w-100"
            >
              Enquire Now
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
