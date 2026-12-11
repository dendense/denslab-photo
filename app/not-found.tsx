import Link from "next/link"

import { SiteHeader } from "@/components/site-header"

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="flex flex-1 flex-col justify-center gap-6 px-[var(--gutter)]">
        <p className="font-mono text-[11px] text-muted-foreground">404</p>
        <h1 className="text-5xl font-extralight tracking-[-0.04em] sm:text-7xl">An empty frame.</h1>
        <Link href="/works/" className="w-fit underline decoration-1 underline-offset-8 hover:decoration-2">
          Back to the works
        </Link>
      </main>
    </>
  )
}
