import { useEffect, useRef, useState } from 'react';
import { BookingAndFaq } from './components/BookingAndFaq';
import { FooterAndOverlays, LegalModalType } from './components/FooterAndOverlays';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesAndOffer } from './components/ServicesAndOffer';
import { ServiceValue } from './data/hvacData';

export default function App() {
  const [conceptVisible, setConceptVisible] = useState(true);
  const [selectedService, setSelectedService] = useState<ServiceValue>(
    'Not sure — need diagnosis'
  );
  const [activeModal, setActiveModal] = useState<LegalModalType>(null);

  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const focusTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (focusTimerRef.current !== null) {
        window.clearTimeout(focusTimerRef.current);
      }
    };
  }, []);

  const handleSelectServiceAndScroll = (service: ServiceValue) => {
    setSelectedService(service);
    document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' });
    if (focusTimerRef.current !== null) {
      window.clearTimeout(focusTimerRef.current);
    }
    focusTimerRef.current = window.setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 650);
  };

  return (
    <>
      <Header
        conceptVisible={conceptVisible}
        onDismissConcept={() => setConceptVisible(false)}
      />

      <main id="top">
        <Hero />
        <ServicesAndOffer onSelectServiceAndScroll={handleSelectServiceAndScroll} />
        <BookingAndFaq
          selectedService={selectedService}
          onSelectService={setSelectedService}
          nameInputRef={nameInputRef}
        />
      </main>

      <FooterAndOverlays
        activeModal={activeModal}
        onOpenModal={(modal) => setActiveModal(modal)}
        onCloseModal={() => setActiveModal(null)}
      />
    </>
  );
}
