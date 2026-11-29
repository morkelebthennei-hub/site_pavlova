"use client"

import categories from "@/content/portfolio-categories.json"
import { Button } from "@/components/ui/button"

// Кнопки-переключатели тематик портфолио.
// Список групп — content/portfolio-categories.json,
// категория каждой работы — поле category в content/portfolio.json.
export function PortfolioFilter({
  value,
  onChange,
}: {
  value: string
  onChange: (category: string) => void
}) {
  return (
    <div
      className="flex flex-wrap gap-2"
      role="group"
      aria-label="Фильтр портфолио по тематикам"
    >
      {categories.map((c) => (
        <Button
          key={c.id}
          variant={value === c.id ? "default" : "outline"}
          size="lg"
          aria-pressed={value === c.id}
          onClick={() => onChange(c.id)}
        >
          {c.label}
        </Button>
      ))}
    </div>
  )
}
