import { useState } from 'react';
import { getDialState, PHONE_DISPLAY, PHONE_HREF, SMS_BASE_HREF } from '../data/hvacData';
import { CopyButton } from './CopyButton';

export function Hero() {
  const [temp, setTemp] = useState<number>(72);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const dial = getDialState(temp);

  return (
    <>
      <div className="hero">
        <div className="wrap hero-grid">
          <div>
            <h1>
              Too <span className="ice">cold.</span>
              <br />
              Too <span className="heat">hot.</span>
              <br />
              Fixed right.
            </h1>
            <p className="sub">
              Heating and cooling in <b>Taylorsville, Kentucky</b>, from owner-operator{' '}
              <b>Kyle Gutterman</b>. Open <b>24 hours</b> — when the house will not hold
              temperature, one call gets the person who does the work.
            </p>
            <div className="badges">
              <span className="badge">
                <span className="star" aria-hidden="true">
                  &#9733;
                </span>{' '}
                5.0 <small>14 Google reviews</small>
              </span>
              <span className="badge">Open 24 hours</span>
              <span className="badge offer">
                <b>20% OFF</b> all HVAC install <small>see offer</small>
              </span>
            </div>
            <div className="cta-row">
              <a className="btn btn-heat" href={PHONE_HREF}>
                Call {PHONE_DISPLAY}
              </a>
              <a className="btn btn-ghost" href={SMS_BASE_HREF}>
                Text us
              </a>
              <CopyButton text={PHONE_DISPLAY} />
            </div>

            <div className="dial" aria-label="Interactive comfort temperature dial">
              <div className="dial-top">
                <div>
                  <div className="lbl">Where is your house right now?</div>
                  <div className={`dial-state ${dial.toneClass}`} id="dialState">
                    {dial.label}
                  </div>
                </div>
                <div className="dial-read">
                  <span id="dialTemp" className={dial.toneClass}>
                    {temp}
                  </span>
                  <small>&deg;F</small>
                </div>
              </div>
              <input
                type="range"
                id="dialRange"
                min={45}
                max={95}
                value={temp}
                step={1}
                onChange={(e) => setTemp(Number.parseInt(e.target.value, 10))}
                aria-label="House temperature in degrees Fahrenheit"
              />
              <div className="dial-ticks">
                <span>45&deg; freezing</span>
                <span>72&deg; comfort</span>
                <span>95&deg; roasting</span>
              </div>
            </div>
          </div>

          <div className="hero-photo">
            {!heroImgFailed ? (
              <img
                src="/images/hero-heat-pump.jpg"
                alt="HVAC technician servicing an outdoor residential heat pump unit"
                width={1095}
                height={1095}
                referrerPolicy="no-referrer"
                onError={() => setHeroImgFailed(true)}
              />
            ) : (
              <div className="hero-photo-fallback" role="img" aria-label="HVAC technician servicing an outdoor residential heat pump unit">
                <span>Outdoor heat pump service · Taylorsville, KY</span>
              </div>
            )}
            <div className="photo-card">
              <div>
                <span className="big">
                  <span className="star" aria-hidden="true">
                    &#9733;
                  </span>{' '}
                  5.0
                </span>
                <small>14 Google reviews</small>
              </div>
              <div>
                <span className="big">24 hrs</span>
                <small>Open around the clock</small>
              </div>
              <div>
                <span className="big">20% OFF</span>
                <small>All HVAC install</small>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="trust" aria-label="Why homeowners call Fahrenheit 502">
        <div className="wrap">
          <div>
            <b>5.0 &#9733;</b>
            <span>Google rating, 14 reviews</span>
          </div>
          <div>
            <b>24 hours</b>
            <span>Open day and night</span>
          </div>
          <div>
            <b>Owner-operator</b>
            <span>Kyle Gutterman on the job</span>
          </div>
          <div>
            <b>Taylorsville</b>
            <span>Based at 85 Vintage Pl, KY 40071</span>
          </div>
        </div>
      </div>
    </>
  );
}
