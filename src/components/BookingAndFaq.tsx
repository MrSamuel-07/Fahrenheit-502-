import { FormEvent, RefObject, useRef, useState } from 'react';
import {
  FAQ_ITEMS,
  PHONE_DISPLAY,
  PHONE_HREF,
  SERVICE_CHIPS,
  ServiceValue,
} from '../data/hvacData';
import { copyToClipboard } from './CopyButton';

interface BookingAndFaqProps {
  selectedService: ServiceValue;
  onSelectService: (value: ServiceValue) => void;
  nameInputRef: RefObject<HTMLInputElement | null>;
}

type ZipStatus =
  | { type: 'idle' }
  | { type: 'err' }
  | { type: 'ok' }
  | { type: 'warn'; zip: string };

export function BookingAndFaq({
  selectedService,
  onSelectService,
  nameInputRef,
}: BookingAndFaqProps) {
  // ZIP checker state
  const [zipCheckValue, setZipCheckValue] = useState('');
  const [zipStatus, setZipStatus] = useState<ZipStatus>({ type: 'idle' });

  // Form state
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [zip, setZip] = useState('');
  const [when, setWhen] = useState('');
  const [issue, setIssue] = useState('');

  const [invalidFields, setInvalidFields] = useState<{
    name: boolean;
    phone: boolean;
    zip: boolean;
  }>({ name: false, phone: false, zip: false });
  const [formError, setFormError] = useState('');
  const [lastSummary, setLastSummary] = useState('');
  const [copySummaryLabel, setCopySummaryLabel] = useState('Copy request instead');

  // FAQ state
  const [openFaqIds, setOpenFaqIds] = useState<Record<string, boolean>>({});

  const phoneInputRef = useRef<HTMLInputElement | null>(null);
  const zipInputRef = useRef<HTMLInputElement | null>(null);
  const smsAnchorRef = useRef<HTMLAnchorElement | null>(null);

  const handleCheckZip = () => {
    const clean = zipCheckValue.replace(/\D/g, '');
    if (clean.length !== 5) {
      setZipStatus({ type: 'err' });
      return;
    }
    if (clean === '40071') {
      setZipStatus({ type: 'ok' });
      setZip(clean);
      setInvalidFields((prev) => ({ ...prev, zip: false }));
      return;
    }
    setZipStatus({ type: 'warn', zip: clean });
  };

  const handleFormSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const phoneDigits = phone.replace(/\D/g, '');
    const zipDigits = zip.replace(/\D/g, '');

    const nameBad = trimmedName.length < 2;
    const phoneBad = phoneDigits.length < 10;
    const zipBad = zipDigits.length !== 5;

    const problems: string[] = [];
    if (nameBad) problems.push('your name');
    if (phoneBad) problems.push('a 10-digit mobile number');
    if (zipBad) problems.push('a 5-digit ZIP code');

    setInvalidFields({ name: nameBad, phone: phoneBad, zip: zipBad });

    if (problems.length > 0) {
      setFormError(`Please add ${problems.join(', ')} so Kyle can reply.`);
      setLastSummary('');
      if (nameBad) {
        nameInputRef.current?.focus();
      } else if (phoneBad) {
        phoneInputRef.current?.focus();
      } else if (zipBad) {
        zipInputRef.current?.focus();
      }
      return;
    }

    setFormError('');
    const lines = [
      `Hi Fahrenheit 502, this is ${trimmedName}.`,
      `Service: ${selectedService}`,
      `ZIP: ${zipDigits}`,
      `My number: ${phone.trim()}`,
    ];
    if (when.trim()) lines.push(`When: ${when.trim()}`);
    if (issue.trim()) lines.push(`Issue: ${issue.trim()}`);

    const summary = lines.join('\n');
    setLastSummary(summary);
    setCopySummaryLabel('Copy request instead');

    if (smsAnchorRef.current) {
      smsAnchorRef.current.href = `sms:+15027449750?&body=${encodeURIComponent(summary)}`;
      smsAnchorRef.current.click();
    }
  };

  const handleCopySummary = async () => {
    if (!lastSummary) return;
    await copyToClipboard(lastSummary);
    setCopySummaryLabel(`Copied — paste it into a text to ${PHONE_DISPLAY}`);
  };

  const toggleFaq = (id: string) => {
    setOpenFaqIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <>
      {/* AREA + BOOK */}
      <section id="book">
        <div className="wrap area-form">
          <div>
            <h2>
              Serving <span className="ice">Taylorsville</span>
            </h2>
            <p className="lede">
              Fahrenheit 502 is based in Taylorsville, Kentucky. Check your ZIP, or just call — if
              you are nearby, Kyle will tell you straight whether he can get to you.
            </p>
            <div className="addr">
              <b>Fahrenheit 502 Heating &amp; Cooling</b>
              <p>
                85 Vintage Pl
                <br />
                Taylorsville, KY 40071
              </p>
              <p>
                Open 24 hours
                <br />
                Instagram: @fahrenheit_502
                <br />
                Owner-operator: Kyle Gutterman
              </p>
              <div className="ziprow">
                <label className="sr-only" htmlFor="zipCheck">
                  Your ZIP code
                </label>
                <input
                  id="zipCheck"
                  type="text"
                  inputMode="numeric"
                  autoComplete="postal-code"
                  maxLength={5}
                  placeholder="Your ZIP, e.g. 40071"
                  value={zipCheckValue}
                  onChange={(e) => setZipCheckValue(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleCheckZip();
                    }
                  }}
                />
                <button type="button" id="zipBtn" onClick={handleCheckZip}>
                  Check ZIP
                </button>
              </div>
              {zipStatus.type !== 'idle' && (
                <p
                  className={`msg ${
                    zipStatus.type === 'ok' ? 'ok' : zipStatus.type === 'warn' ? 'warn' : 'err'
                  }`}
                  id="zipMsg"
                  role="status"
                >
                  {zipStatus.type === 'err' && 'Enter a full 5-digit ZIP code.'}
                  {zipStatus.type === 'ok' &&
                    `40071 is Taylorsville — home base. Call or text ${PHONE_DISPLAY}, open 24 hours.`}
                  {zipStatus.type === 'warn' && (
                    <>
                      Fahrenheit 502 is based in Taylorsville (40071). For {zipStatus.zip}, call or
                      text <a href={PHONE_HREF}>{PHONE_DISPLAY}</a> and Kyle will tell you straight
                      if he can get to you.
                    </>
                  )}
                </p>
              )}
            </div>
          </div>

          <form className="book" id="bookForm" onSubmit={handleFormSubmit} noValidate>
            <h3>Book service</h3>
            <p>
              Pick a service, add your details, and this prepares a text message to{' '}
              <b>{PHONE_DISPLAY}</b>. Nothing is sent until you press send in your messaging app.
            </p>
            <div className="chips" id="serviceChips" role="group" aria-label="Choose a service">
              {SERVICE_CHIPS.map((chip) => (
                <button
                  key={chip.value}
                  type="button"
                  className="chip"
                  aria-pressed={selectedService === chip.value}
                  onClick={() => onSelectService(chip.value)}
                >
                  {chip.label}
                </button>
              ))}
            </div>

            <div className="fgrid">
              <div>
                <label htmlFor="fName">Your name</label>
                <input
                  ref={nameInputRef}
                  id="fName"
                  type="text"
                  autoComplete="name"
                  placeholder="Full name"
                  className={invalidFields.name ? 'invalid' : undefined}
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (invalidFields.name) setInvalidFields((p) => ({ ...p, name: false }));
                  }}
                />
              </div>
              <div>
                <label htmlFor="fPhone">Mobile number</label>
                <input
                  ref={phoneInputRef}
                  id="fPhone"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  placeholder="(502) 555-0100"
                  className={invalidFields.phone ? 'invalid' : undefined}
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (invalidFields.phone) setInvalidFields((p) => ({ ...p, phone: false }));
                  }}
                />
              </div>
              <div>
                <label htmlFor="fZip">ZIP code</label>
                <input
                  ref={zipInputRef}
                  id="fZip"
                  type="text"
                  inputMode="numeric"
                  autoComplete="postal-code"
                  maxLength={5}
                  placeholder="40071"
                  className={invalidFields.zip ? 'invalid' : undefined}
                  value={zip}
                  onChange={(e) => {
                    setZip(e.target.value);
                    if (invalidFields.zip) setInvalidFields((p) => ({ ...p, zip: false }));
                  }}
                />
              </div>
              <div>
                <label htmlFor="fWhen">
                  When <span>(optional)</span>
                </label>
                <input
                  id="fWhen"
                  type="text"
                  placeholder="ASAP, tomorrow morning..."
                  value={when}
                  onChange={(e) => setWhen(e.target.value)}
                />
              </div>
              <div className="full">
                <label htmlFor="fIssue">
                  What is the system doing? <span>(optional)</span>
                </label>
                <textarea
                  id="fIssue"
                  placeholder="Example: Furnace runs for a few minutes then shuts off. House is at 61 degrees."
                  value={issue}
                  onChange={(e) => setIssue(e.target.value)}
                />
              </div>
            </div>

            {formError && (
              <p className="ferr" id="formErr" role="alert">
                {formError}
              </p>
            )}

            <button className="submit" type="submit">
              Text this request to {PHONE_DISPLAY}
            </button>

            <a ref={smsAnchorRef} href={PHONE_HREF} className="sr-only" aria-hidden="true" tabIndex={-1}>
              Send SMS
            </a>

            {lastSummary && (
              <button
                className="copy-summary"
                type="button"
                id="copySummary"
                onClick={handleCopySummary}
              >
                {copySummaryLabel}
              </button>
            )}

            <p className="consent">
              By texting, you agree Fahrenheit 502 may reply by text about your request. Message
              and data rates may apply. Reply STOP to opt out. Prefer to talk? Call{' '}
              <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>, open 24 hours.
            </p>
          </form>
        </div>
      </section>

      {/* FAQ */}
      <section className="faq-section">
        <div className="wrap">
          <h2>
            Questions, <span className="heat">answered</span>
          </h2>
          <div className="faq" id="faq">
            {FAQ_ITEMS.map((item) => {
              const isOpen = Boolean(openFaqIds[item.id]);
              return (
                <div key={item.id} className={`faq-item${isOpen ? ' open' : ''}`}>
                  <button
                    className="faq-q"
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleFaq(item.id)}
                  >
                    {item.question}
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#ff6a1a"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      aria-hidden="true"
                    >
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </button>
                  <div className="faq-a">{item.answer}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
