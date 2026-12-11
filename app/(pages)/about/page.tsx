import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRightIcon } from "lucide-react"

import { Photo } from "@/components/photo"
import { Separator } from "@/components/ui/separator"
import { site } from "@/lib/site"
import { portrait } from "@/lib/works"

export const metadata: Metadata = { title: "About" }

// from the experience and gear lists on denslab-porto, plus the lenses in these albums' EXIF
const experience = [
  {
    period: "2024 — now",
    title: "Photographer, videographer & content creator",
    place: "Denslab / Cinemichi Production",
  },
  { period: "2020 — 2023", title: "IT support & mentorship", place: "SKADIK 501 WINGDIK 500/UM" },
  { period: "2018 — 2019", title: "Staff IT EDP", place: "PT. Sinar Continental" },
]

const lists: { label: string; items: string[] }[] = [
  {
    label: "Kit",
    items: [
      "Sony A6700",
      "Pentax Spotmatic SP II",
      "Zeiss 24mm F1.8",
      "SMC Takumar 50mm F1.8",
      "Sigma 16mm and 30mm F1.4, 18-50mm F2.8",
    ],
  },
  { label: "Edit", items: ["Lightroom", "Photoshop", "DaVinci Resolve"] },
]

export default function AboutPage() {
  return (
    <>
      <section className="grid gap-12 pt-20 sm:pt-32 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-5 md:col-start-1">
          <Photo photo={portrait} width={1400} priority sizes="(min-width: 768px) 40vw, 100vw" />
          <p className="pt-3 font-mono text-[11px] text-muted-foreground">Portrait, {site.city}</p>
        </div>

        <div className="flex flex-col gap-10 md:col-span-6 md:col-start-7 md:pt-24">
          <h1 className="text-5xl font-extralight tracking-[-0.04em] sm:text-7xl">About</h1>
          <div className="flex max-w-prose flex-col gap-5 text-lg leading-relaxed font-light">
            <p>
              Hello, I&apos;m {site.name}: IT engineer by day, photographer by compulsion, based in {site.based}.
            </p>
            <p className="text-muted-foreground">
              I build the tool, then I point it at something worth looking at. Half the work is the code. The other
              half is knowing where to stand. I&apos;d rather show one honest frame than a hundred polished ones.
            </p>
            <p className="text-muted-foreground">
              I have been photographing since {site.since}: portraits and cosplay, in the studio and out on the street,
              and whatever a trip leaves on the card. Since 2024 I run Cinemichi Production, the photography and
              videography side of Denslab.
            </p>
          </div>
        </div>
      </section>

      <section className="grid gap-12 pt-32 sm:pt-44 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-5 md:col-start-1">
          <h2 className="font-mono text-[11px] text-muted-foreground">Experience</h2>
          <Separator className="my-4" />
          <ol className="flex flex-col gap-5 text-sm">
            {experience.map((e) => (
              <li key={e.period} className="grid grid-cols-[6.5rem_1fr] gap-x-4">
                <span className="font-mono text-[11px] leading-5 text-muted-foreground">{e.period}</span>
                <span>
                  {e.title}
                  <span className="block text-muted-foreground">{e.place}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
        {lists.map((f, i) => (
          <div key={f.label} className={i === 0 ? "md:col-span-3 md:col-start-7" : "md:col-span-2 md:col-start-11"}>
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
