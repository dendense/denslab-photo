/**
 * Everything that names the photographer lives here. Replace these values
 * with the real ones before publishing.
 */
export const site = {
  name: "Nara Ardhana",
  role: "Photographer",
  based: "Yogyakarta, Indonesia",
  tagline: "Quiet photographs of light, people and the places between.",
  email: "hello@naraardhana.com",
  social: [
    { label: "Instagram", handle: "@naraardhana", href: "https://instagram.com/naraardhana" },
    { label: "X", handle: "@naraardhana", href: "https://x.com/naraardhana" },
    { label: "Facebook", handle: "Nara Ardhana", href: "https://facebook.com/naraardhana" },
  ],
} as const

export const nav = [
  { href: "/works/", label: "Works" },
  { href: "/about/", label: "About" },
  { href: "/hire/", label: "Hire" },
] as const

/** Prefix a file in /public with the GitHub Pages base path. */
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`
