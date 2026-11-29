"use client"

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel"
import { PortfolioCard } from "@/components/portfolio/portfolio-card"

type PortfolioItem = {
  id: string
  title: string
  description: string
  image: string
}

export function PortfolioCarousel({ items }: { items: PortfolioItem[] }) {
  return (
    // loop только когда работ больше, чем видно одновременно (3 на десктопе):
    // с зацикливанием 1–2 слайдов Embla некорректно прокручивает
    <Carousel opts={{ align: "start", loop: items.length > 3 }} className="px-1">
      <CarouselContent>
        {items.map((item) => (
          <CarouselItem key={item.id} className="sm:basis-1/2 md:basis-1/3">
            <PortfolioCard item={item} />
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="max-[1120px]:left-2!" />
      <CarouselNext className="max-[1120px]:right-2!" />
    </Carousel>
  )
}
