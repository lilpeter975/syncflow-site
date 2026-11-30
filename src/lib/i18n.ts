import type { Metadata } from "next";

const SITE = "https://syncflow.vn";

/** Vietnamese path (no trailing slash, "" = home) paired with its English twin. */
const PAIRS: ReadonlyArray<readonly [vi: string, en: string]> = [
  ["", "/en"],
  ["/services", "/en/services"],
  ["/services/n8n", "/en/services/n8n"],
  ["/pricing", "/en/pricing"],
  ["/about", "/en/about"],
  ["/contact", "/en/contact"],
];

const abs = (path: string) => `${SITE}${path}/`;
const strip = (p: string) => (p.length > 1 ? p.replace(/\/+$/, "") : p);

export const isEnglishPath = (pathname: string | null) =>
  !!pathname && (pathname === "/en" || pathname.startsWith("/en/"));

/** Path of the other-language twin for the language switch, or null if none exists. */
export function twinPath(pathname: string | null): string | null {
  if (!pathname) return null;
  const p = strip(pathname);
  const pair = PAIRS.find(([vi, en]) => (isEnglishPath(p) ? en === p : (vi || "/") === p));
  if (!pair) return null;
  return isEnglishPath(p) ? `${pair[0] || ""}/` : `${pair[1]}/`;
}

function alternates(viPath: string, canonicalEn: boolean): NonNullable<Metadata["alternates"]> {
  const pair = PAIRS.find(([vi]) => vi === viPath);
  if (!pair) throw new Error(`No English twin registered for "${viPath}"`);
  const vi = abs(pair[0]);
  const en = abs(pair[1]);
  return {
    canonical: canonicalEn ? en : vi,
    languages: { vi, en, "x-default": vi },
  };
}

/** hreflang block for a Vietnamese page that has an English twin. */
export const viAlternates = (viPath: string) => alternates(viPath, false);

/** Full metadata for an English page (openGraph is replaced wholesale by Next, so it is rebuilt here). */
export function enMetadata(viPath: string, title: string, description: string, absoluteTitle = false): Metadata {
  const alt = alternates(viPath, true);
  const url = String(alt.canonical);
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: alt,
    openGraph: {
      type: "website",
      locale: "en_US",
      alternateLocale: ["vi_VN"],
      url,
      siteName: "SyncFlow",
      title,
      description,
    },
  };
}
