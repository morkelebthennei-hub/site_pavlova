"use client"

import { useState } from "react"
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
  // Дополнительные фото работы (ракурсы, крупный план) — переключаются в просмотре.
  variants?: string[]
}

export function PortfolioCard({ item }: { item: PortfolioItem }) {
  // Какой вариант показан в просмотре: null — основное (видео/фото), 0..n — фото из variants.
  const [variant, setVariant] = useState<number | null>(null)
  const variants = item.variants ?? []

  return (
    <Dialog onOpenChange={() => setVariant(null)}>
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
          className="fixed top-1/2 left-1/2 z-50 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center outline-none duration-100 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95"
        >
          <DialogTitle className="sr-only">{item.title}</DialogTitle>
          <DialogClose
            className={`relative block w-[85vw] cursor-zoom-out overflow-hidden border-0 bg-transparent p-0 ${
              variants.length > 0 ? "h-[68vh]" : "h-[85vh]"
            }`}
            aria-label={`Закрыть просмотр «${item.title}»`}
          >
            {variant !== null ? (
              <Image
                key={variants[variant]}
                src={variants[variant]}
                alt={`${item.title} — вариант ${variant + 1}`}
                fill
                sizes="85vw"
                className="animate-reveal object-contain"
              />
            ) : item.video ? (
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

          {variants.length > 0 && (
            <div className="mt-3 flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => setVariant(null)}
                aria-pressed={variant === null}
                aria-label={item.video ? "Видео-эффект" : "Основное фото"}
                className={`relative h-16 w-16 overflow-hidden rounded-lg border transition-all ${
                  variant === null
                    ? "ring-2 ring-primary ring-offset-2 ring-offset-black/85"
                    : "opacity-60 hover:opacity-100"
                }`}
              >
                <Image
                  src={item.image}
                  alt=""
                  fill
                  sizes="64px"
                  className="object-cover"
                />
                {item.video && (
                  <span className="absolute inset-0 flex items-center justify-center bg-black/35 text-lg text-white">
                    ▶
                  </span>
                )}
              </button>
              {variants.map((src, index) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setVariant(index)}
                  aria-pressed={variant === index}
                  aria-label={`Вариант ${index + 1}`}
                  className={`relative h-16 w-16 overflow-hidden rounded-lg border transition-all ${
                    variant === index
                      ? "ring-2 ring-primary ring-offset-2 ring-offset-black/85"
                      : "opacity-60 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={src}
                    alt=""
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          )}

          <Link
            href={`/interior?work=${item.id}`}
            className={
              variants.length > 0
                ? "mt-3 inline-block rounded-full border border-border bg-background/85 px-4 py-2 text-sm font-medium whitespace-nowrap backdrop-blur-sm transition-colors hover:bg-background"
                : "absolute bottom-5 left-1/2 z-10 -translate-x-1/2 rounded-full border border-border bg-background/85 px-4 py-2 text-sm font-medium whitespace-nowrap backdrop-blur-sm transition-colors hover:bg-background"
            }
          >
            В интерьере →
          </Link>
        </DialogPrimitive.Popup>
      </DialogPortal>
    </Dialog>
  )
}
