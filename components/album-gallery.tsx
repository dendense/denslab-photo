"use client"

import * as React from "react"
import Image from "next/image"
import { ArrowLeftIcon, ArrowRightIcon, XIcon } from "lucide-react"

import { Photo } from "@/components/photo"
import { Button } from "@/components/ui/button"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { cn } from "@/lib/utils"
import { type Photo as PhotoType, photoUrl } from "@/lib/works"

const pad = (n: number) => String(n).padStart(2, "0")

/*
 * Hanging plan for an album: big, then a pair with the second print dropped,
 * then one centred, and so on. Lots of wall between prints on purpose.
 */
const hang = [
  "md:col-span-10 md:col-start-2",
  "md:col-span-7 md:col-start-1",
  "md:col-span-4 md:col-start-9 md:mt-56",
  "md:col-span-6 md:col-start-4",
  "md:col-span-5 md:col-start-2",
  "md:col-span-5 md:col-start-8 md:mt-40",
  "md:col-span-8 md:col-start-3",
]

/*
 * Portrait albums (magazine pages, 3:4 and taller) hang like an open magazine:
 * the first page alone as the cover, then the rest in facing pairs that meet
 * at a narrow gutter. A page never grows taller than the screen.
 */
function portraitHang(i: number, n: number) {
  if (i === 0) return "md:col-span-12 md:justify-self-center"
  const left = i % 2 === 1
  if (left && i === n - 1) return "md:col-span-12 md:justify-self-center" // last page with no partner
  return left ? "md:col-span-6 md:justify-self-end" : "md:col-span-6 md:justify-self-start"
}

export function AlbumGallery({
  title,
  photos,
  mono,
  layout = "mixed",
}: {
  title: string
  photos: PhotoType[]
  mono?: boolean
  layout?: "mixed" | "portrait"
}) {
  const [open, setOpen] = React.useState<number | null>(null)
  const n = photos.length
  const step = React.useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + n) % n)), [n])

  React.useEffect(() => {
    if (open === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1)
      if (e.key === "ArrowLeft") step(-1)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open, step])

  const current = open === null ? null : photos[open]

  return (
    <>
      <ul
        className={cn(
          "grid gap-16 sm:gap-24 md:grid-cols-12",
          layout === "portrait" ? "md:gap-x-3 md:gap-y-40" : "md:gap-x-8 md:gap-y-32"
        )}
      >
        {photos.map((photo, i) => (
          <li
            key={i}
            className={cn(
              "w-full",
              layout === "portrait" ? portraitHang(i, n) : [hang[i % hang.length], photo.h > photo.w && "md:col-span-4"]
            )}
            style={layout === "portrait" ? { maxWidth: `calc((100dvh - 9rem) * ${(photo.w / photo.h).toFixed(4)})` } : undefined}
          >
            <figure className="flex flex-col gap-3">
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-label={`View photograph ${i + 1} full screen`}
                className="block cursor-zoom-in outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-canvas"
              >
                <Photo photo={photo} mono={mono} width={1800} priority={i === 0} sizes="(min-width: 768px) 70vw, 100vw" />
              </button>
              <figcaption className="font-mono text-[11px] text-muted-foreground">
                {pad(i + 1)} — {photo.alt}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <Dialog open={open !== null} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent
          showCloseButton={false}
          className="top-0 left-0 flex h-dvh w-screen max-w-none translate-x-0 translate-y-0 flex-col gap-0 bg-canvas p-[var(--gutter)] shadow-none ring-0"
        >
          <div className="flex items-center justify-between pb-4">
            <DialogTitle className="text-sm font-normal">
              {title}
              <span className="ml-3 font-mono text-[11px] text-muted-foreground tabular-nums">
                {open !== null && `${pad(open + 1)} / ${pad(n)}`}
              </span>
            </DialogTitle>
            <DialogClose asChild>
              <Button variant="ghost" size="icon" aria-label="Close">
                <XIcon />
              </Button>
            </DialogClose>
          </div>

          <div className="relative min-h-0 flex-1">
            {current && (
              <Image
                key={open}
                src={photoUrl(current, 1800, mono)}
                alt={current.alt}
                fill
                sizes="100vw"
                className="animate-fade-in object-contain"
              />
            )}
          </div>

          <div className="flex items-center justify-between pt-4">
            <DialogDescription className="font-mono text-[11px]">{current?.alt}</DialogDescription>
            <div className="flex gap-1">
              <Button variant="ghost" size="icon" onClick={() => step(-1)} aria-label="Previous photograph">
                <ArrowLeftIcon />
              </Button>
              <Button variant="ghost" size="icon" onClick={() => step(1)} aria-label="Next photograph">
                <ArrowRightIcon />
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
