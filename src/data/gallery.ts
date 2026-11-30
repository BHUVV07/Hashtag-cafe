export type GalleryCategory =
  | "All"
  | "Food"
  | "Mysore Cafe"
  | "Tumkur Cafe"
  | "Conference Hall";

export const GALLERY_FILTERS: GalleryCategory[] = [
  "All",
  "Food",
  "Mysore Cafe",
  "Tumkur Cafe",
  "Conference Hall",
];

export interface GalleryImage {
  id: string;
  src: string;
  category: Exclude<GalleryCategory, "All">;
  alt: string;
  caption?: string;
}

const FOOD_FILENAMES = [
  "WhatsApp Image 2026-11-29 at 14.13.17.jpeg",
  "WhatsApp Image 2026-11-29 at 14.13.17 (1).jpeg",
  "WhatsApp Image 2026-11-29 at 14.13.18.jpeg",
  "WhatsApp Image 2026-11-29 at 14.13.18 (1).jpeg",
  "WhatsApp Image 2026-11-29 at 14.13.19.jpeg",
  "WhatsApp Image 2026-11-29 at 14.13.21.jpeg",
  "WhatsApp Image 2026-11-29 at 14.13.22.jpeg",
  "WhatsApp Image 2026-11-29 at 14.13.22 (1).jpeg",
  "WhatsApp Image 2026-11-29 at 14.13.22 (2).jpeg",
  "WhatsApp Image 2026-11-29 at 14.13.23.jpeg",
  "WhatsApp Image 2026-11-29 at 14.13.23 (1).jpeg",
  "WhatsApp Image 2026-11-29 at 14.13.24.jpeg",
  "WhatsApp Image 2026-11-29 at 14.13.25.jpeg",
  "WhatsApp Image 2026-11-29 at 14.13.25 (1).jpeg",
  "WhatsApp Image 2026-11-29 at 14.13.28.jpeg",
  "WhatsApp Image 2026-11-29 at 14.13.29.jpeg",
  "WhatsApp Image 2026-11-29 at 14.13.29 (1).jpeg",
  "WhatsApp Image 2026-11-29 at 14.13.30.jpeg",
  "WhatsApp Image 2026-11-29 at 14.13.31.jpeg",
  "WhatsApp Image 2026-11-29 at 14.13.32.jpeg",
  "WhatsApp Image 2026-11-29 at 14.13.32 (1).jpeg",
  "WhatsApp Image 2026-11-29 at 14.13.33.jpeg",
  "WhatsApp Image 2026-11-29 at 14.13.38.jpeg",
] as const;

const MYSORE_CAFE_FILENAMES = [
  "WhatsApp Image 2026-11-29 at 14.13.26.jpeg",
  "WhatsApp Image 2026-11-29 at 14.13.27.jpeg",
  "WhatsApp Image 2026-11-29 at 14.13.35.jpeg",
  "WhatsApp Image 2026-11-29 at 14.13.37.jpeg",
  "WhatsApp Image 2026-11-29 at 14.13.37 (1).jpeg",
  "WhatsApp Image 2026-11-29 at 14.13.37 (2).jpeg",
  "WhatsApp Image 2026-11-30 at 12.50.28.jpeg",
  "WhatsApp Image 2026-11-30 at 12.50.28 (1).jpeg",
  "WhatsApp Image 2026-11-30 at 12.50.29.jpeg",
  "WhatsApp Image 2026-11-30 at 12.50.29 (1).jpeg",
  "WhatsApp Image 2026-11-30 at 12.50.31.jpeg",
  "WhatsApp Image 2026-11-30 at 12.50.31 (1).jpeg",
  "WhatsApp Image 2026-11-30 at 12.50.32.jpeg",
  "WhatsApp Image 2026-11-30 at 12.50.32 (1).jpeg",
] as const;

const TUMKUR_CAFE_FILENAMES = [
  "WhatsApp Image 2026-11-30 at 12.25.44 (1).jpeg",
  "WhatsApp Image 2026-11-30 at 14.02.46.jpeg",
  "WhatsApp Image 2026-11-30 at 14.02.47.jpeg",
  "WhatsApp Image 2026-11-30 at 14.02.47 (1).jpeg",
  "WhatsApp Image 2026-11-30 at 14.02.47 (2).jpeg",
  "WhatsApp Image 2026-11-30 at 14.02.47 (3).jpeg",
  "WhatsApp Image 2026-11-30 at 14.02.47 (4).jpeg",
  "WhatsApp Image 2026-11-30 at 14.02.47 (5).jpeg",
  "WhatsApp Image 2026-11-30 at 14.02.47 (6).jpeg",
  "WhatsApp Image 2026-11-30 at 14.02.47 (7).jpeg",
  "WhatsApp Image 2026-11-30 at 14.02.47 (8).jpeg",
  "WhatsApp Image 2026-11-30 at 14.02.47 (9).jpeg",
  "WhatsApp Image 2026-11-30 at 14.02.47 (10).jpeg",
  "WhatsApp Image 2026-11-30 at 14.02.47 (11).jpeg",
  "WhatsApp Image 2026-11-30 at 14.02.47 (12).jpeg",
  "WhatsApp Image 2026-11-30 at 14.02.47 (13).jpeg",
  "WhatsApp Image 2026-11-30 at 14.02.47 (14).jpeg",
  "WhatsApp Image 2026-11-30 at 14.02.47 (15).jpeg",
  "WhatsApp Image 2026-11-30 at 14.02.47 (16).jpeg",
  "WhatsApp Image 2026-11-30 at 14.02.47 (17).jpeg",
] as const;

const CONFERENCE_HALL_FILENAMES = [
  "conference-hall.jpg",
  "WhatsApp Image 2026-11-30 at 12.25.44.jpeg",
  "WhatsApp Image 2026-11-30 at 12.50.35.jpeg",
  "WhatsApp Image 2026-11-30 at 12.50.36.jpeg",
  "WhatsApp Image 2026-11-30 at 12.50.37.jpeg",
  "WhatsApp Image 2026-11-30 at 12.50.37 (1).jpeg",
  "WhatsApp Image 2026-11-30 at 12.50.38.jpeg",
  "WhatsApp Image 2026-11-30 at 12.50.39.jpeg",
  "WhatsApp Image 2026-11-30 at 14.06.46.jpeg",
] as const;

export const FOOD_GALLERY_IMAGES: GalleryImage[] = FOOD_FILENAMES.map(
  (filename, index) => ({
    id: `food-${index + 1}`,
    src: `/images/food/${encodeURIComponent(filename)}`,
    category: "Food",
    alt: `HAS#TAG CAFE freshly prepared dish — photo ${index + 1}`,
    caption: "Fresh from the HAS#TAG kitchen",
  })
);

export const MYSORE_CAFE_GALLERY_IMAGES: GalleryImage[] =
  MYSORE_CAFE_FILENAMES.map((filename, index) => ({
    id: `mysore-cafe-${index + 1}`,
    src: `/images/mysore-cafe/${encodeURIComponent(filename)}`,
    category: "Mysore Cafe",
    alt: `HERITAGE HAS#TAG CAFE Mysuru — ambience & dining moment ${index + 1}`,
    caption: "HERITAGE HAS#TAG CAFE · Mysuru",
  }));

export const TUMKUR_CAFE_GALLERY_IMAGES: GalleryImage[] =
  TUMKUR_CAFE_FILENAMES.map((filename, index) => ({
    id: `tumkur-cafe-${index + 1}`,
    src: `/images/tumkur-cafe/${encodeURIComponent(filename)}`,
    category: "Tumkur Cafe",
    alt: `HAS#TAG CAFE Tumakuru — ambience & dining moment ${index + 1}`,
    caption: "HAS#TAG CAFE · Tumakuru",
  }));

export const CONFERENCE_HALL_GALLERY_IMAGES: GalleryImage[] =
  CONFERENCE_HALL_FILENAMES.map((filename, index) => ({
    id: `conference-hall-${index + 1}`,
    src: `/images/conference/${encodeURIComponent(filename)}`,
    category: "Conference Hall",
    alt: `HAS#TAG Conference & Meeting Hall — space & event setup ${index + 1}`,
    caption: "HAS#TAG Conference / Meeting Hall · Tumakuru",
  }));

/**
 * Unified gallery collection combining Mysore Cafe, Food, Tumkur Cafe, and Conference Hall.
 */
export const GALLERY_IMAGES: GalleryImage[] = [
  ...MYSORE_CAFE_GALLERY_IMAGES,
  ...FOOD_GALLERY_IMAGES,
  ...TUMKUR_CAFE_GALLERY_IMAGES,
  ...CONFERENCE_HALL_GALLERY_IMAGES,
];

/**
 * Interleaves Mysore Cafe, Conference Hall, Tumkur Cafe (when uploaded), and Food photographs
 * into two balanced horizontal marquee tracks for the homepage gallery preview.
 */
export function getHomepageMarqueeTracks(): {
  topTrack: GalleryImage[];
  bottomTrack: GalleryImage[];
} {
  const cafePool = [
    ...MYSORE_CAFE_GALLERY_IMAGES,
    ...CONFERENCE_HALL_GALLERY_IMAGES,
    ...TUMKUR_CAFE_GALLERY_IMAGES,
  ];
  const foodPool = [...FOOD_GALLERY_IMAGES];

  const mixed: GalleryImage[] = [];
  const maxLen = Math.max(cafePool.length, foodPool.length);

  for (let i = 0; i < maxLen; i++) {
    if (i < cafePool.length) mixed.push(cafePool[i]);
    if (i * 2 < foodPool.length) mixed.push(foodPool[i * 2]);
    if (i * 2 + 1 < foodPool.length) mixed.push(foodPool[i * 2 + 1]);
  }

  // Ensure any remaining food items are included if cafePool was shorter
  const includedIds = new Set(mixed.map((img) => img.id));
  for (const img of foodPool) {
    if (!includedIds.has(img.id)) mixed.push(img);
  }

  const topTrack = mixed.filter((_, idx) => idx % 2 === 0);
  const bottomTrack = mixed.filter((_, idx) => idx % 2 === 1);

  return { topTrack, bottomTrack };
}
