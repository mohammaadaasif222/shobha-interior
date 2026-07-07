// Centralised content for Shobha Interiors.

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Our Work', href: '#work' },
  { label: 'Process', href: '#process' },
  { label: 'Reviews', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
]

export const STATS = [
  { value: 850, suffix: '+', label: 'Homes & offices done' },
  { value: 20, suffix: 'yrs', label: 'Of experience' },
  { value: 97, suffix: '%', label: 'Happy clients' },
  { value: 15, suffix: '+', label: 'Cities across India' },
]

// Instagram-style story highlights. Each has a cover, a ring colour, and slides.
export const STORIES = [
  {
    id: 'living',
    title: 'Living Rooms',
    cover: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=400&q=80',
    slides: [
      {
        img: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=80',
        caption: 'Warm, welcoming living room for a Mumbai family',
      },
      {
        img: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=80',
        caption: 'Soft lighting & cosy seating — perfect for evening chai',
      },
      {
        img: 'https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=900&q=80',
        caption: 'Space that feels big, even in a compact flat',
      },
    ],
  },
  {
    id: 'kitchen',
    title: 'Modular Kitchens',
    cover: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=400&q=80',
    slides: [
      {
        img: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80',
        caption: 'A smart modular kitchen with lots of storage',
      },
      {
        img: 'https://images.unsplash.com/photo-1600489000022-c2086d79f9d4?auto=format&fit=crop&w=900&q=80',
        caption: 'Easy to clean, easy to cook — made for Indian kitchens',
      },
    ],
  },
  {
    id: 'pooja',
    title: 'Pooja Rooms',
    cover: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=400&q=80',
    slides: [
      {
        img: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=80',
        caption: 'A peaceful pooja corner, designed as per Vastu',
      },
      {
        img: 'https://images.unsplash.com/photo-1616627561950-9f746e330187?auto=format&fit=crop&w=900&q=80',
        caption: 'Traditional touch with a modern, clean look',
      },
    ],
  },
  {
    id: 'bedroom',
    title: 'Bedrooms',
    cover: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=400&q=80',
    slides: [
      {
        img: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=900&q=80',
        caption: 'Calm master bedroom for a good night’s sleep',
      },
      {
        img: 'https://images.unsplash.com/photo-1616627561839-074385245ff6?auto=format&fit=crop&w=900&q=80',
        caption: 'Full-height wardrobe that fits everything',
      },
    ],
  },
  {
    id: 'office',
    title: 'Offices',
    cover: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=400&q=80',
    slides: [
      {
        img: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80',
        caption: 'A bright office that keeps the team happy',
      },
      {
        img: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=80',
        caption: 'Your brand, built into every wall',
      },
    ],
  },
  {
    id: 'before-after',
    title: 'Before / After',
    cover: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&q=80',
    slides: [
      {
        img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80',
        caption: 'See how an old flat became a dream home',
      },
      {
        img: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=80',
        caption: 'Same space, brand new life',
      },
    ],
  },
]

// Service groups — icons are simple inline SVG keys resolved in Services.jsx
export const SERVICE_GROUPS = [
  {
    key: 'residential',
    title: 'Home Design',
    icon: 'home',
    blurb: 'From a single room to your full flat or villa — we design homes made for how you live.',
    items: [
      'Full home interior',
      'Living room & bedroom makeover',
      'Modular kitchen',
      'Wardrobe & storage',
      'Space planning & layout',
      'Pooja room design',
      'Kids’ & study room',
      'Colour & paint advice',
      'Lighting & false ceiling',
      'Renovation & repair',
    ],
  },
  {
    key: 'commercial',
    title: 'Office & Shop Design',
    icon: 'building',
    blurb: 'Offices, shops and restaurants that look great and bring in more customers.',
    items: [
      'Office interior',
      'Shop & showroom design',
      'Restaurant & café interior',
      'Hotel & resort design',
      'Clinic & hospital design',
      'Co-working spaces',
      'Brand look & feel',
    ],
  },
  {
    key: 'specialized',
    title: 'Special Services',
    icon: 'sparkle',
    blurb: 'Everything under one roof, so you deal with only one team from start to finish.',
    items: [
      '3D design & rendering',
      'Vastu-friendly design',
      'Turnkey (end-to-end) work',
      'Smart home setup',
      'Eco-friendly design',
      'Custom furniture & carpentry',
      'Wallpaper & wall texture',
      'False ceiling & flooring',
      'Balcony & garden design',
      'Full site & vendor management',
    ],
  },
  {
    key: 'consultation',
    title: 'Advice & Add-ons',
    icon: 'chat',
    blurb: 'Not ready for a full project? Start small with easy, low-cost advice.',
    items: [
      'Free first consultation',
      'Online video consultation',
      'Mood boards & ideas',
      'Budget planning',
      'Vastu / Feng Shui advice',
      'Staging before you move in',
    ],
  },
]

export const CATEGORIES = ['All', 'Homes', 'Offices', 'Restaurants', 'Shops']

export const PROJECTS = [
  {
    title: 'Sharma Residence',
    category: 'Homes',
    location: 'Bandra, Mumbai',
    year: '2025',
    img: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'The Green Villa',
    category: 'Homes',
    location: 'Whitefield, Bengaluru',
    year: '2024',
    img: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Chai Kahani Café',
    category: 'Restaurants',
    location: 'Koregaon Park, Pune',
    year: '2025',
    img: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Infinity Workspace',
    category: 'Offices',
    location: 'Cyber City, Gurugram',
    year: '2024',
    img: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Heritage Haveli',
    category: 'Homes',
    location: 'Civil Lines, Jaipur',
    year: '2023',
    img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Spice Route',
    category: 'Restaurants',
    location: 'Connaught Place, Delhi',
    year: '2025',
    img: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Lotus Boutique',
    category: 'Shops',
    location: 'Banjara Hills, Hyderabad',
    year: '2024',
    img: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Skyline Penthouse',
    category: 'Homes',
    location: 'Worli, Mumbai',
    year: '2025',
    img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'TechHub Office',
    category: 'Offices',
    location: 'HITEC City, Hyderabad',
    year: '2023',
    img: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80',
  },
]

export const PROCESS = [
  {
    step: '01',
    title: 'We Meet & Listen',
    body: 'First, we understand your needs, your family, your budget and the look you want. This first meeting is free.',
  },
  {
    step: '02',
    title: 'We Design',
    body: 'You get 3D designs, colour options and a clear plan — so you can see your space before any work starts.',
  },
  {
    step: '03',
    title: 'We Build',
    body: 'Our team handles everything — carpenters, painters, electricians and material. You relax, we manage it all.',
  },
  {
    step: '04',
    title: 'We Hand Over',
    body: 'Final styling, cleaning and a ready-to-use space. We hand over the keys to a home you will love.',
  },
]

export const TESTIMONIALS = [
  {
    quote:
      'Shobha Interiors turned our 2BHK into a beautiful home. The modular kitchen is my favourite. Fully on time and no hidden charges!',
    name: 'Priya & Rajesh Sharma',
    role: '2BHK Flat · Mumbai',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
  },
  {
    quote:
      'My café looks amazing and customers keep taking photos! Footfall has almost doubled. Thank you team Shobha.',
    name: 'Ananya Iyer',
    role: 'Café Owner · Bengaluru',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80',
  },
  {
    quote:
      'Very professional and polite team. They designed our pooja room as per Vastu and it turned out perfect. Highly recommend.',
    name: 'Vikram Reddy',
    role: 'Villa · Hyderabad',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
  },
  {
    quote:
      'Best decision for our new home. They understood exactly what we wanted and stayed within our budget. God bless the team.',
    name: 'Meera Nair',
    role: '3BHK Apartment · Kochi',
    avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=200&q=80',
  },
  {
    quote:
      'From design to handover, everything was smooth. No stress at all. Our office now feels premium and the staff loves it.',
    name: 'Amit Deshpande',
    role: 'Office · Pune',
    avatar: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&w=200&q=80',
  },
  {
    quote:
      'They did our full flat renovation in just 45 days. Quality is top class and the price was very fair. Truly happy!',
    name: 'Sneha & Karan Malhotra',
    role: '3BHK Renovation · Delhi',
    avatar: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?auto=format&fit=crop&w=200&q=80',
  },
]

export const TEAM = [
  {
    name: 'Shobha Menon',
    role: 'Founder & Head Designer',
    img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Arjun Malhotra',
    role: 'Design Director',
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Kavya Reddy',
    role: 'Lead Architect',
    img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Rohan Desai',
    role: '3D & Visualisation',
    img: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=600&q=80',
  },
]

export const CLIENTS = [
  'TATA HOUSING', 'GODREJ', 'LODHA', 'PRESTIGE', 'BRIGADE', 'HIRANANDANI', 'OBEROI REALTY', 'PURAVANKARA',
]
