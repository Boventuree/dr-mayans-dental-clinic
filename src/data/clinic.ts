// ==========================================================================
// CLINIC CONTENT: edit everything in this one file.
//
// Everything here came from public sources (Google listing, Instagram, signage
// and certificates visible in Google Maps photos). Items marked `confirm: true`
// show a "To confirm" tag on the site. Remove the flag once the clinic agrees.
// ==========================================================================

const photo = (name: string, widths: number[]) => ({
  src: `${import.meta.env.BASE_URL}photos/${name}-${widths[0]}.webp`,
  srcSet: widths
    .map((w) => `${import.meta.env.BASE_URL}photos/${name}-${w}.webp ${w}w`)
    .join(', '),
});

export const photos = {
  building: photo('building', [800, 1500]),
  doorway: photo('doorway', [800, 1400]),
  entrance: photo('entrance', [700, 1300]),
  reception: photo('reception', [700, 1300]),
  waiting: photo('waiting', [700, 1300]),
  sign: photo('sign', [700, 1300]),
};

export const clinic = {
  name: "Dr. Mayan's Aesthetic Dental Clinic",
  tagline: 'Delivering better smiles',
  addressLines: ['Mill Road, opposite DSC Records', 'Burnassery, Kannur, Kerala'],
  phone: { display: '0497 276 7574', href: 'tel:+914972767574' },
  mobile: { display: '79078 89370', href: 'tel:+917907889370' },
  whatsapp: '917907889370',
  hours: 'Open until 8 PM',
  hoursNote: 'Opening time and weekly holiday to be confirmed by the clinic.',
  instagram: 'https://www.instagram.com/aesthetic_dental_clinic_/',
  mapEmbed:
    'https://www.google.com/maps?q=Dr.+Mayan%27s+Aesthetic+Dental+Clinic+and+orthodontic+centre+Kannur&output=embed',
  directions:
    'https://www.google.com/maps/dir/?api=1&destination=11.8630053,75.3627574',
};

export type IconName =
  | 'braces' | 'aligners' | 'implant' | 'makeover' | 'canal' | 'gums'
  | 'tooth' | 'filling' | 'crown' | 'whitening' | 'extraction' | 'child';

export const treatments: {
  id: IconName;
  name: string;
  short: string;
  about: string;
  expect: string;
}[] = [
  {
    id: 'braces',
    name: 'Braces',
    short: 'Small brackets and a fine wire guide crowded or crooked teeth into line, a little at a time.',
    about:
      'A bracket is bonded to the front of each tooth and joined by a wire. The wire applies light, steady pressure, and the teeth follow it. Metal, ceramic and self-ligating brackets all work on the same principle.',
    expect: 'Regular visits to adjust the wire, then a retainer to hold the result once the braces come off.',
  },
  {
    id: 'aligners',
    name: 'Clear aligners',
    short: 'A series of clear, removable trays. Each one moves your teeth slightly further than the last.',
    about:
      'Aligners are thin trays shaped to your teeth. You change to the next tray as your dentist directs. They come out for meals and brushing, so they need discipline: they only work while you are wearing them.',
    expect: 'A scan or mould of your teeth, a set of trays to wear in order, and check-ups along the way.',
  },
  {
    id: 'implant',
    name: 'Dental implants',
    short: 'A titanium post takes the place of a missing root, and a crown is fixed on top.',
    about:
      'The post is placed in the jawbone, where the bone heals around it. Once it is firm, a crown made to match your other teeth is attached. The teeth on either side are left as they are.',
    expect: 'An assessment of the bone first, then treatment in stages with healing time in between.',
  },
  {
    id: 'makeover',
    name: 'Smile makeovers',
    short: 'Shape, shade and proportion planned together, so the teeth suit the face they belong to.',
    about:
      'A makeover is a plan, not a single treatment. It may combine whitening, veneers, crowns, reshaping or correcting a gummy smile. The plan comes first, so you can see and discuss it before anything is done.',
    expect: 'A conversation about what you would like to change, and what is better left alone.',
  },
  {
    id: 'canal',
    name: 'Root canal treatment',
    short: 'The infected centre of a tooth is cleaned and sealed, so the tooth itself can stay.',
    about:
      'When decay or a crack reaches the nerve, the tooth can ache or swell. The dentist numbs the area, cleans the canals inside the root, then seals them. A crown is often added to protect the tooth.',
    expect: 'One or more visits, under local anaesthetic, with an X-ray to guide the work.',
  },
  {
    id: 'gums',
    name: 'Gum care',
    short: 'Bleeding, swelling or bad breath are worth checking early. Healthy gums hold everything in place.',
    about:
      'Gum disease often starts quietly. Cleaning above and below the gum line removes the hardened plaque that brushing cannot reach, and gives the gums a chance to settle.',
    expect: 'A check of the gums around each tooth, cleaning, and advice for looking after them at home.',
  },
];

// Not mentioned in the clinic's own posts, so shown with a "To confirm" tag.
export const everyday: { id: IconName; name: string; short: string }[] = [
  { id: 'tooth', name: 'Check-ups and cleaning', short: 'A regular look at your teeth and gums, with plaque and stains cleaned away.' },
  { id: 'filling', name: 'Tooth-coloured fillings', short: 'Decay is removed and the tooth is repaired in a shade that matches it.' },
  { id: 'crown', name: 'Crowns and bridges', short: 'A fitted cover for a weak tooth, or a fixed way to fill a gap.' },
  { id: 'whitening', name: 'Teeth whitening', short: 'Stained teeth are lightened after a check that whitening suits them.' },
  { id: 'extraction', name: 'Tooth extraction', short: 'A tooth that cannot be saved is removed under local anaesthetic.' },
  { id: 'child', name: "Children's dentistry", short: 'Check-ups and care for young teeth, at a pace children can manage.' },
];

export type Doctor = {
  name: string;
  role: string;
  facts: { text: string; confirm?: boolean }[];
};

export const doctors: Doctor[] = [
  {
    name: 'Dr. Mayan',
    role: 'Orthodontics, implants and smile makeovers',
    facts: [
      { text: 'MDS', confirm: true },
      { text: 'More than 30 years in practice', confirm: true },
      { text: 'Implant training, University at Buffalo, USA', confirm: true },
      { text: 'Further training in Lausanne, Switzerland', confirm: true },
    ],
  },
  {
    name: 'Dr. Amana Mayan C N',
    role: 'General and implant dentistry',
    facts: [
      { text: 'BDS', confirm: true },
      { text: 'Diploma of Primary Care Dentistry, RCSI, 2024', confirm: true },
      { text: 'Fellow, International Congress of Oral Implantologists', confirm: true },
    ],
  },
];

// Each of these can be seen in the photos of the building.
export const arrival = [
  { icon: 'ramp', title: 'Step-free entrance', text: 'A gentle ramp with a handrail leads up to the glass door.' },
  { icon: 'sofa', title: 'Comfortable waiting', text: 'Cushioned seats, soft light and an aquarium to watch while you wait.' },
  { icon: 'map', title: 'Easy to find', text: 'On Mill Road, opposite DSC Records, with a clear sign at the gate.' },
  { icon: 'message', title: 'Simple to book', text: 'Call the clinic or send a WhatsApp message to ask for a time.' },
] as const;

export const visit = [
  { title: 'Call or message', text: 'Tell us what is bothering you and when you are free.' },
  { title: 'Sit down and talk', text: 'The dentist looks, listens and explains what they see.' },
  { title: 'Agree on a plan', text: 'You hear the options, the steps and the cost before deciding.' },
  { title: 'Treatment, then a check', text: 'We do what was agreed, and see you again to make sure it has settled.' },
];

export const faqs = [
  {
    q: 'How do I book an appointment?',
    a: `Call ${clinic.phone.display}, or send a WhatsApp message to ${clinic.mobile.display}. Mention what you need help with, so the right amount of time can be kept for you.`,
  },
  {
    q: 'Where is the clinic?',
    a: 'On Mill Road in Burnassery, opposite DSC Records. Look for the white building with the smile logo.',
  },
  {
    q: 'I am nervous about dental treatment. What should I do?',
    a: 'Say so when you book, and again when you sit down. You can ask for each step to be explained first, and agree on a hand signal to pause at any time.',
  },
  {
    q: 'Braces or aligners: which is better?',
    a: 'It depends on how your teeth need to move. Braces can handle more complex cases. Aligners are less visible and come out for meals, but must be worn for most of the day. An examination will settle it.',
  },
  {
    q: 'I live abroad and visit Kannur for a few weeks. Can I plan treatment?',
    a: 'Send a message before you travel with your dates and any recent X-rays. Some treatment fits into a short visit. Implants and braces usually need several visits over time.',
  },
  {
    q: 'What should I bring?',
    a: 'Any earlier dental X-rays, and a list of medicines you take. Mention allergies, heart conditions, diabetes or pregnancy.',
  },
];
