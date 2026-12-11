import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRightIcon } from "lucide-react"

import { Photo } from "@/components/photo"
import { Separator } from "@/components/ui/separator"
import { site } from "@/lib/site"
import { portrait } from "@/lib/works"

export const metadata: Metadata = { title: "About" }

const facts: { label: string; items: string[] }[] = [
  {
    label: "Selected clients",
    items: ["Majalah Senyap", "Rumah Kopi Lereng", "Studio Tenun Laras", "Atelier Batu", "Kala Hotels"],
  },
  {
    label: "Exhibitions",
    items: ["Garis Cakrawala — Ruang Tepi, Yogyakarta, 2025", "Between Tides — Galeri Pasang, Jakarta, 2024", "Small Things — group show, Bandung, 2023"],
  },
  {
    label: "Kit",
    items: ["Fujifilm GFX 50S II", "Leica M6 with Portra 400", "One 35mm and one 80mm lens, nearly always"],
  },
]

export default function AboutPage() {
  return (
    <>
      <section className="grid gap-12 pt-20 sm:pt-32 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-5 md:col-start-1">
          <Photo photo={portrait} width={1400} priority sizes="(min-width: 768px) 40vw, 100vw" />
          <p className="pt-3 font-mono text-[11px] text-muted-foreground">Self-portrait, Kaliurang, 2025</p>
        </div>

        <div className="flex flex-col gap-10 md:col-span-6 md:col-start-7 md:pt-24">
          <h1 className="text-5xl font-extralight tracking-[-0.04em] sm:text-7xl">About</h1>
          <div className="flex max-w-prose flex-col gap-5 text-lg leading-relaxed font-light">
            <p>
              I am {site.name}, a photographer based in {site.based}. I make quiet pictures: of coastlines before
              anyone is awake, of strangers in the half minute they agree to stand still, of buildings when the light
              finally does something interesting to them.
            </p>
            <p className="text-muted-foreground">
              I have been photographing since {site.since} and still shoot at least a roll a week. Most of my commissioned
              work today is portrait, editorial and architecture for magazines, studios and small brands who would
              rather show less, and show it well.
            </p>
            <p className="text-muted-foreground">
              I work with natural light whenever I can, keep crews small, and edit slowly. Every image you see here
              was graded by hand.
            </p>
          </div>
        </div>
      </section>

      <section className="grid gap-12 pt-32 sm:pt-44 md:grid-cols-12 md:gap-8">
        {facts.map((f, i) => (
          <div key={f.label} className={i === 0 ? "md:col-span-3 md:col-start-1" : "md:col-span-4"}>
            <h2 className="font-mono text-[11px] text-muted-foreground">{f.label}</h2>
            <Separator className="my-4" />
            <ul className="flex flex-col gap-2 text-sm">
              {f.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section className="pt-32 sm:pt-44">
        <Link
          href="/hire/"
          className="group inline-flex items-baseline gap-4 text-3xl font-extralight tracking-[-0.03em] outline-none focus-visible:ring-2 focus-visible:ring-ring sm:text-5xl"
        >
          <span className="decoration-1 underline-offset-[10px] group-hover:underline">Work with me</span>
          <ArrowRightIcon className="size-6 translate-y-0.5 transition-transform duration-500 ease-out-expo group-hover:translate-x-2 sm:size-8" />
        </Link>
      </section>
    </>
  )
}
