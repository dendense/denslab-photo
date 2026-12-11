/**
 * Albums and photographs.
 *
 * The sample photos come from Lorem Picsum (free Unsplash photos, served by
 * id). To use your own work, put files in /public/photos and give a photo a
 * `src` like "/photos/coast-01.jpg" instead of an `id`; keep `w` and `h` as the
 * file's pixel size so the layout reserves the right space.
 */
export type Photo = {
  /** Lorem Picsum id (sample photos) */
  id?: number
  /** your own file in /public, e.g. "/photos/coast-01.jpg" */
  src?: string
  w: number
  h: number
  alt: string
}

export type Album = {
  slug: string
  title: string
  year: number
  location: string
  summary: string
  /** shown in the home carousel */
  featured?: boolean
  /** index of the photo used as cover */
  cover?: number
  /** render the whole album in black and white */
  mono?: boolean
  /** "portrait": every photo is upright, hang them as cover + facing pages */
  layout?: "mixed" | "portrait"
  photos: Photo[]
}

export const albums: Album[] = [
  {
    slug: "casual-with-zie",
    title: "Casual with Zie",
    year: 2026,
    location: "Shibuya, Tokyo",
    summary:
      "A casual spring editorial with Zie for DENMAGS Vol. 07: a station bench, a clear umbrella, and the city seen from below.",
    featured: true,
    layout: "portrait",
    photos: [
      { src: "/photos/casual-with-zie/zie-01.jpg", w: 1800, h: 2400, alt: "Cover: Zie leaning on a post, headphones round her neck, looking up" },
      { src: "/photos/casual-with-zie/zie-02.jpg", w: 1800, h: 2400, alt: "Zie sitting on orange station seats under the Shibuya sign" },
      { src: "/photos/casual-with-zie/zie-03.jpg", w: 1800, h: 2400, alt: "Three frames of Zie with a clear umbrella in front of station signs" },
      { src: "/photos/casual-with-zie/zie-04.jpg", w: 1800, h: 2400, alt: "Zie smiling on an orange bench on the platform" },
      { src: "/photos/casual-with-zie/zie-05.jpg", w: 1800, h: 2400, alt: "Zie holding a drink against tall buildings, shot from below" },
    ],
  },
  {
    slug: "quiet-coast",
    title: "Quiet Coast",
    year: 2026,
    location: "Gunungkidul, Yogyakarta",
    summary:
      "Six mornings on the southern coast, before the fishermen and after the tide. A study of how little a horizon needs.",
    featured: true,
    photos: [
      { id: 16, w: 2500, h: 1667, alt: "Rocks on a shoreline under a pale sky" },
      { id: 338, w: 2000, h: 1333, alt: "A figure in a hood looking out to sea" },
      { id: 1019, w: 5000, h: 3333, alt: "Storm clouds over a dark sea" },
      { id: 473, w: 5000, h: 3333, alt: "A man standing at the water's edge in fog" },
      { id: 914, w: 5000, h: 3338, alt: "Low sun on rippled water" },
      { id: 1044, w: 4032, h: 2268, alt: "Waves breaking against a rocky coast" },
    ],
  },
  {
    slug: "highland-notes",
    title: "Highland Notes",
    year: 2025,
    location: "Dieng Plateau, Central Java",
    summary:
      "Field notes from altitude: cold air, long shadows and the patience of mountains that do not care if you are watching.",
    featured: true,
    cover: 1,
    photos: [
      { id: 29, w: 4000, h: 2670, alt: "Snow-covered mountain ridges" },
      { id: 1015, w: 5000, h: 3333, alt: "A river winding through a deep valley" },
      { id: 1018, w: 3914, h: 2935, alt: "Green cliffs dropping into mist" },
      { id: 902, w: 3300, h: 2200, alt: "Sunrise over a sea of clouds" },
      { id: 450, w: 4288, h: 2848, alt: "A still mountain lake" },
      { id: 984, w: 4000, h: 2248, alt: "Rolling green hills under heavy cloud" },
      { id: 866, w: 4704, h: 3136, alt: "A lone peak at dusk" },
    ],
  },
  {
    slug: "faces-in-passing",
    title: "Faces in Passing",
    year: 2025,
    location: "Jakarta · Bandung · Yogyakarta",
    summary:
      "Portraits made in a minute or less, with strangers who said yes. Natural light only, no retouching beyond the grade.",
    featured: true,
    cover: 1,
    photos: [
      { id: 64, w: 4326, h: 2884, alt: "A woman in sunglasses, backlit" },
      { id: 65, w: 4912, h: 3264, alt: "A woman with long hair in golden light" },
      { id: 91, w: 3504, h: 2336, alt: "A person holding a camera to their chest" },
      { id: 660, w: 2508, h: 1672, alt: "A woman holding a sparkler" },
      { id: 996, w: 4272, h: 2848, alt: "A hooded figure against a bright sky" },
      { id: 838, w: 5000, h: 3333, alt: "A mother holding her child on a street" },
    ],
  },
  {
    slug: "concrete-light",
    title: "Concrete Light",
    year: 2024,
    location: "Various cities",
    summary:
      "Architecture in black and white. Facades, alleys and stairwells reduced to the shapes light makes on them.",
    featured: true,
    mono: true,
    cover: 1,
    photos: [
      { id: 49, w: 1280, h: 792, alt: "White houses stacked on a hillside" },
      { id: 1047, w: 3264, h: 2448, alt: "A narrow alley between brick buildings" },
      { id: 57, w: 2448, h: 3264, alt: "A city street seen from the middle of the road" },
      { id: 299, w: 5000, h: 3288, alt: "Tall buildings framing a street" },
      { id: 238, w: 2560, h: 1440, alt: "A city skyline" },
      { id: 946, w: 5000, h: 3572, alt: "An old facade with a green door" },
      { id: 84, w: 1280, h: 848, alt: "A suspension bridge at night" },
    ],
  },
  {
    slug: "forest-hours",
    title: "Forest Hours",
    year: 2024,
    location: "Kaliurang, Merapi slopes",
    summary: "Walking the same trail at different hours, until the trees started to look back.",
    featured: true,
    cover: 2,
    photos: [
      { id: 10, w: 2500, h: 1667, alt: "A forest above a valley" },
      { id: 11, w: 2500, h: 1667, alt: "Trees reflected in still water" },
      { id: 17, w: 2500, h: 1667, alt: "A path running through tall grass into the woods" },
      { id: 28, w: 4928, h: 3264, alt: "Dense green forest" },
      { id: 568, w: 2509, h: 1673, alt: "Rows of thin tree trunks" },
      { id: 1039, w: 5000, h: 3337, alt: "A waterfall in a green gorge" },
    ],
  },
  {
    slug: "small-things",
    title: "Small Things",
    year: 2023,
    location: "Studio, Bandung",
    summary: "A still life series on a single table by one window. Fruit, flowers, cups, and an old camera.",
    cover: 1,
    photos: [
      { id: 431, w: 5000, h: 3334, alt: "A cup of coffee on a table" },
      { id: 429, w: 4128, h: 2322, alt: "Raspberries in a white cup" },
      { id: 674, w: 3888, h: 2592, alt: "Hands holding dark grapes" },
      { id: 1080, w: 5000, h: 3335, alt: "Strawberries" },
      { id: 152, w: 3888, h: 2592, alt: "Purple flowers" },
      { id: 250, w: 4928, h: 3264, alt: "An old camera" },
    ],
  },
  {
    slug: "after-dark",
    title: "After Dark",
    year: 2023,
    location: "Bromo · Karimunjawa",
    summary: "Long exposures and late walks: the hours when the camera sees more than the eye.",
    photos: [
      { id: 974, w: 5000, h: 2589, alt: "The Milky Way over a dark horizon" },
      { id: 943, w: 3000, h: 2002, alt: "Deer in a golden haze" },
      { id: 883, w: 3000, h: 2000, alt: "A man standing by a lake at dusk" },
      { id: 416, w: 1280, h: 853, alt: "Fog filling a valley at sunrise" },
      { id: 1069, w: 3500, h: 2333, alt: "A jellyfish glowing in dark water" },
    ],
  },
]

export const featured = albums.filter((a) => a.featured)

export const getAlbum = (slug: string) => albums.find((a) => a.slug === slug)

export const coverOf = (album: Album) => album.photos[album.cover ?? 0]

/** URL for a photo at a given display width (sample photos are resized by Picsum). */
export function photoUrl(photo: Photo, width: number, mono = false) {
  if (photo.src) return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${photo.src}`
  const height = Math.round((width * photo.h) / photo.w)
  return `https://picsum.photos/id/${photo.id}/${width}/${height}${mono ? "?grayscale" : ""}`
}

/** The portrait used on the About page. */
export const portrait: Photo = { id: 823, w: 5000, h: 3333, alt: "The photographer holding a camera, wearing a red beanie" }
