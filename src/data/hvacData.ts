export const PHONE_DISPLAY = '502-744-9750';
export const PHONE_HREF = 'tel:+15027449750';
export const SMS_BASE_HREF =
  'sms:+15027449750?&body=Hi%20Fahrenheit%20502%2C%20I%20need%20help%20with%20my%20heating%20%2F%20cooling.';

export type ServiceValue =
  | 'Heating repair'
  | 'Cooling repair'
  | 'New install (20% off)'
  | 'Tune-up / maintenance'
  | 'Not sure — need diagnosis';

export interface ServiceChipOption {
  value: ServiceValue;
  label: string;
}

export const SERVICE_CHIPS: ServiceChipOption[] = [
  { value: 'Heating repair', label: 'Heating repair' },
  { value: 'Cooling repair', label: 'Cooling repair' },
  { value: 'New install (20% off)', label: 'New install · 20% off' },
  { value: 'Tune-up / maintenance', label: 'Tune-up' },
  { value: 'Not sure — need diagnosis', label: 'Not sure' },
];

export interface DialState {
  label: string;
  toneClass: 'tone-ice' | 'tone-ice2' | 'tone-gold' | 'tone-heat2' | 'tone-heat';
}

export function getDialState(temp: number): DialState {
  if (temp <= 58) {
    return { label: 'That is a no-heat call. Open 24 hours.', toneClass: 'tone-ice' };
  }
  if (temp <= 66) {
    return { label: 'Too cold. Heating needs a look.', toneClass: 'tone-ice2' };
  }
  if (temp <= 75) {
    return { label: 'Just right. Keep it that way.', toneClass: 'tone-gold' };
  }
  if (temp <= 84) {
    return { label: 'Too warm. Cooling is losing.', toneClass: 'tone-heat2' };
  }
  return { label: 'That is a no-cool call. Open 24 hours.', toneClass: 'tone-heat' };
}

export interface ServiceCardData {
  id: string;
  variant: 'hot' | 'cool' | 'install';
  tag?: string;
  title: string;
  description: string;
  bullets: string[];
  checkColor: string;
  ctaLabel: string;
  serviceValue: ServiceValue;
}

export const SERVICE_CARDS: ServiceCardData[] = [
  {
    id: 'heating',
    variant: 'hot',
    title: 'Heating',
    description: 'Furnaces and heat pumps that keep Taylorsville homes warm through a Kentucky winter.',
    bullets: [
      'No-heat diagnosis and repair',
      'Furnace and heat pump service',
      'Seasonal heating tune-ups',
    ],
    checkColor: '#ff6a1a',
    ctaLabel: 'Book heating service',
    serviceValue: 'Heating repair',
  },
  {
    id: 'cooling',
    variant: 'cool',
    title: 'Cooling',
    description: 'Air conditioning repair and service for the days the thermostat loses the argument.',
    bullets: [
      'No-cool diagnosis and repair',
      'AC and heat pump service',
      'Seasonal cooling tune-ups',
    ],
    checkColor: '#38c6f4',
    ctaLabel: 'Book cooling service',
    serviceValue: 'Cooling repair',
  },
  {
    id: 'install',
    variant: 'install',
    tag: '20% OFF — from their latest post',
    title: 'New Installs',
    description: 'Full HVAC system installs when repair no longer makes sense for the age of the equipment.',
    bullets: [
      'Heating and cooling system installs',
      'Replacement guidance from the owner',
      '20% off all HVAC install',
    ],
    checkColor: '#f5c542',
    ctaLabel: 'Ask about an install',
    serviceValue: 'New install (20% off)',
  },
];

export interface StepItem {
  num: string;
  title: string;
  description: string;
}

export const STEPS: StepItem[] = [
  {
    num: '01',
    title: 'Call or text',
    description:
      'Reach Kyle directly at 502-744-9750, any hour. Describe what the system is doing and where you are in Taylorsville.',
  },
  {
    num: '02',
    title: 'Get a straight diagnosis',
    description:
      'The owner-operator looks at the system himself and tells you what it needs, repair or replace, before work starts.',
  },
  {
    num: '03',
    title: 'Back to comfort',
    description:
      'Heat in winter, cold air in summer, and a house that holds the temperature you set.',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'hours',
    question: 'Are you really open 24 hours?',
    answer:
      'Yes. Fahrenheit 502 lists 24-hour availability, so a system that quits overnight or on a weekend still gets an answer. Call or text 502-744-9750.',
  },
  {
    id: 'owner',
    question: 'Who actually shows up to do the work?',
    answer:
      'Kyle Gutterman, the owner-operator. The person who answers the phone is the person who diagnoses and does the job.',
  },
  {
    id: 'offer',
    question: 'What does the 20% off install offer cover?',
    answer:
      'Fahrenheit 502 posted 20% off all HVAC install on Instagram (@fahrenheit_502). Qualifying equipment, terms and the offer end date are confirmed directly with Kyle when you call, so there are no surprises in the quote.',
  },
  {
    id: 'location',
    question: 'Where are you based?',
    answer:
      '85 Vintage Pl, Taylorsville, KY 40071. Taylorsville is home base — if you are just outside town, call and ask; you will get a straight answer.',
  },
  {
    id: 'repair-replace',
    question: 'Repair or replace — how do I decide?',
    answer:
      'Age, repair history and the cost of the current fix decide it. Kyle will walk through both options on site so you can compare a repair against a new install, including the current 20% off offer.',
  },
];
