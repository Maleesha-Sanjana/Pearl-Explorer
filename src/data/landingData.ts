export const BRAND_LOGO_URL = '/images/logo_pearl.png';

export const HERO_IMAGE_URL = '/images/homebg.jpeg';

export interface DestinationItem {
  id: string;
  regionLabel: string;
  name: string;
  description: string;
  bestSeason: string;
  image: string;
  imageAlt: string;
}

export const POPULAR_DESTINATIONS: DestinationItem[] = [
  {
    id: 'ella',
    regionLabel: 'Badulla • Hill Country',
    name: 'Ella',
    description:
      'Iconic Nine Arch Bridge, cloud-forest ridge hikes, and scenic blue-train views.',
    bestSeason: 'Best: Dec – Apr',
    image: '/images/destinations/ella.jpg',
    imageAlt: 'Nine Arch Bridge in Ella surrounded by tea plantations',
  },
  {
    id: 'sigiriya',
    regionLabel: 'Matale • Cultural Triangle',
    name: 'Sigiriya',
    description:
      '5th-century UNESCO sky citadel, royal water gardens, and Pidurangala sunrise.',
    bestSeason: 'Best: Jan – Sep',
    image: '/images/destinations/sigiriya.jpg',
    imageAlt: 'Sigiriya Lion Rock ancient fortress above emerald jungle',
  },
  {
    id: 'galle',
    regionLabel: 'Southern Province • Coast',
    name: 'Galle',
    description:
      '17th-century Dutch Fort ramparts, boutique galleries, and oceanfront cafés.',
    bestSeason: 'Best: Nov – Apr',
    image: '/images/destinations/galle.jpg',
    imageAlt: 'Galle Dutch Fort lighthouse and ramparts at sunset',
  },
  {
    id: 'mirissa',
    regionLabel: 'Matara • South Coast',
    name: 'Mirissa',
    description:
      'Coconut Tree Hill, turquoise surf coves, and blue whale watching cruises.',
    bestSeason: 'Best: Nov – Apr',
    image: '/images/destinations/mirissa.jpg',
    imageAlt: 'Mirissa Coconut Tree Hill and turquoise bay',
  },
];

export const SRI_LANKA_MAP_URL = '/images/sri-lanka-map.jpg';

export const PLANNER_DESTINATIONS = [
  'Sigiriya',
  'Kandy',
  'Ella',
  'Yala',
  'Galle',
  'Mirissa',
  'Trincomalee',
] as const;

export interface MapStopInfo {
  id: string;
  name: string;
  x: number;
  y: number;
  lat: number;
  lng: number;
  labelAlign?: 'left' | 'right' | 'top' | 'bottom';
  highlight: string;
  mode: string;
}

export const COLOMBO_HUB: MapStopInfo = {
  id: 'Colombo',
  name: 'Colombo',
  x: 182,
  y: 645,
  lat: 6.9271,
  lng: 79.8612,
  labelAlign: 'left',
  highlight: 'Bandaranaike Arrival Hub',
  mode: 'Start',
};

export const MAP_STOPS: Record<(typeof PLANNER_DESTINATIONS)[number], MapStopInfo> = {
  Sigiriya: {
    id: 'Sigiriya',
    name: 'Sigiriya',
    x: 362,
    y: 415,
    lat: 7.957,
    lng: 80.7603,
    labelAlign: 'right',
    highlight: 'Sigiriya & Dambulla',
    mode: 'Private SUV',
  },
  Kandy: {
    id: 'Kandy',
    name: 'Kandy',
    x: 372,
    y: 545,
    lat: 7.2906,
    lng: 80.6337,
    labelAlign: 'left',
    highlight: 'Kandy Cultural Capital',
    mode: 'Private SUV',
  },
  Ella: {
    id: 'Ella',
    name: 'Ella',
    x: 462,
    y: 625,
    lat: 6.8667,
    lng: 81.0466,
    labelAlign: 'right',
    highlight: 'Ella Tea Highlands',
    mode: 'Scenic Train',
  },
  Yala: {
    id: 'Yala',
    name: 'Yala',
    x: 518,
    y: 738,
    lat: 6.3728,
    lng: 81.5169,
    labelAlign: 'right',
    highlight: 'Yala Leopard Safari',
    mode: '4x4 Jeep Safari',
  },
  Galle: {
    id: 'Galle',
    name: 'Galle',
    x: 258,
    y: 812,
    lat: 6.0535,
    lng: 80.221,
    labelAlign: 'left',
    highlight: 'Galle Dutch Fort',
    mode: 'Coastal Drive',
  },
  Mirissa: {
    id: 'Mirissa',
    name: 'Mirissa',
    x: 385,
    y: 872,
    lat: 5.9483,
    lng: 80.4716,
    labelAlign: 'bottom',
    highlight: 'Mirissa Whale Bay',
    mode: 'Coastal Drive',
  },
  Trincomalee: {
    id: 'Trincomalee',
    name: 'Trincomalee',
    x: 472,
    y: 345,
    lat: 8.5874,
    lng: 81.2152,
    labelAlign: 'right',
    highlight: 'Trincomalee Reefs',
    mode: 'East Coast Drive',
  },
};

export interface GuideReviewItem {
  reviewer: string;
  country: string;
  rating: string;
  tripTag: string;
  comment: string;
}

export interface GuideChatMessage {
  sender: 'guide' | 'user';
  text: string;
}

export interface TourGuideItem {
  id: string;
  firstName: string;
  name: string;
  specialty: string;
  specialtyTone: 'secondary' | 'tertiary';
  rating: string;
  tripsCount: number;
  languages: string;
  experience: string;
  availability: string;
  ratePerDay: number;
  bio: string;
  aboutLong: string;
  licenseId: string;
  licenseBadge: string;
  reviews: GuideReviewItem[];
  initialChat: GuideChatMessage[];
  image: string;
  imageAlt: string;
}

export const TOUR_GUIDES: TourGuideItem[] = [
  {
    id: 'rohan',
    firstName: 'Rohan',
    name: 'Rohan Perera',
    specialty: 'Cultural Triangle & Highlands',
    specialtyTone: 'secondary',
    rating: '4.96',
    tripsCount: 142,
    languages: 'English, German',
    experience: '11 Years',
    availability: 'Available Jan – Mar',
    ratePerDay: 65,
    bio: 'Archaeology graduate specializing in Sigiriya, Polonnaruwa, and scenic Kandy–Ella rail routes.',
    aboutLong:
      "An archaeology graduate from the University of Peradeniya, Rohan specializes in bringing Sri Lanka's ancient kingdoms, Buddhist heritage, and scenic hill-country train journeys to life for international travelers.",
    licenseId: 'SLTDA-NTG-2184',
    licenseBadge: 'SLTDA National Guide #NG-1402',
    reviews: [
      {
        reviewer: 'Clara Lindqvist',
        country: 'Sweden',
        rating: '5.0',
        tripTag: '12-Day Loop',
        comment:
          '"Collaborating with Rohan on our itinerary before leaving Stockholm made every train connection, Sigiriya sunrise climb, and temple visit effortless."',
      },
      {
        reviewer: 'Lukas Weber',
        country: 'Germany',
        rating: '4.9',
        tripTag: '8-Day Cultural Route',
        comment:
          '"Having a German-speaking archaeologist explain Polonnaruwa and Dambulla cave murals transformed every stop into an unforgettable story."',
      },
    ],
    initialChat: [
      {
        sender: 'guide',
        text: 'Ayubowan Clara! I saw your Jan 14–26 dates. Shall we schedule Sigiriya on Day 2 morning and take the 08:47 scenic train from Kandy to Ella?',
      },
      {
        sender: 'user',
        text: 'Yes please! Can we also add a spice garden lunch near Matale?',
      },
    ],
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrA3hso4kVrEjZedapcXXgxp_V2cs67wpBlE59LWsLsDW_pLh50gTr_kaWztS4C9T3FHZ6MGC7tl16qdH-qGG4ZHEi3qpUxaVtBh1_88EwhVJFQZF5tCHE9lFw-ncxIbXAv2LA_n1ZN46KGcUoaajHn0CdErPdaHBihpqoGBftwGx53RPLVmhW4AQvzpT4sX-60cB0VAHtxvLJDmZcJQ0bHh2YgmtQXVdhasdQtlZpCiavnSJR2J',
    imageAlt: 'Rohan Perera, Sri Lankan Tour Guide',
  },
  {
    id: 'amaya',
    firstName: 'Amaya',
    name: 'Amaya Wickramasinghe',
    specialty: 'Heritage, Tea & Gastronomy',
    specialtyTone: 'secondary',
    rating: '4.98',
    tripsCount: 98,
    languages: 'English, French',
    experience: '8 Years',
    availability: 'Available Now',
    ratePerDay: 70,
    bio: 'Culinary storyteller curating spice garden visits, Galle Fort walks, and Nuwara Eliya tea tastings.',
    aboutLong:
      'A heritage storyteller and culinary researcher from Galle, Amaya curates intimate village kitchen tastings, historic Dutch Fort walks, and single-origin Ceylon tea estate experiences across the hill country and southern coast.',
    licenseId: 'SLTDA-NTG-3041',
    licenseBadge: 'SLTDA National Guide #NG-3041',
    reviews: [
      {
        reviewer: 'Yuki Takahashi',
        country: 'Japan',
        rating: '5.0',
        tripTag: '9-Day Tea & Coast',
        comment:
          '"Amaya introduced us to family-run clay-pot kitchens in Kandy and private tea tastings in Nuwara Eliya that we would never have found alone."',
      },
      {
        reviewer: 'Claire Moreau',
        country: 'France',
        rating: '5.0',
        tripTag: '10-Day Heritage Tour',
        comment:
          '"Her French commentary along Galle Fort ramparts and spice estates made our family honeymoon seamless and deeply authentic."',
      },
    ],
    initialChat: [
      {
        sender: 'guide',
        text: 'Ayubowan! Would you like to include a private Silver Tips tea tasting in Nuwara Eliya before we take the afternoon train into Ella?',
      },
      {
        sender: 'user',
        text: 'That sounds wonderful — plus a sunset walking tour inside Galle Fort!',
      },
    ],
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBcX5d1k30zxh37fhswWm8TnQZn1Jc4hhoXirTdhhMR1FPcGJfMtuV7jodJ4u7Yk8Qj-gcVSFF4EqiHknAYr-rzvWJm0DJLEu-unGySQNP2ubtx4zKOUnND4npX1kX9Cw_IK0s1WrB0KmnQ8laAm1nWjGXhMS8PQMOXzdEF7wBddBmmMk2mI172Z2UcFZuk3i5Kj1Zyjvzlg3EP4pY0BISqiRjxs03uaMG8IWWkeFmZJHk4uF-K',
    imageAlt: 'Amaya Wickramasinghe, Sri Lankan Tour Guide',
  },
  {
    id: 'kasun',
    firstName: 'Kasun',
    name: 'Kasun Jayawardena',
    specialty: 'Wildlife Safari & Photography',
    specialtyTone: 'tertiary',
    rating: '4.94',
    tripsCount: 185,
    languages: 'English, Japanese',
    experience: '14 Years',
    availability: 'Available Feb – Apr',
    ratePerDay: 80,
    bio: 'Certified naturalist guiding ethical leopard safaris in Yala, Minneriya, and Wilpattu National Parks.',
    aboutLong:
      "A certified wildlife naturalist and conservation photographer with 14 years across Sri Lanka's national parks, Kasun leads uncrowded dawn leopard tracking in Yala, elephant gatherings in Minneriya, and blue whale expeditions off Mirissa.",
    licenseId: 'SLTDA-NTG-1659',
    licenseBadge: 'SLTDA Wildlife Specialist #WG-1659',
    reviews: [
      {
        reviewer: 'Liam Henderson',
        country: 'Australia',
        rating: '5.0',
        tripTag: 'Family Safari Trip',
        comment:
          '"Kasun knew every quiet river track in Yala — we spotted two wild leopards and a sloth bear far away from the main jeep crowds."',
      },
      {
        reviewer: 'Kenji Sato',
        country: 'Japan',
        rating: '4.9',
        tripTag: '7-Day Photo Safari',
        comment:
          '"His patience with golden-hour positioning and Japanese bird-life explanations helped me capture my best wildlife shots ever."',
      },
    ],
    initialChat: [
      {
        sender: 'guide',
        text: 'Ayubowan! For Yala, I recommend a 05:30 AM entry via Palatupana gate into Block 1, followed by coastal lagoon tracks at golden hour.',
      },
      {
        sender: 'user',
        text: 'Great — can we combine Yala with a morning whale cruise in Mirissa?',
      },
    ],
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBl9HOSwH6YsxaP6oPSJbZh0OEfoDpG1KiQFK9reA0wVpTAfZujIt881cY6QYm8r1hFYR-RycPraVXMs4L4FKyoK0md8Oo49b1gwfT1zUp_froorTP5LOROco7_0rIyt2ktCKRIzFM5_2zMIobM1cnRdYy3d_aojAr9va5wb4wjCC4G11FuOODvmBv_5vIeV-mIZoZdoIGq6p4mE9dAvwy8YzeuFGFMlgZw8bNT4An-AEpBWgxo',
    imageAlt: 'Kasun Jayawardena, Wildlife Safari Specialist',
  },
];

export function getTourGuideBySlug(slug: string): TourGuideItem | undefined {
  return TOUR_GUIDES.find((guide) => guide.id === slug);
}

export interface HotelItem {
  id: string;
  label: string;
  labelTone: 'secondary' | 'tertiary';
  locationGroup: string;
  stayType: string;
  rating: number;
  name: string;
  amenities: string;
  pricePerNight: number;
  image: string;
  imageAlt: string;
}

export const HOTELS: HotelItem[] = [
  {
    id: 'cape-weligama',
    label: 'Weligama • Cliffside Resort',
    labelTone: 'secondary',
    locationGroup: 'Weligama & Galle',
    stayType: 'Luxury Beach Resort',
    rating: 4.9,
    name: 'Cape Weligama Cliff Villas',
    amenities: 'Infinity Pool • Spa • Ocean Dining • Free Wi-Fi',
    pricePerNight: 320,
    image: '/images/hotels/cape-weligama.jpg',
    imageAlt: 'Clifftop infinity pool resort overlooking the Indian Ocean in Weligama',
  },
  {
    id: '98-acres',
    label: 'Ella • Eco-Lodge',
    labelTone: 'tertiary',
    locationGroup: 'Ella Highlands',
    stayType: 'Boutique Eco-Lodge',
    rating: 4.8,
    name: '98 Acres Tea Sanctuary',
    amenities: 'Mountain View • Breakfast Included • Yoga Deck',
    pricePerNight: 165,
    image: '/images/hotels/98-acres.jpg',
    imageAlt: 'Boutique thatched eco-lodge terrace overlooking misty Ella tea plantations',
  },
  {
    id: 'amangalla',
    label: 'Galle Fort • Heritage Manor',
    labelTone: 'secondary',
    locationGroup: 'Weligama & Galle',
    stayType: 'Heritage Manor',
    rating: 4.9,
    name: 'Amangalla Courtyard Suites',
    amenities: 'Plunge Pool • Airport Shuttle • Heritage Library',
    pricePerNight: 210,
    image: '/images/hotels/amangalla.jpg',
    imageAlt: 'Restored Dutch-colonial courtyard heritage hotel inside Galle Fort',
  },
  {
    id: 'heritance-kandalama',
    label: 'Dambulla • Cliff Eco-Resort',
    labelTone: 'tertiary',
    locationGroup: 'Sigiriya & Kandy',
    stayType: 'Luxury Eco-Resort',
    rating: 4.8,
    name: 'Heritance Kandalama Eco-Resort',
    amenities: 'Lake View Pool • Ayurveda Spa • Sigiriya Access',
    pricePerNight: 185,
    image: '/images/hotels/heritance-kandalama.jpg',
    imageAlt: 'Geoffrey Bawa style green-covered eco-resort overlooking Kandalama Lake and Sigiriya Rock',
  },
  {
    id: 'wild-coast-yala',
    label: 'Yala • Safari Tented Camp',
    labelTone: 'secondary',
    locationGroup: 'Yala & South Coast',
    stayType: 'Safari Tented Camp',
    rating: 4.9,
    name: 'Wild Coast Tented Lodge',
    amenities: '4x4 Leopard Safari • All-Inclusive Dining • Private Plunge',
    pricePerNight: 390,
    image: '/images/hotels/wild-coast-yala.jpg',
    imageAlt: 'Cocoon luxury safari tented camp beside golden dunes and wild coast in Yala',
  },
  {
    id: 'cinnamon-citadel-kandy',
    label: 'Kandy • Riverside Heritage',
    labelTone: 'tertiary',
    locationGroup: 'Sigiriya & Kandy',
    stayType: 'Heritage Manor',
    rating: 4.7,
    name: 'Cinnamon Citadel Kandy',
    amenities: 'Riverfront Pool • Temple Transfers • Free Breakfast',
    pricePerNight: 115,
    image: '/images/hotels/cinnamon-citadel-kandy.jpg',
    imageAlt: 'Kandyan riverside heritage hotel overlooking the Mahaweli River and misty hills',
  },
];

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  meta: string;
  avatar: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'clara',
    quote:
      '"Collaborating with Rohan on our 12-day itinerary before leaving London made every train connection, safari, and hotel check-in effortless."',
    author: 'Clara Lindqvist',
    meta: 'Stockholm, Sweden • 12-Day Loop',
    avatar:
      'https://lh3.googleusercontent.com/aida/ALJJyrCyEnQxFeOYFa_YXDtj9u5XCEk4_hOy8_26I_7exmkotVrrx-h8dT0WdhB-I14rmqSxKmJa2bojRw-f28snxx9dJby-VQsew75W_SXsOHuLg_ZdgUYhkuiDY9UqJGKeCwIbCTwL5e0FqW1d5pbb5ynzilgpMhzOFyNFWF7BxQL9csfzKu7i46oR9imsDAP6_S8e87q667KaNVyvB5DLKLzdUrBYgqQzNkw3_vN6G_4XKj4o3L7oEFiAzORcAg',
  },
  {
    id: 'liam',
    quote:
      '"We spotted two leopards in Yala and blue whales off Mirissa. Having our driver, park permits, and eco-lodges in one dashboard was priceless."',
    author: 'Liam Henderson',
    meta: 'Melbourne, Australia • Family Trip',
    avatar:
      'https://lh3.googleusercontent.com/aida/ALJJyrDjZ6CjnmlRad0vPYl5Uw1cOWaWJee9B2c9Ay4i0MEMQUwJrrGBHb3nesnysyOBVPl1s8AT9Jr5mhPzOJmU2xlO-5poLxxCU9uw-qcKGw9LRWMlyfZkmp6YPT0Of3-CIdZe6bPcs4A0tm0Nz1mQGBWl40eXR9irLaqb-AVFVoPrAzUn-kyypjaGVgXVsGNaDa6G9BR-OeYDtnHixAO3HJUI1wg8AbifrhJRzfiCU_9cCLdR9iaffklNLasWkg',
  },
  {
    id: 'yuki',
    quote:
      '"The budget calculator and festival calendar helped us plan around Kandy Esala Perahera. Every rupee and dollar matched our estimate."',
    author: 'Yuki Takahashi',
    meta: 'Tokyo, Japan • Solo Cultural Tour',
    avatar:
      'https://lh3.googleusercontent.com/aida/ALJJyrAJtQ-b0AOQj_u-jO-4EsGSVK6V-Gf5hSIu8krYuViREFNluTkReKsBqQQOhGht4pRa-ZbcKHu62rX8ky-tPW5EFRetZIu6Aiw63_DQD-K903OGk7Ujh4Xk4e5kYIE7b--_trtc8loKsBWftXrgQzq9fMKVw-ZzWs74IfMeKLZLdqDq_JPYqmdZFCaTfUydFEeGxNAOiKP3mLpMZFXp8fKUDxBn49lKRfK8AaQ1wcf0SoZNqVGdWtznJ4jJWA',
  },
];

export type TransportCategory =
  | 'All Fleet & Transfers'
  | 'Private Vehicles'
  | 'Airport Transfers'
  | 'Scenic Rail & Tuk-Tuk'
  | 'Chauffeur Packages';

export interface TransportOptionItem {
  id: string;
  category: Exclude<TransportCategory, 'All Fleet & Transfers'>;
  eyebrow: string;
  eyebrowTone: 'secondary' | 'tertiary';
  title: string;
  description: string;
  priceLabel: string;
  priceUnit: string;
  ctaLabel: string;
  image?: string;
  imageAlt?: string;
  icon?: string;
  iconTone?: 'secondary' | 'tertiary';
  specs: string[];
}

export const TRANSPORT_OPTIONS: TransportOptionItem[] = [
  {
    id: 'toyota-prado-suv',
    category: 'Private Vehicles',
    eyebrow: 'Private SUV + Driver',
    eyebrowTone: 'secondary',
    title: 'Toyota Prado / Hybrid Sedan',
    description: 'Up to 3 passengers • 3 suitcases • Driver: Nimal S. (4.9★)',
    priceLabel: '$65',
    priceUnit: '/ day',
    ctaLabel: 'Book Car',
    image: '/images/transport/coastal-suv.jpg',
    imageAlt: 'Silver SUV cruising along a palm-fringed southern Sri Lanka coastal highway',
    specs: ['Dual-Zone A/C', 'Highway Tolls Included', 'Child Seat Available'],
  },
  {
    id: 'toyota-kdh-van',
    category: 'Private Vehicles',
    eyebrow: 'Luxury Van + Driver',
    eyebrowTone: 'secondary',
    title: 'Toyota KDH High-Roof Van',
    description: 'Up to 8 passengers • Wi-Fi • Driver: Ruwan K. (4.95★)',
    priceLabel: '$85',
    priceUnit: '/ day',
    ctaLabel: 'Book Van',
    image: '/images/transport/highland-kdh-van.jpg',
    imageAlt: 'White Toyota KDH high-roof van driving through emerald green Sri Lankan tea hills',
    specs: ['Reclining Captain Seats', '4G Onboard Wi-Fi', 'Ample Luggage Bay'],
  },
  {
    id: 'bandaranaike-express',
    category: 'Airport Transfers',
    eyebrow: 'CMB Airport Pickup',
    eyebrowTone: 'secondary',
    title: 'Bandaranaike Express',
    description:
      '24/7 flight tracking, meet & greet at arrivals, direct to Colombo, Galle, or Kandy.',
    priceLabel: 'From $38',
    priceUnit: '',
    ctaLabel: 'Reserve',
    icon: 'flight_land',
    iconTone: 'secondary',
    specs: ['90-Min Free Wait', 'Name Board Greeting', 'Expressway Tolls Included'],
  },
  {
    id: 'multi-day-chauffeur',
    category: 'Chauffeur Packages',
    eyebrow: 'Dedicated Chauffeur',
    eyebrowTone: 'tertiary',
    title: 'Multi-Day Private Driver',
    description:
      'SLTDA-certified chauffeur-guide for full island loops with flexible daily stops.',
    priceLabel: '$75',
    priceUnit: '/ day',
    ctaLabel: 'Select',
    icon: 'directions_car',
    iconTone: 'tertiary',
    specs: ['Driver Stay Covered', 'Unlimited Loop km', 'English / German / French'],
  },
  {
    id: 'kandy-ella-blue-train',
    category: 'Scenic Rail & Tuk-Tuk',
    eyebrow: 'Scenic Highland Rail',
    eyebrowTone: 'tertiary',
    title: 'Kandy → Ella Blue Train (1st Class)',
    description:
      'Guaranteed reserved 1st-class A/C or observation seats with driver luggage transfer to Ella.',
    priceLabel: '$45',
    priceUnit: '/ seat',
    ctaLabel: 'Reserve Seat',
    image: '/images/transport/scenic-blue-train.jpg',
    imageAlt: 'Blue Sri Lankan scenic train crossing a stone viaduct bridge in misty tea country',
    specs: ['Guaranteed Window Seat', 'Station Drop & Pickup', 'Luggage Driven Ahead'],
  },
  {
    id: 'coastal-tuktuk-hire',
    category: 'Scenic Rail & Tuk-Tuk',
    eyebrow: 'Local Short-Hop • Galle & Ella',
    eyebrowTone: 'secondary',
    title: 'Bajaj Tuk-Tuk (Driver or Self-Drive)',
    description:
      'Hop between hidden southern coves, cafes, and Galle Fort ramparts with AAC license help.',
    priceLabel: '$28',
    priceUnit: '/ day',
    ctaLabel: 'Book Tuk-Tuk',
    image: '/images/transport/sri-lanka-tuktuk.jpg',
    imageAlt: 'Clean tropical green and yellow Sri Lankan tuk-tuk parked beside coastal palms',
    specs: ['AAC Permit Support', 'Full Insurance', 'Bluetooth Speaker & Rain Cover'],
  },
  {
    id: 'group-mini-coach',
    category: 'Private Vehicles',
    eyebrow: 'Group Family Coach',
    eyebrowTone: 'secondary',
    title: '14-Seater Rosa Mini Coach',
    description:
      'Spacious A/C coach with separate luggage boot and guide microphone for family retreats.',
    priceLabel: '$135',
    priceUnit: '/ day',
    ctaLabel: 'Book Coach',
    icon: 'airport_shuttle',
    iconTone: 'secondary',
    specs: ['14 Guests + Guide', 'Dedicated Luggage Boot', 'Fuel & Expressways'],
  },
  {
    id: 'domestic-seaplane-hop',
    category: 'Airport Transfers',
    eyebrow: 'Domestic Air Taxi',
    eyebrowTone: 'tertiary',
    title: 'Cinnamon Air / Seaplane Hop',
    description:
      '40-minute scenic floatplane transfers from CMB or Colombo to Kandy, Sigiriya, or Yala.',
    priceLabel: 'From $195',
    priceUnit: '/ seat',
    ctaLabel: 'Check Flights',
    icon: 'flight_takeoff',
    iconTone: 'tertiary',
    specs: ['23 kg Luggage Allowance', 'Lake & Runway Drops', 'Private Ground Link'],
  },
];

export interface TransferRouteEstimate {
  id: string;
  origin: string;
  destination: string;
  distanceKm: number;
  duration: string;
  highwayNote: string;
  sedanFare: number;
  vanFare: number;
}

export const AIRPORT_TRANSFER_ROUTES: TransferRouteEstimate[] = [
  {
    id: 'cmb-colombo',
    origin: 'CMB Airport (Katunayake)',
    destination: 'Colombo Fort / Galle Face',
    distanceKm: 34,
    duration: '45 mins',
    highwayNote: 'E03 Airport Expressway',
    sedanFare: 38,
    vanFare: 48,
  },
  {
    id: 'cmb-galle',
    origin: 'CMB Airport (Katunayake)',
    destination: 'Galle Fort & Unawatuna',
    distanceKm: 154,
    duration: '2h 15m',
    highwayNote: 'Southern Expressway (E01)',
    sedanFare: 88,
    vanFare: 112,
  },
  {
    id: 'cmb-kandy',
    origin: 'CMB Airport (Katunayake)',
    destination: 'Kandy Cultural Capital',
    distanceKm: 105,
    duration: '2h 50m',
    highwayNote: 'Central Expressway (E04)',
    sedanFare: 72,
    vanFare: 92,
  },
  {
    id: 'cmb-sigiriya',
    origin: 'CMB Airport (Katunayake)',
    destination: 'Sigiriya & Dambulla',
    distanceKm: 148,
    duration: '3h 30m',
    highwayNote: 'Central Expressway via Kurunegala',
    sedanFare: 84,
    vanFare: 108,
  },
  {
    id: 'cmb-ella',
    origin: 'CMB Airport (Katunayake)',
    destination: 'Ella Tea Highlands',
    distanceKm: 228,
    duration: '5h 30m',
    highwayNote: 'Scenic Hill-Country Ascent',
    sedanFare: 125,
    vanFare: 155,
  },
  {
    id: 'kandy-ella-luggage',
    origin: 'Kandy Station',
    destination: 'Ella Hotels (Luggage Transfer)',
    distanceKm: 138,
    duration: '4h 10m',
    highwayNote: 'Wait at Ella Station for Blue Train',
    sedanFare: 68,
    vanFare: 85,
  },
  {
    id: 'galle-yala',
    origin: 'Galle / Weligama',
    destination: 'Yala National Park Gate',
    distanceKm: 146,
    duration: '2h 30m',
    highwayNote: 'Southern Expressway Extension',
    sedanFare: 82,
    vanFare: 104,
  },
];

export const TRANSPORT_GUARANTEES = [
  {
    icon: 'local_gas_station',
    title: 'Fuel & Expressways Included',
    detail: 'All E01–E04 highway tolls, fuel, and parking fees are bundled in your upfront quote.',
  },
  {
    icon: 'verified_user',
    title: 'SLTDA-Verified Chauffeurs',
    detail: 'English-speaking, background-checked drivers rated 4.9★+ by international travelers.',
  },
  {
    icon: 'luggage',
    title: 'Train-Day Luggage Relay',
    detail: 'Ride the Kandy → Ella scenic train light while your driver carries bags to your hotel.',
  },
  {
    icon: 'flight_land',
    title: 'Live Flight Monitoring',
    detail: 'Free 90-minute arrival wait at CMB with 24/7 WhatsApp & emergency dispatch backup.',
  },
];

export type SafariActivityCategory =
  | 'All Adventures'
  | 'Wildlife Safaris'
  | 'Ocean & Reef'
  | 'Highlands & Waterfalls'
  | 'Culture & Workshops';

export interface SafariActivityItem {
  id: string;
  category: Exclude<SafariActivityCategory, 'All Adventures'>;
  meta: string;
  title: string;
  description: string;
  price: number;
  bestMonths: string;
  includes: string;
  image?: string;
  imageAlt?: string;
  icon?: string;
  iconTone?: 'tertiary' | 'secondary' | 'amber';
}

export const SAFARI_ACTIVITIES: SafariActivityItem[] = [
  {
    id: 'yala-leopard-safari',
    category: 'Wildlife Safaris',
    meta: 'Yala • 6 Hours',
    title: 'Yala Leopard Safari',
    description: 'Private 4x4 dawn tracking in Block 1.',
    price: 95,
    bestMonths: 'Feb – Jul (Dry Season)',
    includes: '4x4 Jeep • Tracker • Park Entry Permits',
    image: '/images/activities/yala-leopard-safari.jpg',
    imageAlt: 'Sri Lankan leopard resting on a sunlit granite boulder in Yala National Park',
  },
  {
    id: 'minneriya-elephant-safari',
    category: 'Wildlife Safaris',
    meta: 'Minneriya • 4 Hours',
    title: 'Minneriya Elephant Safari',
    description: 'Witness wild elephant herds by the reservoir.',
    price: 80,
    bestMonths: 'Jun – Oct (The Gathering)',
    includes: 'Private 4x4 • Naturalist • Bottled Water',
    image: '/images/activities/minneriya-elephant-safari.jpg',
    imageAlt: 'Wild Asian elephant herd beside Minneriya reservoir at sunset',
  },
  {
    id: 'mirissa-whale-watching',
    category: 'Ocean & Reef',
    meta: 'Mirissa • 4.5 Hours',
    title: 'Whale Watching',
    description: 'Eco-certified boat to spot blue whales & dolphins.',
    price: 65,
    bestMonths: 'Nov – Apr (Calm South Sea)',
    includes: 'WDC-Compliant Catamaran • Light Breakfast',
    image: '/images/activities/mirissa-whale-watching.jpg',
    imageAlt: 'Blue whale tail fluke splashing in deep turquoise ocean off Mirissa',
  },
  {
    id: 'udawalawe-safari',
    category: 'Wildlife Safaris',
    meta: 'Udawalawe • 4 Hours',
    title: 'Udawalawe Safari',
    description: 'Guaranteed elephant sightings & Transit Home visit.',
    price: 75,
    bestMonths: 'Year-Round',
    includes: 'Morning or Afternoon 4x4 • Park Tickets',
    icon: 'pets',
    iconTone: 'tertiary',
  },
  {
    id: 'highland-hiking',
    category: 'Highlands & Waterfalls',
    meta: 'Knuckles & Ella • Full Day',
    title: 'Highland Hiking',
    description: 'Guided cloud-forest & Ella Rock ridge treks.',
    price: 45,
    bestMonths: 'Jan – Sep',
    includes: 'Certified Trekker • Trail Picnic Lunch',
    icon: 'hiking',
    iconTone: 'tertiary',
  },
  {
    id: 'waterfall-adventures',
    category: 'Highlands & Waterfalls',
    meta: 'Diyaluma • Half Day',
    title: 'Waterfall Adventures',
    description: 'Upper Diyaluma infinity pools & canyon swims.',
    price: 50,
    bestMonths: 'Dec – Aug',
    includes: 'Local Guide • Safety Gear • Transfers',
    icon: 'waves',
    iconTone: 'amber',
  },
  {
    id: 'coral-reef-snorkeling',
    category: 'Ocean & Reef',
    meta: 'Pigeon Island • 3 Hours',
    title: 'Coral Reef Snorkeling',
    description: 'Swim with sea turtles & reef sharks in Trincomalee.',
    price: 40,
    bestMonths: 'May – Oct (East Coast)',
    includes: 'Boat Transfer • Snorkel Gear • Marine Permit',
    icon: 'scuba_diving',
    iconTone: 'secondary',
  },
  {
    id: 'cultural-experiences',
    category: 'Culture & Workshops',
    meta: 'Kandy & Galle • 3 Hours',
    title: 'Cultural Experiences',
    description: 'Village cooking classes, tea plucking & craft workshops.',
    price: 35,
    bestMonths: 'Year-Round',
    includes: 'Host Family Kitchen • Fresh Clay-Pot Lunch',
    icon: 'restaurant',
    iconTone: 'amber',
  },
];

export const SAFARI_SEASONAL_TIPS = [
  {
    season: 'Nov – Apr • South & West Monsoon Calm',
    badge: 'Winter / Spring Peak',
    highlights: 'Best for Mirissa Blue Whales, Yala Block 1 dry trails, and Diyaluma canyon pools.',
  },
  {
    season: 'May – Oct • East & Cultural Triangle Peak',
    badge: 'Summer Gathering',
    highlights: 'Peak Minneriya Elephant Gathering (150+ elephants) & calm Trincomalee Pigeon Island reefs.',
  },
  {
    season: 'Year-Round • Low-Impact Ethical Charter',
    badge: 'SLTDA Certified',
    highlights: 'All safaris follow strict jeep-spacing rules, park naturalists, and zero elephant-riding pledges.',
  },
];

export interface TripCartBookingItem {
  id: string;
  category: 'Hotel Stay' | 'Tour Guide' | 'Private Transport' | 'Safari & Activity';
  categoryTone: 'amber' | 'teal';
  dateMeta: string;
  title: string;
  subtitle: string;
  price: number;
  image: string;
  imageAlt: string;
  href: string;
}

export const INITIAL_TRIP_CART_ITEMS: TripCartBookingItem[] = [
  {
    id: 'cart-cape-weligama',
    category: 'Hotel Stay',
    categoryTone: 'amber',
    dateMeta: 'Jan 18 – Jan 21 (3 nights)',
    title: 'Cape Weligama Cliff Villas',
    subtitle: 'Ocean Cliff Villa • Daily Breakfast & Airport Pickup Included',
    price: 960,
    image: '/images/hotels/cape-weligama.jpg',
    imageAlt: 'Cape Weligama cliffside infinity pool villa in Sri Lanka',
    href: '/hotels',
  },
  {
    id: 'cart-rohan-perera',
    category: 'Tour Guide',
    categoryTone: 'teal',
    dateMeta: 'Jan 14 – Jan 21 (8 days)',
    title: 'Rohan Perera — Licensed Specialist',
    subtitle: 'Cultural Triangle & Highlands • English & German • $65 / day',
    price: 520,
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrA3hso4kVrEjZedapcXXgxp_V2cs67wpBlE59LWsLsDW_pLh50gTr_kaWztS4C9T3FHZ6MGC7tl16qdH-qGG4ZHEi3qpUxaVtBh1_88EwhVJFQZF5tCHE9lFw-ncxIbXAv2LA_n1ZN46KGcUoaajHn0CdErPdaHBihpqoGBftwGx53RPLVmhW4AQvzpT4sX-60cB0VAHtxvLJDmZcJQ0bHh2YgmtQXVdhasdQtlZpCiavnSJR2J',
    imageAlt: 'Rohan Perera, SLTDA-licensed Sri Lankan tour guide',
    href: '/tour-guides/rohan',
  },
  {
    id: 'cart-toyota-prado',
    category: 'Private Transport',
    categoryTone: 'amber',
    dateMeta: 'Jan 14 – Jan 26 (12 days)',
    title: 'Toyota Prado / Hybrid SUV + Chauffeur',
    subtitle: 'Fuel, Highway Tolls & CMB Airport Transfers Included • $65 / day',
    price: 780,
    image: '/images/transport/coastal-suv.jpg',
    imageAlt: 'Toyota Prado / Hybrid SUV along a Sri Lankan coastal highway',
    href: '/transport',
  },
  {
    id: 'cart-yala-safari',
    category: 'Safari & Activity',
    categoryTone: 'teal',
    dateMeta: 'Jan 22 • 5 Hours',
    title: 'Yala Block 1 Dawn Leopard Safari (2 Guests)',
    subtitle: 'Private 4x4 Jeep, Park Entry Tickets & Naturalist Tracker • $95 / guest',
    price: 190,
    image: '/images/activities/yala-leopard-safari.jpg',
    imageAlt: 'Yala Block 1 leopard resting on a granite rock at dawn',
    href: '/safari-activities',
  },
];

export interface FeaturedFestivalItem {
  id: string;
  dateMeta: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  etiquetteTip: string;
}

export interface CulturalEventItem {
  id: string;
  dateMeta: string;
  title: string;
  description: string;
  bestLocations: string;
  whatToExpect: string;
  etiquetteTip: string;
}

export const FEATURED_FESTIVALS: FeaturedFestivalItem[] = [
  {
    id: 'kandy-esala-perahera',
    dateMeta: 'July – August • Kandy',
    title: 'Kandy Esala Perahera',
    description:
      'Grand ten-night torchlit pageant with traditional Kandyan drummers, fire dancers, and ceremonial elephants.',
    image: '/images/festivals/kandy-esala-perahera.jpg',
    imageAlt: 'Kandyan drummers, fire dancers, and illuminated temple elephant during Esala Perahera',
    highlights: [
      'Ten nightly processions culminating on Nikini Poya night around Temple of the Sacred Tooth Relic',
      'Kumbal Perahera (nights 1–5) & grand Randoli Perahera (nights 6–10)',
      'Reserved balcony viewing seats available near Dalada Veediya',
    ],
    etiquetteTip: 'Dress modestly and book central Kandy hotels or viewing seats at least 60 days ahead.',
  },
  {
    id: 'vesak-lantern-festival',
    dateMeta: 'May Full Moon • Island-wide',
    title: 'Vesak Lantern Festival',
    description:
      'Streets and temples glow with hand-crafted bamboo lanterns and free community hospitality stalls (Dansal).',
    image: '/images/festivals/vesak-lantern-festival.jpg',
    imageAlt: 'Illuminated traditional Sri Lankan bamboo Vesak lanterns glowing at twilight',
    highlights: [
      'Giant illuminated bamboo lanterns (Vesak Koodu) & Pandol story displays across Colombo and Kandy',
      'Gangaramaya Temple & Beira Lake lantern islands lit throughout the full-moon week',
      'Warm Sri Lankan hospitality with free rice, ice cream, and herbal tea at community Dansal stalls',
    ],
    etiquetteTip: 'Carry small cash for temple offerings and wear light white attire when visiting shrines.',
  },
];

export const CULTURAL_EVENTS: CulturalEventItem[] = [
  {
    id: 'sinhala-tamil-new-year',
    dateMeta: 'April 13–14 • Nationwide',
    title: 'Sinhala & Tamil New Year',
    description: 'Traditional village games, sweetmeats, and auspicious family feasts.',
    bestLocations: 'Kandy, Galle Villages & Jaffna',
    whatToExpect:
      'Families light hearth fires at astrologically auspicious times, share plates of Kiribath (milk rice), Kavum, and Kokis, and gather for tug-of-war, pillow fighting, and traditional Raban drumming.',
    etiquetteTip: 'Intercity trains and shops close on Apr 13–14; arrange private transfers in advance.',
  },
  {
    id: 'poson-festival',
    dateMeta: 'June Full Moon • Mihintale',
    title: 'Poson Festival',
    description: 'Candlelit pilgrimages across Anuradhapura and Mihintale rock steps.',
    bestLocations: 'Mihintale Sacred Mountain & Anuradhapura Ancient City',
    whatToExpect:
      'White-clad pilgrims ascend 1,840 ancient stone steps to Mihintale summit at dusk while oil lamps illuminate Ruwanwelisaya and Sri Maha Bodhi across the Sacred City.',
    etiquetteTip: 'Wear shoulders-and-knees-covered white clothing and remove footwear at sacred terraces.',
  },
  {
    id: 'local-cultural-events',
    dateMeta: 'Seasonal • Jaffna & Galle',
    title: 'Local Cultural Events',
    description: 'Nallur Kovil Chariot Festival & Galle Literary Festival.',
    bestLocations: 'Nallur (Aug) • Galle Fort (Jan/Feb)',
    whatToExpect:
      'Experience 25 days of sacred brass-chariot processions and Nadaswaram music at Nallur Kandaswamy Kovil in August, or author salons and jazz nights along Galle Fort ramparts in January.',
    etiquetteTip: 'Men must remove shirts before entering Nallur Kovil’s inner sanctum courtyard.',
  },
];
