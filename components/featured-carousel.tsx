"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRightIcon, ArrowLeftIcon, PauseIcon, PlayIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { type Album, coverOf, photoUrl } from "@/lib/works"

const INTERVAL = 6500 // ms each album stays on the canvas

const pad = (n: number) => String(n).padStart(2, "0")

/**
 * Home slideshow: one featured album at a time, hung on a white wall.
 *
 * Each new photo is wiped onto the canvas over the last one (in from the
 * right going forward, from the left going back) while it settles from a slight
 * zoom. The progress rule under the caption is the clock: when its active
 * segment fills, the next album comes in. Hover, focus, the pause button,
 * a hidden tab and prefers-reduced-motion all stop it.
 */
export function FeaturedCarousel({ albums }: { albums: Album[] }) {
  const n = albums.length
  const [index, setIndex] = React.useState(0)
  const [prev, setPrev] = React.useState<number | null>(null)
  const [dir, setDir] = React.useState<1 | -1>(1)
  const [userPaused, setUserPaused] = React.useState(false)
  const [hover, setHover] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)
  const pointer = React.useRef<number | null>(null)
  const swiped = React.useRef(false)

  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const sync = () => setReduced(mq.matches)
    sync()
    mq.addEventListener("change", sync)
    return () => mq.removeEventListener("change", sync)
  }, [])

  const go = React.useCallback(
    (to: number, direction?: 1 | -1) => {
      const next = ((to % n) + n) % n
      if (next === index) return
      setDir(direction ?? (next > index ? 1 : -1))
      setPrev(index)
      setIndex(next)
    },
    [index, n]
  )
  const forward = React.useCallback(() => go(index + 1, 1), [go, index])
  const back = React.useCallback(() => go(index - 1, -1), [go, index])

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") forward()
      if (e.key === "ArrowLeft") back()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [forward, back])

  const paused = userPaused || hover || reduced
  const album = albums[index]

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured albums"
      className="relative flex h-full min-h-0 flex-1 flex-col"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      {/* the wall */}
      <div
        className="relative min-h-0 flex-1 touch-pan-y select-none"
        onPointerDown={(e) => {
          pointer.current = e.clientX
          swiped.current = false
        }}
        onPointerUp={(e) => {
          if (pointer.current === null) return
          const dx = e.clientX - pointer.current
          pointer.current = null
          if (Math.abs(dx) > 48) {
            swiped.current = true
            ;(dx < 0 ? forward : back)()
          }
        }}
      >
        {albums.map((a, i) => {
          const photo = coverOf(a)
          const state = i === index ? "active" : i === prev ? "previous" : "idle"
          return (
            <div
              key={a.slug}
              data-state={state}
              data-dir={dir === 1 ? "forward" : "back"}
              aria-hidden={state !== "active"}
              className={cn(
                // slides only show pictures; the one link below takes every click
                "group/slide pointer-events-none absolute inset-0 bg-canvas",
                "data-[state=active]:z-20 data-[state=previous]:z-10 data-[state=idle]:z-0 data-[state=idle]:invisible",
                // the wipe: a keyframe, so it always starts from the right edge whatever the slide did before
                "data-[state=active]:data-[dir=forward]:animate-wipe-forward data-[state=active]:data-[dir=back]:animate-wipe-back"
              )}
            >
              <Image
                src={photoUrl(photo, 2000, a.mono)}
                alt={photo.alt}
                fill
                sizes="90vw"
                priority={i === 0}
                draggable={false}
                className={cn(
                  "object-contain object-center",
                  "group-data-[state=active]/slide:animate-settle"
                )}
              />
            </div>
          )
        })}

        {/*
         * One link over the whole wall, always pointing at the current album.
         * While a wipe runs, the incoming slide is clipped and the outgoing one
         * still shows, so a link per slide would send a click to the old album.
         */}
        <Link
          href={`/works/${album.slug}/`}
          aria-label={`Open album ${album.title}`}
          draggable={false}
          // a swipe ends with a click on the link; it should change the slide, not open the album
          onClick={(e) => swiped.current && e.preventDefault()}
          className="absolute inset-0 z-30 block outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
        />
      </div>

      {/* caption and controls */}
      <div className="grid grid-cols-1 items-end gap-6 pt-8 sm:grid-cols-[1fr_auto] sm:gap-10 sm:pt-10">
        <div key={album.slug} className="flex min-w-0 animate-caption-in flex-col gap-2">
          <p className="font-mono text-[11px] text-muted-foreground">
            {[pad(index + 1), album.location, album.year].filter(Boolean).join(" · ")}
          </p>
          <h2 className="truncate text-3xl font-light tracking-[-0.02em] sm:text-4xl">
            <Link href={`/works/${album.slug}/`} className="outline-none hover:underline hover:decoration-1 hover:underline-offset-8 focus-visible:ring-2 focus-visible:ring-ring">
              {album.title}
            </Link>
          </h2>
        </div>

        <div className="flex items-center gap-1 sm:justify-end">
          <span className="mr-3 font-mono text-[11px] tabular-nums text-muted-foreground" aria-live="polite">
            {pad(index + 1)} / {pad(n)}
          </span>
          <Button variant="ghost" size="icon" onClick={back} aria-label="Previous album">
            <ArrowLeftIcon />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setUserPaused((p) => !p)}
            aria-label={userPaused ? "Play slideshow" : "Pause slideshow"}
            aria-pressed={userPaused}
          >
            {userPaused ? <PlayIcon /> : <PauseIcon />}
          </Button>
          <Button variant="ghost" size="icon" onClick={forward} aria-label="Next album">
            <ArrowRightIcon />
          </Button>
        </div>

        {/* progress rule: one segment per album, the active one is the timer */}
        <div className="flex gap-1.5 sm:col-span-2" role="tablist" aria-label="Choose album">
          {albums.map((a, i) => (
            <button
              key={a.slug}
              role="tab"
              aria-selected={i === index}
              aria-label={a.title}
              onClick={() => go(i)}
              className="group/seg relative h-5 flex-1 outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-border transition-colors group-hover/seg:bg-muted-foreground" />
              {i < index && <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-foreground/40" />}
              {i === index && (
                <span
                  key={`${index}-${reduced}`}
                  onAnimationEnd={reduced ? undefined : forward}
                  style={{
                    animationDuration: `${INTERVAL}ms`,
                    animationPlayState: paused ? "paused" : "running",
                  }}
                  className={cn(
                    "absolute top-1/2 left-0 h-px -translate-y-1/2 bg-foreground",
                    reduced ? "w-full" : "w-0 animate-progress-fill"
                  )}
                />
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
