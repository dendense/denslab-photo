/**
 * Albums and photographs.
 *
 * Put web-sized files in /public/photos/<album>/ and give each photo a `src`
 * like "/photos/winter-breeze/winter-01.jpg", with `w` and `h` set to the
 * file's pixel size so the layout reserves the right space. (`id` loads a
 * Lorem Picsum placeholder instead; only the About portrait still uses one.)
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
  /** "portrait": every photo is upright, hang them as a zig-zag collage */
  layout?: "mixed" | "portrait"
  /** who made the photographs, when it is not the site owner */
  credit?: { label: string; href?: string }
  /** camera and lenses, one line each */
  gear?: string[]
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
    slug: "winter-breeze",
    title: "Winter Breeze",
    year: 2026,
    location: "Kamakura · Asakusa · Enoshima · Osaka",
    summary:
      "Winter light across Japan: side streets, a crowded shopping lane, crossings seen from above, and Mount Fuji through a bus window on the way to Enoshima.",
    featured: true,
    cover: 7,
    credit: { label: "@auschene", href: "https://instagram.com/auschene" },
    gear: ["Sony A7M5", "Sony GM 35mm F1.4", "Sony GM 70-200mm F2.8"],
    photos: [
      { src: "/photos/winter-breeze/winter-01.jpg", w: 2400, h: 1600, alt: "A street crossing seen from above, long shadows across the stripes" },
      { src: "/photos/winter-breeze/winter-02.jpg", w: 1600, h: 2400, alt: "A narrow back street under a web of power lines" },
      { src: "/photos/winter-breeze/winter-03.jpg", w: 1600, h: 2400, alt: "A delivery scooter waiting at a light in low sun" },
      { src: "/photos/winter-breeze/winter-04.jpg", w: 2400, h: 1600, alt: "A corner restaurant framed by an overpass" },
      { src: "/photos/winter-breeze/winter-05.jpg", w: 2400, h: 1600, alt: "The crowded Nakamise shopping lane in Asakusa" },
      { src: "/photos/winter-breeze/winter-06.jpg", w: 2400, h: 1600, alt: "A sunny shopping street seen from a footbridge" },
      { src: "/photos/winter-breeze/winter-07.jpg", w: 2400, h: 1600, alt: "Morning sun falling across station stairs" },
      { src: "/photos/winter-breeze/winter-08.jpg", w: 2400, h: 1600, alt: "Mount Fuji across the sea, seen through a bus window" },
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
