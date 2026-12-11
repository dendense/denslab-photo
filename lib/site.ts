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
  tagline: "Quiet photographs of light, people and the places between.",
  email: "denyfarras@gmail.com",
  social: [{ label: "Instagram", handle: "@deny_desu", href: "https://instagram.com/deny_desu" }],
} as const

export const nav = [
  { href: "/works/", label: "Works" },
  { href: "/about/", label: "About" },
  { href: "/hire/", label: "Hire" },
] as const

/** Prefix a file in /public with the GitHub Pages base path. */
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`
