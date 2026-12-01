import Image from "next/image";
import { Mail, MapPin } from "lucide-react";

import { HeroEyebrow, HeroFrame, HeroTextLink, HeroTitle } from "@/components/heroes/hero-parts";
import type { SiteLocale } from "@/lib/locale";
import { profile } from "@/lib/profile-data";
import { profileBn } from "@/lib/profile-data-bn";

interface AboutHeroProps { locale?: SiteLocale }

export function AboutHero({ locale = "bn" }: AboutHeroProps) {
  const isEn = locale === "en";
  const data = isEn ? profile : profileBn;

  return (
    <HeroFrame locale={locale} section={isEn ? "Profile" : "পরিচিতি"}>
      <div className="mt-5 grid gap-y-6 sm:mt-8 lg:mt-10 lg:grid-cols-[1fr_.82fr] lg:gap-x-12">
        <div className="min-w-0 lg:self-end">
          <HeroEyebrow>{isEn ? "Professional profile" : "পেশাগত পরিচিতি"}</HeroEyebrow>
          <HeroTitle locale={locale} className="max-lg:max-w-[16ch]">{isEn ? <>Experience made <span className="gold-text">useful.</span></> : <>অভিজ্ঞতা, যা <span className="gold-text">কাজে লাগে।</span></>}</HeroTitle>
          <p className="mt-4 max-w-2xl text-base leading-7 text-[#aaa69c] lg:mt-7 lg:text-lg lg:leading-8">
            {isEn ? "Corporate leadership brought into the classroom—and academic thinking made practical for industry." : "কর্পোরেট নেতৃত্বের অভিজ্ঞতা শ্রেণিকক্ষে, আর একাডেমিক চিন্তা বাস্তব শিল্পক্ষেত্রে।"}
          </p>
        </div>

        <figure className="gold-glow-card w-full max-w-lg min-w-0 overflow-hidden rounded-3xl border border-white/10 bg-[#0d0d0c] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:max-w-none lg:self-center">
          <div className="relative aspect-[5/4] max-h-[24rem] bg-[radial-gradient(ellipse_at_50%_62%,#403323,transparent_75%)]">
            <Image
              src="/fsPhoto-cutout.webp"
              alt={isEn ? "Dr. Ferdoush Saleheen" : "ড. ফেরদৌস সালেহীন"}
              fill
              loading="eager"
              sizes="(max-width: 544px) calc(100vw - 32px), (max-width: 1023px) 512px, 40vw"
              className="object-contain object-bottom pt-4"
            />
          </div>
          <figcaption className="border-t border-white/10 px-5 py-4 sm:px-6 sm:py-5">
            <span className="text-xs font-semibold text-[#e1b75d]">{isEn ? "Current appointment" : "বর্তমান দায়িত্ব"}</span>
            <p className="mt-1.5 text-base font-medium leading-snug text-white">{data.currentTitle}</p>
            <p className="mt-1.5 text-sm text-[#a19c91]">Sharjah Maritime Academy · UAE</p>
          </figcaption>
        </figure>

        <div className="min-w-0 lg:col-start-1 lg:self-start">
          <div className="grid max-w-xl grid-cols-3 gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08]">
            {[["20+", isEn ? "Years" : "বছর"], ["34+", isEn ? "Works" : "প্রকাশনা"], ["100+", isEn ? "Programs" : "প্রোগ্রাম"]].map(([value, label]) => (
              <div key={label} className="bg-[#0d0d0c] px-2 py-3 text-center sm:px-3 lg:py-5"><strong className="gold-text block text-2xl font-semibold">{value}</strong><span className="mt-1 block text-xs text-[#a19c91]">{label}</span></div>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-3 lg:mt-7">
            <HeroTextLink href={`mailto:${data.email}`}><Mail className="size-4" />{isEn ? "Email" : "ইমেইল"}</HeroTextLink>
            <HeroTextLink href={data.linkedIn} external>LinkedIn</HeroTextLink>
            <span className="inline-flex items-center gap-2 px-2 text-xs text-[#77736b]"><MapPin className="size-3.5" />{data.contactLocation}</span>
          </div>
        </div>
      </div>
    </HeroFrame>
  );
}
