/**
 * Everything that names the photographer lives here. Replace these values
 * with the real ones before publishing.
 */
export const site = {
  name: "Deny Farras Febriyanto",
  role: "Photographer",
  based: "Bandung, Indonesia",
  city: "Bandung",
  since: 2022,
  tagline: "IT engineer by day, photographer by compulsion. Portraits, cosplay and the street, from Bandung.",
  email: "denyfarras@gmail.com",
  social: [
    // `contact`: also listed on the Hire page as a way to send a message
    { label: "Instagram", handle: "@deny_desu", href: "https://instagram.com/deny_desu", contact: true },
    { label: "GitHub", handle: "dendense", href: "https://github.com/dendense", contact: false },
  ],
} as const

export const nav = [
  { href: "/works/", label: "Works" },
  { href: "/about/", label: "About" },
  { href: "/hire/", label: "Hire" },
] as const

/** Prefix a file in /public with the GitHub Pages base path. */
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`
