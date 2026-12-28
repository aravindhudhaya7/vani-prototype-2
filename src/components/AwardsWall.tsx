'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { galleryWallItems } from '@/data/vaniData';

export default function AwardsWall() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [stageSize, setStageSize] = useState({ w: 1280, h: 620 });

  useEffect(() => {
    const updateSize = () => {
      if (!stageRef.current) return;
      setStageSize({
        w: stageRef.current.clientWidth || 1280,
        h: stageRef.current.clientHeight || 620,
      });
    };
    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => {
      setActiveIdx((i) => (i + 1) % galleryWallItems.length);
    }, 5500);
    return () => clearInterval(t);
  }, [paused]);

  const item = galleryWallItems[activeIdx];
  const wallW = 2860;
  const wallH = 1840;
  const cx = item.left + item.width / 2;
  const cy = item.top + item.height / 2;
  const scale = Math.min(
    1.04,
    Math.max(0.68, Math.min((stageSize.w * 0.54) / item.width, (stageSize.h * 0.62) / item.height))
  );
  const minTx = Math.min(0, stageSize.w - wallW * scale);
  const minTy = Math.min(0, stageSize.h - wallH * scale);
  const tx = Math.min(0, Math.max(minTx, stageSize.w * 0.5 - cx * scale));
  const ty = Math.min(0, Math.max(minTy, stageSize.h * 0.44 - cy * scale));
  const spotX = cx * scale + tx;
  const spotY = cy * scale + ty;

  const go = (next: number) =>
    setActiveIdx(((next % galleryWallItems.length) + galleryWallItems.length) % galleryWallItems.length);

  return (
    <section id="awards" className="bg-paper overflow-hidden">
      <div className="container-xxl px-3 px-md-4 px-xl-5 pt-5 pb-4">
        <div className="row align-items-end g-4">
          <div className="col-12 col-lg-8">
            <div className="rule-number mb-3">Wall of Pride</div>
            <h2 className="vv-section-title mb-0" style={{ color: 'var(--ink)' }}>
              Moments of excellence &amp; campus spirit.
            </h2>
          </div>
          <div className="col-12 col-lg-4 text-lg-end">
            <p className="text-ink-muted small mb-0">
              Explore Vani Vidyalaya’s academic honours, cultural heritage, martial arts, and athletic achievements.
            </p>
          </div>
        </div>
      </div>

      <div
        ref={stageRef}
        className="aw-stage"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        style={
          {
            '--aw-lx': `${spotX}px`,
            '--aw-ly': `${spotY}px`,
            '--aw-lr': `${Math.max(260, Math.min(460, stageSize.w * 0.34))}px`,
          } as React.CSSProperties
        }
      >
        <div
          className="aw-wall"
          style={{
            transform: `translate(${tx}px, ${ty}px) scale(${scale})`,
            transition: 'transform 1200ms cubic-bezier(.66,0,.2,1)',
          }}
        >
          <div className="aw-rail" />
          <div className="aw-floor" />
          {galleryWallItems.map((piece, idx) => {
            const on = idx === activeIdx;
            return (
              <div
                key={piece.id}
                className="aw-frame"
                onClick={() => go(idx)}
                style={{
                  left: piece.left,
                  top: piece.top,
                  width: piece.width,
                  height: piece.height,
                  zIndex: on ? 30 : 10,
                  transform: on ? 'scale(1.03)' : 'scale(1)',
                  filter: on ? 'saturate(1)' : 'saturate(0.75) brightness(0.76)',
                }}
              >
                <div className={`aw-piece ${piece.ornate ? 'aw-piece--ornate' : ''}`}>
                  <div className="aw-piece-photo">
                    <img
                      src={piece.image}
                      alt={piece.title}
                      className={on ? 'aw-kb-active' : ''}
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="aw-spot" />
        <div className="aw-vignette" />

        <button
          type="button"
          className="aw-nav"
          style={{ left: 16 }}
          aria-label="Previous highlight"
          onClick={() => go(activeIdx - 1)}
        >
          <ChevronLeft size={20} />
        </button>
        <button
          type="button"
          className="aw-nav"
          style={{ right: 16 }}
          aria-label="Next highlight"
          onClick={() => go(activeIdx + 1)}
        >
          <ChevronRight size={20} />
        </button>

        {/* Active Placard */}
        <div className="aw-placard">
          <div className="font-display fw-medium text-white" style={{ fontSize: 20, lineHeight: 1.25 }}>
            {item.title}
          </div>
          <div className="text-uppercase fw-semibold mt-1" style={{ fontSize: 12, letterSpacing: '0.16em', color: '#ffb178' }}>
            {item.year} · Vani Vidyalaya
          </div>
          <p className="mb-0 mt-2 small" style={{ color: 'rgba(255,250,245,0.82)', lineHeight: 1.55 }}>
            {item.blurb}
          </p>
        </div>

        {/* HUD Counter & Dots */}
        <div className="aw-hud">
          <div className="small fw-semibold" style={{ letterSpacing: '0.18em', fontVariantNumeric: 'tabular-nums' }}>
            <span>{String(activeIdx + 1).padStart(2, '0')}</span>
            <span style={{ opacity: 0.55 }}> / {String(galleryWallItems.length).padStart(2, '0')}</span>
          </div>
          <div className="d-flex align-items-center gap-2 overflow-x-auto">
            {galleryWallItems.map((piece, idx) => (
              <button
                key={piece.id}
                type="button"
                aria-label={`Highlight ${idx + 1}: ${piece.title}`}
                className={`aw-dot ${idx === activeIdx ? 'aw-dot--on' : ''}`}
                onClick={() => go(idx)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
