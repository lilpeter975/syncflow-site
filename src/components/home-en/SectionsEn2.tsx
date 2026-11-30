import Link from "next/link";
import { IconArrow, IconChat } from "@/components/home/icons";
import { Btn, Container, SectionTitle } from "@/components/home/ui";

// Showcase pages exist in Vietnamese only, so every case link is flagged as such.
const cases = [
  { href: "/showcases/shopx", title: "ShopX: automating SEO and reporting for an online store", tag: "E-commerce" },
  { href: "/showcases/bao-cao-9h-cong-ty-game", title: "A 9 AM operations report for a game company", tag: "Reporting" },
  { href: "/showcases/zalo-hen-gio-cho-shop", title: "Zalo posts scheduled to publish at 9 AM for a store", tag: "Zalo" },
  { href: "/showcases/tu-quay-clip-quang-cao-game", title: "Automatically recording game ad clips", tag: "Video ads" },
];

export function CaseRailEn() {
  return (
    <section className="overflow-hidden bg-dark-bg py-20 sm:py-28">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionTitle
            title="What we've built"
            lead="Each case walks through the problem, the approach and the system that's running. Case pages are currently in Vietnamese."
          />
          <Link
            href="/showcases"
            hrefLang="vi"
            className="sf-focus inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-primary-light hover:text-white"
          >
            All showcases (Vietnamese) <IconArrow className="h-4 w-4" />
          </Link>
        </div>
      </Container>
      <div className="mx-auto mt-12 max-w-6xl">
        <ul className="sf-rail flex snap-x snap-mandatory scroll-px-5 gap-4 sm:scroll-px-8 overflow-x-auto px-5 pb-4 sm:px-8 lg:grid lg:grid-cols-4 lg:overflow-visible">
          {cases.map((c, i) => (
            <li key={c.href} className="w-[78%] shrink-0 snap-start sm:w-[45%] lg:w-auto">
              <Link
                href={c.href}
                hrefLang="vi"
                className="sf-focus group relative flex h-full min-h-[15rem] flex-col justify-between overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0F1830] p-6 transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-primary/50"
              >
                <div
                  aria-hidden="true"
                  className={`absolute -right-16 -top-16 h-44 w-44 rounded-full blur-2xl transition-opacity duration-300 group-hover:opacity-100 ${
                    i % 2 ? "bg-accent/20 opacity-60" : "bg-primary/25 opacity-70"
                  }`}
                />
                <span className="relative w-fit rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-slate-300">
                  {c.tag}
                </span>
                <div className="relative">
                  <h3 className="text-pretty text-lg font-semibold leading-snug text-white">{c.title}</h3>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-slate-400 group-hover:text-white">
                    Read the case (Vietnamese) <IconArrow className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const tiers = [
  { name: "Starter", setup: "$190–$390", monthly: "$120–$190", fit: "Small stores, 1–3 people running operations" },
  { name: "Growth", setup: "$580–$970", monthly: "$190–$390", fit: "Growing businesses, 3–10 people", featured: true },
  { name: "Enterprise", setup: "Custom quote", monthly: "", fit: "SMEs with 10–50 employees" },
];

export function PricingTeaserEn() {
  return (
    <section className="bg-[#0C1324] py-20 sm:py-28">
      <Container>
        <SectionTitle
          title="Clear pricing, billed monthly"
          lead="A one-time setup fee, then a monthly maintenance fee. All prices in USD. See each plan in detail on the pricing page."
        />

        <div className="mt-12 grid gap-4 lg:grid-cols-[1.6fr_1fr]">
          <Link
            href="/en/pricing"
            className="sf-focus group overflow-hidden rounded-3xl border border-white/[0.08] bg-dark-bg"
          >
            <ul className="divide-y divide-white/[0.07]">
              {tiers.map((t) => (
                <li key={t.name} className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 px-6 py-5 sm:px-8">
                  <div className="min-w-0">
                    <p className="flex items-center gap-2 font-semibold text-white">
                      {t.name}
                      {t.featured && (
                        <span className="rounded-full bg-primary/15 px-2 py-0.5 text-[0.7rem] font-medium text-primary-light">
                          Most popular
                        </span>
                      )}
                    </p>
                    <p className="mt-0.5 text-sm text-slate-400">{t.fit}</p>
                  </div>
                  <p className="tabular-nums text-white">
                    <span className="text-2xl font-bold tracking-tight">{t.setup}</span>
                    <span className="text-sm text-slate-400">
                      {t.monthly ? ` setup + ${t.monthly}/month` : ""}
                    </span>
                  </p>
                </li>
              ))}
              <li className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 bg-primary/[0.06] px-6 py-5 sm:px-8">
                <p className="flex items-center gap-3 font-semibold text-white">
                  <IconChat className="h-5 w-5 text-primary-light" />
                  Zalo OA chatbot
                </p>
                <p className="text-sm text-slate-300">
                  from <span className="font-semibold text-white">$230</span> setup +{" "}
                  <span className="font-semibold text-white">$60</span>/month
                </p>
              </li>
            </ul>
            <p className="flex items-center gap-1.5 border-t border-white/[0.07] px-6 py-4 text-sm font-semibold text-primary-light group-hover:text-white sm:px-8">
              See full pricing <IconArrow className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </p>
          </Link>

          <div className="relative flex flex-col justify-between gap-8 overflow-hidden rounded-3xl border border-accent/25 bg-gradient-to-br from-accent/[0.14] via-dark-bg to-dark-bg p-6 sm:p-8">
            <div>
              <h3 className="text-balance text-xl font-semibold leading-snug text-white sm:text-2xl">
                Not sure which plan fits?
              </h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-slate-400">
                Book a free 30-minute consultation. We&apos;ll help you pick the best plan for your business.
              </p>
            </div>
            <div>
              <Btn href="/en/contact" variant="accent">
                Book a consultation
              </Btn>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function FinalCTAEn() {
  return (
    <section className="relative isolate overflow-hidden bg-dark-bg py-24 sm:py-32">
      <div className="sf-grid-bg absolute inset-0 -z-10 opacity-70" />
      <div className="absolute bottom-0 left-1/2 -z-10 h-[28rem] w-[48rem] -translate-x-1/2 translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(37,99,235,0.35),transparent)]" />
      <Container className="text-center">
        <h2 className="mx-auto max-w-3xl text-balance text-[2rem] font-extrabold leading-[1.1] tracking-[-0.03em] text-white sm:text-5xl">
          Which job in your business should you hand to AI first?
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-pretty text-base leading-relaxed text-slate-300 sm:text-lg">
          Book a free assessment session. We look at your process and recommend the right assistant, at no
          cost and with no obligation.
        </p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Btn href="/en/contact">Book a free assessment</Btn>
          <Btn href="/en/pricing" variant="ghost">
            See pricing
          </Btn>
        </div>
      </Container>
    </section>
  );
}
