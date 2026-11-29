"use client"

import Image from "next/image"
import Link from "next/link"
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"

import {
  Dialog,
  DialogClose,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

type PortfolioItem = {
  placeholder?: string
  id: string
  title: string
  description: string
  image: string
  video?: string
}

export function PortfolioCard({ item }: { item: PortfolioItem }) {
  return (
    <Dialog>
      <figure className="glass flex h-full flex-col overflow-hidden rounded-2xl border border-border">
        <DialogTrigger
          className="relative block aspect-square w-full cursor-zoom-in overflow-hidden border-0 bg-transparent p-0 text-left"
          aria-label={`Открыть «${item.title}» в полном размере`}
        >
          <Image
            src={item.image}
            alt={item.title}
            fill
            sizes="(min-width: 768px) 480px, 100vw"
            className="object-cover"
          />
          {item.placeholder && (
            <span className="absolute top-3 left-3 rounded-full bg-background/80 px-2.5 py-1 text-xs font-medium text-foreground backdrop-blur-sm">
              {item.placeholder}
            </span>
          )}
        </DialogTrigger>
        <figcaption className="flex-1 p-5">
          <h3 className="font-medium">{item.title}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
        </figcaption>
      </figure>

      <DialogPortal>
        <DialogOverlay className="bg-black/85" />
        <DialogPrimitive.Popup
          data-slot="dialog-content"
          className="fixed top-1/2 left-1/2 z-50 -translate-x-1/2 -translate-y-1/2 outline-none duration-100 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95"
        >
          <DialogTitle className="sr-only">{item.title}</DialogTitle>
          <DialogClose
            className="relative block h-[85vh] w-[85vw] cursor-zoom-out overflow-hidden border-0 bg-transparent p-0"
            aria-label={`Закрыть просмотр «${item.title}»`}
          >
            {item.video ? (
              <video
                src={item.video}
                poster={item.image}
                autoPlay
                muted
                playsInline
                className="h-full w-full object-contain"
              />
            ) : (
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="85vw"
                className="animate-reveal object-contain"
              />
            )}
          </DialogClose>
          <Link
            href={`/interior?work=${item.id}`}
            className="absolute bottom-5 left-1/2 z-10 -translate-x-1/2 rounded-full border border-border bg-background/85 px-4 py-2 text-sm font-medium whitespace-nowrap backdrop-blur-sm transition-colors hover:bg-background"
          >
            В интерьере →
          </Link>
        </DialogPrimitive.Popup>
      </DialogPortal>
    </Dialog>
  )
}
