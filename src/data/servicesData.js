export const STUDIO_INFO = {
  name: 'Veloce Auto Spa',
  tagline: 'Precision Hand Wash & Studio Detailing',
  address: '418, 100 Feet Road, Indiranagar',
  cityStateZip: 'Bengaluru, KA 560038',
  neighborhood: 'Indiranagar',
  phone: '+91 98450 12345',
  email: 'concierge@veloceautospa.in',
  mobileRadius: '15 km mobile van coverage across Indiranagar, Koramangala & Whitefield',
  hours: [
    { days: 'Monday – Friday', time: '7:30 AM – 8:00 PM' },
    { days: 'Saturday', time: '8:00 AM – 8:00 PM' },
    { days: 'Sunday', time: '8:30 AM – 6:00 PM' },
  ],
};

export const VEHICLE_SIZES = [
  {
    id: 'sedan',
    label: 'Hatch / Sedan',
    shortLabel: 'Sedan',
    multiplier: 1.0,
    examples: 'Swift, i20, City, Virtus, 3 Series',
  },
  {
    id: 'suv',
    label: 'Compact / Mid SUV',
    shortLabel: 'SUV',
    multiplier: 1.25,
    examples: 'Creta, Seltos, Nexon, Harrier, XUV700',
  },
  {
    id: 'truck',
    label: 'Full-Size SUV / MUV',
    shortLabel: 'Full SUV',
    multiplier: 1.45,
    examples: 'Fortuner, Innova Hycross, Defender, Hilux',
  },
];

export const BOOKING_VEHICLE_TYPES = [
  { id: 'Sedan', label: 'Hatch / Sedan', sizeId: 'sedan', hint: 'Swift, City, Virtus, Slavia' },
  { id: 'Coupe', label: 'Sports / Coupe', sizeId: 'sedan', hint: '2-door coupes & roadsters' },
  { id: 'SUV', label: 'Mid-Size SUV', sizeId: 'suv', hint: 'Creta, Harrier, XUV700' },
  { id: 'Truck', label: 'Full SUV / MUV', sizeId: 'truck', hint: 'Fortuner, Innova, Hilux' },
];

export const SERVICE_CATEGORIES = [
  'All Services',
  'Exterior Wash',
  'Interior Detailing',
  'Paint Protection',
];

export const SERVICES = [
  {
    id: 'express-exterior',
    name: 'Express Exterior',
    category: 'Exterior Wash',
    image: '/images/hero-detailing.jpg',
    duration: '45 mins',
    shortDuration: '45m',
    durationMinutes: 45,
    basePrice: 599,
    featured: true,
    popular: false,
    tagline: 'pH-neutral snow foam bath, alloy wheel scrub, and streak-free ceramic drying aid.',
    includes: [
      'Two-bucket pH-neutral snow foam hand wash',
      'Alloy wheel barrel, lug & brake caliper brush',
      'Bug, bird-dropping & road-tar pre-soak',
      'Plush twisted-loop microfiber hand dry',
      'Satin UV tyre dressing & exterior glass polish',
    ],
  },
  {
    id: 'full-signature-detail',
    name: 'Full Signature Detail',
    category: 'Interior Detailing',
    image: '/images/interior-detailing.jpg',
    duration: '2.5 hrs',
    shortDuration: '2.5h',
    durationMinutes: 150,
    basePrice: 2499,
    featured: true,
    popular: true,
    tagline: 'Inside-out studio reset with dry steam sanitization and 6-month SiO2 paint sealant.',
    includes: [
      'Everything in Express Exterior + clay bar decontamination',
      '6-month SiO2 polymer paint & trim sealant',
      'Deep compressed-air & seat-rail crevice vacuum',
      'Hot-water extraction on fabric carpets & mats',
      'pH-balanced leather conditioning & matte dash care',
    ],
  },
  {
    id: 'ceramic-shield',
    name: 'Ceramic Shield',
    category: 'Paint Protection',
    image: '/images/ceramic-coating.jpg',
    duration: '4.5 hrs',
    shortDuration: '4.5h',
    durationMinutes: 270,
    basePrice: 7999,
    featured: true,
    popular: false,
    tagline: 'Iron fallout removal, single-stage gloss polish, and 3-year hydrophobic ceramic coat.',
    includes: [
      'Iron fallout & synthetic clay paint decontamination',
      'Single-pass machine gloss enhancement polish',
      '3-year 9H SiO2 ceramic coating on painted panels',
      'Hydrophobic glass & alloy face ceramic topcoat',
      'IR lamp curing & 14-day complimentary check wash',
    ],
  },
  {
    id: 'hand-wash-wax',
    name: 'Hand Wash & Carnauba Seal',
    category: 'Exterior Wash',
    image: '/images/hero-detailing.jpg',
    duration: '1 hr',
    shortDuration: '1h',
    durationMinutes: 60,
    basePrice: 999,
    featured: false,
    popular: false,
    tagline: 'Deep exterior wash topped with Grade-1 Brazilian carnauba wax for rich gloss.',
    includes: [
      'pH-neutral snow foam & RO spot-free rinse',
      'Wheel arches, exhaust tips & door jamb degrease',
      'Hand-applied Grade-1 Brazilian carnauba wax',
      'Exterior cladding & grille UV conditioning',
    ],
  },
  {
    id: 'deep-cabin-reset',
    name: 'Deep Cabin Restoration',
    category: 'Interior Detailing',
    image: '/images/interior-detailing.jpg',
    duration: '2 hrs',
    shortDuration: '2h',
    durationMinutes: 120,
    basePrice: 1899,
    featured: false,
    popular: false,
    tagline: 'Dedicated cabin restoration targeting monsoon stains, AC vents, and leather seats.',
    includes: [
      '100°C dry-vapor steam sanitization of AC vents',
      'Heated carpet & seat upholstery stain extraction',
      'Gentle leather cleanse & OEM-matte balm finish',
      'Roof liner spot care & streak-free inside glass',
    ],
  },
  {
    id: 'gloss-correction',
    name: 'Two-Stage Paint Correction',
    category: 'Paint Protection',
    image: '/images/ceramic-coating.jpg',
    duration: '5.5 hrs',
    shortDuration: '5.5h',
    durationMinutes: 330,
    basePrice: 9499,
    featured: false,
    popular: false,
    tagline: 'Removes 85–90% of swirl marks, hard-water etching, and haze for mirror clarity.',
    includes: [
      'Digital paint thickness gauge check per panel',
      'Heavy cut compound + fine jeweling polish',
      'IPA panel wipe & studio LED swirl inspection',
      '1-year SiO2 ceramic sealant lock-in protection',
    ],
  },
];

export const ADDONS = [
  {
    id: 'pet-hair',
    name: 'Pet Hair Removal',
    duration: '+35 mins',
    durationMinutes: 35,
    price: 499,
    description: 'Static-rubber extraction from woven carpets, boot liners, and seat seams.',
  },
  {
    id: 'engine-bay',
    name: 'Engine Bay Dressing',
    duration: '+30 mins',
    durationMinutes: 30,
    price: 699,
    description: 'Sensors masked, citrus degrease, and non-greasy OEM-matte plastic finish.',
  },
  {
    id: 'headlight-restoration',
    name: 'Headlight Restoration',
    duration: '+45 mins',
    durationMinutes: 45,
    price: 999,
    description: 'Multi-grit wet sanding, optical compounding, and UV clear-coat lens seal.',
  },
  {
    id: 'odor-ozone',
    name: 'Cabin Ozone Sanitizing',
    duration: '+40 mins',
    durationMinutes: 40,
    price: 799,
    description: 'AC duct flush and medical-grade O3 cycle neutralizing smoke & damp odors.',
  },
];

export const MEMBERSHIP_TIERS = [
  {
    id: 'basic-shine',
    name: 'Basic Shine',
    monthlyPrice: 999,
    annualMonthlyPrice: 799,
    popular: false,
    tagline: 'Ideal for covered-parking daily commuters.',
    washAllowance: '2 Express washes / mo',
    features: [
      '2 Express Exterior hand washes every month',
      'RO spot-free rinse & microfiber hand dry',
      'Alloy scrub & satin tyre dressing',
      '10% off any interior detail or add-on',
    ],
  },
  {
    id: 'unlimited-pro',
    name: 'Unlimited Pro',
    monthlyPrice: 1799,
    annualMonthlyPrice: 1439,
    popular: true,
    tagline: 'Built for dusty commutes and monsoon season.',
    washAllowance: 'Unlimited Express washes',
    features: [
      'Unlimited Express Exterior hand washes (in-bay)',
      '1 complimentary SiO2 spray sealant boost / mo',
      'Priority same-day express bay lane',
      '15% off Full Signature Detail & Ceramic Shield',
    ],
  },
  {
    id: 'executive-club',
    name: 'Executive Detail Club',
    monthlyPrice: 3499,
    annualMonthlyPrice: 2799,
    popular: false,
    tagline: 'Concierge studio & doorstep van care.',
    washAllowance: 'Unlimited + 1 cabin reset / mo',
    features: [
      'Unlimited Express Exterior washes (studio or doorstep)',
      '1 monthly Interior Vacuum & Leather Conditioning',
      'Quarterly Carnauba or SiO2 top-coat refresh',
      'Zero Mobile Van doorstep dispatch fee',
    ],
  },
];

export const MEMBERSHIP_FAQS = [
  {
    q: 'How does billing and the 20% annual discount work?',
    a: 'Monthly plans auto-renew on your signup date via UPI AutoPay or card. Annual billing locks in a flat 20% discount for 12 months with zero price hikes.',
  },
  {
    q: 'Can I pause or cancel my membership without fees?',
    a: 'Yes. Pause when travelling or cancel anytime before your next billing date with one tap—zero lock-in or cancellation charges.',
  },
  {
    q: 'What is your Monsoon Rain Guarantee?',
    a: 'If it rains within 48 hours of an in-bay wash, drive back into our Indiranagar studio for a complimentary foam rinse and microfiber dry.',
  },
  {
    q: 'Do you offer multi-car household discounts?',
    a: 'Yes! Add a second family car at the same address for ₹200/mo off Basic Shine or ₹350/mo off Unlimited Pro & Executive Club.',
  },
];

export const REVIEWS = [
  {
    id: 'rev-1',
    name: 'Rohan Deshmukh',
    car: '2023 BMW 330i M Sport',
    service: 'Ceramic Shield',
    rating: 5,
    date: '1 week ago',
    quote:
      'Dropped off my 330i on 100ft Rd before work. Swirl marks from the delivery bay are completely gone and rainwater sheets off effortlessly.',
  },
  {
    id: 'rev-2',
    name: 'Ananya Nair',
    car: '2023 Hyundai Creta SX(O)',
    service: 'Full Signature Detail',
    rating: 5,
    date: '3 weeks ago',
    quote:
      'Booked the Mobile Van at our Koramangala apartment. They extracted coffee stains from the beige rear seat and left zero chemical smell.',
  },
  {
    id: 'rev-3',
    name: 'Vikramjit Gill',
    car: '2024 Tata Harrier Dark',
    service: 'Unlimited Pro Member',
    rating: 5,
    date: '2 weeks ago',
    quote:
      'Black paint shows every micro-scratch, so two-bucket pH-neutral washes in 45 mins on weekends is worth every rupee.',
  },
];

export const SERVICE_LOCATIONS = [
  {
    id: 'studio',
    label: 'Studio Bay (Indiranagar)',
    subtitle: '418, 100 Feet Rd • Climate-controlled bays',
    fee: 0,
    badge: 'No dispatch fee',
  },
  {
    id: 'mobile',
    label: 'Mobile Van (Home / Office)',
    subtitle: 'Self-contained RO water & power van',
    fee: 199,
    badge: '+₹199 doorstep fee',
  },
];

export const TIME_SLOTS = [
  '08:30 AM',
  '09:30 AM',
  '10:30 AM',
  '11:45 AM',
  '01:15 PM',
  '02:30 PM',
  '03:45 PM',
  '05:00 PM',
  '06:15 PM',
];

export function formatINR(amount) {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

export function getSizeMultiplier(sizeId) {
  const found = VEHICLE_SIZES.find((v) => v.id === sizeId);
  return found ? found.multiplier : 1.0;
}

export function calculateServicePrice(basePrice, sizeId) {
  const multiplier = getSizeMultiplier(sizeId);
  const raw = Math.round(basePrice * multiplier);
  // Round cleanly to nearest 10 or keep crisp ₹99 ending feel
  return Math.round(raw / 10) * 10 - 1 > 0 && basePrice % 100 === 99
    ? Math.round(raw / 10) * 10 - 1
    : raw;
}

export function formatDuration(totalMinutes) {
  if (totalMinutes < 60) return `${totalMinutes} mins`;
  const hrs = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  if (mins === 0) return `${hrs} ${hrs === 1 ? 'hr' : 'hrs'}`;
  const decimalHrs = (totalMinutes / 60).toFixed(1);
  return `${decimalHrs} hrs`;
}

export function formatIsoDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function formatDisplayDate(isoDate) {
  if (!isoDate) return '';
  const [y, m, d] = isoDate.split('-').map(Number);
  const dateObj = new Date(y, m - 1, d);
  return dateObj.toLocaleDateString('en-IN', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
}

export function getUpcomingDates(daysCount = 7) {
  const today = new Date();
  const list = [];
  for (let i = 0; i < daysCount; i += 1) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    list.push({
      iso: formatIsoDate(d),
      dayName:
        i === 0
          ? 'Today'
          : i === 1
          ? 'Tmrw'
          : d.toLocaleDateString('en-IN', { weekday: 'short' }),
      monthDay: d.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' }),
      dayNum: d.getDate(),
      offset: i,
    });
  }
  return list;
}

export function getBookedSlotsForDate(isoDate, location = 'studio') {
  if (!isoDate) return [];
  const seed =
    isoDate.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0) +
    (location === 'mobile' ? 3 : 0);

  return TIME_SLOTS.filter((slot, idx) => {
    const todayIso = formatIsoDate(new Date());
    if (isoDate === todayIso && location === 'studio' && slot === '02:30 PM') {
      return false;
    }
    return (seed + idx * 5) % 4 === 0;
  });
}

function getOffsetIsoDate(offsetDays) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return formatIsoDate(d);
}

export const INITIAL_BOOKINGS = [
  {
    id: 'VAS-7314',
    status: 'Confirmed',
    createdAt: getOffsetIsoDate(-2),
    vehicleType: 'SUV',
    vehicleSize: 'suv',
    vehicleModel: '2023 Hyundai Creta SX(O)',
    licensePlate: 'KA-03-MN-4821',
    packageId: 'full-signature-detail',
    packageName: 'Full Signature Detail',
    addonIds: ['engine-bay'],
    addonNames: ['Engine Bay Dressing'],
    serviceLocation: 'studio',
    date: getOffsetIsoDate(2),
    timeSlot: '10:30 AM',
    durationText: '3.0 hrs',
    totalPrice: 3818,
    customerName: 'Aarav Kulkarni',
    customerPhone: '98450 12345',
    customerEmail: 'aarav.kulkarni@example.in',
    notes: 'Please use matte finish only on the dashboard.',
  },
  {
    id: 'VAS-6108',
    status: 'Completed',
    createdAt: getOffsetIsoDate(-19),
    vehicleType: 'Sedan',
    vehicleSize: 'sedan',
    vehicleModel: '2024 Honda City e:HEV',
    licensePlate: 'KA-05-JK-1904',
    packageId: 'express-exterior',
    packageName: 'Express Exterior',
    addonIds: [],
    addonNames: [],
    serviceLocation: 'mobile',
    date: getOffsetIsoDate(-14),
    timeSlot: '01:15 PM',
    durationText: '45 mins',
    totalPrice: 798,
    customerName: 'Aarav Kulkarni',
    customerPhone: '98450 12345',
    customerEmail: 'aarav.kulkarni@example.in',
    notes: 'Basement pillar B2 visitor slot.',
  },
];
