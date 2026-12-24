import { TOUR_GUIDES } from '@/data/landingData';

export interface ItineraryBlock {
  id: string;
  dayBadge: string;
  badgeTone: 'primary' | 'tertiary' | 'secondary';
  title: string;
  distanceOrMode: string;
  isScenicTrain?: boolean;
  activities: string;
  stayAndTransport: string;
}

export interface TripCostLineItem {
  id: string;
  label: string;
  amount: number;
  optional?: boolean;
}

export const CLASSIC_ITINERARY_BLOCKS: ItineraryBlock[] = [
  {
    id: 'days-1-3',
    dayBadge: 'Days 1–3',
    badgeTone: 'primary',
    title: 'Sigiriya & Minneriya Cultural Triangle',
    distanceOrMode: '175 km • 3h 45m',
    activities:
      'Sigiriya Lion Rock sunrise climb, Dambulla Cave Temple & Minneriya Elephant Safari.',
    stayAndTransport: 'Water Garden Sigiriya (2 Nights) • Private SUV + Driver Nimal S.',
  },
  {
    id: 'days-4-5',
    dayBadge: 'Days 4–5',
    badgeTone: 'primary',
    title: 'Kandy Heritage & Botanical Gardens',
    distanceOrMode: '92 km • 2h 30m',
    activities:
      'Temple of the Sacred Tooth Relic, Peradeniya Royal Gardens & Kandyan Cultural Dance.',
    stayAndTransport: 'Kings Pavilion Kandy (2 Nights) • Spice Garden Stop en route',
  },
  {
    id: 'days-6-7',
    dayBadge: 'Days 6–7',
    badgeTone: 'tertiary',
    title: 'Ella Tea Highlands & Scenic Rail',
    distanceOrMode: 'Scenic Train • 6h',
    isScenicTrain: true,
    activities:
      "First-class observation train to Ella, Nine Arch Bridge, Little Adam's Peak & Tea Tasting.",
    stayAndTransport: '98 Acres Tea Sanctuary (2 Nights) • Luggage transferred by driver',
  },
  {
    id: 'days-8-10',
    dayBadge: 'Days 8–10',
    badgeTone: 'secondary',
    title: 'Yala Safari & Galle / Mirissa Coast',
    distanceOrMode: '245 km • 4h 30m',
    activities:
      'Yala dawn 4x4 leopard safari, Mirissa whale watching & Galle Dutch Fort sunset walk.',
    stayAndTransport: 'Cape Weligama Cliff Villas (3 Nights) • Southern Expressway to CMB',
  },
];

export const TRIP_COST_ITEMS: TripCostLineItem[] = [
  { id: 'hotels', label: 'Hotels (9 nights)', amount: 1440 },
  { id: 'transport', label: 'Private SUV + Driver (10d)', amount: 650 },
  { id: 'guide', label: 'Tour Guide (Rohan, 10d)', amount: 650, optional: true },
  { id: 'safaris', label: 'Safaris & Tickets', amount: 320 },
];

export const COLLABORATING_GUIDE = {
  name: TOUR_GUIDES[0].name,
  firstName: 'Rohan',
  rating: TOUR_GUIDES[0].rating,
  languages: TOUR_GUIDES[0].languages,
  avatar: TOUR_GUIDES[0].image,
  quote:
    '"I\'ve reserved the scenic Kandy–Ella train seats for Day 6 and scheduled your Yala jeep for 5:30 AM."',
};
