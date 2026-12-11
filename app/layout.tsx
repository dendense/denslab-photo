import type { Metadata } from "next"
import "./globals.css"

import { asset, site } from "@/lib/site"

export const metadata: Metadata = {
  title: { default: `${site.name} · ${site.role}`, template: `%s · ${site.name}` },
  description: site.tagline,
  // in /public, so each needs the GitHub Pages base path
  icons: {
    icon: [
      { url: asset("/icon.svg"), type: "image/svg+xml" },
      { url: asset("/favicon.ico"), sizes: "16x16 32x32 48x48" },
    ],
    apple: asset("/apple-icon.png"),
  },
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id">
      <body className="flex min-h-dvh flex-col">{children}</body>
    </html>
  )
}
