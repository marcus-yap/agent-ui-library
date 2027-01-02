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
  'coffee-roaster': {
    headline: 'How did the last good cup taste?',
    fact: 'Roasted on Monday',
    question: 'It tasted like',
    choices: [
      { label: 'Chocolate', value: 'Huila', note: 'Colombia. Dark chocolate and orange. $17 for 250 g.' },
      { label: 'Fruit', value: 'Guji', note: 'Ethiopia. Blueberry and honey. $19 for 250 g.' },
      { label: 'Toast', value: 'House', note: 'Brazil and Peru. Nuts and brown sugar. $14 for 250 g.' },
    ],
    action: 'Send me this bag',
    done: 'It leaves on Thursday, three days after the roast.',
  },
  'nail-salon-spa': {
    headline: 'How long must it last?',
    fact: 'Open till 20:00',
    question: 'Days',
    choices: [
      { label: 'A weekend', value: '$28', note: 'Polish. 30 minutes, and dry when you leave.' },
      { label: 'Two weeks', value: '$46', note: 'Gel. 50 minutes, and we take it off free.' },
      { label: 'A month', value: '$68', note: 'Builder gel. 75 minutes. Come back for a fill at $48.' },
    ],
    action: 'Book with Linh',
    done: 'Friday, 17:30, with Linh. She keeps your color on file.',
  },
  'primary-care-clinic': {
    headline: 'Seen today, in one of three ways.',
    fact: 'Emergency? Call 911',
    question: 'Your visit',
    choices: [
      { label: 'In person', value: '14:40', note: 'With Dr. Amin, 20 minutes. $120 without insurance.' },
      { label: 'By video', value: '11:15', note: 'With nurse Cole, 15 minutes. $65 without insurance.' },
      { label: 'By message', value: '2 hours', note: 'For refills and small questions. $25 without insurance.' },
    ],
    action: 'Hold this visit',
    done: 'Held for 15 minutes. Next, we check your insurance.',
  },
  'barbershop': {
    headline: 'Three chairs. One is free.',
    fact: 'Haircut $32',
    question: 'Chair',
    choices: [
      { label: 'Teo', value: 'Free now', note: 'Fades and short cuts. In the first chair.' },
      { label: 'Marguerite', value: '25 min', note: 'Long hair and scissors. One person is ahead.' },
      { label: 'Dov', value: '40 min', note: 'Beards and hot towels. Two people are ahead.' },
    ],
    action: 'Hold my place',
    done: 'Your place is held. Be here in 15 minutes.',
  },
  'yoga-pilates-studio': {
    headline: 'How is your back today?',
    fact: 'First week $25',
    question: 'Today I am',
    choices: [
      { label: 'Stiff', value: '18:00', note: 'Slow stretch with Ama. Mostly on the floor. 6 places.' },
      { label: 'Restless', value: '12:15', note: 'Fast flow with Jun. You will sweat. 3 places.' },
      { label: 'Tired', value: '20:00', note: 'Lie down with Ama. Blankets and no talk. 9 places.' },
    ],
    action: 'Save me a mat',
    done: 'Your mat is by the window. Come ten minutes early.',
  },
  'veterinary-clinic': {
    headline: 'What is your animal doing?',
    fact: 'Emergency: 555 0177',
    question: 'I see',
    choices: [
      { label: 'It ate poison', value: 'Come now', note: 'Bring the packet. We get a room ready.' },
      { label: 'It limps', value: 'Today', note: '16:20 is free with Dr. Roy. A visit is $78.' },
      { label: 'It scratches', value: 'This week', note: 'Thursday at 9:00 is free. Look for fleas until then.' },
    ],
    action: 'Tell us you are coming',
    done: 'Thank you. We are at 8 Canal Street, with parking behind.',
  },
  'boutique-hotel': {
    headline: 'What do you want to hear at 7 am?',
    fact: '12 to 14 March, two guests',
    question: 'Room side',
    choices: [
      { label: 'Harbor', value: '$214', note: 'Gulls and ropes. 19 square meters, third floor.' },
      { label: 'Courtyard', value: '$186', note: 'A fountain, and nothing else. 17 square meters.' },
      { label: 'Street', value: '$158', note: 'Trams from 6 am. 21 square meters, and a good bed.' },
    ],
    action: 'Book this room',
    done: 'Booked for two nights. Free to cancel until 10 March.',
  },
  'wedding-event-venue': {
    headline: 'How many people do you love?',
    fact: 'Tours on Sundays',
    question: 'Guests',
    choices: [
      { label: 'Up to 40', value: '$4,200', note: 'The hayloft, on a Friday in spring. Everyone at one table.' },
      { label: 'Up to 90', value: '$7,900', note: 'The long barn, on a Friday in June. Space to dance.' },
      { label: 'Up to 160', value: '$11,800', note: 'Barn and garden, on a Saturday in June.' },
    ],
    action: 'Come and see it',
    done: 'Sunday at 11, with Nell. Bring anyone with an opinion.',
  },
  'tour-operator': {
    headline: 'How tired do you want to be?',
    fact: 'Groups of 12 or fewer',
    question: 'At dinner',
    choices: [
      { label: 'Awake', value: '9 km', note: 'A day in the Azores. Flat paths and hot springs. $1,420.' },
      { label: 'Pleased', value: '14 km', note: 'A day in Slovenia. One climb before lunch. $1,560.' },
      { label: 'Finished', value: '19 km', note: 'Day 4 in Albania, and 900 m up. $1,690.' },
    ],
    action: 'Hold a place',
    done: 'Held for 48 hours. You pay nothing until then.',
  },
  'home-cleaning-service': {
    headline: 'Count your rooms. That is the price.',
    fact: 'Insured, and checked',
    question: 'Bedrooms',
    choices: [
      { label: 'One', value: '$84', note: 'And one bathroom. Two hours, every second week.' },
      { label: 'Two', value: '$112', note: 'And one bathroom. Two and a half hours, every second week.' },
      { label: 'Three', value: '$146', note: 'And two bathrooms. Three and a half hours, every second week.' },
    ],
    action: 'Book the first visit',
    done: 'Tuesday at 9:00, with Rosa. Skip any visit, free.',
  },
  'auto-repair-shop': {
    headline: 'What noise does it make?',
    fact: 'Open till 18:00',
    question: 'It goes',
    choices: [
      { label: 'Squeal', value: 'Brakes', note: 'Often the pads. You can drive here, slowly. $95 to check.' },
      { label: 'Clunk', value: 'Suspension', note: 'Over bumps? Come this week. $95 to check.' },
      { label: 'Rattle', value: 'Exhaust', note: 'Often one loose clamp. $95 to check, and $30 to fix.' },
    ],
    action: 'Book a check',
    done: 'Tomorrow at 8:00. Or put the key in the red box tonight.',
  },
  'dtc-apparel-store': {
    headline: 'Which one fits you now?',
    fact: 'Free returns, 30 days',
    question: 'Your size today',
    choices: [
      { label: 'Small', value: '+2 cm', note: 'Longer in the body than most small sizes. In stock in rust.' },
      { label: 'Medium', value: '+3 cm', note: 'Longer in the body. The sleeves are the same. In stock.' },
      { label: 'Large', value: 'Sold out', note: 'Large comes back on 14 February.', action: 'Write to me then', done: 'We write one time, on 14 February.' },
    ],
    action: 'Add to bag, $118',
    done: 'In your bag. $22 more, and shipping is free.',
  },
  'furniture-home-store': {
    headline: 'Will it go through your door?',
    fact: 'Made in six days',
    question: 'Your door',
    choices: [
      { label: '70 cm', value: 'Legs off', note: 'It is 69 cm without the legs. Two people, two minutes.' },
      { label: '76 cm', value: 'Yes', note: 'It goes in on its side, with 5 cm left.' },
      { label: '82 cm', value: 'Yes', note: 'It goes straight in. Keep the legs on.' },
    ],
    action: 'Add to cart, $890',
    done: 'In your cart. It can be with you on Thursday.',
  },
  'florist': {
    headline: 'What do you want to say?',
    fact: 'Order by 13:00 for today',
    question: 'The card',
    choices: [
      { label: 'Sorry', value: '$46', note: 'Orange and pink tulips. “I was wrong. Call me when you want to.”' },
      { label: 'Thank you', value: '$58', note: 'White tulips and mint. “That was kind of you.”' },
      { label: 'I miss you', value: '$52', note: 'Pink tulips. “The kitchen is too quiet.”' },
    ],
    action: 'Send it today',
    done: 'It is on the van at 13:30. You can still change the card.',
  },
  'jewelry-brand': {
    headline: 'What you pay for, line by line.',
    fact: 'Made in 12 days',
    question: 'The stone',
    choices: [
      { label: 'Grown', value: '$980', note: 'The stone is $210. Gold, work, and our part are the rest.' },
      { label: 'Antique', value: '$1,390', note: 'The stone is $620, cut before 1930. No two are the same.' },
      { label: 'No stone', value: '$770', note: 'Gold and nine hours of work. We can add a stone later.' },
    ],
    action: 'Choose this one',
    done: 'Saved. The free paper ring sizer comes in two days.',
  },
  'real-estate-agent': {
    headline: 'Asked, and got.',
    fact: 'Eastfield, last 90 days',
    question: 'Sold on',
    choices: [
      { label: 'Fern Lane', value: '$615,000', note: 'Asked $599,000. Sold in 9 days. It needed a roof.' },
      { label: 'Mill Street', value: '$448,000', note: 'Asked $475,000. Sold in 71 days, next to the trains.' },
      { label: 'Dock Road', value: '$702,000', note: 'Asked $695,000. Sold in 16 days, with a garden.' },
    ],
    action: 'What is mine worth?',
    done: 'You get a range and five sales by email, in two days.',
  },
  'law-firm': {
    headline: 'You got a letter. Start here.',
    fact: 'First call, 30 minutes, $90',
    question: 'The letter is from',
    choices: [
      { label: 'My landlord', value: '30 days', note: 'That is often the limit. The date in the letter decides.' },
      { label: 'My employer', value: '14 days', note: 'Do not sign yet. You can ask for time to get advice.' },
      { label: 'A court', value: 'Today', note: 'Call us now. Some answers are due in days.' },
    ],
    action: 'Call me back today',
    done: 'We call before 18:00. Keep the envelope too.',
  },
  'photographer-portfolio': {
    headline: 'The whole roll.',
    fact: 'Next free: 9 May',
    question: 'Series',
    choices: [
      { label: 'Night market', value: '36 frames', note: 'Porto, 2026. Nine were used, and all 36 are here.' },
      { label: 'Two weddings', value: '72 frames', note: 'Leeds and Lagos, 2025. With the rain.' },
      { label: 'The boxers', value: '24 frames', note: 'Marseille, 2024. For a magazine cover.' },
    ],
    action: 'Ask about a date',
    done: 'Thank you. Ines answers in two days.',
  },
  'architecture-interior-studio': {
    headline: 'What does $80,000 build?',
    fact: 'Next start: September',
    question: 'Budget',
    choices: [
      { label: '$30,000', value: 'A kitchen', note: '18 square meters, 4 months. One wall went, and light came in.' },
      { label: '$80,000', value: 'A floor', note: '55 square meters, 7 months. Two rooms and a bath.' },
      { label: '$210,000', value: 'A house', note: '64 square meters, 9 months. For two cellists.' },
    ],
    action: 'Tell us your budget',
    done: 'Thank you. We answer in a week, also if it is a no.',
  },
  'ai-startup': {
    headline: 'Forty minutes of talk. Six decisions.',
    fact: 'Audio deleted after 24 hours',
    question: 'Sample call',
    choices: [
      { label: 'Product call', value: '6 found', note: '“We ship on the 14th.” Said by Priya at 12:31.' },
      { label: 'Site visit', value: '4 found', note: '“The door opens the other way.” Said by Omar at 03:08.' },
      { label: 'Board call', value: '9 found', note: 'Two people spoke at once at 22:40. Listen to that one.' },
    ],
    action: 'Try your own recording',
    done: 'Choose a file up to 60 minutes. You do not need an account.',
  },
  'fintech-app': {
    headline: 'What does it cost to send $100?',
    fact: 'Not a bank. See who holds it',
    question: 'Send it',
    choices: [
      { label: 'To a friend', value: '$0', note: 'In seconds, if your friend has Petty. If not, in a day.' },
      { label: 'To a bank', value: '35 cents', note: 'It arrives on the next working day.' },
      { label: 'Abroad', value: '$1.20', note: 'At the rate from 14:02, which stays for 30 seconds.' },
    ],
    action: 'Open a shared pot',
    done: 'Check your email. You can look around before you verify.',
  },
  'conference-event': {
    headline: '21 May. Leeds. One loud room.',
    fact: '$190 until 1 April',
    question: 'I can come for',
    choices: [
      { label: 'The morning', value: 'Light', note: 'Three talks on light plans, 9:00 to 12:30.' },
      { label: 'The afternoon', value: 'Sound', note: 'Two workshops with real desks, 13:30 to 17:00.' },
      { label: 'All of it', value: 'Both', note: 'Ten talks, lunch, and the party until 23:00.' },
    ],
    action: 'Get a ticket',
    done: 'Held for 20 minutes. We also wrote the email to your boss.',
  },
  'online-course-platform': {
    headline: 'Which evening is yours?',
    fact: 'First lesson free',
    question: 'I am free on',
    choices: [
      { label: 'Tuesday', value: 'Money', note: 'Bookkeeping for one. Six weeks from 3 March. 4 places.' },
      { label: 'Wednesday', value: 'Bread', note: 'Sourdough at home. Four weeks from 4 March. 7 places.' },
      { label: 'Sunday', value: 'Spanish', note: 'Talk from day one. Ten weeks from 8 March. 2 places.' },
    ],
    action: 'Try the first lesson',
    done: 'It starts now and takes 12 minutes. No account needed.',
  },
  'nonprofit-charity': {
    headline: 'Your tree is on Mill Street.',
    fact: 'Registered charity',
    question: 'Give',
    choices: [
      { label: '$12', value: 'Water', note: 'One tree gets water for a full summer.' },
      { label: '$30', value: 'A tree', note: 'Planted in November. We send you its address.' },
      { label: '$90', value: 'A corner', note: 'Three trees and a bench, for one street corner.' },
    ],
    action: 'Give once',
    done: 'Thank you. You get two emails: a receipt and an address.',
  },
};
