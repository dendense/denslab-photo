import type { Metadata } from "next"
import Link from "next/link"

import { Photo } from "@/components/photo"
import { cn } from "@/lib/utils"
import { albums, coverOf } from "@/lib/works"

export const metadata: Metadata = { title: "Works" }

const pad = (n: number) => String(n).padStart(2, "0")

/*
 * The index hangs each album like a print on a long wall: covers alternate
 * left, right and centre on a 12-column grid, and the caption sits in the
 * space the cover leaves empty.
 */
const hang = [
  { photo: "md:col-span-7 md:col-start-1", text: "md:col-span-3 md:col-start-10 md:self-end" },
  { photo: "md:col-span-6 md:col-start-6 md:order-2", text: "md:col-span-3 md:col-start-2 md:order-1 md:self-start md:pt-24" },
  { photo: "md:col-span-5 md:col-start-3", text: "md:col-span-3 md:col-start-9 md:self-center" },
]

export default function WorksPage() {
  const years = albums.map((a) => a.year)
  const from = Math.min(...years)
  const to = Math.max(...years)
  const photos = albums.reduce((sum, a) => sum + a.photos.length, 0)

  return (
    <>
      <header className="grid gap-6 pt-20 pb-28 sm:pt-32 sm:pb-40 md:grid-cols-12">
        <h1 className="text-6xl font-extralight tracking-[-0.04em] sm:text-8xl md:col-span-7">Works</h1>
        <p className="max-w-xs self-end text-sm leading-relaxed text-muted-foreground md:col-span-4 md:col-start-9">
          {albums.length} {albums.length === 1 ? "album" : "albums"} and {photos} photographs,{" "}
          {from === to ? from : `${from}–${to}`}. Select an album
          to see the full series.
        </p>
      </header>

      <ol className="flex flex-col gap-28 sm:gap-44">
        {albums.map((album, i) => {
          const layout = hang[i % hang.length]
          return (
            <li key={album.slug}>
              <Link
                href={`/works/${album.slug}/`}
                className="group grid gap-5 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-8 focus-visible:ring-offset-canvas md:grid-cols-12 md:gap-8"
              >
                <div className={cn("overflow-hidden", layout.photo, coverOf(album).h > coverOf(album).w && "md:col-span-4")}>
                  <Photo
                    photo={coverOf(album)}
                    mono={album.mono}
                    width={1400}
                    sizes="(min-width: 768px) 55vw, 100vw"
                    priority={i === 0}
                    className="transition-transform duration-[1200ms] ease-out-expo group-hover:scale-[1.025]"
                  />
                </div>
                <div className={cn("flex flex-col gap-2", layout.text)}>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {pad(i + 1)} · {album.year}
                  </span>
                  <h2 className="text-2xl font-light tracking-[-0.02em] decoration-1 underline-offset-8 group-hover:underline sm:text-3xl">
                    {album.title}
                  </h2>
                  <span className="text-sm text-muted-foreground">
                    {[album.location, `${album.photos.length} photographs`].filter(Boolean).join(" · ")}
                  </span>
                </div>
              </Link>
            </li>
          )
        })}
      </ol>
    </>
  )
}
