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
  width: number;
  height: number;
  category: Exclude<GalleryCategory, "All">;
  alt: string;
  caption?: string;
}

interface GalleryAssetMeta {
  file: string;
  width: number;
  height: number;
}

const FOOD_ASSETS: GalleryAssetMeta[] = [
  { file: "food-01.webp", width: 960, height: 1280 },
  { file: "food-02.webp", width: 960, height: 1280 },
  { file: "food-03.webp", width: 960, height: 1280 },
  { file: "food-04.webp", width: 960, height: 1280 },
  { file: "food-05.webp", width: 780, height: 1040 },
  { file: "food-06.webp", width: 780, height: 1040 },
  { file: "food-07.webp", width: 780, height: 1040 },
  { file: "food-08.webp", width: 780, height: 1040 },
  { file: "food-09.webp", width: 1050, height: 1400 },
  { file: "food-10.webp", width: 1050, height: 1400 },
  { file: "food-11.webp", width: 780, height: 1040 },
  { file: "food-12.webp", width: 780, height: 1040 },
  { file: "food-13.webp", width: 780, height: 1040 },
  { file: "food-14.webp", width: 780, height: 1040 },
  { file: "food-15.webp", width: 960, height: 1280 },
  { file: "food-16.webp", width: 960, height: 1280 },
  { file: "food-17.webp", width: 960, height: 1280 },
  { file: "food-18.webp", width: 1280, height: 960 },
  { file: "food-19.webp", width: 720, height: 1280 },
  { file: "food-20.webp", width: 1080, height: 1350 },
  { file: "food-21.webp", width: 720, height: 1280 },
  { file: "food-22.webp", width: 694, height: 1040 },
  { file: "food-23.webp", width: 1400, height: 1050 }
];

const MYSORE_CAFE_ASSETS: GalleryAssetMeta[] = [
  { file: "mysore-01.webp", width: 788, height: 1400 },
  { file: "mysore-02.webp", width: 788, height: 1400 },
  { file: "mysore-03.webp", width: 960, height: 1280 },
  { file: "mysore-04.webp", width: 1400, height: 1050 },
  { file: "mysore-05.webp", width: 1280, height: 960 },
  { file: "mysore-06.webp", width: 1400, height: 1050 },
  { file: "mysore-07.webp", width: 1400, height: 1166 },
  { file: "mysore-08.webp", width: 1400, height: 1050 },
  { file: "mysore-09.webp", width: 1050, height: 1400 },
  { file: "mysore-10.webp", width: 1400, height: 1050 },
  { file: "mysore-11.webp", width: 1050, height: 1400 },
  { file: "mysore-12.webp", width: 1050, height: 1400 },
  { file: "mysore-13.webp", width: 1400, height: 1050 },
  { file: "mysore-14.webp", width: 1280, height: 960 }
];

const TUMKUR_CAFE_ASSETS: GalleryAssetMeta[] = [
  { file: "tumkur-01.webp", width: 1400, height: 906 },
  { file: "tumkur-02.webp", width: 1206, height: 1052 },
  { file: "tumkur-03.webp", width: 1206, height: 791 },
  { file: "tumkur-04.webp", width: 1027, height: 1280 },
  { file: "tumkur-05.webp", width: 1206, height: 1203 },
  { file: "tumkur-06.webp", width: 1206, height: 1204 },
  { file: "tumkur-07.webp", width: 1199, height: 1280 },
  { file: "tumkur-08.webp", width: 1206, height: 673 },
  { file: "tumkur-09.webp", width: 1206, height: 1200 },
  { file: "tumkur-10.webp", width: 821, height: 1280 },
  { file: "tumkur-11.webp", width: 1206, height: 1193 },
  { file: "tumkur-12.webp", width: 1206, height: 812 },
  { file: "tumkur-13.webp", width: 1206, height: 1190 },
  { file: "tumkur-14.webp", width: 1206, height: 1201 },
  { file: "tumkur-15.webp", width: 1206, height: 1207 },
  { file: "tumkur-16.webp", width: 1206, height: 1198 },
  { file: "tumkur-17.webp", width: 1206, height: 812 },
  { file: "tumkur-18.webp", width: 1206, height: 1198 },
  { file: "tumkur-19.webp", width: 1206, height: 687 },
  { file: "tumkur-20.webp", width: 1020, height: 1280 }
];

const CONFERENCE_HALL_ASSETS: GalleryAssetMeta[] = [
  { file: "conference-hall.webp", width: 1024, height: 771 },
  { file: "conference-02.webp", width: 1400, height: 906 },
  { file: "conference-03.webp", width: 1166, height: 1400 },
  { file: "conference-04.webp", width: 1166, height: 1400 },
  { file: "conference-05.webp", width: 1050, height: 1400 },
  { file: "conference-06.webp", width: 1400, height: 1400 },
  { file: "conference-07.webp", width: 1400, height: 1050 },
  { file: "conference-08.webp", width: 1400, height: 1050 },
  { file: "conference-09.webp", width: 1206, height: 1211 }
];

export const FOOD_GALLERY_IMAGES: GalleryImage[] = FOOD_ASSETS.map(
  (asset, index) => ({
    id: `food-${index + 1}`,
    src: `/images/food/${asset.file}`,
    width: asset.width,
    height: asset.height,
    category: "Food",
    alt: `HAS#TAG CAFE freshly prepared dish — photo ${index + 1}`,
    caption: "Fresh from the HAS#TAG kitchen",
  })
);

export const MYSORE_CAFE_GALLERY_IMAGES: GalleryImage[] =
  MYSORE_CAFE_ASSETS.map((asset, index) => ({
    id: `mysore-cafe-${index + 1}`,
    src: `/images/mysore-cafe/${asset.file}`,
    width: asset.width,
    height: asset.height,
    category: "Mysore Cafe",
    alt: `HERITAGE HAS#TAG CAFE Mysuru — ambience & dining moment ${index + 1}`,
    caption: "HERITAGE HAS#TAG CAFE · Mysuru",
  }));

export const TUMKUR_CAFE_GALLERY_IMAGES: GalleryImage[] =
  TUMKUR_CAFE_ASSETS.map((asset, index) => ({
    id: `tumkur-cafe-${index + 1}`,
    src: `/images/tumkur-cafe/${asset.file}`,
    width: asset.width,
    height: asset.height,
    category: "Tumkur Cafe",
    alt: `HAS#TAG CAFE Tumakuru — ambience & dining moment ${index + 1}`,
    caption: "HAS#TAG CAFE · Tumakuru",
  }));

export const CONFERENCE_HALL_GALLERY_IMAGES: GalleryImage[] =
  CONFERENCE_HALL_ASSETS.map((asset, index) => ({
    id: `conference-hall-${index + 1}`,
    src: `/images/conference/${asset.file}`,
    width: asset.width,
    height: asset.height,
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
 * Interleaves Mysore Cafe, Conference Hall, Tumkur Cafe, and Food photographs
 * into two balanced horizontal marquee tracks (10 curated highlights each)
 * for the homepage gallery preview while preventing excessive image downloads.
 */
export function getHomepageMarqueeTracks(): {
  topTrack: GalleryImage[];
  bottomTrack: GalleryImage[];
} {
  const cafePool = [
    ...MYSORE_CAFE_GALLERY_IMAGES.slice(0, 4),
    ...CONFERENCE_HALL_GALLERY_IMAGES.slice(0, 3),
    ...TUMKUR_CAFE_GALLERY_IMAGES.slice(0, 3),
  ];
  const foodPool = FOOD_GALLERY_IMAGES.slice(0, 10);

  const mixed: GalleryImage[] = [];
  const maxLen = Math.max(cafePool.length, foodPool.length);

  for (let i = 0; i < maxLen; i++) {
    if (i < cafePool.length) mixed.push(cafePool[i]);
    if (i < foodPool.length) mixed.push(foodPool[i]);
  }

  const topTrack = mixed.filter((_, idx) => idx % 2 === 0);
  const bottomTrack = mixed.filter((_, idx) => idx % 2 === 1);

  return { topTrack, bottomTrack };
}
