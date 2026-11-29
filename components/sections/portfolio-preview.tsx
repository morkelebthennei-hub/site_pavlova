"use client"

import Link from "next/link"
import { useState } from "react"

import portfolio from "@/content/portfolio.json"
import { Button } from "@/components/ui/button"
import { PortfolioCarousel } from "@/components/portfolio/portfolio-carousel"
import { PortfolioFilter } from "@/components/portfolio/portfolio-filter"

export function PortfolioPreview() {
  const [category, setCategory] = useState("all")
  const items =
    category === "all"
      ? portfolio
      : portfolio.filter((work) => work.category === category)

  return (
    <section id="portfolio" className="mx-auto max-w-5xl px-4 py-16">
      <div className="flex items-end justify-between gap-4">
        <h2 className="text-3xl font-semibold tracking-tight">Портфолио</h2>
        <Button render={<Link href="/portfolio" />} nativeButton={false} variant="link">
          Все работы
        </Button>
      </div>
      <div className="mt-6">
        <PortfolioFilter value={category} onChange={setCategory} />
      </div>
      <div className="mt-8">
        {/* key={category} — карусель начинает с первой работы группы */}
        <PortfolioCarousel key={category} items={items} />
      </div>
    </section>
  )
}
