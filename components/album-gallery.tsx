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

/** the quote when there is one, otherwise the plain description */
const caption = (photo: PhotoType) => (photo.quote ? `“${photo.quote}”` : photo.alt)

/*
 * Hanging plan for an album with mixed orientations. Scale is the contrast:
 * a big print that runs off one edge of the screen ("bleed"), then a small
 * staggered pair, a big print bleeding off the other edge, a quieter pair,
 * one centred, and a big closing print. Lots of wall between prints.
 */
type Hang = { cls: string; bleed?: "left" | "right" }

const hang: Hang[] = [
  { cls: "md:col-span-9 md:col-start-1", bleed: "left" },
  { cls: "md:col-span-7 md:col-start-2" },
  { cls: "md:col-span-4 md:col-start-8 md:mt-56" },
  { cls: "md:col-span-10 md:col-start-3", bleed: "right" },
  { cls: "md:col-span-5 md:col-start-2" },
  { cls: "md:col-span-4 md:col-start-8 md:mt-40" },
  { cls: "md:col-span-6 md:col-start-4" },
  { cls: "md:col-span-9 md:col-start-1", bleed: "left" },
]

/* grow the print by one page gutter and pull it over that gutter, so it touches the screen edge */
const bleedClass = {
  left: "md:-ml-[var(--gutter)] md:w-[calc(100%+var(--gutter))] md:justify-self-start",
  right: "md:-mr-[var(--gutter)] md:w-[calc(100%+var(--gutter))] md:justify-self-end",
}

/*
 * Portrait albums (all upright pages, e.g. magazine spreads) are laid out as a
 * loose collage instead of a grid: prints of different sizes, zig-zagging left
 * and right, each one starting beside the lower half of the one before.
 * Prints never overlap: neighbours always sit in separate columns.
 *
 * Vertical offsets are percentages, which in a grid resolve against the
 * item's own column width, so the composition keeps its proportions at every
 * screen size (all numbers assume a 3:4 page). On phones it becomes a single
 * column of alternating widths.
 */
type Placement = { desk: string; phone: string; caption: "left" | "right" }

const collage: Placement[] = [
  { desk: "md:col-span-5 md:col-start-2", phone: "w-full", caption: "right" },
  { desk: "md:col-span-4 md:col-start-8 md:-mt-[80%]", phone: "w-[74%] justify-self-end", caption: "right" },
  { desk: "md:col-span-3 md:col-start-3 md:mt-[66%]", phone: "w-[58%]", caption: "right" },
  { desk: "md:col-span-5 md:col-start-7 md:-mt-[56%]", phone: "w-[82%] justify-self-end", caption: "right" },
  { desk: "md:col-span-4 md:col-start-2 md:-mt-[67%]", phone: "w-[66%]", caption: "left" },
]

function placeAt(i: number) {
  const p = collage[i % collage.length]
  // each later round of five starts a little below the last print
  return i >= collage.length && i % collage.length === 0 ? { ...p, desk: `${p.desk} md:mt-[30%]` } : p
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

  // in a portrait album, landscape frames sit outside the collage as big edge-to-edge prints:
  // the first one opens the album, any later ones close it
  const items = photos.map((photo, i) => ({ photo, i, wide: photo.w > photo.h }))
  const lead = items[0]?.wide ? items[0] : null
  const upright = items.filter((x) => !x.wide)
  const tail = items.filter((x) => x.wide && x !== lead)

  const widePrint = ({ photo, i }: { photo: PhotoType; i: number }, side: "left" | "right") => (
    <div key={i} className="grid md:grid-cols-12 md:gap-x-8">
      <figure
        className={cn(
          "flex flex-col gap-3",
          side === "left" ? "md:col-span-9 md:col-start-1" : "md:col-span-9 md:col-start-4",
          bleedClass[side]
        )}
      >
        <button
          type="button"
          onClick={() => setOpen(i)}
          aria-label={`View photograph ${i + 1} full screen`}
          className="block cursor-zoom-in outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-canvas"
        >
          <Photo photo={photo} mono={mono} width={1800} priority={i === 0} sizes="(min-width: 768px) 80vw, 100vw" />
        </button>
        <figcaption className={cn("font-mono text-[11px] text-muted-foreground", side === "left" && "md:pl-[var(--gutter)]")}>
          <span className="text-foreground">{pad(i + 1)}</span> — {caption(photo)}
        </figcaption>
      </figure>
    </div>
  )

  return (
    <>
      {layout === "portrait" ? (
        <div className="flex flex-col gap-16 sm:gap-24 md:gap-40">
          {lead && widePrint(lead, "left")}
          <ul className="grid gap-y-16 sm:gap-y-24 md:grid-cols-12 md:gap-x-8 md:gap-y-0 md:pb-16">
            {upright.map(({ photo, i }, k) => {
              const p = placeAt(k)
              return (
                <li
                  key={i}
                  className={cn("relative self-start", p.phone, "md:w-full md:justify-self-stretch", p.desk)}
                  // one row per print, so auto-placement never packs two side by side
                  style={{ gridRowStart: k + 1 }}
                >
                  <figure>
                    <button
                      type="button"
                      onClick={() => setOpen(i)}
                      aria-label={`View photograph ${i + 1} full screen`}
                      className="block w-full cursor-zoom-in outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-canvas"
                    >
                      <Photo photo={photo} mono={mono} width={1800} priority={i === 0} sizes="(min-width: 768px) 42vw, 100vw" />
                    </button>
                    <figcaption
                      className={cn(
                        "pt-3 font-mono text-[11px] text-muted-foreground",
                        "md:absolute md:top-0 md:pt-0 md:[writing-mode:vertical-rl]",
                        p.caption === "right" ? "md:left-full md:ml-4" : "md:right-full md:mr-4 md:rotate-180"
                      )}
                    >
                      <span className="text-foreground">{pad(i + 1)}</span> — {caption(photo)}
                    </figcaption>
                  </figure>
                </li>
              )
            })}
          </ul>
          {tail.map((x) => widePrint(x, "right"))}
        </div>
      ) : (
        <ul className="grid gap-16 sm:gap-24 md:grid-cols-12 md:gap-x-8 md:gap-y-32">
          {photos.map((photo, i) => {
            const h = hang[i % hang.length]
            // a bleed print is the big moment, so it keeps its width even when upright
            const portrait = photo.h > photo.w && !h.bleed
            return (
              <li key={i} className={cn(h.cls, portrait && "md:col-span-4", h.bleed && bleedClass[h.bleed])}>
                <figure className="flex flex-col gap-3">
                  <button
                    type="button"
                    onClick={() => setOpen(i)}
                    aria-label={`View photograph ${i + 1} full screen`}
                    className="block cursor-zoom-in outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-canvas"
                  >
                    <Photo photo={photo} mono={mono} width={1800} priority={i === 0} sizes="(min-width: 768px) 70vw, 100vw" />
                  </button>
                  <figcaption
                    className={cn("font-mono text-[11px] text-muted-foreground", h.bleed === "left" && "md:pl-[var(--gutter)]")}
                  >
                    {pad(i + 1)} — {caption(photo)}
                  </figcaption>
                </figure>
              </li>
            )
          })}
        </ul>
      )}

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
            <DialogDescription className="font-mono text-[11px]">{current && caption(current)}</DialogDescription>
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
