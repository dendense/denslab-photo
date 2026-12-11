import type { Metadata } from "next"
import { ArrowUpRightIcon } from "lucide-react"

import { CopyEmail } from "@/components/copy-email"
import { Badge, StatusDot } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { site } from "@/lib/site"

export const metadata: Metadata = {
  title: "Hire",
  description: `Commission ${site.name} for portrait, editorial, event or architecture photography.`,
}

const services = [
  {
    title: "Portrait",
    body: "Personal and professional portraits, on location or in natural-light studio. Half-day or full-day sessions.",
  },
  {
    title: "Editorial & brand",
    body: "Stories for magazines, product and lookbook work for small brands who want photographs, not content.",
  },
  {
    title: "Weddings & events",
    body: "Intimate ceremonies and gatherings, documented quietly. Up to 80 guests, so I can see everyone.",
  },
  {
    title: "Architecture & interiors",
    body: "Houses, cafés, hotels and studios, photographed when the light suits the building, not the schedule.",
  },
]

const steps = [
  { title: "Write to me", body: "Tell me what you need, where and when. A few reference images help." },
  { title: "A short call", body: "We agree on the brief, the shot list and a fixed quote. No surprises later." },
  { title: "The shoot", body: "Small crew, unhurried pace. Usually one day or less." },
  { title: "Delivery", body: "A hand-graded selection in a private gallery within 10 working days." },
]

const pad = (n: number) => String(n).padStart(2, "0")

export default function HirePage() {
  return (
    <>
      <header className="grid gap-10 pt-20 pb-28 sm:pt-32 sm:pb-40 md:grid-cols-12 md:gap-8">
        <div className="flex flex-col gap-6 md:col-span-8">
          <Badge variant="outline" className="gap-2 font-mono text-[11px] font-normal">
            <StatusDot /> Booking from January 2027
          </Badge>
          <h1 className="text-5xl font-extralight tracking-[-0.04em] sm:text-7xl">
            Hire me for
            <br />
            your next story.
          </h1>
        </div>
        <p className="max-w-xs self-end leading-relaxed text-muted-foreground md:col-span-3 md:col-start-10">
          Based in {site.city}. Available for commissions across Indonesia and, with enough notice, anywhere else.
        </p>
      </header>

      {/* contact first: the reason anyone is on this page */}
      <section aria-labelledby="contact" className="grid gap-12 md:grid-cols-12 md:gap-8">
        <div className="flex flex-col gap-5 md:col-span-7">
          <h2 id="contact" className="font-mono text-[11px] text-muted-foreground">
            Email
          </h2>
          <a
            href={`mailto:${site.email}?subject=${encodeURIComponent("Photography enquiry")}`}
            className="w-fit text-3xl font-light tracking-[-0.03em] break-all underline decoration-1 underline-offset-[10px] outline-none hover:decoration-2 focus-visible:ring-2 focus-visible:ring-ring sm:text-5xl"
          >
            {site.email}
          </a>
          <div>
            <CopyEmail email={site.email} />
          </div>
        </div>

        <div className="flex flex-col gap-5 md:col-span-4 md:col-start-9">
          <h2 className="font-mono text-[11px] text-muted-foreground">Or send a message</h2>
          <ul>
            {site.social.filter((s) => s.contact).map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between gap-4 border-b border-border py-4 outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span className="text-xl font-light">{s.label}</span>
                  <span className="flex items-center gap-2 font-mono text-[11px] text-muted-foreground transition-colors group-hover:text-foreground">
                    {s.handle}
                    <ArrowUpRightIcon className="size-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="services" className="pt-32 sm:pt-44">
        <h2 id="services" className="font-mono text-[11px] text-muted-foreground">
          What I photograph
        </h2>
        <Separator className="mt-4" />
        <ol>
          {services.map((s, i) => (
            <li key={s.title} className="grid gap-3 border-b border-border py-8 md:grid-cols-12 md:gap-8">
              <span className="font-mono text-[11px] text-muted-foreground md:col-span-1">{pad(i + 1)}</span>
              <h3 className="text-2xl font-light tracking-[-0.02em] md:col-span-5">{s.title}</h3>
              <p className="max-w-md leading-relaxed text-muted-foreground md:col-span-5 md:col-start-8">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="process" className="pt-32 sm:pt-44">
        <h2 id="process" className="font-mono text-[11px] text-muted-foreground">
          How it works
        </h2>
        <ol className="grid gap-10 pt-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {steps.map((s, i) => (
            <li key={s.title} className="flex flex-col gap-3 border-t border-foreground pt-5">
              <span className="font-mono text-[11px] text-muted-foreground">{pad(i + 1)}</span>
              <h3 className="text-lg font-normal">{s.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  )
}
