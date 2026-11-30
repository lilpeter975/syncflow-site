import Link from "next/link";
import CTAButton from "@/components/CTAButton";
import type { CaseData } from "./types";
import { ArrowIcon, CheckIcon, CrossIcon } from "./icons";

function Glow() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[420px] w-[720px] max-w-full rounded-full bg-primary/30 blur-[120px]" />
      <div className="absolute top-20 -right-24 h-72 w-72 rounded-full bg-accent/15 blur-[110px]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.06)_1px,transparent_0)] [background-size:28px_28px]" />
    </div>
  );
}

function Hero({ data }: { data: CaseData }) {
  const wide = data.highlights.length > 3;
  return (
    <section className="relative isolate bg-dark-bg overflow-hidden pt-16 pb-20 sm:pt-20 sm:pb-28">
      <Glow />
      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/showcases"
          className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
        >
          <ArrowIcon className="w-4 h-4 rotate-180" />
          Tất cả case study
        </Link>
        <div className="mt-8 text-center">
          <div className="flex flex-wrap gap-2 justify-center mb-6">
            <span className="text-xs font-semibold text-primary-light bg-primary/15 ring-1 ring-primary/30 px-3 py-1 rounded-full">
              {data.tag}
            </span>
            <span className="text-xs font-semibold text-gray-300 bg-white/5 ring-1 ring-white/10 px-3 py-1 rounded-full">
              {data.location}
            </span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white text-balance">
            {data.title}
          </h1>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-gray-400 max-w-3xl mx-auto">
            {data.summary}
          </p>
        </div>
        <div
          className={`mt-12 grid grid-cols-1 gap-4 ${
            wide ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-3"
          }`}
        >
          {data.highlights.map((h) => (
            <div
              key={h.label}
              className="rounded-2xl border border-white/10 bg-white/5 p-5 text-center backdrop-blur transition-colors hover:border-primary/40 hover:bg-white/[0.08]"
            >
              <div className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-white to-primary-light bg-clip-text text-transparent">
                {h.value}
              </div>
              <div className="mt-2 text-sm text-gray-400">{h.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BeforeAfter({ data }: { data: CaseData }) {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <span className="text-primary font-semibold text-sm tracking-wide uppercase">Bối cảnh</span>
        <p className="mt-3 text-gray-600 text-lg leading-relaxed max-w-3xl">{data.context}</p>

        <h2 className="mt-14 mb-8 text-2xl sm:text-3xl font-bold text-gray-900">
          Trước và sau khi tự động hoá
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="rounded-2xl border border-red-100 bg-red-50/60 p-6 sm:p-8">
            <div className="inline-flex items-center rounded-full bg-red-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-red-700">
              Trước
            </div>
            <ul className="mt-5 space-y-4">
              {data.before.map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-700">
                  <CrossIcon className="w-5 h-5 shrink-0 mt-0.5 text-red-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-primary/20 bg-gradient-to-br from-blue-50 to-white p-6 sm:p-8 shadow-lg shadow-primary/10 ring-1 ring-primary/10">
            <div className="inline-flex items-center rounded-full bg-primary px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
              Sau
            </div>
            <ul className="mt-5 space-y-4">
              {data.after.map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-800">
                  <CheckIcon className="w-5 h-5 shrink-0 mt-0.5 text-green-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Timeline({ data }: { data: CaseData }) {
  return (
    <section className="bg-gray-50 py-16 sm:py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-10">Giải pháp</h2>
        <ol className="relative">
          {data.solution.map((step, i) => {
            const last = i === data.solution.length - 1;
            return (
              <li key={step.title} className={`relative pl-14 ${last ? "" : "pb-10"}`}>
                {!last && (
                  <span
                    aria-hidden="true"
                    className="absolute left-5 top-10 bottom-0 w-px -translate-x-1/2 bg-gradient-to-b from-primary/50 to-primary/10"
                  />
                )}
                <span className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-bold text-white shadow-lg shadow-primary/30 ring-4 ring-gray-50">
                  {i + 1}
                </span>
                <div className="rounded-xl border border-gray-200 bg-white p-5 sm:p-6 shadow-sm">
                  <h3 className="font-bold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{step.text}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

function Results({ data }: { data: CaseData }) {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8">Kết quả</h2>
        <ul className="grid grid-cols-1 gap-3">
          {data.results.map((result) => (
            <li
              key={result}
              className="flex items-start gap-4 rounded-xl border border-gray-200 bg-white p-4 sm:p-5 shadow-sm"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600">
                <CheckIcon className="w-4 h-4" />
              </span>
              <span className="text-gray-700 leading-relaxed">{result}</span>
            </li>
          ))}
        </ul>

        <Link
          href={data.service.href}
          className="group mt-10 flex items-center justify-between gap-4 rounded-2xl bg-dark-surface p-6 sm:p-8 ring-1 ring-white/10 transition-all hover:ring-primary/50 hover:shadow-xl hover:shadow-primary/10"
        >
          <div>
            <div className="text-xs font-semibold uppercase tracking-wide text-primary-light">
              Dịch vụ liên quan
            </div>
            <div className="mt-1 text-xl font-bold text-white">{data.service.title}</div>
            <p className="mt-2 text-sm text-gray-400">{data.service.text}</p>
          </div>
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-white transition-transform group-hover:translate-x-1">
            <ArrowIcon className="w-5 h-5" />
          </span>
        </Link>
      </div>
    </section>
  );
}

function FinalCta({ data }: { data: CaseData }) {
  return (
    <section className="relative isolate overflow-hidden bg-dark-bg py-16 sm:py-24">
      <Glow />
      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white text-balance">
          Muốn quy trình tương tự cho doanh nghiệp của bạn?
        </h2>
        <p className="mt-4 text-gray-400 text-base sm:text-lg">
          Kể cho chúng tôi công việc đang làm tay mỗi ngày. SyncFlow sẽ chỉ ra phần nào có thể tự chạy.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <CTAButton href="/contact" variant="primary" size="lg">
            {data.ctaLabel ?? "Bạn Muốn Kết Quả Tương Tự?"}
          </CTAButton>
          <CTAButton href="/showcases" variant="outline-light" size="lg">
            Xem thêm case study
          </CTAButton>
        </div>
      </div>
    </section>
  );
}

export default function CaseLayout({ data }: { data: CaseData }) {
  return (
    <>
      <Hero data={data} />
      <BeforeAfter data={data} />
      <Timeline data={data} />
      <Results data={data} />
      <FinalCta data={data} />
    </>
  );
}
