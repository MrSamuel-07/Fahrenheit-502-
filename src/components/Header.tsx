import { PHONE_DISPLAY, PHONE_HREF } from '../data/hvacData';

interface HeaderProps {
  conceptVisible: boolean;
  onDismissConcept: () => void;
}

export function Header({ conceptVisible, onDismissConcept }: HeaderProps) {
  return (
    <>
      {conceptVisible && (
        <div className="concept" id="conceptBar">
          <div className="wrap">
            <span>
              <b>Concept preview.</b> Photos are placeholders. Offer terms, license number and
              final details to be confirmed with Fahrenheit 502 before launch.
            </span>
            <button
              type="button"
              id="conceptClose"
              aria-label="Dismiss concept preview note"
              onClick={onDismissConcept}
            >
              &times;
            </button>
          </div>
        </div>
      )}

      <header className="site-header">
        <div className="hbar">
          <a
            className="logo"
            href="#top"
            aria-label="Fahrenheit 502 Heating and Cooling, Taylorsville Kentucky"
          >
            <svg width="34" height="42" viewBox="0 0 34 42" fill="none" aria-hidden="true">
              <path d="M13 3a4 4 0 0 1 8 0v20.3a9 9 0 1 1-8 0V3Z" stroke="#f4f6f8" strokeWidth="2.4" />
              <path d="M17 12v14" stroke="#38c6f4" strokeWidth="3.4" strokeLinecap="round" />
              <circle cx="17" cy="32" r="5" fill="#ff6a1a" />
            </svg>
            <span>
              <b>
                Fahrenheit <span>502</span>
              </b>
              <small>
                <span className="hide-sm">Heating &amp; Cooling · </span>Taylorsville, KY
              </small>
            </span>
          </a>

          <nav className="hnav" aria-label="Sections">
            <a href="#services">Services</a>
            <a href="#offer">Install offer</a>
            <a href="#proof">Reviews</a>
            <a href="#book">Book</a>
          </nav>

          <a
            className="hcall"
            href={PHONE_HREF}
            aria-label={`Call Fahrenheit 502 at ${PHONE_DISPLAY}`}
          >
            <svg
              width="19"
              height="19"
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
            <span className="num">{PHONE_DISPLAY}</span>
            <span aria-hidden="true">Call</span>
          </a>
        </div>
        <div className="scalebar" aria-hidden="true" />
      </header>
    </>
  );
}
