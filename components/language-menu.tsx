"use client";

import { Check, ChevronDown, Languages } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { saveLanguagePreference } from "@/lib/language-preference";
import { alternateLocalePath, type SiteLocale } from "@/lib/locale";
import { cn } from "@/lib/utils";

export function LanguageMenu({ locale, onOpen }: { locale: SiteLocale; onOpen: () => void }) {
  const pathname = usePathname();
  const router = useRouter();
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    function handlePointerDown(event: PointerEvent) {
      if (!menuRef.current?.contains(event.target as Node)) setOpen(false);
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  function selectLanguage(nextLocale: SiteLocale) {
    saveLanguagePreference(nextLocale);
    setOpen(false);
    triggerRef.current?.focus();
    if (nextLocale !== locale) router.push(alternateLocalePath(pathname));
  }

  return (
    <div
      ref={menuRef}
      className="relative"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls="language-menu"
        aria-label={locale === "en" ? "Change language (English)" : "ভাষা পরিবর্তন করুন (বাংলা)"}
        onClick={() => {
          if (!open) onOpen();
          setOpen(!open);
        }}
        className="flex size-11 items-center justify-center rounded-full text-[#c9c5bb] transition hover:bg-white/10 hover:text-[#e8bd64] lg:h-9 lg:w-auto lg:gap-1.5 lg:border lg:border-white/10 lg:px-3 lg:text-xs lg:font-semibold lg:hover:border-[#d6a642]/45"
      >
        <Languages className="size-5 lg:size-3.5" aria-hidden="true" />
        <span className="hidden lg:inline">{locale === "en" ? "English" : "বাংলা"}</span>
        <ChevronDown className={cn("hidden size-3.5 transition-transform lg:block", open && "rotate-180")} aria-hidden="true" />
      </button>

      {open ? (
        <div
          id="language-menu"
          role="group"
          aria-label={locale === "en" ? "Choose language" : "ভাষা নির্বাচন করুন"}
          className="absolute right-0 top-[calc(100%+.55rem)] z-10 min-w-44 overflow-hidden rounded-xl border border-white/10 bg-[#0d0d0c]/95 p-1.5 shadow-[0_18px_50px_rgba(0,0,0,.55)] backdrop-blur-xl"
        >
          {(["bn", "en"] as const).map((option) => {
            const selected = option === locale;
            return (
              <button
                key={option}
                type="button"
                aria-pressed={selected}
                onClick={() => selectLanguage(option)}
                className={cn(
                  "flex w-full items-center justify-between gap-4 rounded-lg px-3 py-2.5 text-left text-sm transition hover:bg-white/[0.06] hover:text-white",
                  selected ? "bg-[#d6a642]/10 text-[#e8bd64]" : "text-[#aaa69c]",
                )}
              >
                <span>{option === "en" ? "English" : "বাংলা"}</span>
                {selected ? <Check className="size-4" aria-hidden="true" /> : null}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
