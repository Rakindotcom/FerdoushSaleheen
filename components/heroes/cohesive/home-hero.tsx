import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, Headphones } from "lucide-react";

import { HeroEyebrow, HeroFrame } from "@/components/heroes/hero-parts";
import { Button } from "@/components/ui/button";
import { localizePath, type SiteLocale } from "@/lib/locale";
import { cn } from "@/lib/utils";

export function HomeHero({ locale = "bn" }: { locale?: SiteLocale }) {
  const isEn = locale === "en";

  return (
    <HeroFrame locale={locale} home className="pt-24 md:pt-32 lg:pt-36">
      <div className="relative grid gap-y-5 md:grid-cols-[minmax(0,1.08fr)_minmax(0,.92fr)] md:gap-x-8 lg:min-h-[40rem] lg:grid-cols-1 lg:grid-rows-[auto_auto_1fr] lg:justify-items-center lg:gap-0 lg:text-center">
        <div className="pointer-events-none absolute left-1/2 top-48 hidden size-[32rem] -translate-x-1/2 rounded-full bg-[#d6a642]/10 blur-[110px] lg:block" />
        <div className="pointer-events-none absolute inset-x-0 top-24 mx-auto hidden h-px max-w-5xl bg-gradient-to-r from-transparent via-white/10 to-transparent lg:block" />

        <div className="home-hero-intro relative min-w-0 md:self-end">
          <HeroEyebrow>{isEn ? "Academic · Executive · Author" : "শিক্ষাবিদ · নির্বাহী · লেখক"}</HeroEyebrow>
          <h1 className={cn("home-hero-title text-white", !isEn && "home-hero-title-bn")}>
            {isEn ? "Dr. Ferdoush" : "ড. ফেরদৌস"}<br />
            <span className="gold-text">{isEn ? "Saleheen" : "সালেহীন"}</span>
          </h1>
        </div>

        <div className="relative row-start-3 min-w-0 md:col-start-1 md:row-start-2 md:self-start lg:mt-7">
          <p className="max-w-[44ch] text-base leading-7 text-[#d5d1c8] lg:mx-auto lg:max-w-2xl lg:text-balance lg:text-xl lg:font-medium lg:leading-8">
            {isEn ? "Connecting industry experience with education, research, and thoughtful public conversation." : "শিল্পের অভিজ্ঞতাকে শিক্ষা, গবেষণা ও মননশীল জনআলোচনার সঙ্গে যুক্ত করা।"}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 lg:mt-8 lg:justify-center lg:gap-3">
            <Button asChild>
              <Link href={localizePath("/about", locale)}>
                {isEn ? "Explore the profile" : "পরিচিতি দেখুন"}<ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="outline" className="max-lg:border-transparent max-lg:bg-transparent max-lg:px-2 max-lg:text-[#eadcba] max-lg:hover:border-transparent max-lg:hover:bg-white/[0.06] max-lg:hover:text-white">
              <Link href={localizePath("/audiobooks", locale)}>
                <Headphones className="size-4" aria-hidden="true" />{isEn ? "Listen to the audiobook" : "অডিওবুক শুনুন"}
              </Link>
            </Button>
          </div>
        </div>

        <div className="relative row-start-2 min-w-0 md:col-start-2 md:row-span-2 md:row-start-1 md:self-center lg:col-start-1 lg:row-span-1 lg:row-start-3 lg:mt-8 lg:grid lg:min-h-60 lg:w-full lg:max-w-6xl lg:place-items-center lg:self-stretch">
          <div className="pointer-events-none absolute left-1/2 top-8 hidden size-[17rem] -translate-x-1/2 rounded-full border border-[#d6a642]/20 lg:block" />
          <div className="pointer-events-none absolute left-1/2 top-10 hidden size-56 -translate-x-1/2 rounded-full border border-dashed border-white/10 lg:block" />
          <div className="pointer-events-none absolute left-1/2 top-1/2 hidden h-px w-full max-w-5xl -translate-x-1/2 bg-gradient-to-r from-transparent via-[#d6a642]/25 to-transparent lg:block" />

          <div className="absolute left-0 top-12 hidden w-44 text-left lg:block xl:w-56">
            <span className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-[#77736b]">{isEn ? "Experience" : "অভিজ্ঞতা"}</span>
            <p className="mt-3 text-3xl font-medium text-white">20+ <span className="text-sm text-[#8f8a81]">{isEn ? "years" : "বছর"}</span></p>
            <p className="mt-2 text-sm leading-6 text-[#8f8a81]">{isEn ? "Across industry leadership and higher education" : "শিল্প নেতৃত্ব ও উচ্চশিক্ষাজুড়ে"}</p>
          </div>

          <div className="absolute right-0 top-12 hidden w-44 text-right lg:block xl:w-56">
            <span className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-[#77736b]">{isEn ? "Based across" : "কর্মপরিসর"}</span>
            <p className="mt-3 text-xl font-medium text-white">{isEn ? "UAE · Bangladesh" : "ইউএই · বাংলাদেশ"}</p>
            <p className="mt-2 text-sm leading-6 text-[#8f8a81]">{isEn ? "Connecting regional practice with global ideas" : "আঞ্চলিক অভিজ্ঞতা ও বৈশ্বিক ভাবনার সংযোগ"}</p>
          </div>

          <div className="home-hero-portrait relative isolate grid min-h-48 min-w-0 grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] overflow-hidden rounded-[1.625rem] border border-[#e2b568]/30 shadow-[0_20px_48px_-30px_#000] md:block lg:w-full lg:max-w-xl lg:min-h-0 lg:rounded-2xl lg:border-white/10 lg:bg-[#0a0a09]/90 lg:shadow-[0_18px_60px_rgba(0,0,0,.45)] lg:backdrop-blur-xl">
            <div className="relative col-start-2 row-start-1 min-h-full md:aspect-[6/5] lg:hidden">
              <Image
                src="/fsPhoto-cutout.webp"
                alt={isEn ? "Portrait of Dr. Ferdoush Saleheen" : "ড. ফেরদৌস সালেহীনের প্রতিকৃতি"}
                fill
                sizes="(max-width: 767px) 54vw, 46vw"
                className="object-contain object-right-bottom pt-2 drop-shadow-[0_12px_24px_rgba(0,0,0,.32)] md:object-bottom md:pt-5"
              />
            </div>
            <div className="relative col-start-1 row-start-1 self-end py-4 ps-4 sm:ps-6 md:border-t md:border-[#e2b568]/25 md:bg-[#100e0b] md:px-5 lg:border-t-0 lg:bg-transparent lg:px-7">
              <div className="lg:flex lg:items-center lg:justify-center lg:gap-3">
                <span className="block text-[0.6875rem] font-semibold tracking-[0.12em] text-[#f0c86a] uppercase lg:text-[0.65rem] lg:tracking-[0.16em] lg:text-[#d6a642]">{isEn ? "Current role" : "বর্তমান দায়িত্ব"}</span>
                <span className="hidden h-3 w-px bg-white/15 lg:block" />
                <p className="mt-1.5 text-sm font-semibold leading-snug text-[#fff7e7] lg:mt-0 lg:font-medium lg:leading-normal lg:text-white">{isEn ? "Head of Maritime Logistics & SCM" : "মেরিটাইম লজিস্টিকস ও এসসিএম বিভাগের প্রধান"}</p>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#d1c6b2] lg:mt-1 lg:leading-normal lg:text-[#88847b]">
                Sharjah Maritime Academy<span className="hidden md:inline"> · </span><span className="block md:inline">PhD · FCILT</span>
              </p>
            </div>
          </div>

          <Link href="#professional-journey" aria-label={isEn ? "Continue to professional journey" : "পেশাগত পথচলায় যান"} className="absolute bottom-5 right-0 hidden size-11 place-items-center rounded-full border border-white/10 text-[#8f8a81] transition hover:border-[#d6a642]/50 hover:text-[#d6a642] lg:grid">
            <ArrowDown className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </HeroFrame>
  );
}
