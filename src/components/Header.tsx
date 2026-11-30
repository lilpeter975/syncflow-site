"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { beVietnam } from "@/components/home/fonts";
import { isEnglishPath, twinPath } from "@/lib/i18n";

const navItems = [
  { label: "Dịch Vụ", href: "/services" },
  { label: "Tích Hợp", href: "/tich-hop" },
  { label: "Bảng Giá", href: "/pricing" },
  { label: "Showcases", href: "/showcases" },
  { label: "Blog", href: "/blog" },
  { label: "FAQ", href: "/faq" },
];

const navItemsEn = [
  { label: "Services", href: "/en/services" },
  { label: "Pricing", href: "/en/pricing" },
  { label: "About", href: "/en/about" },
];

const switchClass =
  "rounded-md border border-white/15 px-2 py-1 text-xs font-semibold text-slate-300 transition-colors hover:border-white/30 hover:text-white";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  const en = isEnglishPath(pathname);
  const items = en ? navItemsEn : navItems;
  const twin = twinPath(pathname);
  const home = en ? "/en" : "/";
  const contactHref = en ? "/en/contact" : "/contact";
  const contactLabel = en ? "Contact" : "Liên Hệ";

  const isActive = (href: string) => pathname === href || pathname?.startsWith(`${href}/`);

  return (
    <header
      lang={en ? "en" : undefined}
      className={`${beVietnam.className} fixed inset-x-0 top-0 z-50 border-b backdrop-blur-xl backdrop-saturate-150 transition-[background-color,border-color] duration-300 ${
        scrolled || mobileOpen
          ? "border-white/[0.08] bg-dark-bg/90"
          : "border-white/[0.04] bg-dark-bg/90"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link href={home} className="flex items-center gap-2 text-[1.15rem] font-bold tracking-tight">
          <span
            aria-hidden="true"
            className="grid h-7 w-7 place-items-center rounded-lg bg-primary shadow-[0_4px_14px_-4px_rgba(37,99,235,0.8)]"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4 text-white" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round">
              <path d="M5 9c3-4 9-4 12 0M19 15c-3 4-9 4-12 0" />
              <path d="M17 5v4h-4M7 19v-4h4" />
            </svg>
          </span>
          <span>
            <span className="text-white">Sync</span>
            <span className="text-primary-light">Flow</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`rounded-lg px-3 py-2 text-sm transition-colors hover:text-white ${
                isActive(item.href) ? "text-white" : "text-slate-300"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href={contactHref}
            className="ml-3 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white shadow-[0_6px_18px_-8px_rgba(37,99,235,0.9)] transition-colors hover:bg-primary-light"
          >
            {contactLabel}
          </Link>
          {twin && (
            <Link href={twin} lang={en ? "vi" : "en"} hrefLang={en ? "vi" : "en"} aria-label={en ? "Vietnamese" : "English"} className={`ml-2 ${switchClass}`}>
              {en ? "VI" : "EN"}
            </Link>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="-mr-2 grid h-11 w-11 place-items-center rounded-lg text-slate-200 hover:text-white md:hidden"
          aria-label={en ? (mobileOpen ? "Close menu" : "Open menu") : mobileOpen ? "Đóng menu" : "Mở menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round">
            {mobileOpen ? <path d="M6 18 18 6M6 6l12 12" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </nav>

      {mobileOpen && (
        <div id="mobile-nav" className="border-t border-white/[0.08] bg-dark-bg/95 md:hidden">
          <div className="space-y-1 px-5 py-4">
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                aria-current={isActive(item.href) ? "page" : undefined}
                className="block rounded-lg px-3 py-3 text-base text-slate-200 hover:bg-white/[0.04] hover:text-white"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href={contactHref}
              onClick={() => setMobileOpen(false)}
              className="mt-3 block rounded-xl bg-primary px-5 py-3 text-center font-semibold text-white transition-colors hover:bg-primary-light"
            >
              {contactLabel}
            </Link>
            {twin && (
              <Link
                href={twin}
                lang={en ? "vi" : "en"}
                hrefLang={en ? "vi" : "en"}
                onClick={() => setMobileOpen(false)}
                className={`mt-3 inline-block ${switchClass}`}
              >
                {en ? "Vietnamese" : "English"}
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
