import Link from "next/link";

import { Button } from "@/components/ui/button";

/**
 * Страница 404 «Разбитый витраж»: цифры 404 собраны из цветных осколков
 * в фирменных цветах логотипа (--logo-c1…c6), разделённых тёмными швами
 * свинцового переплёта, поверх — тонкие трещины. Осколки внутри цифр
 * обрезаются clipPath с текстом.
 */

// Мозаика осколков, покрывающая весь viewBox 640x280.
// fill — номер фирменного цвета (--logo-cN).
const SHARDS: { points: string; fill: number; opacity?: number }[] = [
  { points: "0,0 180,0 120,110 0,90", fill: 1 },
  { points: "180,0 340,0 300,80 120,110", fill: 2 },
  { points: "340,0 520,0 470,60 300,80", fill: 3 },
  { points: "520,0 640,0 640,70 470,60", fill: 4 },
  { points: "0,90 120,110 90,200 0,190", fill: 4, opacity: 0.85 },
  { points: "120,110 300,80 320,170 90,200", fill: 5 },
  { points: "300,80 470,60 500,150 320,170", fill: 1, opacity: 0.9 },
  { points: "470,60 640,70 640,160 500,150", fill: 2 },
  { points: "0,190 90,200 140,280 0,280", fill: 3 },
  { points: "90,200 320,170 300,280 140,280", fill: 2, opacity: 0.85 },
  { points: "320,170 500,150 520,280 300,280", fill: 4 },
  { points: "500,150 640,160 640,280 520,280", fill: 1 },
];

// Тонкие трещины поверх осколков.
const CRACKS: string[] = [
  "M150,20 L190,90 L170,140 L215,210",
  "M430,10 L405,70 L445,120 L420,190 L450,255",
  "M560,90 L520,140 L555,200",
  "M60,150 L110,170 L95,235",
];

export default function NotFound() {
  return (
    <section className="relative flex min-h-[70vh] flex-col items-center justify-center gap-8 overflow-hidden px-4 py-16 text-center">
      {/* Мягкое свечение, будто за витражом стоит свет */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 size-[32rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 blur-3xl dark:opacity-35"
        style={{
          background:
            "radial-gradient(circle, var(--logo-c2) 0%, var(--logo-c1) 45%, transparent 70%)",
        }}
      />

      {/* Витражные цифры 404 */}
      <div className="relative w-full max-w-xl">
        <svg
          viewBox="0 0 640 280"
          role="img"
          aria-label="404"
          className="h-auto w-full drop-shadow-[0_0_25px_rgba(106,71,220,0.25)]"
        >
          <defs>
            <clipPath id="notfound-digits">
              <text
                x="320"
                y="228"
                textAnchor="middle"
                fontSize="240"
                fontWeight="600"
                fontFamily="var(--font-brand), serif"
              >
                404
              </text>
            </clipPath>
          </defs>

          <g clipPath="url(#notfound-digits)">
            {SHARDS.map((shard) => (
              <polygon
                key={shard.points}
                points={shard.points}
                fill={`var(--logo-c${shard.fill})`}
                fillOpacity={shard.opacity ?? 1}
                stroke="var(--background)"
                strokeWidth="5"
                strokeLinejoin="round"
              />
            ))}
            {CRACKS.map((d) => (
              <path
                key={d}
                d={d}
                fill="none"
                stroke="var(--logo-c6)"
                strokeWidth="1.5"
                strokeOpacity="0.7"
              />
            ))}
          </g>
        </svg>
      </div>

      <div className="relative space-y-3">
        <h1 className="font-(family-name:--font-brand) text-3xl font-semibold text-balance sm:text-4xl">
          Эта страница разлетелась на осколки
        </h1>
        <p className="mx-auto max-w-md text-muted-foreground">
          Такого адреса у нас нет — возможно, страница переехала или ссылка
          устарела. Но не переживайте: всё самое красивое осталось на месте.
        </p>
      </div>

      <div className="relative flex flex-wrap items-center justify-center gap-3">
        <Button render={<Link href="/" />} nativeButton={false} size="lg">
          На главную
        </Button>
        <Button
          render={<Link href="/portfolio" />}
          nativeButton={false}
          variant="outline"
          size="lg"
        >
          Смотреть портфолио
        </Button>
      </div>
    </section>
  );
}
