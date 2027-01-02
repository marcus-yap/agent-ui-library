/** What the studio looks show for each business: one question, and an answer for each choice. */
export interface Choice {
  label: string;
  /** The answer, in large type. Ten characters or fewer. */
  value: string;
  note: string;
  /** Only when this choice needs another button or another reply. */
  action?: string;
  done?: string;
}
export interface Studio {
  headline: string;
  fact: string;
  question: string;
  choices: [Choice, Choice, Choice];
  action: string;
  /** The reply after the button. */
  done: string;
}

export const STUDIO: Record<string, Studio> = {
  'restaurant-fast-casual': {
    headline: 'Build it here. Pick it up in nine minutes.',
    fact: 'Alder Street, open till 21:00',
    question: 'Base',
    choices: [
      { label: 'Rice', value: '$12.40', note: '610 calories. Contains sesame.' },
      { label: 'Kale', value: '$11.90', note: '480 calories. Contains sesame.' },
      { label: 'Half of each', value: '$12.20', note: '545 calories. Contains sesame.' },
    ],
    action: 'Order this bowl',
    done: 'Got it. Your bowl is on shelf B at 12:42.',
  },
  'restaurant-fast-food': {
    headline: 'Say a number.',
    fact: 'Open till 2 am',
    question: 'Meal',
    choices: [
      { label: 'Number 1', value: '$7.90', note: 'Double burger, fries, drink. 1,120 calories.', action: 'Order number 1', done: 'Number 1, lane 2. Go.' },
      { label: 'Number 2', value: '$5.40', note: 'Single burger, fries, drink. 780 calories.', action: 'Order number 2', done: 'Number 2, lane 2. Go.' },
      { label: 'Just a burger', value: '$3.60', note: 'No fries, no drink. 520 calories.', action: 'Order a burger', done: 'One burger, lane 2. Go.' },
    ],
    action: 'Order',
    done: 'Lane 2. Go.',
  },
  'restaurant-bistro': {
    headline: 'Three tables left tonight.',
    fact: 'Friday 6 March',
    question: 'Table for two',
    choices: [
      { label: '18:00', value: 'Window', note: 'Yours for two hours. Good before a film.', action: 'Book 18:00 for two' },
      { label: '19:30', value: 'Corner', note: 'The quiet side. Yours for the evening.', action: 'Book 19:30 for two' },
      { label: '21:15', value: 'Bar', note: 'The kitchen takes last orders at 21:45.', action: 'Book 21:15 for two' },
    ],
    action: 'Book for two',
    done: 'Booked. Tell us what you cannot eat, and we change the dish.',
  },
  'bakery-cafe': {
    headline: 'What is warm right now?',
    fact: 'Open till 15:00',
    question: 'Out of the oven',
    choices: [
      { label: '7:30', value: 'Rye', note: '900 g, $8. Keeps for five days.' },
      { label: '8:10', value: 'Sourdough', note: '850 g, $9. Usually gone by 11:00.' },
      { label: '9:30', value: 'Twists', note: 'Cheese and pepper, $4 each. Best within the hour.' },
    ],
    action: 'Hold one for me',
    done: 'One is under your name until noon.',
  },
  'hair-salon': {
    headline: 'From this shade to that one.',
    fact: 'Next free: Thu 10:30',
    question: 'From chestnut to',
    choices: [
      { label: 'Walnut', value: '$165', note: 'One visit, about 2.5 hours, with a toner.' },
      { label: 'Honey', value: '$210', note: 'One visit, about 3 hours, with a toner.' },
      { label: 'Ice', value: '$360', note: 'Two visits. Four levels in one day breaks hair.' },
    ],
    action: 'Book a color visit',
    done: 'Thursday, 10:30, with Imani. Come by for a patch test first.',
  },
  'dental-clinic': {
    headline: 'It has been a while. That is fine.',
    fact: 'In pain? 555 0119',
    question: 'What helps you',
    choices: [
      { label: 'Tell me first', value: 'Each step', note: 'Dr. Okafor says what comes next before she starts.' },
      { label: 'Numb it early', value: '10 minutes', note: 'The numbing gets time to work before we begin.' },
      { label: 'A stop signal', value: 'Left hand', note: 'Raise it, and everything stops at once.' },
    ],
    action: 'Book a first visit',
    done: 'Monday, 9:20, with Dr. Okafor. She has your note.',
  },
  'fitness-studio': {
    headline: 'Today on the floor.',
    fact: 'First class free',
    question: 'Class',
    choices: [
      { label: '12:15', value: '3 spots', note: 'Row and carry with Dana. Effort 4 of 5.', done: 'You are on the line at 12:15. Cancel free until 10:15.' },
      { label: '18:00', value: '2 spots', note: 'Jump and land with Dana. Effort 5 of 5.', done: 'You are on the line at 18:00. Cancel free until 16:00.' },
      { label: '19:15', value: '10 spots', note: 'Stretch it out with Wren. Effort 1 of 5.', done: 'You are on the line at 19:15. Cancel free until 17:15.' },
    ],
    action: 'Hold a spot',
    done: 'You are on the line.',
  },
  'marketing-agency': {
    headline: 'We cross things out.',
    fact: 'Projects from $12,000',
    question: 'What an edit did',
    choices: [
      { label: 'Heating', value: '31% more', note: '“Your boiler is costing you $40 a month.” Sign-ups in six weeks.' },
      { label: 'Library', value: '4,200', note: '“Free, warm, and open until nine.” New cards in one winter.' },
      { label: 'Payroll', value: '$51', note: '“Everyone gets paid on Friday.” Cost for each trial, down from $88.' },
    ],
    action: 'Send us a sentence',
    done: 'Thank you. You get it back, edited, within one working day.',
  },
  'home-services': {
    headline: 'Is water running right now?',
    fact: '555 0142, day and night',
    question: 'The problem',
    choices: [
      { label: 'Yes, a leak', value: 'Valve first', note: 'Under the sink or by the meter. Turn it right until it stops.', action: 'Call 555 0142', done: 'Calling 555 0142. We answer all night.' },
      { label: 'It drips', value: '$95', note: 'The visit and the first half hour. Then $60 for each half hour.' },
      { label: 'A new tap', value: '$155', note: 'One hour, and we take the old one away. You choose the tap.' },
    ],
    action: 'Book Tue, 8 to 10',
    done: 'Booked. Marek calls when he is 15 minutes away.',
  },
  'skincare-product': {
    headline: 'All 100% of it.',
    fact: 'Serum 01, 30 ml',
    question: 'What is inside',
    choices: [
      { label: 'Niacinamide', value: '4%', note: 'Calms redness. You will see it after about eight weeks.' },
      { label: 'Glycerin', value: '8%', note: 'Holds water in the skin. You feel it in a minute.' },
      { label: 'Panthenol', value: '3%', note: 'Helps dry or broken skin to heal.' },
    ],
    action: 'Add 30 ml, $28',
    done: 'In your bag. Test a small spot before the first use.',
  },
  'audio-product': {
    headline: 'How big is your room?',
    fact: 'Arrives Thursday',
    question: 'Your room',
    choices: [
      { label: 'Kitchen', value: '38%', note: 'The volume for 12 square meters. 19 hours on a charge.' },
      { label: 'Living room', value: '59%', note: 'The volume for 24 square meters. 14 hours on a charge.' },
      { label: 'Loft', value: 'Get two', note: 'In 45 square meters, one sounds thin at the far wall.', action: 'Buy two, $349' },
    ],
    action: 'Buy one, $189',
    done: 'It arrives on Thursday. You have 60 days to send it back.',
  },
  'saas-invoicing': {
    headline: 'You did the work. We ask for the money.',
    fact: 'Free for three invoices a month',
    question: 'Invoice 118',
    choices: [
      { label: 'March 2', value: '$1,840', note: 'You send it to Nora. It takes two minutes.' },
      { label: 'March 18', value: 'Late', note: 'We write to Nora, politely, with a link to pay.' },
      { label: 'March 26', value: 'Paid', note: 'The money is in your account on Tuesday.' },
    ],
    action: 'Send an invoice',
    done: 'Your first one takes about two minutes. No card needed.',
  },
};
