import Link from "next/link";
import {
  IconArrow,
  IconCart,
  IconChat,
  IconCheck,
  IconExternal,
  IconFlow,
  IconMegaphone,
  IconReport,
  IconSpark,
} from "@/components/home/icons";
import { Btn, Container, SectionTitle } from "@/components/home/ui";
import type { ComponentType, SVGProps } from "react";

const SOURCE =
  "https://lifestyle.zingnews.vn/shop-giay-tphcm-tiet-kiem-135-trieu-dong-sau-4-thang-day-ai-post1698441.html";

const roles = [
  "Creating ad images",
  "Customer care + size advice",
  "Writing livestream scripts",
  "Writing ad copy",
];

export function ProofSectionEn() {
  return (
    <section className="relative bg-[#0C1324] py-20 sm:py-28">
      <Container>
        <div className="sf-glass grid gap-10 rounded-[2rem] p-6 sm:p-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14 lg:p-14">
          <div>
            <p className="text-sm text-slate-400">
              Market example ·{" "}
              <a
                href={SOURCE}
                target="_blank"
                rel="nofollow noopener"
                hrefLang="vi"
                className="sf-focus inline-flex items-center gap-1 font-medium text-primary-light underline decoration-primary-light/40 underline-offset-4 hover:decoration-primary-light"
              >
                Per Znews (in Vietnamese)
                <IconExternal className="h-3.5 w-3.5" />
              </a>
            </p>
            <h2 className="mt-4 text-balance text-[1.75rem] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[2.5rem]">
              A Ho Chi Minh City shoe store cut VND 135 million (about $5,230) a month in staff costs with 4 AI assistants
            </h2>

            <div className="mt-9 space-y-4" role="img" aria-label="Staff costs fell from VND 209 million to VND 74 million per month">
              <div>
                <div className="flex items-baseline justify-between text-sm">
                  <span className="text-slate-400">Before</span>
                  <span className="font-semibold tabular-nums text-slate-200">VND 209 million/month (about $8,090)</span>
                </div>
                <div className="mt-2 h-3 rounded-full bg-slate-500/40" />
              </div>
              <div>
                <div className="flex items-baseline justify-between text-sm">
                  <span className="text-slate-400">After using AI</span>
                  <span className="font-semibold tabular-nums text-white">VND 74 million/month (about $2,860)</span>
                </div>
                <div className="mt-2 h-3 rounded-full bg-white/[0.05]">
                  <div className="sf-bar h-3 w-[35.4%] rounded-full bg-primary" />
                </div>
              </div>
              <p className="pt-2 text-[2.25rem] font-extrabold leading-none tracking-[-0.03em] text-accent sm:text-5xl">
                −VND 135 million<span className="text-xl font-semibold text-slate-400 sm:text-2xl"> /month</span>
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-8 border-t border-white/[0.08] pt-8 lg:border-l lg:border-t-0 lg:pl-14 lg:pt-0">
            <div>
              <h3 className="text-lg font-semibold text-white">4 jobs the store handed to AI</h3>
              <ul className="mt-5 space-y-3.5">
                {roles.map((r) => (
                  <li key={r} className="flex items-start gap-3 text-slate-200">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-emerald-400/15 text-emerald-300">
                      <IconCheck className="h-3.5 w-3.5" />
                    </span>
                    {r}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-pretty text-xl font-semibold leading-snug text-white">
                SyncFlow can do all 4 of these jobs for your store.
              </p>
              <p className="mt-2 text-sm text-slate-400">
                The figures above are from the store in the news article, not a SyncFlow client. USD amounts are approximate conversions.
              </p>
              <div className="mt-6">
                <Btn href="/en/contact" variant="accent">
                  Get advice for my store
                </Btn>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

type Service = { href: string; title: string; body: string; Icon: ComponentType<SVGProps<SVGSVGElement>> };

const services: Service[] = [
  {
    href: "/en/services/n8n",
    title: "n8n automated workflows",
    body: "Connect disconnected software into one flow: an order comes in, it's logged to Sheets, the team is notified.",
    Icon: IconFlow,
  },
  {
    href: "/en/services",
    title: "Sales reports on Telegram",
    body: "Every morning, get revenue, new orders and low stock on your phone. No need to open a computer.",
    Icon: IconReport,
  },
  {
    href: "/en/services",
    title: "AI assistant on Telegram",
    body: "Ask for numbers, get content drafted, set reminders for your team. Message it like you would an employee.",
    Icon: IconSpark,
  },
  {
    href: "/en/services",
    title: "Zalo OA chatbot",
    body: "Answer customers, advise on sizes, quote prices and take orders right inside Zalo, even at midnight.",
    Icon: IconChat,
  },
  {
    href: "/en/services",
    title: "Online store automation",
    body: "Orders, inventory and SEO blog for stores on Haravan, Shopify and Shopee.",
    Icon: IconCart,
  },
  {
    href: "/en/services",
    title: "Content & social media",
    body: "AI makes the images, writes captions and schedules steady posts to Facebook, Zalo and Telegram.",
    Icon: IconMegaphone,
  },
];

export function ServicesGridEn() {
  return (
    <section className="bg-dark-bg py-20 sm:py-28">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionTitle
            title="Which job should you hand to AI first?"
            lead="Start with the one task that eats the most people-hours. Every assistant is built around how your business actually sells."
          />
          <Link
            href="/en/services"
            className="sf-focus inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-primary-light hover:text-white"
          >
            All services <IconArrow className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 grid overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-3 [&>*]:bg-dark-bg gap-px">
          {services.map(({ href, title, body, Icon }) => (
            <Link
              key={title}
              href={href}
              className="sf-focus group relative flex flex-col gap-4 p-6 transition-colors duration-300 hover:!bg-[#0F1830] sm:p-8"
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl border border-primary/30 bg-primary/10 text-primary-light transition-colors duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-white">
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-lg font-semibold text-white">{title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-slate-400">{body}</p>
              </div>
              <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-medium text-slate-300 transition-colors group-hover:text-white">
                See details
                <IconArrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}

const tools = [
  { name: "n8n", dot: "bg-[#EA4B71]" },
  { name: "Telegram", dot: "bg-[#229ED9]" },
  { name: "Google Sheets", dot: "bg-[#34A853]" },
  { name: "Jira", dot: "bg-[#2684FF]" },
  { name: "Zalo", dot: "bg-[#0068FF]" },
  { name: "Haravan", dot: "bg-[#1E88E5]" },
  { name: "Shopee", dot: "bg-[#EE4D2D]" },
];

export function IntegrationsStripEn() {
  return (
    <section className="border-y border-white/[0.06] bg-dark-bg py-12">
      <Container className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <p className="max-w-xs text-pretty text-base font-medium text-slate-300">
          Runs on the tools you already use every day.
        </p>
        <ul className="flex flex-wrap items-center gap-2.5">
          {tools.map((t) => (
            <li
              key={t.name}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm font-medium text-slate-200"
            >
              <span className={`h-2 w-2 rounded-full ${t.dot}`} />
              {t.name}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

const steps = [
  {
    title: "Free assessment",
    body: "We talk with you, see which tasks cost the most people-hours and which ones AI can take over right away.",
    when: "Free",
  },
  {
    title: "1–2 week setup",
    body: "We build the assistant and connect Telegram, Google Sheets, Zalo and your sales software. You install nothing.",
    when: "1–2 weeks",
  },
  {
    title: "Trial run",
    body: "The assistant does real work next to your staff. You review the results, give feedback and we adjust.",
    when: "Alongside your staff",
  },
  {
    title: "Operation",
    body: "It runs every day, with someone monitoring it and updating it when your products or prices change.",
    when: "Every day",
  },
];

export function ProcessStepsEn() {
  return (
    <section className="bg-[#0C1324] py-20 sm:py-28">
      <Container>
        <SectionTitle
          title="A 4-step process"
          lead="From the first conversation to an AI assistant working for your business every day."
        />
        <ol className="relative mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <div
            aria-hidden="true"
            className="absolute left-5 top-5 bottom-5 w-px bg-gradient-to-b from-primary via-primary/40 to-transparent sm:hidden lg:block lg:left-5 lg:right-5 lg:top-5 lg:bottom-auto lg:h-px lg:w-auto lg:bg-gradient-to-r"
          />
          {steps.map((s, i) => (
            <li key={s.title} className="relative pl-16 sm:pl-0">
              <span className="absolute left-0 top-0 grid h-10 w-10 place-items-center rounded-full border border-primary/50 bg-dark-bg text-sm font-bold tabular-nums text-white shadow-[0_0_0_6px_#0C1324] sm:relative">
                {i + 1}
              </span>
              <p className="text-xs font-medium text-accent sm:mt-6">{s.when}</p>
              <h3 className="mt-1.5 text-lg font-semibold text-white">{s.title}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-slate-400">{s.body}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
