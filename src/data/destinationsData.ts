export type DestinationCategory = 'highlands' | 'heritage' | 'coast' | 'wildlife';

export interface DestinationExperience {
  timeOrTag: string;
  title: string;
  description: string;
}

export interface DestinationGuideRecommendation {
  name: string;
  firstName: string;
  credential: string;
  rating: string;
  tripsCount: number;
  ratePerDay: number;
  quote: string;
  avatar: string;
}

export interface ExploreDestinationItem {
  id: string;
  shortName: string;
  title: string;
  detailHeadline: string;
  eyebrow: string;
  badge: string;
  badgeTone?: 'default' | 'tertiary';
  categories: DestinationCategory[];
  searchKeywords: string;
  regionMeta: string;
  distanceLabel: string;
  rating: string;
  description: string;
  detailSummary: string;
  bestSeason: string;
  recommendedStay: string;
  recommendedDuration: string;
  guideCtaLabel: string;
  ctaLabel: string;
  ctaHref: string;
  staysCountLabel: string;
  image: string;
  imageAlt: string;
  galleryImages: Array<{ src: string; alt: string }>;
  experiences: DestinationExperience[];
  recommendedGuide: DestinationGuideRecommendation;
}

export const DESTINATION_FILTER_CHIPS: Array<{
  id: 'all' | DestinationCategory;
  label: string;
}> = [
  { id: 'all', label: 'All Regions' },
  { id: 'highlands', label: 'Hill Country' },
  { id: 'heritage', label: 'Cultural Triangle' },
  { id: 'coast', label: 'Beaches & Coast' },
  { id: 'wildlife', label: 'Wildlife' },
];

const GUIDE_ROHAN: Omit<DestinationGuideRecommendation, 'quote'> = {
  name: 'Rohan Perera',
  firstName: 'Rohan',
  credential: 'Archaeology Graduate',
  rating: '4.96',
  tripsCount: 142,
  ratePerDay: 65,
  avatar:
    'https://lh3.googleusercontent.com/aida/ALJJyrA3hso4kVrEjZedapcXXgxp_V2cs67wpBlE59LWsLsDW_pLh50gTr_kaWztS4C9T3FHZ6MGC7tl16qdH-qGG4ZHEi3qpUxaVtBh1_88EwhVJFQZF5tCHE9lFw-ncxIbXAv2LA_n1ZN46KGcUoaajHn0CdErPdaHBihpqoGBftwGx53RPLVmhW4AQvzpT4sX-60cB0VAHtxvLJDmZcJQ0bHh2YgmtQXVdhasdQtlZpCiavnSJR2J',
};

const GUIDE_AMAYA: Omit<DestinationGuideRecommendation, 'quote'> = {
  name: 'Amaya Wickramasinghe',
  firstName: 'Amaya',
  credential: 'Heritage & Tea Specialist',
  rating: '4.98',
  tripsCount: 98,
  ratePerDay: 70,
  avatar:
    'https://lh3.googleusercontent.com/aida/ALJJyrBcX5d1k30zxh37fhswWm8TnQZn1Jc4hhoXirTdhhMR1FPcGJfMtuV7jodJ4u7Yk8Qj-gcVSFF4EqiHknAYr-rzvWJm0DJLEu-unGySQNP2ubtx4zKOUnND4npX1kX9Cw_IK0s1WrB0KmnQ8laAm1nWjGXhMS8PQMOXzdEF7wBddBmmMk2mI172Z2UcFZuk3i5Kj1Zyjvzlg3EP4pY0BISqiRjxs03uaMG8IWWkeFmZJHk4uF-K',
};

const GUIDE_KASUN: Omit<DestinationGuideRecommendation, 'quote'> = {
  name: 'Kasun Jayawardena',
  firstName: 'Kasun',
  credential: 'Wildlife & Coast Naturalist',
  rating: '4.94',
  tripsCount: 185,
  ratePerDay: 80,
  avatar:
    'https://lh3.googleusercontent.com/aida/ALJJyrBl9HOSwH6YsxaP6oPSJbZh0OEfoDpG1KiQFK9reA0wVpTAfZujIt881cY6QYm8r1hFYR-RycPraVXMs4L4FKyoK0md8Oo49b1gwfT1zUp_froorTP5LOROco7_0rIyt2ktCKRIzFM5_2zMIobM1cnRdYy3d_aojAr9va5wb4wjCC4G11FuOODvmBv_5vIeV-mIZoZdoIGq6p4mE9dAvwy8YzeuFGFMlgZw8bNT4An-AEpBWgxo',
};

const IMG_ELLA = '/images/destinations/ella.jpg';
const IMG_SIGIRIYA = '/images/destinations/sigiriya.jpg';
const IMG_GALLE = '/images/destinations/galle.jpg';
const IMG_MIRISSA = '/images/destinations/mirissa.jpg';
const IMG_KANDY = '/images/destinations/kandy.jpg';
const IMG_NUWARA = '/images/destinations/nuwara-eliya.jpg';
const IMG_YALA = '/images/destinations/yala.jpg';
const IMG_TRINCO = '/images/destinations/trincomalee.jpg';

export const EXPLORE_DESTINATIONS: ExploreDestinationItem[] = [
  {
    id: 'sigiriya',
    shortName: 'Sigiriya',
    title: 'Sigiriya Lion Rock',
    detailHeadline: 'Sigiriya Lion Rock & Pidurangala',
    eyebrow: 'Matale District • Cultural Triangle • UNESCO World Heritage',
    badge: 'UNESCO Heritage',
    categories: ['heritage'],
    searchKeywords: 'sigiriya matale cultural triangle unesco lion rock minneriya pidurangala',
    regionMeta: 'Matale • 175 km from CMB',
    distanceLabel: '169 km from Colombo (3.5 hrs)',
    rating: '4.9 ★',
    description:
      '5th-century sky citadel, royal frescoes, mirror wall, and nearby Minneriya elephant gathering.',
    detailSummary:
      'Climb the 5th-century sky citadel rising 200 meters above lush jungle canopy, featuring royal water gardens, ancient frescoes, and panoramic sunrise views from neighboring Pidurangala Rock.',
    bestSeason: 'Best: Jan – Sep',
    recommendedStay: '2 Nights',
    recommendedDuration: 'Recommended: 2 Days',
    guideCtaLabel: 'Book a Cultural Guide',
    ctaLabel: 'Explore Details',
    ctaHref: '/explore-destinations/sigiriya',
    staysCountLabel: '24 Stays',
    image: IMG_SIGIRIYA,
    imageAlt: 'Sigiriya Lion Rock Fortress',
    galleryImages: [
      { src: IMG_SIGIRIYA, alt: 'Sigiriya Lion Rock rising above emerald jungle at golden hour' },
      { src: IMG_YALA, alt: 'Wild elephants and wildlife safari near Minneriya National Park' },
      { src: IMG_KANDY, alt: 'Sacred heritage architecture in the Cultural Triangle' },
    ],
    experiences: [
      {
        timeOrTag: '06:30 AM • 2.5 Hours',
        title: 'Lion Rock Summit Climb',
        description:
          'Beat the midday heat by entering at dawn through the symmetrical royal water gardens.',
      },
      {
        timeOrTag: '02:00 PM • 4 Hours',
        title: 'Minneriya Elephant Gathering',
        description:
          'Just 35 minutes away—spot wild herds of 100+ Asian elephants by the ancient tank.',
      },
      {
        timeOrTag: '05:15 AM • Sunrise Hike',
        title: 'Pidurangala Rock Viewpoint',
        description:
          'Panoramic 360° sunrise view looking directly across at Sigiriya Lion Rock.',
      },
      {
        timeOrTag: '09:30 AM • Heritage',
        title: 'Dambulla Cave Temple',
        description:
          'Five ancient rock-cut sanctuaries housing 150+ gilded Buddha statues and murals.',
      },
    ],
    recommendedGuide: {
      ...GUIDE_ROHAN,
      quote:
        '"I time our Sigiriya climb for 06:30 AM before tour buses arrive, then pair the afternoon with Minneriya National Park."',
    },
  },
  {
    id: 'ella',
    shortName: 'Ella',
    title: 'Ella & Nine Arch Bridge',
    detailHeadline: 'Ella Highlands & Nine Arch Bridge',
    eyebrow: 'Badulla District • Hill Country • Scenic Rail Route',
    badge: 'Hill Country',
    categories: ['highlands'],
    searchKeywords: 'ella badulla hill country nine arch bridge little adams peak ravana falls',
    regionMeta: 'Badulla District • 205 km from CMB',
    distanceLabel: '205 km from Colombo (5.2 hrs)',
    rating: '4.9 ★',
    description:
      "Misty tea estates, Little Adam's Peak sunrise hikes, Ravana Falls, and the famous Kandy–Ella blue train.",
    detailSummary:
      'Wake up above cloud-draped tea valleys, walk across the colonial stone Nine Arch Bridge as the blue highland train passes, and hike ridge trails overlooking the southern plains.',
    bestSeason: 'Best: Dec – Apr',
    recommendedStay: '2–3 Nights',
    recommendedDuration: 'Recommended: 3 Days',
    guideCtaLabel: 'Book a Highland Guide',
    ctaLabel: 'Explore Details',
    ctaHref: '/explore-destinations/ella',
    staysCountLabel: '18 Stays',
    image: IMG_ELLA,
    imageAlt: 'Nine Arch Bridge in Ella',
    galleryImages: [
      { src: IMG_ELLA, alt: 'Blue train crossing Nine Arch Bridge in Ella' },
      { src: IMG_NUWARA, alt: 'Lush green tea hills surrounding Ella valley' },
      { src: IMG_KANDY, alt: 'Scenic mountain highland views along the rail route' },
    ],
    experiences: [
      {
        timeOrTag: '09:15 AM • Iconic Landmark',
        title: 'Nine Arch Bridge & Train Spot',
        description:
          'Walk through mossy forest trails to watch the morning blue train cross the nine stone arches.',
      },
      {
        timeOrTag: '05:45 AM • 2 Hours',
        title: "Little Adam's Peak Sunrise",
        description:
          'Easy ridge-line hike through tea terraces with sweeping views toward Ella Rock.',
      },
      {
        timeOrTag: '11:30 AM • Tea & Rail',
        title: 'Halpewatte Tea Factory Tour',
        description:
          'Learn orthodox Ceylon black and white tea processing with panoramic tasting terraces.',
      },
      {
        timeOrTag: '03:00 PM • Waterfall',
        title: 'Ravana Falls & Ella Rock Trail',
        description:
          'Cool off at cascading granite pools and explore hidden valley viewpoints.',
      },
    ],
    recommendedGuide: {
      ...GUIDE_AMAYA,
      quote:
        '"Reserve first-class observation seats from Nanu Oya to Ella, then stay on the ridge trail past Nine Arch Bridge for sunset tea."',
    },
  },
  {
    id: 'galle',
    shortName: 'Galle',
    title: 'Galle Dutch Fort',
    detailHeadline: 'Galle Dutch Fort & Southern Ramparts',
    eyebrow: 'Southern Province • Indian Ocean • UNESCO Living Fort',
    badge: 'Coast & Heritage',
    categories: ['coast', 'heritage'],
    searchKeywords: 'galle fort southern coast lighthouse dutch heritage',
    regionMeta: 'Southern Coast • 126 km from CMB',
    distanceLabel: '126 km from Colombo (2 hrs)',
    rating: '4.8 ★',
    description:
      '17th-century fortified town with cobblestone lanes, boutique villas, and Indian Ocean sunset ramparts.',
    detailSummary:
      'Stroll along 17th-century coral-stone bastions overlooking crashing turquoise swells, browse independent spice and gem ateliers, and dine inside restored colonial courtyard mansions.',
    bestSeason: 'Best: Nov – Apr',
    recommendedStay: '2 Nights',
    recommendedDuration: 'Recommended: 2 Days',
    guideCtaLabel: 'Book a Heritage Guide',
    ctaLabel: 'Explore Details',
    ctaHref: '/explore-destinations/galle',
    staysCountLabel: '36 Stays',
    image: IMG_GALLE,
    imageAlt: 'Galle Dutch Fort Lighthouse',
    galleryImages: [
      { src: IMG_GALLE, alt: 'Galle Fort lighthouse and palm-fringed ramparts' },
      { src: IMG_MIRISSA, alt: 'Turquoise south coast bays near Galle' },
      { src: IMG_KANDY, alt: 'Historic architecture and tropical courtyards' },
    ],
    experiences: [
      {
        timeOrTag: '05:15 PM • Sunset Walk',
        title: 'Flag Rock & Utrecht Bastion',
        description:
          'Join locals along the western coral ramparts as sunset paints the lighthouse and harbor.',
      },
      {
        timeOrTag: '09:30 AM • 2.5 Hours',
        title: 'Pedlar Street & Maritime Walk',
        description:
          'Explore Dutch Reformed Church, Maritime Museum, and artisanal Ceylon cinnamon shops.',
      },
      {
        timeOrTag: '02:00 PM • Coast',
        title: 'Unawatuna & Jungle Beach Cove',
        description:
          'Short tuk-tuk ride to calm reef-protected waters ideal for afternoon snorkeling.',
      },
      {
        timeOrTag: '07:00 PM • Gastronomy',
        title: 'Fort Courtyard Seafood Tasting',
        description:
          'Savor lagoon crab, Jaffna curry plates, and tropical sorbets in candlelit heritage halls.',
      },
    ],
    recommendedGuide: {
      ...GUIDE_AMAYA,
      quote:
        '"Start at the Clock Tower at 08:30 AM while cobblestone lanes are quiet, and finish on Flag Rock Bastion right before sunset."',
    },
  },
  {
    id: 'mirissa',
    shortName: 'Mirissa',
    title: 'Mirissa & Weligama',
    detailHeadline: 'Mirissa Bay & Weligama Surf Coast',
    eyebrow: 'Matara District • South Coast • Marine Sanctuary',
    badge: 'South Coast',
    categories: ['coast', 'wildlife'],
    searchKeywords: 'mirissa weligama beach whales south coast surf coconut tree hill',
    regionMeta: 'Matara • 152 km from CMB',
    distanceLabel: '152 km from Colombo (2.5 hrs)',
    rating: '4.9 ★',
    description:
      'Coconut Tree Hill, beginner-friendly surf breaks, and seasonal blue whale & spinner dolphin tours.',
    detailSummary:
      'Set sail at sunrise along the continental shelf in search of blue whales, catch gentle rolling waves in Weligama Bay, and unwind beneath palm-lined sunset headlands.',
    bestSeason: 'Best: Nov – Apr',
    recommendedStay: '2–3 Nights',
    recommendedDuration: 'Recommended: 3 Days',
    guideCtaLabel: 'Book a Marine Guide',
    ctaLabel: 'Explore Details',
    ctaHref: '/explore-destinations/mirissa',
    staysCountLabel: '28 Stays',
    image: IMG_MIRISSA,
    imageAlt: 'Mirissa Coconut Tree Hill',
    galleryImages: [
      { src: IMG_MIRISSA, alt: 'Mirissa Coconut Tree Hill overlooking turquoise waters' },
      { src: IMG_GALLE, alt: 'Scenic south coast shoreline near Weligama' },
      { src: IMG_TRINCO, alt: 'Calm tropical cove waters ideal for snorkeling' },
    ],
    experiences: [
      {
        timeOrTag: '06:30 AM • 4 Hours',
        title: 'Ethical Blue Whale Safari',
        description:
          'Licensed marine-biologist boat excursion tracking blue whales and pods of spinner dolphins.',
      },
      {
        timeOrTag: '09:00 AM • Surf Lesson',
        title: 'Weligama Sandy Reef Break',
        description:
          'Consistent warm-water beach break perfect for first-time surfers and longboarders.',
      },
      {
        timeOrTag: '05:30 PM • Viewpoint',
        title: 'Coconut Tree Hill & Parrot Rock',
        description:
          'Iconic red-cliff palm grove with panoramic twilight views across Mirissa Bay.',
      },
      {
        timeOrTag: '04:00 PM • Snorkel',
        title: 'Polhena Green Turtle Reef',
        description:
          'Swim beside wild sea turtles grazing in shallow seagrass beds just offshore.',
      },
    ],
    recommendedGuide: {
      ...GUIDE_KASUN,
      quote:
        '"Between December and April, calm morning seas give us the highest sightings of blue whales within 45 minutes of Mirissa Harbor."',
    },
  },
  {
    id: 'kandy',
    shortName: 'Kandy',
    title: 'Kandy',
    detailHeadline: 'Kandy Royal Capital & Temple of the Tooth',
    eyebrow: 'Central Province • Cultural Capital • UNESCO World Heritage',
    badge: 'Cultural Capital',
    categories: ['heritage', 'highlands'],
    searchKeywords: 'kandy temple tooth lake peradeniya esala perahera',
    regionMeta: 'Central Province • 116 km from CMB',
    distanceLabel: '116 km from Colombo (3 hrs)',
    rating: '4.8 ★',
    description:
      'Sacred Temple of the Tooth Relic, Peradeniya Royal Botanical Gardens, and the Esala Perahera pageant.',
    detailSummary:
      'Discover the last royal stronghold of Sri Lanka nestled around Kandy Lake, home to the revered Temple of the Sacred Tooth Relic, lush botanical avenues, and traditional Kandyan drumming.',
    bestSeason: 'Year-round',
    recommendedStay: '1–2 Nights',
    recommendedDuration: 'Recommended: 2 Days',
    guideCtaLabel: 'Book a Cultural Guide',
    ctaLabel: 'Explore Details',
    ctaHref: '/explore-destinations/kandy',
    staysCountLabel: '42 Stays',
    image: IMG_KANDY,
    imageAlt: 'Kandy Lake and Temple of the Tooth',
    galleryImages: [
      { src: IMG_KANDY, alt: 'Temple of the Sacred Tooth Relic reflecting on Kandy Lake' },
      { src: IMG_ELLA, alt: 'Highland train departing Kandy toward tea country' },
      { src: IMG_SIGIRIYA, alt: 'Ancient Cultural Triangle temples north of Kandy' },
    ],
    experiences: [
      {
        timeOrTag: '06:00 PM • Evening Puja',
        title: 'Sri Dalada Maligawa Ceremony',
        description:
          'Witness traditional ceremonial drumming and lotus offerings at the Temple of the Tooth.',
      },
      {
        timeOrTag: '09:00 AM • 2.5 Hours',
        title: 'Peradeniya Botanical Gardens',
        description:
          '147-acre riverside sanctuary featuring giant bamboo groves, orchid houses, and royal palms.',
      },
      {
        timeOrTag: '04:30 PM • Culture',
        title: 'Kandyan Dance & Fire Walk',
        description:
          'Evening heritage performance showcasing Ves dancers and vibrant temple percussion.',
      },
      {
        timeOrTag: '11:00 AM • Scenic View',
        title: 'Udawattakele & Bahirawakanda',
        description:
          'Forest sanctuary trails leading to panoramic views over Kandy Lake and the Knuckles range.',
      },
    ],
    recommendedGuide: {
      ...GUIDE_ROHAN,
      quote:
        '"Attending the 06:00 PM Thevava drumming ceremony at Sri Dalada Maligawa brings centuries of Kandyan living heritage to life."',
    },
  },
  {
    id: 'nuwara-eliya',
    shortName: 'Nuwara Eliya',
    title: 'Nuwara Eliya',
    detailHeadline: 'Nuwara Eliya Tea Highlands & Horton Plains',
    eyebrow: 'Central Highlands • 1,868m Elevation • Ceylon Tea Country',
    badge: 'Tea Country',
    categories: ['highlands'],
    searchKeywords: 'nuwara eliya tea highlands horton plains worlds end gregory lake',
    regionMeta: '1,868m Elevation • 168 km from CMB',
    distanceLabel: '168 km from Colombo (4.5 hrs)',
    rating: '4.8 ★',
    description:
      "Crisp mountain air, single-origin Ceylon tea factory tastings, Gregory Lake, and World's End trek.",
    detailSummary:
      'Breathe crisp mist-cooled mountain air at 1,868 meters above sea level, tour historic high-grown tea estates, and hike across cloud-forest grasslands to the sheer drop of World’s End.',
    bestSeason: 'Best: Jan – May',
    recommendedStay: '1–2 Nights',
    recommendedDuration: 'Recommended: 2 Days',
    guideCtaLabel: 'Book a Highland Guide',
    ctaLabel: 'Explore Details',
    ctaHref: '/explore-destinations/nuwara-eliya',
    staysCountLabel: '19 Stays',
    image: IMG_NUWARA,
    imageAlt: 'Nuwara Eliya Tea Plantations',
    galleryImages: [
      { src: IMG_NUWARA, alt: 'Emerald manicured tea plantations in Nuwara Eliya' },
      { src: IMG_ELLA, alt: 'Highland railway winding through misty hills' },
      { src: IMG_KANDY, alt: 'Hill country lakes and heritage bungalows' },
    ],
    experiences: [
      {
        timeOrTag: '06:00 AM • 4 Hours',
        title: "Horton Plains & World's End",
        description:
          'Walk 9.5 km through misty montane grasslands before morning clouds roll over the 880m cliff.',
      },
      {
        timeOrTag: '11:00 AM • Estate Visit',
        title: 'Pedro & Damro Tea Tasting',
        description:
          'Walk with tea pluckers and sample delicate Silver Tips and high-grown Orange Pekoe.',
      },
      {
        timeOrTag: '03:30 PM • Lakefront',
        title: 'Gregory Lake & Victoria Park',
        description:
          'Rowing boats, manicured flower gardens, and colonial post-office architecture.',
      },
      {
        timeOrTag: '01:00 PM • Waterfall',
        title: 'Lover’s Leap & Ambewela Farm',
        description:
          'Scenic country lanes passing cascading highland falls and green highland pastures.',
      },
    ],
    recommendedGuide: {
      ...GUIDE_AMAYA,
      quote:
        '"Enter Horton Plains by 06:15 AM so you reach World’s End under crystal-clear blue skies with views all the way to the southern coast."',
    },
  },
  {
    id: 'yala',
    shortName: 'Yala',
    title: 'Yala National Park',
    detailHeadline: 'Yala National Park & Leopard Sanctuary',
    eyebrow: 'Hambantota • Southeast Dry Zone • Flagship Wildlife Reserve',
    badge: 'Wildlife Safari',
    badgeTone: 'tertiary',
    categories: ['wildlife'],
    searchKeywords: 'yala national park leopard safari hambantota sloth bear',
    regionMeta: 'Hambantota • 290 km from CMB',
    distanceLabel: '290 km from Colombo (4.5 hrs)',
    rating: '4.9 ★',
    description:
      "Sri Lanka's flagship wildlife reserve famed for wild leopards, sloth bears, and coastal lagoons.",
    detailSummary:
      'Set out before dawn in a custom 4x4 safari jeep across monsoon scrublands, rocky outcrops, and coastal lagoons teeming with Sri Lankan leopards, elephants, sloth bears, and painted storks.',
    bestSeason: 'Best: Feb – Jul',
    recommendedStay: '2 Nights',
    recommendedDuration: 'Recommended: 2 Days',
    guideCtaLabel: 'Book a Safari Naturalist',
    ctaLabel: 'Explore Details',
    ctaHref: '/explore-destinations/yala',
    staysCountLabel: '16 Camps',
    image: IMG_YALA,
    imageAlt: 'Wild leopard in Yala National Park',
    galleryImages: [
      { src: IMG_YALA, alt: 'Sri Lankan leopard resting on granite outcrop in Yala' },
      { src: IMG_MIRISSA, alt: 'Coastal dunes bordering Yala National Park' },
      { src: IMG_TRINCO, alt: 'Lagoons and coastal wetlands of the dry zone' },
    ],
    experiences: [
      {
        timeOrTag: '05:45 AM • 4.5 Hours',
        title: 'Block 1 & 5 Leopard Tracking',
        description:
          'Dawn game drive through quiet quieter corridors led by a veteran wildlife tracker.',
      },
      {
        timeOrTag: '03:00 PM • 3.5 Hours',
        title: 'Golden Hour Coastal Lagoon Drive',
        description:
          'Spot wild elephants bathing, crocodiles, and flocks of flamingos along Patanangala beach.',
      },
      {
        timeOrTag: '08:30 AM • Birdlife',
        title: 'Bundala Wetland Bird Safari',
        description:
          'UNESCO biosphere reserve hosting 197 migratory and resident waterbird species.',
      },
      {
        timeOrTag: '07:30 PM • Camp Dining',
        title: 'Tented Bush Dinner Under Stars',
        description:
          'Lantern-lit Sri Lankan rice and curry feast outside your luxury eco-camp.',
      },
    ],
    recommendedGuide: {
      ...GUIDE_KASUN,
      quote:
        '"Pairing Block 5’s quiet riverine forest with a golden-hour Block 1 drive doubles your chance of relaxed, uncrowded leopard sightings."',
    },
  },
  {
    id: 'trincomalee',
    shortName: 'Trincomalee',
    title: 'Trincomalee',
    detailHeadline: 'Trincomalee, Nilaveli & Pigeon Island',
    eyebrow: 'Eastern Province • East Coast • May–Oct Sun Belt',
    badge: 'East Coast',
    categories: ['coast', 'wildlife'],
    searchKeywords: 'trincomalee nilaveli pigeon island east coast snorkeling koneswaram',
    regionMeta: 'Eastern Province • 265 km from CMB',
    distanceLabel: '265 km from Colombo (5.5 hrs)',
    rating: '4.8 ★',
    description:
      'Calm summer turquoise bays at Nilaveli, Pigeon Island coral snorkeling, and Koneswaram cliff temple.',
    detailSummary:
      'Follow the sunshine east between May and October for glassy turquoise bays at Nilaveli and Uppuveli, vibrant reef snorkeling around Pigeon Island, and cliffside shrines overlooking Swami Rock.',
    bestSeason: 'Best: May – Oct',
    recommendedStay: '2–3 Nights',
    recommendedDuration: 'Recommended: 3 Days',
    guideCtaLabel: 'Book an East Coast Guide',
    ctaLabel: 'Explore Details',
    ctaHref: '/explore-destinations/trincomalee',
    staysCountLabel: '14 Resorts',
    image: IMG_TRINCO,
    imageAlt: 'Nilaveli Beach in Trincomalee',
    galleryImages: [
      { src: IMG_TRINCO, alt: 'Calm turquoise shoreline at Nilaveli Beach, Trincomalee' },
      { src: IMG_SIGIRIYA, alt: 'Cultural Triangle stopover en route to Trincomalee' },
      { src: IMG_MIRISSA, alt: 'Coral reefs and tropical marine life' },
    ],
    experiences: [
      {
        timeOrTag: '08:30 AM • 3 Hours',
        title: 'Pigeon Island Marine Park',
        description:
          'Boat transfer to snorkel alongside blacktip reef sharks, hawksbill turtles, and live coral.',
      },
      {
        timeOrTag: '05:00 PM • Cliff Temple',
        title: 'Koneswaram & Swami Rock',
        description:
          'Historic Hindu temple perched dramatically above the natural deep-water harbor.',
      },
      {
        timeOrTag: '06:30 AM • Ocean',
        title: 'East Coast Whale & Dolphin Cruise',
        description:
          'Summer sightings of blue and sperm whales off Trincomalee canyon.',
      },
      {
        timeOrTag: '04:00 PM • Beachfront',
        title: 'Nilaveli & Uppuveli Sunset Swim',
        description:
          'Miles of powdery pale sand and calm, flat water ideal for families.',
      },
    ],
    recommendedGuide: {
      ...GUIDE_KASUN,
      quote:
        '"From May to September, Trincomalee’s water visibility is crystal clear—take the 08:30 AM boat to Pigeon Island before afternoon breezes."',
    },
  },
];

export function getDestinationBySlug(slug: string): ExploreDestinationItem | undefined {
  return EXPLORE_DESTINATIONS.find((item) => item.id === slug);
}
