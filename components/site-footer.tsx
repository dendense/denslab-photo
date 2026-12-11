import { Footer, FooterBottom } from "@/components/ui/footer"
import { site } from "@/lib/site"

/** Dens-UI Footer reduced to its bottom rule: one quiet line at the foot of the canvas. */
export function SiteFooter() {
  return (
    <Footer className="mt-auto gap-0 bg-transparent px-[var(--gutter)] pt-24 pb-8 ring-0 sm:px-[var(--gutter)] sm:pt-32 sm:pb-10">
      <FooterBottom className="font-mono text-[11px]">
        <span>
          © {new Date().getFullYear()} {site.name}. All photographs reserved.
        </span>
        <ul className="flex gap-5">
          {site.social.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="transition-colors outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
              >
                {s.label}
              </a>
            </li>
          ))}
          <li>
            <a href={`mailto:${site.email}`} className="transition-colors hover:text-foreground">
              Email
            </a>
          </li>
        </ul>
      </FooterBottom>
    </Footer>
  )
}
