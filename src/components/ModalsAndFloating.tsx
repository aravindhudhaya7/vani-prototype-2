'use client';

import { useEffect, useState } from 'react';
import { ArrowUp, X, CheckCircle2 } from 'lucide-react';
import { gradeOptions } from '@/data/vaniData';

interface ModalsAndFloatingProps {
  modalKind: 'admission' | 'job' | null;
  onCloseModal: () => void;
}

export default function ModalsAndFloating({
  modalKind,
  onCloseModal,
}: ModalsAndFloatingProps) {
  const [submitted, setSubmitted] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    setSubmitted(false);
  }, [modalKind]);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCloseModal();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onCloseModal]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Admissions / Careers Enquiry Modal */}
      {modalKind && (
        <div className="vv-modal-backdrop" role="dialog" aria-modal="true" onClick={onCloseModal}>
          <div
            className="bg-white border border-warm shadow-lg p-4 p-md-5 position-relative w-100 my-auto"
            style={{ maxWidth: 600 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close modal"
              onClick={onCloseModal}
              className="btn rounded-circle border border-warm position-absolute d-inline-flex align-items-center justify-content-center"
              style={{ top: 16, right: 16, width: 38, height: 38 }}
            >
              <X size={17} />
            </button>

            <div className="rule-number mb-2">Vani Vidyalaya</div>
            <h3 className="font-display mb-2" style={{ color: 'var(--ink)' }}>
              {modalKind === 'job' ? 'Careers at Vani Vidyalaya' : 'Admissions Enquiry 2027–28'}
            </h3>
            <p className="text-ink-muted mb-4" style={{ fontSize: 14 }}>
              {modalKind === 'job'
                ? 'Join our passionate educators in K.K. Nagar West, Chennai. Share your details below.'
                : 'Fill in the details below and our admissions desk will reach out to assist your family.'}
            </p>

            {submitted ? (
              <div className="p-4 text-center border border-warm" style={{ background: 'var(--brand-soft)' }}>
                <CheckCircle2 size={40} className="text-brand mb-2" />
                <div className="font-display h5 mb-1">Thank You!</div>
                <p className="text-ink-muted mb-3" style={{ fontSize: 14 }}>
                  Your enquiry has been received. Our Chennai admissions office will connect with you shortly.
                </p>
                <button type="button" onClick={onCloseModal} className="btn btn-brand">
                  Close
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
              >
                {modalKind === 'admission' ? (
                  <>
                    <div className="row g-3 mb-3">
                      <div className="col-12 col-sm-6">
                        <label
                          htmlFor="vv-student-name"
                          className="form-label text-uppercase fw-semibold text-ink-muted"
                          style={{ fontSize: 12, letterSpacing: '0.1em' }}
                        >
                          Student Name *
                        </label>
                        <input
                          id="vv-student-name"
                          type="text"
                          required
                          className="form-control rounded-0 border-warm"
                          placeholder="Enter student name"
                        />
                      </div>
                      <div className="col-12 col-sm-6">
                        <label
                          htmlFor="vv-parent-name"
                          className="form-label text-uppercase fw-semibold text-ink-muted"
                          style={{ fontSize: 12, letterSpacing: '0.1em' }}
                        >
                          Parent Name *
                        </label>
                        <input
                          id="vv-parent-name"
                          type="text"
                          required
                          className="form-control rounded-0 border-warm"
                          placeholder="Enter parent name"
                        />
                      </div>
                    </div>

                    <div className="row g-3 mb-3">
                      <div className="col-12 col-sm-6">
                        <label
                          htmlFor="vv-email"
                          className="form-label text-uppercase fw-semibold text-ink-muted"
                          style={{ fontSize: 12, letterSpacing: '0.1em' }}
                        >
                          Email *
                        </label>
                        <input
                          id="vv-email"
                          type="email"
                          required
                          className="form-control rounded-0 border-warm"
                          placeholder="parent@example.com"
                        />
                      </div>
                      <div className="col-12 col-sm-6">
                        <label
                          htmlFor="vv-phone"
                          className="form-label text-uppercase fw-semibold text-ink-muted"
                          style={{ fontSize: 12, letterSpacing: '0.1em' }}
                        >
                          Contact No *
                        </label>
                        <input
                          id="vv-phone"
                          type="tel"
                          required
                          className="form-control rounded-0 border-warm"
                          placeholder="+91 98765 43210"
                        />
                      </div>
                    </div>

                    <div className="mb-3">
                      <label
                        htmlFor="vv-grade"
                        className="form-label text-uppercase fw-semibold text-ink-muted"
                        style={{ fontSize: 12, letterSpacing: '0.1em' }}
                      >
                        Grade *
                      </label>
                      <select
                        id="vv-grade"
                        required
                        defaultValue=""
                        className="form-select rounded-0 border-warm"
                      >
                        <option value="" disabled>
                          Select Grade
                        </option>
                        {gradeOptions.map((g) => (
                          <option key={g} value={g}>
                            {g}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="mb-4">
                      <label
                        htmlFor="vv-message"
                        className="form-label text-uppercase fw-semibold text-ink-muted"
                        style={{ fontSize: 12, letterSpacing: '0.1em' }}
                      >
                        Message
                      </label>
                      <textarea
                        id="vv-message"
                        rows={3}
                        className="form-control rounded-0 border-warm"
                        placeholder="Share any questions or preferred visit timing..."
                      />
                    </div>
                  </>
                ) : (
                  <>
                    <div className="mb-3">
                      <label className="form-label text-uppercase fw-semibold text-ink-muted" style={{ fontSize: 12, letterSpacing: '0.1em' }}>
                        Full Name *
                      </label>
                      <input type="text" required className="form-control rounded-0 border-warm" placeholder="Enter your full name" />
                    </div>
                    <div className="row g-3 mb-3">
                      <div className="col-12 col-sm-6">
                        <label className="form-label text-uppercase fw-semibold text-ink-muted" style={{ fontSize: 12, letterSpacing: '0.1em' }}>
                          Email *
                        </label>
                        <input type="email" required className="form-control rounded-0 border-warm" placeholder="you@example.com" />
                      </div>
                      <div className="col-12 col-sm-6">
                        <label className="form-label text-uppercase fw-semibold text-ink-muted" style={{ fontSize: 12, letterSpacing: '0.1em' }}>
                          Contact No *
                        </label>
                        <input type="tel" required className="form-control rounded-0 border-warm" placeholder="+91 98765 43210" />
                      </div>
                    </div>
                    <div className="mb-4">
                      <label className="form-label text-uppercase fw-semibold text-ink-muted" style={{ fontSize: 12, letterSpacing: '0.1em' }}>
                        Role / Subject &amp; Message
                      </label>
                      <textarea rows={3} className="form-control rounded-0 border-warm" placeholder="Tell us about your teaching experience..." />
                    </div>
                  </>
                )}

                <button type="submit" className="btn btn-brand w-100">
                  Submit Enquiry
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Floating Back to Top Button */}
      <div className="vv-fab-stack">
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          title="Back to top"
          className={`vv-fab vv-fab--top ${showTop ? 'visible' : ''}`}
        >
          <ArrowUp size={20} strokeWidth={2.4} />
        </button>
      </div>
    </>
  );
}
