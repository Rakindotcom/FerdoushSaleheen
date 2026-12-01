"use client";

import Image from "next/image";
import Link from "next/link";
import { Facebook, Linkedin, Mail } from "lucide-react";
import { usePathname } from "next/navigation";
import { profile } from "@/lib/profile-data";
import { isEnglishPath, localizePath } from "@/lib/locale";

const navigation = {
  bn: [["হোমপেজ", "/"], ["পরিচিতি", "/about"], ["বই", "/books"], ["সংবাদ", "/news"], ["পডকাস্ট", "/podcast"], ["ভিডিও", "/videos"], ["গ্যালারি", "/gallery"], ["অডিওবুক", "/audiobooks"]],
  en: [["Home", "/"], ["About", "/about"], ["Books", "/books"], ["News", "/news"], ["Podcast", "/podcast"], ["Videos", "/videos"], ["Gallery", "/gallery"], ["Audiobook", "/audiobooks"]],
} as const;

export function SiteFooter() {
  const pathname = usePathname();
  const locale = isEnglishPath(pathname) ? "en" : "bn";
  const exploreLinks = navigation[locale].map(([label, path]) => [label, localizePath(path, locale)] as const);

  return (
    <footer className="border-t border-white/[0.07] bg-[#080807]">
      <div className="page-shell py-10 sm:py-14">
        <div className="grid grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] gap-x-4 gap-y-8 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)] md:gap-12">
          <div className="col-span-full md:col-span-1">
            <Link href={localizePath("/", locale)} className="mb-5 inline-flex rounded-lg bg-white p-1 ring-1 ring-white/15 transition hover:ring-[#d6a642]/70">
              <Image
                src="/brand-logo.webp"
                alt={locale === "en" ? "Dr. Ferdoush Saleheen Talks home page" : "ড. ফেরদৌস সালেহীন টকস হোমপেজ"}
                width={398}
                height={135}
                sizes="160px"
                className="h-auto w-40"
              />
            </Link>
            <p className="max-w-sm text-sm leading-6 text-[#77736b]">{locale === "en" ? "The official platform for his supply-chain scholarship, professional journey, Dawah writing, and selected conversations." : "সাপ্লাই চেইন বিষয়ে গবেষণা, পেশাগত পথচলা, দাওয়াহর লেখা ও নির্বাচিত আলোচনার অফিসিয়াল প্ল্যাটফর্ম।"}</p>
          </div>
          <div>
            <h3 className="mb-4 text-xs uppercase tracking-[0.15em] text-[#b58a37]">{locale === "en" ? "Explore" : "ঘুরে দেখুন"}</h3>
            <div className="grid grid-cols-2 gap-x-2 gap-y-1 text-sm text-[#87837a] sm:gap-x-3">
              {exploreLinks.map(([label, href]) => <Link key={href} href={href} className="flex min-h-8 items-center hover:text-white">{label}</Link>)}
            </div>
          </div>
          <div>
            <h3 className="mb-4 text-xs uppercase tracking-[0.15em] text-[#b58a37]">{locale === "en" ? "Contact" : "যোগাযোগ"}</h3>
            <div className="space-y-1 text-sm text-[#87837a]">
              <a href={`mailto:${profile.email}`} className="flex min-h-8 items-center gap-2 hover:text-white"><Mail className="size-4 shrink-0" /> {locale === "en" ? "Email" : "ইমেইল"}</a>
              <a href={profile.linkedIn} target="_blank" rel="noreferrer" className="flex min-h-8 items-center gap-2 hover:text-white"><Linkedin className="size-4 shrink-0" /> LinkedIn</a>
              <a href={profile.facebook} target="_blank" rel="noreferrer" className="flex min-h-8 items-center gap-2 hover:text-white"><Facebook className="size-4 shrink-0" /> Facebook</a>
            </div>
          </div>
        </div>
        <div className="mt-8 flex flex-col gap-4 border-t border-white/[0.07] pt-6 text-xs text-[#918d84] sm:mt-14 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <p>{locale === "en" ? "© 2026 Dr. Ferdoush Saleheen. All rights reserved." : "© ২০২৬ ড. ফেরদৌস সালেহীন। সর্বস্বত্ব সংরক্ষিত।"}</p>
            <p>
              {locale === "en" ? "Developed by" : "ওয়েবসাইট নির্মাণে"}{" "}
              <a
                href="https://framecipher.info/"
                target="_blank"
                rel="noopener"
                className="font-medium text-[#d6a642] underline decoration-[#d6a642]/45 underline-offset-4 hover:text-white"
              >
                FrameCipher
              </a>
            </p>
          </div>
          <div className="flex flex-wrap gap-x-5"><Link className="flex min-h-8 items-center" href={localizePath("/privacy", locale)}>{locale === "en" ? "Privacy" : "গোপনীয়তা"}</Link><Link className="flex min-h-8 items-center" href={localizePath("/terms", locale)}>{locale === "en" ? "Terms" : "শর্তাবলি"}</Link></div>
        </div>
      </div>
    </footer>
  );
}
