import Image from "next/image"

import { cn } from "@/lib/utils"
import { type Photo as PhotoType, photoUrl } from "@/lib/works"

/** A photograph at its own aspect ratio, with a quiet placeholder while it loads. */
export function Photo({
  photo,
  width = 1600,
  mono,
  sizes = "(min-width: 1024px) 60vw, 100vw",
  priority,
  className,
}: {
  photo: PhotoType
  width?: number
  mono?: boolean
  sizes?: string
  priority?: boolean
  className?: string
}) {
  return (
    <Image
      src={photoUrl(photo, width, mono)}
      alt={photo.alt}
      width={photo.w}
      height={photo.h}
      sizes={sizes}
      priority={priority}
      draggable={false}
      className={cn("block h-auto w-full bg-muted", className)}
    />
  )
}
