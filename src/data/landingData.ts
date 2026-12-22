export const BRAND_LOGO_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrBB5kGSBI0dQJMDGj9tbnt1BfCKC3dPUAfRr54_2bJ4_hEoDx2zrNLgREylBaFH3KOotxvWVcauU8ACJjPZnEHZa83JucNP-ylr_P0BlQqzJrRxylVAXtuOd_7aTgca95J3d-UJsKgOhY9O5L4u3TwxJSXLgQC4GGkGweeOhIlZdpDomRQDEbohj1onKtLW_YaFa7s5dpL3s_6MTQAvtU9vDEGzNFdUkDDSnh7mNs4Hd1XRNpS62_sR0rf-';

export const HERO_IMAGE_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrAS-T2yyVRYx0uCRPWz_AsSyhvXOle_2RhEvVq0eyraAc-hdqka7spugS6UiD_Bc9CpHZtdZ9VadK8qthr5AAVCOU_g_88XhqPkFY-pNq5LfdmcY_YszY-Cv98oXLyciese-U1cYp8QZB7GVBpxBB_kA4T9s8FjGnxA0iaic7Vc8ZRIlmkuVYHDjayJaamp7XDgYAQhte_zi97Jq0NVcRseufBgWZfeHpgMLvkf221X1bjWoKHMocoQTg';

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
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAPeTL-vPtlkFFlxROd_P3KaKLWRmOyuclTxez4ISc3_5JHud5G-rwLO797msY_Xh6F6Zy6pg8DlQ4iGVEYrkGNbKPVXVgC1YeomKqoSWYO2n_sB7EBAlS-6KReoBbU7cMCiFXxNScVKIEfxDr7mppZ_gvQ0NlpSgylo0U8lmCc5MdyeACGnRl_MEIePZI8fROs3ysp9Tzd7DekECmEMNptFg3_-OfRgIs9VNoI75UJlwRgcQ',
    imageAlt: 'Nine Arch Bridge in Ella surrounded by tea plantations',
  },
  {
    id: 'sigiriya',
    regionLabel: 'Matale • Cultural Triangle',
    name: 'Sigiriya',
    description:
      '5th-century UNESCO sky citadel, royal water gardens, and Pidurangala sunrise.',
    bestSeason: 'Best: Jan – Sep',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDOue0nLJsefICdlCOSvKL1-szohVC1h5qRrFMTxUCixGfBjn9cba9qEHegmfJlSrc6tJROtR0R9-HkiBaH_fOO2yUozRr5M9b90_h-VXuWTMoLfpIX6J6QKLKkNMNZxDu19r8sK-zS0iMzq9xdA8ExhfZAFpqIlIgBiQd4obf9cRESp-HrmeXwlpCEdtCAyjPbPTxCfQaiP3xqg8tDIZlynlWhyebRVdSAW349gLGaT7le1Lh5e0X4',
    imageAlt: 'Sigiriya Lion Rock ancient fortress above emerald jungle',
  },
  {
    id: 'galle',
    regionLabel: 'Southern Province • Coast',
    name: 'Galle',
    description:
      '17th-century Dutch Fort ramparts, boutique galleries, and oceanfront cafés.',
    bestSeason: 'Best: Nov – Apr',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCS6hT_2_etmf35GMN9qmpIHrlhzzMMykIH25-lifqteQOhGNS6DUtjvwXvQBTRxu3H5Ph34RHFAl6UlsipXCY_J7E86hyRlQ_ZbRtjVP0viI2oqKFRwAaBj8VxUGvLRLgoQzNSCxb7ciC5RjjwVV4BJOznt6tJs5N5v7MdgIm2Mn1fKj1e153QXHVscO-Ufe6k9z8xIa-o3019Nj4w2Y9zXYPhHu070ToJYXzXiP1SlwXfvg',
    imageAlt: 'Galle Dutch Fort lighthouse and ramparts at sunset',
  },
  {
    id: 'mirissa',
    regionLabel: 'Matara • South Coast',
    name: 'Mirissa',
    description:
      'Coconut Tree Hill, turquoise surf coves, and blue whale watching cruises.',
    bestSeason: 'Best: Nov – Apr',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAgbsQN1JAFwzU0OTcAkHmPzlg_OURVp1Csssy8VIHysksqEmWWod2h7FiFf5xW11SRxxC0UOCZ_qbfbRNocIURcqIorBehhz0qi0ZZvdx63lg6zJjfqd1nP_KGY-FVffs3QBOMo-0apooXGG9wp3Fp6tSIcBMS5epStD3EAG4Bp74QA0v64vC0zkG5Q3zPOWJxeSnDQ6jG0ON52BKsTfBD-Jzs9bZSOy_3pHYHp6eJsW92FnLvRg',
    imageAlt: 'Mirissa Coconut Tree Hill and turquoise bay',
  },
];

export const PLANNER_DESTINATIONS = [
  'Sigiriya',
  'Kandy',
  'Ella',
  'Yala',
  'Galle',
  'Mirissa',
  'Trincomalee',
] as const;

export interface TourGuideItem {
  id: string;
  name: string;
  specialty: string;
  specialtyTone: 'secondary' | 'tertiary';
  rating: string;
  tripsCount: number;
  languages: string;
  experience: string;
  availability: string;
  ratePerDay: number;
  image: string;
  imageAlt: string;
}

export const TOUR_GUIDES: TourGuideItem[] = [
  {
    id: 'rohan',
    name: 'Rohan Perera',
    specialty: 'Cultural Triangle & Highlands',
    specialtyTone: 'secondary',
    rating: '4.96',
    tripsCount: 142,
    languages: 'English, German',
    experience: '11 Years',
    availability: 'Available Jan – Mar',
    ratePerDay: 65,
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrA3hso4kVrEjZedapcXXgxp_V2cs67wpBlE59LWsLsDW_pLh50gTr_kaWztS4C9T3FHZ6MGC7tl16qdH-qGG4ZHEi3qpUxaVtBh1_88EwhVJFQZF5tCHE9lFw-ncxIbXAv2LA_n1ZN46KGcUoaajHn0CdErPdaHBihpqoGBftwGx53RPLVmhW4AQvzpT4sX-60cB0VAHtxvLJDmZcJQ0bHh2YgmtQXVdhasdQtlZpCiavnSJR2J',
    imageAlt: 'Rohan Perera, Sri Lankan Tour Guide',
  },
  {
    id: 'amaya',
    name: 'Amaya Wickramasinghe',
    specialty: 'Heritage, Tea & Gastronomy',
    specialtyTone: 'secondary',
    rating: '4.98',
    tripsCount: 98,
    languages: 'English, French',
    experience: '8 Years',
    availability: 'Available Now',
    ratePerDay: 70,
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBcX5d1k30zxh37fhswWm8TnQZn1Jc4hhoXirTdhhMR1FPcGJfMtuV7jodJ4u7Yk8Qj-gcVSFF4EqiHknAYr-rzvWJm0DJLEu-unGySQNP2ubtx4zKOUnND4npX1kX9Cw_IK0s1WrB0KmnQ8laAm1nWjGXhMS8PQMOXzdEF7wBddBmmMk2mI172Z2UcFZuk3i5Kj1Zyjvzlg3EP4pY0BISqiRjxs03uaMG8IWWkeFmZJHk4uF-K',
    imageAlt: 'Amaya Wickramasinghe, Sri Lankan Tour Guide',
  },
  {
    id: 'kasun',
    name: 'Kasun Jayawardena',
    specialty: 'Wildlife Safari & Photography',
    specialtyTone: 'tertiary',
    rating: '4.94',
    tripsCount: 185,
    languages: 'English, Japanese',
    experience: '14 Years',
    availability: 'Available Feb – Apr',
    ratePerDay: 80,
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBl9HOSwH6YsxaP6oPSJbZh0OEfoDpG1KiQFK9reA0wVpTAfZujIt881cY6QYm8r1hFYR-RycPraVXMs4L4FKyoK0md8Oo49b1gwfT1zUp_froorTP5LOROco7_0rIyt2ktCKRIzFM5_2zMIobM1cnRdYy3d_aojAr9va5wb4wjCC4G11FuOODvmBv_5vIeV-mIZoZdoIGq6p4mE9dAvwy8YzeuFGFMlgZw8bNT4An-AEpBWgxo',
    imageAlt: 'Kasun Jayawardena, Wildlife Safari Specialist',
  },
];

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
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBqbC5u5aqtcvUl5b-HE5XDfAxQNmR33sF_HyHy0aHnjxLcpGnflcoX2WT8IS20npK64j8X4-HqEPTgF6E9IbtdKOvEmFbKgibe17XPofrlWY2_TvZHwVNqCEfmnDydjZdxQ_CGdO9HK3RECWl6EDKNyoWRDGjM_qqHhPFLvQhM1QUTm24us14qbvXJHQdUm4LxCe4UUNOUyFBEVfQ-y7qfprrm6KkfsYCdswHa7HeNJphdTWNV0uMPJoT3WmFW',
    imageAlt: 'Clifftop infinity pool resort in Weligama',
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
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAxte-aFinfwoP2PAlEpg-Rlyd-EzdB-ERd3PkngVV26VHKIH_jywMtdLAqgO84mzCjG8Dk_o4Sf51NqCvAe8MF_LFXNiEH7pcXYDRPjrtX4MUz6SLChFLd7vbQtlPfJOjtUCW2kSgzJBMjLo26YJ4gi4wQOthW4fOvgsL4khhRPEklg_k5CF1rvEUfU4f8gcyEo1vM3CbVUJqVH1tFRfuwn6TTHDFErefEsTzafSS1BjJje6SbOnXJSE_8xO5p',
    imageAlt: 'Boutique eco-lodge terrace overlooking Ella tea hills',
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
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBlj24llUm7M36d_8g7n-cBL3vgX5Z7V7hFFHJ0aTRax8DPjs3NPBCAt0RCIQmvVaFmpMHGF0Tw3l8j1Yx2gXc_ztQ8GayuqdQUW6LxAmauZvOeC5ccy5ZU4Z_64ss98jd-1Y46msfwSeEbixfSl5hdxsZyVIKdZYgdpVFkYxo51V0tpHgly08jXeLPEqTN2_MYXl_BR4ZgP6-ybI-5xAvNAv_XWA92ySPf1wGpJfHrOqYUcZyfdzy5ZmVfkTRO4g',
    imageAlt: 'Restored colonial courtyard hotel in Galle Fort',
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
