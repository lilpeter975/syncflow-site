import Link from "next/link";
import { IconArrow } from "./icons";
import { Container } from "./ui";

const tools = [
  { name: "Zalo", dot: "bg-[#0068FF]" },
  { name: "Telegram", dot: "bg-[#229ED9]" },
  { name: "Haravan", dot: "bg-[#1E88E5]" },
  { name: "Shopee", dot: "bg-[#EE4D2D]" },
  { name: "Google Sheet", dot: "bg-[#34A853]" },
  { name: "Jira", dot: "bg-[#2684FF]" },
];

export default function IntegrationsStrip() {
  return (
    <section className="border-y border-white/[0.06] bg-dark-bg py-12">
      <Container className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <p className="max-w-xs text-pretty text-base font-medium text-slate-300">
          Chạy trên công cụ shop bạn đang dùng mỗi ngày.
        </p>
        <Link
          href="/tich-hop"
          className="sf-focus group flex flex-wrap items-center gap-2.5 rounded-2xl"
          aria-label="Xem tất cả tích hợp: Zalo, Telegram, Haravan, Shopee, Google Sheet, Jira"
        >
          {tools.map((t) => (
            <span
              key={t.name}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm font-medium text-slate-200 transition-colors group-hover:border-white/20"
            >
              <span className={`h-2 w-2 rounded-full ${t.dot}`} />
              {t.name}
            </span>
          ))}
          <span className="inline-flex items-center gap-1.5 px-2 py-2 text-sm font-semibold text-primary-light group-hover:text-white">
            Tất cả tích hợp <IconArrow className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </span>
        </Link>
      </Container>
    </section>
  );
}
