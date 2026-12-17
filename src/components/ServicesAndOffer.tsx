import { useState } from 'react';
import {
  PHONE_HREF,
  SERVICE_CARDS,
  ServiceValue,
  STEPS,
} from '../data/hvacData';

interface ServicesAndOfferProps {
  onSelectServiceAndScroll: (service: ServiceValue) => void;
}

export function ServicesAndOffer({ onSelectServiceAndScroll }: ServicesAndOfferProps) {
  const [proofImgFailed, setProofImgFailed] = useState(false);

  return (
    <>
      {/* PROBLEM */}
      <section>
        <div className="wrap">
          <h2>
            Sound <span className="heat">familiar?</span>
          </h2>
          <p className="lede">
            Most heating and cooling calls start with one of these. If your system is doing any of
            them, it is asking for attention before it quits completely.
          </p>
          <div className="signs">
            <div className="sign">
              <svg
                width="26"
                height="26"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#38c6f4"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M12 2v20M4 6l16 12M20 6L4 18M12 2l-2 3m2-3 2 3M12 22l-2-3m2 3 2-3" />
              </svg>
              <div>
                <b>The house never reaches the thermostat setting</b>
                <p>
                  It runs and runs, but the temperature on the wall is a suggestion, not a result.
                </p>
              </div>
            </div>
            <div className="sign">
              <svg
                width="26"
                height="26"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#ff6a1a"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 22c4.4 0 7-2.8 7-6.5 0-3-2-5.4-3.6-7C14 6.9 13 5 13 2c-3 2-5 4.6-5 7-1-.7-1.7-1.7-2-3-1.2 1.4-2 3.2-2 5.5C4 19.2 7.6 22 12 22Z" />
              </svg>
              <div>
                <b>Warm air in summer, cold air in winter</b>
                <p>The system blows, but what comes out of the vents is the wrong temperature.</p>
              </div>
            </div>
            <div className="sign">
              <svg
                width="26"
                height="26"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#f5c542"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M3 12h4l2.5-6 4 12L16 12h5" />
              </svg>
              <div>
                <b>Short cycling, strange noises, rising bills</b>
                <p>Starting and stopping, banging or buzzing, and paying more for less comfort.</p>
              </div>
            </div>
            <div className="sign">
              <svg
                width="26"
                height="26"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#7fe0ff"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3.5 2" />
              </svg>
              <div>
                <b>It quit at the worst possible hour</b>
                <p>
                  Systems rarely fail at a convenient time. Fahrenheit 502 is open 24 hours for
                  exactly that.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services">
        <div className="wrap">
          <h2>
            Heating. Cooling. <span className="ice">Installs.</span>
          </h2>
          <p className="lede">
            Three ways to get your house back to the temperature you set. Pick one and it carries
            straight into the booking form.
          </p>
          <div className="svc-grid">
            {SERVICE_CARDS.map((card) => (
              <article
                key={card.id}
                className={`svc${card.variant === 'hot' ? ' hot' : card.variant === 'cool' ? ' cool' : ''}`}
              >
                {card.tag && <span className="tag">{card.tag}</span>}
                <h3>{card.title}</h3>
                <p>{card.description}</p>
                <ul>
                  {card.bullets.map((bullet) => (
                    <li key={bullet}>
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke={card.checkColor}
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                      {bullet}
                    </li>
                  ))}
                </ul>
                <div className="spacer" />
                <button
                  type="button"
                  onClick={() => onSelectServiceAndScroll(card.serviceValue)}
                >
                  {card.ctaLabel}
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* OFFER */}
      <div className="offer-band" id="offer">
        <div className="wrap offer-flex">
          <div>
            <h2>
              <span>20% OFF</span> all HVAC install
            </h2>
            <p>
              Posted by Fahrenheit 502 on Instagram (@fahrenheit_502). If your system is at the age
              where every repair buys a little less time, this is the moment to price a
              replacement.
            </p>
            <p className="fine">
              Offer as posted. Terms, qualifying equipment and end date to be confirmed with
              Fahrenheit 502 before launch.
            </p>
          </div>
          <div className="cta-row cta-row-flush">
            <a className="btn btn-heat" href={PHONE_HREF}>
              Claim by phone
            </a>
            <button
              className="btn btn-ghost"
              type="button"
              onClick={() => onSelectServiceAndScroll('New install (20% off)')}
            >
              Book online
            </button>
          </div>
        </div>
      </div>

      {/* STEPS */}
      <section>
        <div className="wrap">
          <h2>
            Three steps to <span className="ice">72&deg;</span>
          </h2>
          <div className="steps">
            {STEPS.map((step) => (
              <div key={step.num} className="step">
                <div className="n">{step.num}</div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROOF */}
      <section id="proof">
        <div className="wrap proof-grid">
          <div>
            <h2>
              Rated <span className="heat">5.0</span> in Taylorsville
            </h2>
            <p className="lede">
              No invented testimonials here. The numbers below are the public record: a perfect
              Google rating, an owner who does the work, and a phone that is answered around the
              clock.
            </p>
            <div className="proof-nums">
              <div>
                <b>
                  5.0
                  <span className="star" aria-hidden="true">
                    {' '}
                    &#9733;
                  </span>
                </b>
                <span>Google rating</span>
              </div>
              <div>
                <b>14</b>
                <span>Google reviews</span>
              </div>
              <div>
                <b>
                  24<span className="proof-unit"> hrs</span>
                </b>
                <span>Open every day</span>
              </div>
              <div>
                <b>502</b>
                <span>Local, Taylorsville based</span>
              </div>
            </div>
          </div>

          {!proofImgFailed ? (
            <img
              src="/images/proof-furnace-install.jpg"
              alt="Technicians installing a new furnace and ductwork in a home utility room"
              width={800}
              height={436}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setProofImgFailed(true)}
            />
          ) : (
            <div
              className="proof-photo-fallback"
              role="img"
              aria-label="Technicians installing a new furnace and ductwork in a home utility room"
            >
              <span>Furnace and ductwork installation · Taylorsville, KY</span>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
