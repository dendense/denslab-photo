import type { Metadata } from "next"
import "./globals.css"

import { site } from "@/lib/site"

export const metadata: Metadata = {
  title: { default: `${site.name} · ${site.role}`, template: `%s · ${site.name}` },
  description: site.tagline,
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id">
      <body className="flex min-h-dvh flex-col">{children}</body>
    </html>
  )
}
