export type SpaceType = "cafe" | "conference";

export interface SpaceLocation {
  id: "tumakuru" | "mysuru" | "conference-hall";
  cityLabel: string;
  businessName: string;
  shortName: string;
  spaceType: SpaceType;
  address: string;
  phone?: string;
  phoneDisplay?: string;
  whatsappNumber?: string;
  hours: string;
  instagramHandle?: string;
  instagramUrl?: string;
  instagramQrPath?: string;
  googleMapsUrl?: string;
  googlePlaceId?: string;
  photoPath?: string;
  photoAlt: string;
  isPlaceholderPhoto?: boolean;
  isConfigurablePlaceholder?: {
    address?: boolean;
    phone?: boolean;
    hours?: boolean;
    maps?: boolean;
  };
  ctaLabel: string;
  ctaTarget: "reserve-table" | "reserve-hall";
  highlights: string[];
}

export const LOCATIONS: SpaceLocation[] = [
  {
    id: "tumakuru",
    cityLabel: "TUMAKURU",
    businessName: "HAS#TAG CAFE",
    shortName: "Tumakuru",
    spaceType: "cafe",
    address: "3rd Cross, opposite Tumkur University, Ashok Nagar, Tumakuru 572102",
    phone: "+918861664006",
    phoneDisplay: "+91 8861664006",
    whatsappNumber: "918861664006",
    hours: "10 AM–10 PM; Tuesday 12 PM–10 PM",
    instagramHandle: "hashtag_cafe95",
    instagramUrl: "https://www.instagram.com/hashtag_cafe95/",
    instagramQrPath: "/images/locations/qr-tumakuru.webp",
    googlePlaceId: "ChIJxTea4HItsDsR0P54cRE5E8A",
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=HAS%23TAG%20CAFE%20Tumakuru&query_place_id=ChIJxTea4HItsDsR0P54cRE5E8A",
    photoPath: "/images/locations/tumakuru-cafe.webp",
    photoAlt: "HAS#TAG CAFE Tumakuru illuminated storefront exterior at night",
    ctaLabel: "Enquire for a table",
    ctaTarget: "reserve-table",
    highlights: ["Main Branch", "Coffee & Full Kitchen", "Celebrations & Hangouts"],
  },
  {
    id: "mysuru",
    cityLabel: "MYSURU",
    businessName: "HERITAGE HAS#TAG CAFE",
    shortName: "Mysuru",
    spaceType: "cafe",
    address:
      "1063 Alak, Siddappa Square, Vanivilasa Road, Lakshmipuram, Mysuru 570004",
    phone: "+917204453728",
    phoneDisplay: "+91 7204453728",
    whatsappNumber: "917204453728",
    hours:
      "11 AM–10:30 PM; Saturday 11:30 AM–11:30 PM; Sunday 11 AM–11 PM",
    instagramHandle: "heritage.hashtagcafe",
    instagramUrl: "https://www.instagram.com/heritage.hashtagcafe/",
    instagramQrPath: "/images/locations/qr-mysuru.webp",
    googlePlaceId: "ChIJBQzWAwBxrzsRYzaoNF4MJbY",
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Heritage%20HAS%23TAG%20CAFE%20Mysuru&query_place_id=ChIJBQzWAwBxrzsRYzaoNF4MJbY",
    photoPath: "/images/locations/mysuru-hero.webp",
    photoAlt: "HERITAGE HAS#TAG CAFE Mysuru illuminated heritage facade at night",
    ctaLabel: "Enquire for a table",
    ctaTarget: "reserve-table",
    highlights: [
      "Heritage Bungalow Setting",
      "Continental · Chinese · Desserts",
      "Family & Evening Gatherings",
    ],
  },
  {
    id: "conference-hall",
    cityLabel: "PRIVATE SPACE · GATHERINGS",
    businessName: "HAS#TAG CONFERENCE / MEETING HALL",
    shortName: "Conference / Meeting Hall",
    spaceType: "conference",
    address: "3rd Cross, opposite Tumkur University, Ashok Nagar, Tumakuru 572102",
    phone: "+918861664006",
    phoneDisplay: "+91 8861664006",
    whatsappNumber: "918861664006",
    hours: "10 AM–10 PM; Tuesday 12 PM–10 PM",
    googlePlaceId: "ChIJxTea4HItsDsR0P54cRE5E8A",
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=HAS%23TAG%20CAFE%20Tumakuru&query_place_id=ChIJxTea4HItsDsR0P54cRE5E8A",
    photoPath: "/images/conference/conference-hall.webp",
    photoAlt:
      "HAS#TAG Conference and Meeting Hall interior with wooden tables and teal seating",
    isPlaceholderPhoto: false,
    ctaLabel: "Enquire for a hall booking",
    ctaTarget: "reserve-hall",
    highlights: [
      "Corporate Meetings & Workshops",
      "Private Celebrations & Events",
      "Cafe Catering Support",
    ],
  },
];

export const CAFE_LOCATIONS = LOCATIONS.filter((loc) => loc.spaceType === "cafe");
export const CONFERENCE_LOCATION = LOCATIONS.find(
  (loc) => loc.id === "conference-hall"
)!;
