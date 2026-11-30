import { IconCheck } from "@/components/home/icons";
import { Btn, Container } from "@/components/home/ui";
import HeroMockupEn from "./HeroMockupEn";

const assurances = ["Free assessment", "Live in 1–2 weeks", "No technical skills needed"];

export default function HeroEn() {
  return (
    <section className="relative isolate overflow-hidden bg-dark-bg pb-20 pt-28 sm:pt-32 lg:pb-28">
      <div className="sf-grid-bg absolute inset-0 -z-10" />
      <div className="sf-glow absolute -top-40 left-1/2 -z-10 h-[36rem] w-[56rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(37,99,235,0.28),transparent)]" />
      <Container className="grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        <div className="sf-rise">
          <p className="mb-5 text-sm font-semibold uppercase tracking-wide text-primary-light">
            AI automation agency · Vietnam
          </p>
          <h1 className="text-balance text-[2.5rem] font-extrabold leading-[1.06] tracking-[-0.035em] text-white sm:text-[3.5rem] lg:text-[4rem]">
            An AI employee running your store <span className="text-accent">24/7</span>. You sleep, the orders still close.
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-[1.0625rem] leading-relaxed text-slate-300 sm:text-lg">
            Outsource your repetitive work to SyncFlow. We build AI assistants that answer customers in chat,
            send your sales report to Telegram every morning and draft your ad content, with n8n workflows
            connecting the tools you already use: Google Sheets, Telegram, Zalo, Haravan and Shopee.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Btn href="/en/contact">Get a free assessment</Btn>
            <Btn href="/en/pricing" variant="ghost">
              See pricing
            </Btn>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-400">
            {assurances.map((a) => (
              <li key={a} className="flex items-center gap-2">
                <IconCheck className="h-4 w-4 text-emerald-400" />
                {a}
              </li>
            ))}
          </ul>
        </div>
        <div className="sf-rise [animation-delay:120ms] lg:pl-10">
          <HeroMockupEn />
        </div>
      </Container>
    </section>
  );
}
