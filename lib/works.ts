import data from "@/content/albums.json"

/**
 * Albums and photographs.
 *
 * The albums live in /content/albums.json (`npm run setup` can add them from
 * folders of photos). Web-sized files go in /public/photos/<album>/; each
 * photo has a `src` like "/photos/winter-breeze/winter-01.jpg", with `w` and
 * `h` set to the file's pixel size so the layout reserves the right space. (`id` loads a
 * Lorem Picsum placeholder instead; no photo uses one now.)
 */
export type Photo = {
  /** Lorem Picsum id (sample photos) */
  id?: number
  /** your own file in /public, e.g. "/photos/coast-01.jpg" */
  src?: string
  w: number
  h: number
  alt: string
  /** short line shown as the caption, in the voice of the character or the mood of the frame */
  quote?: string
}

export type Album = {
  slug: string
  title: string
  year: number
  /** leave out when the place should not be named */
  location?: string
  summary: string
  /** shown in the home carousel */
  featured?: boolean
  /** index of the photo used as cover */
  cover?: number
  /** render the whole album in black and white */
  mono?: boolean
  /** "portrait": every photo is upright, hang them as a zig-zag collage */
  layout?: "mixed" | "portrait"
  /** people behind the shoot, by role; Instagram handles ("@name") become links */
  credits?: { role: string; names: string[] }[]
  /** camera and lenses, one line each */
  gear?: string[]
  photos: Photo[]
}

/** all albums, newest first; edit /content/albums.json or run `npm run setup` */
export const albums = data as Album[]

export const featured = albums.filter((a) => a.featured)

export const getAlbum = (slug: string) => albums.find((a) => a.slug === slug)

export const coverOf = (album: Album) => album.photos[album.cover ?? 0]

/** URL for a photo at a given display width (sample photos are resized by Picsum). */
export function photoUrl(photo: Photo, width: number, mono = false) {
  if (photo.src) return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${photo.src}`
  const height = Math.round((width * photo.h) / photo.w)
  return `https://picsum.photos/id/${photo.id}/${width}/${height}${mono ? "?grayscale" : ""}`
}
