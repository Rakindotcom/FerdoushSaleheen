"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Images } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type TouchEvent } from "react";

import { galleryItems } from "@/lib/gallery-data";
import type { SiteLocale } from "@/lib/locale";

const cloneCount = 3;
const extendedGalleryItems = [
  ...galleryItems.slice(-cloneCount),
  ...galleryItems,
  ...galleryItems.slice(0, cloneCount),
];

function getPhotoIndex(trackIndex: number) {
  return (trackIndex - cloneCount + galleryItems.length) % galleryItems.length;
}

export function HomePhotoCarousel({ locale }: { locale: SiteLocale }) {
  const [trackIndex, setTrackIndex] = useState(cloneCount);
  const [visiblePhotoCount, setVisiblePhotoCount] = useState(1);
  const [isAnimating, setIsAnimating] = useState(false);
  const [paused, setPaused] = useState(false);
  const viewportRef = useRef<HTMLDivElement>(null);
  const touchStart = useRef<{ clientX: number; clientY: number } | null>(null);
  const isEn = locale === "en";
  const activeIndex = getPhotoIndex(trackIndex);
  const galleryHref = isEn ? "/en/gallery" : "/gallery";

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const updateVisiblePhotoCount = () => {
      setVisiblePhotoCount(Number(getComputedStyle(viewport).getPropertyValue("--photo-columns")));
    };

    updateVisiblePhotoCount();
    const resizeObserver = new ResizeObserver(updateVisiblePhotoCount);
    resizeObserver.observe(viewport);
    return () => resizeObserver.disconnect();
  }, []);

  const movePhoto = useCallback((direction: -1 | 1) => {
    if (isAnimating) return;

    const animate = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setIsAnimating(animate);
    setTrackIndex((current) => {
      const next = current + direction;
      return animate ? next : cloneCount + getPhotoIndex(next);
    });
  }, [isAnimating]);

  useEffect(() => {
    if (visiblePhotoCount < 2 || paused || isAnimating || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setTimeout(() => movePhoto(1), 5500);
    return () => window.clearTimeout(timer);
  }, [isAnimating, movePhoto, paused, visiblePhotoCount]);

  const handleTrackTransitionEnd = (event: React.TransitionEvent<HTMLDivElement>) => {
    if (event.currentTarget !== event.target || event.propertyName !== "transform") return;

    setIsAnimating(false);
    setTrackIndex((current) => cloneCount + getPhotoIndex(current));
  };

  function handleTouchEnd(event: TouchEvent<HTMLDivElement>) {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start || event.touches.length) return;

    const end = event.changedTouches[0];
    const horizontalDistance = end.clientX - start.clientX;
    const verticalDistance = end.clientY - start.clientY;
    if (Math.abs(horizontalDistance) > Math.max(36, Math.abs(verticalDistance))) {
      movePhoto(horizontalDistance < 0 ? 1 : -1);
    }
  }

  return (
    <section
      id="gallery-preview"
      className="relative overflow-hidden border-b border-white/[0.06] bg-[#080807] py-24 md:py-32"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
      }}
    >
      <div className="pointer-events-none absolute -right-40 top-20 size-[30rem] rounded-full bg-[#d6a642]/[0.07] blur-[130px]" />
      <div className="page-shell relative">
        <div className="mb-8 flex flex-col justify-between gap-7 md:mb-12 md:flex-row md:items-end">
          <div>
            <span className="eyebrow mb-5">{isEn ? "In pictures" : "ছবিতে পথচলা"}</span>
            <h2 className="section-title text-balance">
              {isEn ? (
                <>Moments, milestones &amp; <span className="gold-text">memories</span></>
              ) : (
                <>মুহূর্ত, অর্জন ও <span className="gold-text">স্মৃতির অ্যালবাম</span></>
              )}
            </h2>
          </div>
          <div className="max-w-md md:text-right">
            <p className="text-sm leading-7 text-[#918d84] md:text-base">
              {isEn
                ? "Selected moments from academic life, international events, media features, publications, and personal journeys."
                : "একাডেমিক জীবন, আন্তর্জাতিক আয়োজন, গণমাধ্যম, প্রকাশনা এবং ব্যক্তিগত পথচলার নির্বাচিত কিছু মুহূর্ত।"}
            </p>
            <Link href={galleryHref} className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[#e8bd64] transition hover:text-white">
              <Images className="size-4" />
              {isEn ? "View full gallery" : "সম্পূর্ণ গ্যালারি দেখুন"}
            </Link>
          </div>
        </div>

        <div className="overflow-hidden rounded-3xl border border-white/[0.09] bg-[#0e0e0c] shadow-[0_35px_100px_-55px_rgba(214,166,66,.35)] md:rounded-[2rem]">
          <div className="bg-black p-3 md:p-4">
            <div
              ref={viewportRef}
              className="touch-pan-y touch-pinch-zoom overflow-hidden [--photo-columns:1] [--photo-step:calc((100%+1rem)/var(--photo-columns))] md:[--photo-columns:2] lg:[--photo-columns:3]"
              onTouchStart={(event) => {
                touchStart.current = event.touches.length === 1 ? event.touches[0] : null;
              }}
              onTouchEnd={handleTouchEnd}
              onTouchCancel={() => {
                touchStart.current = null;
              }}
            >
              <div
                className="flex gap-4"
                onTransitionEnd={handleTrackTransitionEnd}
                style={{
                  transform: `translate3d(calc(-${trackIndex} * var(--photo-step)), 0, 0)`,
                  transition: isAnimating ? "transform 450ms cubic-bezier(0.22, 1, 0.36, 1)" : "none",
                }}
              >
                {extendedGalleryItems.map((item, itemIndex) => {
                  const isVisible = itemIndex >= trackIndex && itemIndex < trackIndex + visiblePhotoCount;

                  return (
                    <div
                      key={`${item.id}-${itemIndex}`}
                      aria-hidden={!isVisible}
                      className="relative aspect-square max-h-96 shrink-0 basis-[calc(var(--photo-step)-1rem)] overflow-hidden rounded-2xl border border-white/10 bg-[#0b0b0a] md:aspect-auto md:h-72 lg:h-80"
                    >
                      <Image
                        src={item.src}
                        alt={isEn ? item.altEn : item.altBn}
                        fill
                        sizes="(min-width: 1280px) 384px, (min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                        className="object-contain lg:object-cover"
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 border-t border-white/[0.08] p-3 sm:gap-4 sm:px-6">
            <button
              type="button"
              onClick={() => movePhoto(-1)}
              aria-disabled={isAnimating}
              aria-label={isEn ? "Show previous photo" : "আগের ছবি দেখুন"}
              className="grid size-11 shrink-0 place-items-center rounded-full border border-white/10 text-white transition hover:border-[#d6a642]/60 hover:bg-[#d6a642]/15"
            >
              <ChevronLeft className="size-5" />
            </button>
            <div className="flex flex-1 items-center gap-3 sm:gap-4">
              <span className="shrink-0 text-xs tabular-nums text-white/70" aria-live={paused || visiblePhotoCount === 1 ? "polite" : "off"}>
                {String(activeIndex + 1).padStart(2, "0")} / {String(galleryItems.length).padStart(2, "0")}
              </span>
              <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/10" aria-hidden="true">
                <div
                  className="h-full rounded-full bg-[#d6a642] motion-safe:transition-[width] motion-safe:duration-500"
                  style={{ width: `${((activeIndex + 1) / galleryItems.length) * 100}%` }}
                />
              </div>
            </div>
            <button
              type="button"
              onClick={() => movePhoto(1)}
              aria-disabled={isAnimating}
              aria-label={isEn ? "Show next photo" : "পরের ছবি দেখুন"}
              className="grid size-11 shrink-0 place-items-center rounded-full border border-white/10 text-white transition hover:border-[#d6a642]/60 hover:bg-[#d6a642]/15"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
