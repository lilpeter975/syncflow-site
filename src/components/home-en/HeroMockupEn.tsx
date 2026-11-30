"use client";

import CountUp from "@/components/home/CountUp";
import { useDemoLoop } from "@/components/home/useDemoLoop";

function Bubble({ from, children }: { from: "user" | "bot"; children: React.ReactNode }) {
  const user = from === "user";
  return (
    <div className={`sf-msg-in flex ${user ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[84%] rounded-2xl px-3.5 py-2.5 text-[0.8125rem] leading-snug ${
          user
            ? "rounded-br-md bg-[#0068FF] text-white"
            : "rounded-bl-md border border-white/[0.06] bg-white/[0.07] text-slate-100"
        }`}
      >
        {children}
      </div>
    </div>
  );
}

function Typing() {
  return (
    <div className="sf-msg-in flex justify-start" aria-hidden="true">
      <div className="flex gap-1 rounded-2xl rounded-bl-md bg-white/[0.07] px-3.5 py-3">
        <span className="sf-dot h-1.5 w-1.5 rounded-full bg-slate-300" />
        <span className="sf-dot h-1.5 w-1.5 rounded-full bg-slate-300 [animation-delay:150ms]" />
        <span className="sf-dot h-1.5 w-1.5 rounded-full bg-slate-300 [animation-delay:300ms]" />
      </div>
    </div>
  );
}

function ChatDemo({ step }: { step: number }) {
  return (
    <div className="sf-glass overflow-hidden rounded-[1.6rem]">
      <div className="flex items-center gap-3 border-b border-white/[0.06] bg-[#0068FF]/90 px-4 py-3">
        <div className="grid h-9 w-9 place-items-center rounded-full bg-white text-[0.7rem] font-bold text-[#0068FF]">
          RH
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-white">Runner House · Zalo OA</p>
          <p className="flex items-center gap-1.5 text-[0.7rem] text-blue-100">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" /> AI assistant online · 23:47
          </p>
        </div>
      </div>
      <div className="flex h-[21.5rem] flex-col justify-end gap-2.5 overflow-hidden px-3.5 py-4" aria-live="off">
        {step >= 1 && <Bubble from="user">Hi! Do you still have the Runner Pro in white, size 41?</Bubble>}
        {step === 2 && <Typing />}
        {step >= 3 && (
          <Bubble from="bot">
            Yes! Runner Pro white, size 41: 6 pairs left at $35. Are your feet wide or narrow? I can help you
            pick the right size.
          </Bubble>
        )}
        {step >= 4 && <Bubble from="user">A bit wide, 25.5 cm long</Bubble>}
        {step === 5 && <Typing />}
        {step >= 6 && (
          <>
            <Bubble from="bot">
              For wide feet at 25.5 cm, size 42 will be more comfortable. Shall I reserve it and place the
              order for you?
            </Bubble>
            <div className="sf-msg-in flex flex-wrap gap-1.5 pl-1">
              {["Order size 42", "See real photos"].map((c) => (
                <span
                  key={c}
                  className="rounded-full border border-[#0068FF]/50 px-3 py-1 text-[0.72rem] font-medium text-blue-200"
                >
                  {c}
                </span>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

const rows = [
  { label: "Yesterday's revenue", to: 1880, prefix: "$" },
  { label: "New orders", to: 127 },
  { label: "Messages answered by AI", to: 342 },
  { label: "Items running low", to: 3 },
];

function ReportDemo({ cycle }: { cycle: number }) {
  return (
    <div className="sf-glass rounded-2xl p-4">
      <div className="flex items-center gap-2.5">
        <div className="grid h-8 w-8 place-items-center rounded-full bg-[#229ED9] text-white">
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
            <path d="M21.5 4.3 2.9 11.5c-1 .4-1 1.6.1 1.9l4.6 1.4 1.8 5.6c.3.8 1.3 1 1.9.4l2.6-2.5 4.7 3.5c.7.5 1.7.1 1.9-.8l3.2-15.3c.2-1-.8-1.8-1.7-1.4zM9.6 14.3l8.2-6.8-6.9 7.9-.3 3z" />
          </svg>
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-white">8 AM report</p>
          <p className="text-[0.7rem] text-slate-400">SyncFlow Bot · Telegram · 08:00</p>
        </div>
      </div>
      <dl className="mt-3.5 space-y-2">
        {rows.map((r) => (
          <div key={r.label} className="flex items-baseline justify-between gap-3 text-[0.8125rem]">
            <dt className="text-slate-400">{r.label}</dt>
            <dd className="font-semibold text-white">
              <CountUp to={r.to} cycle={cycle} prefix={r.prefix} locale="en-US" />
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default function HeroMockupEn() {
  const { step, cycle } = useDemoLoop();
  return (
    <figure className="relative mx-auto w-full max-w-[24rem] lg:mr-0 lg:max-w-[25rem]">
      <div className="pointer-events-none absolute -inset-10 -z-10 rounded-full bg-primary/25 blur-3xl" />
      <ChatDemo step={step} />
      <div className="relative z-10 mt-4 sm:ml-auto sm:w-[17.5rem] lg:-mt-3 lg:-ml-20">
        <ReportDemo cycle={cycle} />
      </div>
      <figcaption className="mt-3 text-center text-[0.7rem] text-slate-500 lg:text-right">
        Illustrative data
      </figcaption>
    </figure>
  );
}
