import * as React from "react"
import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react"

import { AlbumGallery } from "@/components/album-gallery"
import { Separator } from "@/components/ui/separator"
import { albums, getAlbum } from "@/lib/works"

export const dynamicParams = false

export function generateStaticParams() {
  return albums.map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: PageProps<"/works/[slug]">): Promise<Metadata> {
  const album = getAlbum((await params).slug)
  return album ? { title: album.title, description: album.summary } : {}
}

export default async function AlbumPage({ params }: PageProps<"/works/[slug]">) {
  const { slug } = await params
  const album = getAlbum(slug)
  if (!album) notFound()

  const i = albums.indexOf(album)
  const prev = albums[(i - 1 + albums.length) % albums.length]
  const next = albums[(i + 1) % albums.length]

  return (
    <article>
      <header className="grid gap-8 pt-16 pb-24 sm:pt-28 sm:pb-36 md:grid-cols-12">
        <div className="flex flex-col gap-4 md:col-span-7">
          <Link
            href="/works/"
            className="inline-flex w-fit items-center gap-2 font-mono text-[11px] text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ArrowLeftIcon className="size-3" /> All works
          </Link>
          <h1 className="text-5xl font-extralight tracking-[-0.04em] sm:text-7xl">{album.title}</h1>
        </div>
        <div className="flex max-w-sm flex-col gap-4 self-end md:col-span-4 md:col-start-9">
          <p className="leading-relaxed">{album.summary}</p>
          <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 font-mono text-[11px] text-muted-foreground">
            {album.location && (
              <>
                <dt>Place</dt>
                <dd className="text-foreground">{album.location}</dd>
              </>
            )}
            <dt>Year</dt>
            <dd className="text-foreground">{album.year}</dd>
            <dt>Frames</dt>
            <dd className="text-foreground">{album.photos.length}</dd>
            {album.credits?.map(({ role, names }) => (
              <React.Fragment key={role}>
                <dt>{role}</dt>
                <dd className="flex flex-wrap gap-x-2 text-foreground">
                  {names.map((name) =>
                    name.startsWith("@") ? (
                      <a
                        key={name}
                        href={`https://instagram.com/${name.slice(1)}`}
                        target="_blank"
                        rel="noreferrer"
                        className="underline-offset-4 hover:underline"
                      >
                        {name}
                      </a>
                    ) : (
                      <span key={name}>{name}</span>
                    )
                  )}
                </dd>
              </React.Fragment>
            ))}
            {album.gear?.map((g, i) => (
              <React.Fragment key={g}>
                <dt>{i === 0 ? "Camera" : i === 1 ? "Lens" : ""}</dt>
                <dd className="text-foreground">{g}</dd>
              </React.Fragment>
            ))}
          </dl>
        </div>
      </header>

      <AlbumGallery title={album.title} photos={album.photos} mono={album.mono} layout={album.layout} />

      <Separator className="mt-32 sm:mt-48" />
      <nav aria-label="More albums" className="grid grid-cols-2 gap-8 pt-8">
        <Link href={`/works/${prev.slug}/`} className="group flex flex-col gap-1 outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <span className="inline-flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
            <ArrowLeftIcon className="size-3" /> Previous
          </span>
          <span className="text-xl font-light decoration-1 underline-offset-8 group-hover:underline sm:text-2xl">{prev.title}</span>
        </Link>
        <Link
          href={`/works/${next.slug}/`}
          className="group flex flex-col items-end gap-1 text-right outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span className="inline-flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
            Next <ArrowRightIcon className="size-3" />
          </span>
          <span className="text-xl font-light decoration-1 underline-offset-8 group-hover:underline sm:text-2xl">{next.title}</span>
        </Link>
      </nav>
    </article>
  )
}
