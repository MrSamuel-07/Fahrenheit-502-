import { useEffect, useState } from 'react';
import { PHONE_DISPLAY, PHONE_HREF, SMS_BASE_HREF } from '../data/hvacData';
import { CopyButton } from './CopyButton';

export type LegalModalType = 'privacy' | 'terms' | null;

interface FooterAndOverlaysProps {
  activeModal: LegalModalType;
  onOpenModal: (modal: Exclude<LegalModalType, null>) => void;
  onCloseModal: () => void;
}

export function FooterAndOverlays({
  activeModal,
  onOpenModal,
  onCloseModal,
}: FooterAndOverlaysProps) {
  const [pastHero, setPastHero] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const year = new Date().getFullYear();

  useEffect(() => {
    const updateScroll = () => {
      setPastHero(window.scrollY > 520);
    };
    const handleFocusIn = (e: FocusEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && /INPUT|TEXTAREA|SELECT/.test(target.tagName)) {
        setIsTyping(true);
      }
    };
    const handleFocusOut = () => {
      setIsTyping(false);
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    document.addEventListener('focusin', handleFocusIn);
    document.addEventListener('focusout', handleFocusOut);
    return () => {
      window.removeEventListener('scroll', updateScroll);
      document.removeEventListener('focusin', handleFocusIn);
      document.removeEventListener('focusout', handleFocusOut);
    };
  }, []);

  useEffect(() => {
    if (!activeModal) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCloseModal();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [activeModal, onCloseModal]);

  const showDock = pastHero && !isTyping && activeModal === null;

  return (
    <>
      {/* FINAL CTA */}
      <div className="final">
        <div className="wrap">
          <h2>
            Set it to 72&deg;.
            <br />
            <span className="heat">We will make it true.</span>
          </h2>
          <p>Heating, cooling and installs in Taylorsville, open 24 hours, rated 5.0 on Google.</p>
          <div className="cta-row">
            <a className="btn btn-heat" href={PHONE_HREF}>
              Call {PHONE_DISPLAY}
            </a>
            <a className="btn btn-ghost" href="#book">
              Book by text
            </a>
            <CopyButton text={PHONE_DISPLAY} />
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="wrap">
          <div className="foot-grid">
            <div>
              <h3>
                Fahrenheit <span>502</span>
              </h3>
              <p>
                Heating &amp; Cooling
                <br />
                85 Vintage Pl, Taylorsville, KY 40071
                <br />
                Open 24 hours
              </p>
              <p>
                <a href={PHONE_HREF}>{PHONE_DISPLAY}</a> <CopyButton text={PHONE_DISPLAY} />
              </p>
            </div>
            <div>
              <h3>Services</h3>
              <ul>
                <li>Heating repair &amp; service</li>
                <li>Cooling repair &amp; service</li>
                <li>HVAC system installs</li>
                <li>Tune-ups &amp; maintenance</li>
              </ul>
            </div>
            <div>
              <h3>Company</h3>
              <ul>
                <li>Owner-operator: Kyle Gutterman</li>
                <li>Instagram: @fahrenheit_502</li>
                <li>&#9733; 5.0 · 14 Google reviews</li>
                <li>
                  <button
                    className="linklike"
                    type="button"
                    onClick={() => onOpenModal('privacy')}
                  >
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button
                    className="linklike"
                    type="button"
                    onClick={() => onOpenModal('terms')}
                  >
                    Terms &amp; Conditions
                  </button>
                </li>
              </ul>
            </div>
          </div>
          <div className="scalebar scalebar-footer" aria-hidden="true" />
          <div className="legal">
            <span>
              &copy; {year} Fahrenheit 502 Heating &amp; Cooling, Taylorsville, KY.
            </span>
            <span>
              Kentucky HVAC license #: <b>to be confirmed before launch</b>. Concept preview —
              photos are placeholders and offer terms are to be confirmed with the business.
            </span>
          </div>
        </div>
      </footer>

      {/* MOBILE STICKY DOCK */}
      <nav className={`dock${showDock ? ' show' : ''}`} id="dock" aria-label="Quick contact">
        <a
          className="call"
          href={PHONE_HREF}
          aria-label={`Call Fahrenheit 502 at ${PHONE_DISPLAY}`}
        >
          <svg
            width="23"
            height="23"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.13.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.25a2 2 0 0 1 2.1-.45c.9.34 1.84.57 2.8.7A2 2 0 0 1 22 16.9Z" />
          </svg>
        </a>
        <a href={SMS_BASE_HREF} aria-label="Text Fahrenheit 502">
          <svg
            width="23"
            height="23"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z" />
          </svg>
        </a>
        <a href="#book" aria-label="Book service">
          <svg
            width="23"
            height="23"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="3" y="4" width="18" height="18" rx="2" />
            <path d="M16 2v4M8 2v4M3 10h18" />
          </svg>
        </a>
      </nav>

      {/* PRIVACY MODAL */}
      <div
        className={`modal${activeModal === 'privacy' ? ' open' : ''}`}
        id="privacyModal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="privacyTitle"
        onClick={(e) => {
          if (e.target === e.currentTarget) onCloseModal();
        }}
      >
        <div className="modal-box">
          <button
            className="modal-close"
            type="button"
            aria-label="Close privacy policy"
            onClick={onCloseModal}
          >
            &times;
          </button>
          <h3 id="privacyTitle">Privacy Policy</h3>
          <p>
            This concept website does not run accounts, trackers or a booking database. The booking
            form prepares a text message on your own device; nothing is transmitted until you send
            that message from your messaging app.
          </p>
          <p>
            When you call or text Fahrenheit 502 at 502-744-9750, the business receives the details
            you choose to share (name, phone number, ZIP code and a description of the issue) and
            uses them to respond to your request and provide service.
          </p>
          <p>
            Text messaging: by texting the business you agree to receive replies about your request.
            Message and data rates may apply. Reply STOP to opt out of further texts.
          </p>
          <p>
            This policy is a placeholder for the concept preview and should be reviewed by the
            business before launch.
          </p>
        </div>
      </div>

      {/* TERMS MODAL */}
      <div
        className={`modal${activeModal === 'terms' ? ' open' : ''}`}
        id="termsModal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="termsTitle"
        onClick={(e) => {
          if (e.target === e.currentTarget) onCloseModal();
        }}
      >
        <div className="modal-box">
          <button
            className="modal-close"
            type="button"
            aria-label="Close terms and conditions"
            onClick={onCloseModal}
          >
            &times;
          </button>
          <h3 id="termsTitle">Terms &amp; Conditions</h3>
          <p>
            Service requests made through this page are prepared as a text message to 502-744-9750.
            A request is not a confirmed appointment until Fahrenheit 502 replies and confirms a
            time.
          </p>
          <p>
            The 20% off all HVAC install offer is as posted by Fahrenheit 502 on Instagram
            (@fahrenheit_502). Qualifying equipment, exclusions and the offer end date are
            confirmed with the business at the time of quoting and may change or end without notice
            on this concept page.
          </p>
          <p>
            Estimates are provided after an on-site diagnosis. Final pricing depends on equipment,
            access and the condition of the existing system.
          </p>
          <p>
            Kentucky HVAC license number to be confirmed and displayed here before launch. These
            terms are a placeholder for the concept preview.
          </p>
        </div>
      </div>
    </>
  );
}
