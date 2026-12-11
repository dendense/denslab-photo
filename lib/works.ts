/**
 * Albums and photographs.
 *
 * Put web-sized files in /public/photos/<album>/ and give each photo a `src`
 * like "/photos/winter-breeze/winter-01.jpg", with `w` and `h` set to the
 * file's pixel size so the layout reserves the right space. (`id` loads a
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
  /** who made the photographs, when it is not the site owner */
  /** people behind the shoot, by role; Instagram handles ("@name") become links */
  credits?: { role: string; names: string[] }[]
  /** camera and lenses, one line each */
  gear?: string[]
  photos: Photo[]
}

export const albums: Album[] = [
  {
    slug: "casual-with-zie",
    title: "Casual with Zie",
    year: 2026,
    location: "Studio",
    summary:
      "A casual spring editorial with Zie for DENMAGS Vol. 07: a station bench, a clear umbrella, and the city seen from below.",
    featured: true,
    layout: "portrait",
    credits: [
      { role: "Muse", names: ["@zzieie"] },
      { role: "Studio", names: ["@studiodelapan9"] },
      { role: "Project", names: ["@daudputra.t"] },
      { role: "Partner", names: ["@auschene", "@auz_memoire", "@richie_dump_file"] },
    ],
    gear: ["Sony A6700", "Sony Zeiss 24mm F1.8"],
    photos: [
      { src: "/photos/casual-with-zie/zie-06.jpg", w: 2400, h: 1600, alt: "Zie on the orange station seats under the Shibuya sign, chin in hand",
        quote: "The train is late. I'm not in any hurry either." },
      { src: "/photos/casual-with-zie/zie-01.jpg", w: 1800, h: 2400, alt: "Cover: Zie leaning on a post, headphones round her neck, looking up",
        quote: "Spring issue. Look up, the sky is doing the talking." },
      { src: "/photos/casual-with-zie/zie-02.jpg", w: 1800, h: 2400, alt: "Zie sitting on orange station seats under the Shibuya sign",
        quote: "Orange seats, a grey morning, and nowhere I have to be." },
      { src: "/photos/casual-with-zie/zie-03.jpg", w: 1800, h: 2400, alt: "Three frames of Zie with a clear umbrella in front of station signs",
        quote: "Rain is just the city asking you to slow down." },
      { src: "/photos/casual-with-zie/zie-04.jpg", w: 1800, h: 2400, alt: "Zie smiling on an orange bench on the platform",
        quote: "Some days the best plan is the next platform." },
      { src: "/photos/casual-with-zie/zie-05.jpg", w: 1800, h: 2400, alt: "Zie holding a drink against tall buildings, shot from below",
        quote: "Cities look kinder from the bottom up." },
      { src: "/photos/casual-with-zie/zie-07.jpg", w: 2400, h: 1600, alt: "Zie under a clear umbrella by the Shibuya sign, headphones round her neck",
        quote: "Headphones on, umbrella up, the world on mute." },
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
    credits: [{ role: "Photo", names: ["@auschene"] }],
    gear: ["Sony A7M5", "Sony GM 35mm F1.4", "Sony GM 70-200mm F2.8"],
    photos: [
      { src: "/photos/winter-breeze/winter-01.jpg", w: 2400, h: 1600, alt: "A street crossing seen from above, long shadows across the stripes",
        quote: "Winter light sits low enough to walk beside you." },
      { src: "/photos/winter-breeze/winter-02.jpg", w: 1600, h: 2400, alt: "A narrow back street under a web of power lines",
        quote: "Every wire here carries someone's evening home." },
      { src: "/photos/winter-breeze/winter-03.jpg", w: 1600, h: 2400, alt: "A delivery scooter waiting at a light in low sun",
        quote: "Waiting for green, warm for one minute in the sun." },
      { src: "/photos/winter-breeze/winter-04.jpg", w: 2400, h: 1600, alt: "A corner restaurant framed by an overpass",
        quote: "The city keeps its best corners under its bridges." },
      { src: "/photos/winter-breeze/winter-05.jpg", w: 2400, h: 1600, alt: "The crowded Nakamise shopping lane in Asakusa",
        quote: "A thousand footsteps, all heading for the same old gate." },
      { src: "/photos/winter-breeze/winter-06.jpg", w: 2400, h: 1600, alt: "A sunny shopping street seen from a footbridge",
        quote: "From the footbridge, the whole afternoon fits in one frame." },
      { src: "/photos/winter-breeze/winter-07.jpg", w: 2400, h: 1600, alt: "Morning sun falling across station stairs",
        quote: "Cold air, warm stairs, and the first train already gone." },
      { src: "/photos/winter-breeze/winter-08.jpg", w: 2400, h: 1600, alt: "Mount Fuji across the sea, seen through a bus window",
        quote: "The mountain stayed in the window all the way to the sea." },
    ],
  },
  {
    slug: "crimson-butterfly",
    title: "Crimson Butterfly",
    year: 2024,
    location: "Jakarta",
    summary:
      "A horror-tinged night walk: two sailor uniforms, an old camera and a hand torch, lit by streetlamps and whatever the torch could find.",
    featured: true,
    cover: 7,
    gear: ["Sony A6700", "Sony E 24mm F1.8 ZA", "Sigma 18-50mm F2.8 DC DN"],
    photos: [
      { src: "/photos/crimson-butterfly/crimson-butterfly-01.jpg", w: 2400, h: 1600, alt: "A girl in a sailor uniform standing at the end of a railed walkway between hedges",
        quote: "Every path here leads back to the same village." },
      { src: "/photos/crimson-butterfly/crimson-butterfly-02.jpg", w: 1600, h: 2400, alt: "Two girls in the dark, one holding a camera, the other a torch",
        quote: "Stay close. The camera sees what we can't." },
      { src: "/photos/crimson-butterfly/crimson-butterfly-03.jpg", w: 2400, h: 1600, alt: "Hands folded behind the back, holding a wooden case against a dark uniform",
        quote: "Some promises are kept behind your back." },
      { src: "/photos/crimson-butterfly/crimson-butterfly-04.jpg", w: 2400, h: 1600, alt: "A girl in a sailor uniform and red scarf standing among trees at dusk",
        quote: "At dusk the red butterflies come looking for their twin." },
      { src: "/photos/crimson-butterfly/crimson-butterfly-05.jpg", w: 2400, h: 1600, alt: "Black loafers and knee socks on a floor washed in red light",
        quote: "Don't follow the red light. It only knows the way down." },
      { src: "/photos/crimson-butterfly/crimson-butterfly-06.jpg", w: 2400, h: 1600, alt: "Close on the bloodied face behind the camera, the torch glowing over her shoulder",
        quote: "If I take the picture, it can't come any closer." },
      { src: "/photos/crimson-butterfly/crimson-butterfly-07.jpg", w: 2400, h: 1600, alt: "A girl with a bloodied face raising a camera, her friend behind her with a torch",
        quote: "Hold the light still. I only get one shot." },
      { src: "/photos/crimson-butterfly/crimson-butterfly-08.jpg", w: 2400, h: 1600, alt: "The second girl turns to the torch light, the first still behind the camera",
        quote: "You promised we'd always be together. Even here." },
    ],
  },
  {
    slug: "the-morgan",
    title: "Faerie Britain The Morgan",
    year: 2024,
    location: "Studio",
    summary:
      "A queen in black and blue, a spear taller than she is, and the shadow of a cathedral window thrown across the floor.",
    featured: true,
    cover: 3,
    gear: ["Sony A6700", "Sigma 16mm F1.4 DC DN", "Sigma 30mm F1.4 DC DN"],
    photos: [
      { src: "/photos/the-morgan/the-morgan-01.jpg", w: 2400, h: 1600, alt: "A queen kneeling in a pool of light, blue petals scattered around her",
        quote: "I waited two thousand years for this kingdom. One more winter is nothing." },
      { src: "/photos/the-morgan/the-morgan-02.jpg", w: 1600, h: 2400, alt: "Holding the spear upright against a pale blue backdrop",
        quote: "A queen's spear is not for fighting. It is for being obeyed." },
      { src: "/photos/the-morgan/the-morgan-03.jpg", w: 1600, h: 2400, alt: "Half turned, hands folded at the waist, lit from the side",
        quote: "Kneel or don't. The island is mine either way." },
      { src: "/photos/the-morgan/the-morgan-04.jpg", w: 2400, h: 1600, alt: "Close, the spear beside her, a lattice window shadow on the wall",
        quote: "Even the cathedral's shadow bows to its queen." },
      { src: "/photos/the-morgan/the-morgan-05.jpg", w: 2400, h: 1600, alt: "Standing in the window shadow, one arm raised, petals on the floor",
        quote: "Come, then. Let all of Britain see who rules it." },
    ],
  },
  {
    slug: "third-kasen",
    title: "Ayaka the Third Kasen",
    year: 2024,
    location: "Studio",
    summary:
      "Blue on blue: silk, a folding fan and window light through a sheer curtain, then a white room and a long sword.",
    featured: true,
    cover: 3,
    gear: ["Sony A6700", "Sony E 24mm F1.8 ZA"],
    photos: [
      { src: "/photos/third-kasen/third-kasen-01.jpg", w: 2400, h: 1600, alt: "Eyes above an open black fan, blue light through a curtain",
        quote: "A fan hides the face, never the intention." },
      { src: "/photos/third-kasen/third-kasen-02.jpg", w: 1600, h: 2400, alt: "Standing in profile, the fan held low, a bar of light across her eyes",
        quote: "The heron stands still in the water until it moves." },
      { src: "/photos/third-kasen/third-kasen-03.jpg", w: 1600, h: 2400, alt: "The fan raised overhead, looking down into the light",
        quote: "Every step of the dance is a cut that hasn't happened yet." },
      { src: "/photos/third-kasen/third-kasen-04.jpg", w: 2400, h: 1600, alt: "Kneeling with a long sword, a blue kimono spread across a white floor",
        quote: "Grace is the blade that stays in its sheath." },
      { src: "/photos/third-kasen/third-kasen-05.jpg", w: 1600, h: 2400, alt: "Seated with the sword upright, a window grid of light behind her",
        quote: "Snow falls without a sound. So does a good blade." },
    ],
  },
  {
    slug: "morning-crawl",
    title: "Morning Crawl",
    year: 2024,
    location: "Jakarta",
    summary:
      "A slow morning walk in a floral dress: along the river under apartment towers, then into a narrow lane full of potted plants.",
    featured: true,
    cover: 0,
    gear: ["Sony A6700", "Sony E 24mm F1.8 ZA"],
    photos: [
      { src: "/photos/morning-crawl/morning-crawl-01.jpg", w: 2400, h: 1600, alt: "Leaning on a painted wall by the river, looking back over her shoulder",
        quote: "The river was slow, so I let the morning be slow too." },
      { src: "/photos/morning-crawl/morning-crawl-02.jpg", w: 1600, h: 2400, alt: "A playful kick on the riverside path, towers behind",
        quote: "Some mornings you have to kick the day awake." },
      { src: "/photos/morning-crawl/morning-crawl-03.jpg", w: 1600, h: 2400, alt: "Reaching a hand toward the camera, smiling",
        quote: "Wait, not yet. I'm still waking up." },
      { src: "/photos/morning-crawl/morning-crawl-04.jpg", w: 2400, h: 1600, alt: "Lying along the top of a low wall, hand at her cheek",
        quote: "Five more minutes, here, where the wall is warm." },
      { src: "/photos/morning-crawl/morning-crawl-05.jpg", w: 2400, h: 1600, alt: "Standing in a lane lined with potted plants",
        quote: "Every door in this lane keeps a small garden." },
      { src: "/photos/morning-crawl/morning-crawl-06.jpg", w: 2400, h: 1600, alt: "Turning back in the lane, hands behind her",
        quote: "Look back once, then keep walking." },
    ],
  },
  {
    slug: "wood-dragon",
    title: "Year of the Wood Dragon",
    year: 2024,
    location: "Jakarta",
    summary:
      "Lunar New Year in red and black qipao: a painted fan, pine trees, temple pillars and pink blossoms under a pagoda.",
    featured: true,
    cover: 3,
    gear: ["Sony A6700", "Sony E 24mm F1.8 ZA", "Sigma 30mm F1.4 DC DN"],
    photos: [
      { src: "/photos/wood-dragon/wood-dragon-01.jpg", w: 2400, h: 1600, alt: "Holding a painted fan in front of a pine tree",
        quote: "Open the fan, open the year." },
      { src: "/photos/wood-dragon/wood-dragon-02.jpg", w: 1600, h: 2400, alt: "In a red qipao, peeking around a red pillar",
        quote: "Red for luck, and a little mischief." },
      { src: "/photos/wood-dragon/wood-dragon-03.jpg", w: 1600, h: 2400, alt: "In a black qipao with a closed fan, standing between pillars",
        quote: "A wood dragon grows slowly and does not break." },
      { src: "/photos/wood-dragon/wood-dragon-04.jpg", w: 2400, h: 1600, alt: "Under pink blossoms with a pagoda behind",
        quote: "New year, old temple, the same blossoms coming back." },
      { src: "/photos/wood-dragon/wood-dragon-05.jpg", w: 1600, h: 2400, alt: "Half hidden behind pine needles in a red qipao",
        quote: "Pine stays green all winter. So do our wishes." },
      { src: "/photos/wood-dragon/wood-dragon-06.jpg", w: 2400, h: 1600, alt: "Hand at her chin, framed by soft green pine",
        quote: "Make your wish quietly. Dragons are listening." },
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
export const portrait: Photo = {
  src: "/photos/about/portrait.jpg",
  w: 1776,
  h: 1737,
  alt: "Pixel-art portrait of the photographer in a green jacket, holding a camera",
}
