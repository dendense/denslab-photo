"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { Navbar, NavbarActions, NavbarBrand, NavbarLink, NavbarLinks, NavbarMenu } from "@/components/ui/navbar"
import { DropdownMenuItem } from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"
import { nav, site } from "@/lib/site"

/**
 * Dens-UI Navbar with the panel taken away: no fill, no ring, no shadow,
 * so the bar reads as type sitting on the canvas.
 */
export function SiteHeader({ overlay = false }: { overlay?: boolean }) {
  const pathname = usePathname()
  const isActive = (href: string) => pathname.startsWith(href.replace(/\/$/, ""))

  return (
    <header className={cn("z-30 w-full px-[var(--gutter)] pt-4 sm:pt-6", overlay && "absolute inset-x-0 top-0")}>
      <Navbar variant="plain" className="h-12 py-0">
        <NavbarBrand asChild>
          <Link href="/" className="flex-col items-start gap-0 leading-tight">
            <span className="text-[15px] font-semibold tracking-[-0.01em]">{site.name}</span>
            <span className="font-mono text-[11px] font-normal text-muted-foreground">{site.role} · {site.city}</span>
          </Link>
        </NavbarBrand>

        <NavbarLinks className="mr-0 ml-auto gap-2">
          {nav.map((item) => (
            <NavbarLink key={item.href} asChild active={isActive(item.href)}>
              <Link href={item.href}>{item.label}</Link>
            </NavbarLink>
          ))}
        </NavbarLinks>

        <NavbarActions className="md:hidden">
          <NavbarMenu>
            {nav.map((item) => (
              <DropdownMenuItem key={item.href} asChild>
                <Link href={item.href}>{item.label}</Link>
              </DropdownMenuItem>
            ))}
          </NavbarMenu>
        </NavbarActions>
      </Navbar>
    </header>
  )
}
