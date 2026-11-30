import Link from "next/link";
import { IconArrow, IconCalc, IconChat } from "./icons";
import { Container, SectionTitle } from "./ui";

const tiers = [
  { name: "Starter", price: "5–10", fit: "Shop nhỏ, 1–3 người vận hành" },
  { name: "Growth", price: "15–25", fit: "Doanh nghiệp đang mở rộng, 3–10 người", featured: true },
  { name: "Enterprise", price: "40–60", fit: "SME 10–50 nhân viên" },
];

export default function PricingTeaser() {
  return (
    <section className="bg-[#0C1324] py-20 sm:py-28">
      <Container>
        <SectionTitle
          title="Giá rõ ràng, tính theo tháng"
          lead="Phí thiết lập một lần, sau đó là phí duy trì hằng tháng. Xem chi tiết từng gói ở trang bảng giá."
        />

        <div className="mt-12 grid gap-4 lg:grid-cols-[1.6fr_1fr]">
          <Link
            href="/pricing"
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
                          Phổ biến
                        </span>
                      )}
                    </p>
                    <p className="mt-0.5 text-sm text-slate-400">{t.fit}</p>
                  </div>
                  <p className="tabular-nums text-white">
                    <span className="text-2xl font-bold tracking-tight">{t.price}tr</span>
                    <span className="text-sm text-slate-400"> /tháng</span>
                  </p>
                </li>
              ))}
              <li className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 bg-primary/[0.06] px-6 py-5 sm:px-8">
                <p className="flex items-center gap-3 font-semibold text-white">
                  <IconChat className="h-5 w-5 text-primary-light" />
                  Chatbot Zalo OA
                </p>
                <p className="text-sm text-slate-300">
                  từ <span className="font-semibold text-white">6tr</span> thiết lập +{" "}
                  <span className="font-semibold text-white">1,5tr</span>/tháng
                </p>
              </li>
            </ul>
            <p className="flex items-center gap-1.5 border-t border-white/[0.07] px-6 py-4 text-sm font-semibold text-primary-light group-hover:text-white sm:px-8">
              Xem chi tiết bảng giá <IconArrow className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </p>
          </Link>

          <Link
            href="/pricing/may-tinh-tiet-kiem"
            className="sf-focus group relative flex flex-col justify-between gap-8 overflow-hidden rounded-3xl border border-accent/25 bg-gradient-to-br from-accent/[0.14] via-dark-bg to-dark-bg p-6 sm:p-8"
          >
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent/15 text-accent">
              <IconCalc className="h-6 w-6" />
            </span>
            <div>
              <h3 className="text-balance text-xl font-semibold leading-snug text-white sm:text-2xl">
                Shop bạn tiết kiệm được bao nhiêu?
              </h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-slate-400">
                Nhập số đơn, số tin nhắn, số người đang làm. Máy tính hiện rõ từng giả định, bạn tự chỉnh.
              </p>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent group-hover:text-white">
                Mở máy tính tiết kiệm <IconArrow className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        </div>
      </Container>
    </section>
  );
}
