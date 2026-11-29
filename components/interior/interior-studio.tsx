"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import contacts from "@/content/contacts.json";
import interiors from "@/content/interiors.json";
import portfolio from "@/content/portfolio.json";

type Work = (typeof portfolio)[number];
type Interior = (typeof interiors)[number];

// Мягкое тёплое свечение вокруг работы — имитация подсветки витража.
const GLOW_FILTER =
  "drop-shadow(0 0 25px rgba(255, 214, 150, 0.6)) drop-shadow(0 0 80px rgba(255, 190, 110, 0.45))";

export function InteriorStudio() {
  const searchParams = useSearchParams();
  const initialWork =
    portfolio.find((work) => work.id === searchParams.get("work")) ??
    portfolio[0];

  const [work, setWork] = useState<Work>(initialWork);
  const [interior, setInterior] = useState<Interior>(interiors[0]);
  const [glow, setGlow] = useState(true);
  const [downloading, setDownloading] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);

  const artworkStyle = useMemo(
    () => ({
      left: `${interior.cx * 100}%`,
      top: `${interior.cy * 100}%`,
      width: `${interior.maxW * 100}%`,
      height: `${interior.maxH * 100}%`,
    }),
    [interior],
  );

  const handleDownload = useCallback(async () => {
    setDownloading(true);
    try {
      const loadImage = (src: string) =>
        new Promise<HTMLImageElement>((resolve, reject) => {
          const img = new window.Image();
          img.onload = () => resolve(img);
          img.onerror = reject;
          img.src = src;
        });

      const [roomImg, artImg] = await Promise.all([
        loadImage(interior.image),
        loadImage(work.image),
      ]);

      const canvas = document.createElement("canvas");
      canvas.width = roomImg.naturalWidth;
      canvas.height = roomImg.naturalHeight;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      ctx.drawImage(roomImg, 0, 0);

      // Прямоугольник работы: вписываем в зону (maxW × maxH) с сохранением пропорций.
      const zoneW = interior.maxW * canvas.width;
      const zoneH = interior.maxH * canvas.height;
      const scale = Math.min(
        zoneW / artImg.naturalWidth,
        zoneH / artImg.naturalHeight,
      );
      const artW = artImg.naturalWidth * scale;
      const artH = artImg.naturalHeight * scale;
      const artX = interior.cx * canvas.width - artW / 2;
      const artY = interior.cy * canvas.height - artH / 2;

      if (glow) {
        ctx.save();
        ctx.shadowColor = "rgba(255, 200, 120, 0.75)";
        ctx.shadowBlur = canvas.width * 0.04;
        ctx.drawImage(artImg, artX, artY, artW, artH);
        ctx.restore();
      }
      ctx.drawImage(artImg, artX, artY, artW, artH);

      const link = document.createElement("a");
      link.download = `art-ohrey-${work.id}-${interior.id}.jpg`;
      link.href = canvas.toDataURL("image/jpeg", 0.9);
      link.click();
    } finally {
      setDownloading(false);
    }
  }, [work, interior, glow]);

  return (
    <div className="space-y-8">
      {/* Сцена: интерьер + работа на стене */}
      <div
        ref={stageRef}
        className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border"
      >
        <Image
          src={interior.image}
          alt={`Интерьер: ${interior.label}`}
          fill
          sizes="(max-width: 56rem) 100vw, 56rem"
          className="object-cover"
          priority
        />
        <div
          className="absolute flex -translate-x-1/2 -translate-y-1/2 items-center justify-center"
          style={artworkStyle}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- нужны точные пиксельные пропорции оригинала */}
          <img
            src={work.image}
            alt={work.title}
            className="max-h-full max-w-full rounded-[2px] object-contain transition-[filter] duration-500"
            style={{ filter: glow ? GLOW_FILTER : undefined }}
          />
        </div>
      </div>

      {/* Выбор работы */}
      <div>
        <h2 className="text-lg font-medium">1. Выберите работу</h2>
        <div className="mt-4 flex gap-3 overflow-x-auto pb-2">
          {portfolio.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setWork(item)}
              className={cn(
                "group relative w-20 shrink-0 overflow-hidden rounded-lg border transition-all",
                item.id === work.id
                  ? "ring-2 ring-primary ring-offset-2 ring-offset-background"
                  : "opacity-70 hover:opacity-100",
              )}
              aria-pressed={item.id === work.id}
              aria-label={item.title}
            >
              <Image
                src={item.image}
                alt={item.title}
                width={160}
                height={200}
                className="aspect-[3/4] w-full object-cover"
              />
            </button>
          ))}
        </div>
        <p className="mt-2 text-sm text-muted-foreground">
          {work.title} — {work.description}
        </p>
      </div>

      {/* Выбор интерьера */}
      <div>
        <h2 className="text-lg font-medium">2. Выберите интерьер</h2>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {interiors.map((room) => (
            <button
              key={room.id}
              type="button"
              onClick={() => setInterior(room)}
              className={cn(
                "overflow-hidden rounded-lg border text-left transition-all",
                room.id === interior.id
                  ? "ring-2 ring-primary ring-offset-2 ring-offset-background"
                  : "opacity-70 hover:opacity-100",
              )}
              aria-pressed={room.id === interior.id}
            >
              <Image
                src={room.image}
                alt={room.label}
                width={320}
                height={180}
                className="aspect-[16/9] w-full object-cover"
              />
              <span className="block px-2 py-1.5 text-sm">{room.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Действия */}
      <div className="flex flex-wrap items-center gap-3">
        <label className="flex cursor-pointer items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={glow}
            onChange={(event) => setGlow(event.target.checked)}
            className="size-4 accent-primary"
          />
          Подсветка витража
        </label>
        <Button onClick={handleDownload} disabled={downloading}>
          {downloading ? "Сохраняю…" : "Скачать картинку"}
        </Button>
        <Button
          render={
            <a
              href={contacts.telegram.url}
              target="_blank"
              rel="noopener noreferrer"
            />
          }
          nativeButton={false}
          variant="outline"
        >
          Хочу такую — написать в Telegram
        </Button>
      </div>
    </div>
  );
}
