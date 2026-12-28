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
