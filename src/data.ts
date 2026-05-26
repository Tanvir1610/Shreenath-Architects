import { Project, Service } from './types';

export const PROJECTS: Project[] = [
  {
    id: 'proj-1',
    title: 'The Signature Grand Lobby',
    category: 'Bespoke Interiors',
    subCategory: 'Luxury Reception & Lounge',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
    description: 'An elite entry experience crafted for a luxury residence in Vadodara. Features a bespoke multi-tonal brick accent wall framed by integrated vertical LED light channels, custom natural-toned oak ceiling panels, and a custom multi-tiered golden crystal chandelier.',
    location: 'Nilamber Circle, Vadodara',
    year: '2025',
    features: [
      'Multi-tonal brown brick feature wall',
      'Warm vertical LED strip framing',
      'Polished wood-plank ceiling',
      'Golden glass multi-tier chandelier',
      'High-gloss beige marble flooring',
      'Muted blue velvet custom seating'
    ]
  },
  {
    id: 'proj-2',
    title: 'Nilamber Signature Villa',
    category: 'Residential',
    subCategory: 'Bungalow Architecture',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
    description: 'An expansive, minimalist luxury villa with striking cantilevered volumes, deep wood-clad overhangs, and continuous indoor-outdoor connections designed to frame the lush landscape of Bhayli.',
    location: 'Vasna Bhayli Road, Vadodara',
    year: '2024',
    features: [
      'Cantilevered concrete structure',
      'Double-height entry foyer',
      'Integrated infinity pool lounge',
      'Oakwood and travertine cladding',
      'Custom smart lighting grid'
    ]
  },
  {
    id: 'proj-3',
    title: 'Linde Corporate Lounge',
    category: 'Commercial',
    subCategory: 'Corporate Offices',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
    description: 'A sophisticated corporate experience designed to encourage collaboration and project focus. Features acoustic plaster finishes, premium modular wooden ceiling slates, and understated low-flicker indirect lighting systems.',
    location: 'Sarva Signature, Vadodara',
    year: '2025',
    features: [
      'Acoustic slate timber ceilings',
      'Deep leather breakout seating',
      'Minimalist brass glass partitions',
      'Polished concrete terrazzo tiles',
      'Automated daylight harvesting'
    ]
  },
  {
    id: 'proj-4',
    title: 'The Oak-Plank Penthouse Suite',
    category: 'Bespoke Interiors',
    subCategory: 'Residential Interiors',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
    description: 'A bespoke interior redesign of an elite penthouse overlooking the Sarva skyline. Features warm walnut wood-slat walls, embedded warm gold metal inlays, and an integrated audio-visual entertaining hub.',
    location: 'Vasna Bhayli Road, Vadodara',
    year: '2025',
    features: [
      'Bespoke walnut wood slatted walls',
      'Hidden floor-to-ceiling pivot doors',
      'Polished quartzite kitchen island',
      'Architectural downlights',
      'Hand-tufted silk-blend carpets'
    ]
  },
  {
    id: 'proj-5',
    title: 'Bhayli Grand Estate Bungalow',
    category: 'Residential',
    subCategory: 'Luxury Estates',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    description: 'A private residential oasis celebrating spatial honesty and monumental raw masonry. Crafted from custom terracotta bricks, rough-cut stone columns, and warm stained Burma teak wood panels.',
    location: 'Bhayli Main Rd, Vadodara',
    year: '2023',
    features: [
      'Burma teak pivot entrance door',
      'Locally sourced clay-brick masonry',
      'Internal open-sky water courtyard',
      'Structural steel and glass bridge',
      'Sub-tropical internal landscape'
    ]
  },
  {
    id: 'proj-6',
    title: 'Sarva Commercial Center Lobby',
    category: 'Commercial',
    subCategory: 'High-End Retail & Offices',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    description: 'A grand architectural statement and welcoming center at Nilamber. Showcases a triple-height atrium, sculpted glass architectural skylights, and monolithic stone columns that exude confidence and structure.',
    location: 'Nilamber Circle, Vadodara',
    year: '2024',
    features: [
      'Monolithic Italian marble columns',
      'Dynamic tensile steel atrium canopy',
      'Hidden linear ventilation design',
      'High-contrast bronze fixtures',
      'Curated contemporary sculpture'
    ]
  }
];

export const SERVICES: Service[] = [
  {
    id: 'srv-1',
    title: 'Architectural Planning & Design',
    description: 'Crafting robust structural plans and innovative spatial designs. From luxury bungalows and custom villas to high-end commercial spaces, we construct buildings that harmonize with their surroundings.',
    iconName: 'Compass',
    details: [
      'Asymmetrical volume planning',
      'Sustainable site orientation',
      'High-end spatial layout blueprinting',
      'Liasoning & local municipal approvals support'
    ]
  },
  {
    id: 'srv-2',
    title: 'Bespoke Interior Designing',
    description: 'Designing highly tailored interior spaces that celebrate rich materials, tactile contrast, and meticulous lighting. We specialize in signature wooden ceilings, multi-tonal brickwork, and warm indirect lighting layout.',
    iconName: 'Layers',
    details: [
      'Custom wall paneling & dynamic woodwork',
      'Curated furniture & bespoke millwork design',
      'Premium lighting master planning & fixtures',
      'Material curation & textile selection'
    ]
  },
  {
    id: 'srv-3',
    title: 'Turnkey Project Execution',
    description: 'Ensuring seamless delivery from initial concept to the final handover. Our elite team manages procurement, construction standards, budget discipline, and exquisite final detailing.',
    iconName: 'Hammer',
    details: [
      'Comprehensive project management',
      'Artisanal material procurement',
      'Strict quality control auditing',
      'Precise timelines & site supervision'
    ]
  }
];

export const OFFICE_CONTACT_INFO = {
  name: 'Shreenath Architects',
  phone: '+91 76002 10409',
  email: 'studio@shreenatharchitects.com',
  address: '607/608/609 Sarva Signature, Nilamber Circle, Vasna Bhayli Main Rd, near Linde Corporate Office, Vadodara, Gujarat 390007',
  gmapsLink: 'https://maps.google.com/?q=Shreenath+Architects,+607,+Sarva+Signature,+Nilamber+Circle,+Vadodara',
  hours: [
    { days: 'Monday to Saturday', timing: '10:30 AM – 7:00 PM' },
    { days: 'Sunday', timing: 'Closed' }
  ],
  holidayNotice: 'Hours might differ during public holidays like Eid al-Adha.'
};
