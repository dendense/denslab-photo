import data from "@/content/site.json"
import aboutData from "@/content/about.json"
import hireData from "@/content/hire.json"

import type { Photo } from "@/lib/works"

/**
 * Everything that names the photographer comes from /content/*.json.
 * Run `npm run setup` to fill those files in with a wizard, or edit them by hand.
 */
type Link = { label: string; handle: string; href: string; /** also listed on Hire as a way to send a message */ contact?: boolean }

export const site = {
  ...data,
  social: data.social as Link[],
  based: `${data.city}, ${data.country}`,
}

export type About = {
  /** leave out to show the About page without a picture */
  portrait?: Photo & { caption?: string }
  /** the first paragraph is the lead */
  bio: string[]
  experience: { period: string; title: string; place: string }[]
  /** short lists beside the experience, e.g. Kit and Edit */
  lists: { label: string; items: string[] }[]
}
export const about = aboutData as About

export type Hire = {
  /** small badge above the headline, e.g. "Booking from January 2027" */
  status?: string
  /** where you take work, shown after "Based in <city>." */
  reach: string
  services: { title: string; body: string }[]
  steps: { title: string; body: string }[]
}
export const hire = hireData as Hire

export const nav = [
  { href: "/works/", label: "Works" },
  { href: "/about/", label: "About" },
  { href: "/hire/", label: "Hire" },
] as const

/** Prefix a file in /public with the GitHub Pages base path. */
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`
