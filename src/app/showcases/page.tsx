import type { Metadata } from "next";
import ShowcaseList from "@/components/showcase/ShowcaseList";
import { JsonLd, graph, breadcrumbLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Showcases — Khách Hàng Thành Công",
  description:
    "Những doanh nghiệp thực tế đã sử dụng SyncFlow để tự động hoá và tăng trưởng. E-commerce, media, gaming operations.",
};

export default function ShowcasesPage() {
  return (
    <>
      <JsonLd data={graph(breadcrumbLd([["Case study", "/showcases"]]))} />
      <section className="relative isolate overflow-hidden bg-dark-bg py-20 sm:py-28">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -top-40 left-1/2 h-[380px] w-[680px] max-w-full -translate-x-1/2 rounded-full bg-primary/30 blur-[120px]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.06)_1px,transparent_0)] [background-size:28px_28px]" />
        </div>
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block text-primary-light font-semibold text-sm tracking-wide uppercase mb-3">
            Showcases
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white text-balance">
            Khách Hàng Thành Công Với SyncFlow
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-gray-400">
            Những doanh nghiệp thực tế tại Việt Nam đã tiết kiệm thời gian, giảm chi phí và tăng trưởng nhờ AI automation.
          </p>
        </div>
      </section>

      <section className="bg-gray-50 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ShowcaseList />
        </div>
      </section>
    </>
  );
}
