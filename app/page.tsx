import { FeaturedCarousel } from "@/components/featured-carousel"
import { SiteHeader } from "@/components/site-header"
import { featured } from "@/lib/works"

export default function Home() {
  return (
    <div className="flex h-dvh min-h-[560px] flex-col">
      <SiteHeader />
      <main className="flex min-h-0 flex-1 flex-col px-[var(--gutter)] pt-8 pb-6 sm:pt-10 sm:pb-8">
        <h1 className="sr-only">Featured work</h1>
        <FeaturedCarousel albums={featured} />
      </main>
    </div>
  )
}
