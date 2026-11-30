import Link from "next/link";
import { IconArrow } from "./icons";
import { Container, SectionTitle } from "./ui";

const cases = [
  { href: "/showcases/shopx", title: "ShopX: tự động hoá SEO và báo cáo cho shop online", tag: "Thương mại điện tử" },
  { href: "/showcases/bao-cao-9h-cong-ty-game", title: "Báo cáo vận hành 9h sáng cho công ty game", tag: "Báo cáo" },
  { href: "/showcases/zalo-hen-gio-cho-shop", title: "Zalo hẹn giờ tự đăng 9h sáng cho shop", tag: "Zalo" },
  { href: "/showcases/tu-quay-clip-quang-cao-game", title: "Tự quay clip quảng cáo game", tag: "Video quảng cáo" },
];

export default function CaseRail() {
  return (
    <section className="overflow-hidden bg-dark-bg py-20 sm:py-28">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionTitle title="Việc chúng tôi đã dựng" lead="Mỗi case kể lại bài toán, cách làm và hệ thống đang chạy." />
          <Link
            href="/showcases"
            className="sf-focus inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-primary-light hover:text-white"
          >
            Tất cả showcases <IconArrow className="h-4 w-4" />
          </Link>
        </div>
      </Container>
      <div className="mx-auto mt-12 max-w-6xl">
        <ul className="sf-rail flex snap-x snap-mandatory scroll-px-5 gap-4 sm:scroll-px-8 overflow-x-auto px-5 pb-4 sm:px-8 lg:grid lg:grid-cols-4 lg:overflow-visible">
          {cases.map((c, i) => (
            <li key={c.href} className="w-[78%] shrink-0 snap-start sm:w-[45%] lg:w-auto">
              <Link
                href={c.href}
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
                    Đọc case <IconArrow className="h-4 w-4 transition-transform group-hover:translate-x-1" />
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
