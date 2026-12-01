import { ExternalLink } from "lucide-react";

import { YouTubeEmbed } from "@/components/youtube-embed";
import type { SiteLocale } from "@/lib/locale";

const videoId = "fv8MhUQSXnA";

export function SelectedYouTubeVideo({ locale }: { locale: SiteLocale }) {
  const isEn = locale === "en";
  const title = isEn
    ? "Who received the opportunity to perform Umrah?"
    : "এবার উমরা পালনের সুযোগ পেলেন যিনি!";

  return (
    <article className="mb-16 grid gap-5 rounded-2xl border border-white/[0.08] bg-[#0e0e0d] p-3 md:grid-cols-2 md:items-center md:gap-8">
      <YouTubeEmbed videoId={videoId} title={title} locale={locale} className="rounded-xl" />
      <div className="px-3 pb-4 md:py-4">
        <p className="text-sm font-medium text-[#d6a642]">Annur Online Media</p>
        <h2 className="mt-3 text-2xl font-medium leading-snug text-white md:text-3xl">{title}</h2>
        <p className="mt-3 text-base text-[#aaa69c]">
          {isEn ? "Jamia Rabbania Nurul Uloom, Mirpur, Dhaka" : "জামিআ রব্বানিয়া নূরুল উলূম, মিরপুর, ঢাকা"}
        </p>
        <a
          href={`https://youtu.be/${videoId}`}
          target="_blank"
          rel="noreferrer"
          className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[#d6a642] transition hover:text-[#f0c86a]"
        >
          {isEn ? "Watch on YouTube" : "YouTube-এ দেখুন"} <ExternalLink className="size-4" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
