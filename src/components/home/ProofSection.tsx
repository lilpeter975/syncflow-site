import { IconCheck, IconExternal } from "./icons";
import { Btn, Container } from "./ui";

const SOURCE =
  "https://lifestyle.zingnews.vn/shop-giay-tphcm-tiet-kiem-135-trieu-dong-sau-4-thang-day-ai-post1698441.html";

const roles = [
  "Làm hình quảng cáo",
  "Chăm sóc khách hàng + tư vấn size",
  "Viết kịch bản livestream",
  "Viết nội dung quảng cáo",
];

export default function ProofSection() {
  return (
    <section className="relative bg-[#0C1324] py-20 sm:py-28">
      <Container>
        <div className="sf-glass grid gap-10 rounded-[2rem] p-6 sm:p-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14 lg:p-14">
          <div>
            <p className="text-sm text-slate-400">
              Ví dụ thị trường ·{" "}
              <a
                href={SOURCE}
                target="_blank"
                rel="nofollow noopener"
                className="sf-focus inline-flex items-center gap-1 font-medium text-primary-light underline decoration-primary-light/40 underline-offset-4 hover:decoration-primary-light"
              >
                Theo Znews
                <IconExternal className="h-3.5 w-3.5" />
              </a>
            </p>
            <h2 className="mt-4 text-balance text-[1.75rem] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[2.5rem]">
              Một shop giày TP.HCM cắt 135 triệu đồng/tháng chi phí nhân sự nhờ 4 trợ lý AI
            </h2>

            <div className="mt-9 space-y-4" role="img" aria-label="Chi phí nhân sự giảm từ 209 triệu xuống 74 triệu đồng mỗi tháng">
              <div>
                <div className="flex items-baseline justify-between text-sm">
                  <span className="text-slate-400">Trước</span>
                  <span className="font-semibold tabular-nums text-slate-200">209 triệu/tháng</span>
                </div>
                <div className="mt-2 h-3 rounded-full bg-slate-500/40" />
              </div>
              <div>
                <div className="flex items-baseline justify-between text-sm">
                  <span className="text-slate-400">Sau khi dùng AI</span>
                  <span className="font-semibold tabular-nums text-white">74 triệu/tháng</span>
                </div>
                <div className="mt-2 h-3 rounded-full bg-white/[0.05]">
                  <div className="sf-bar h-3 w-[35.4%] rounded-full bg-primary" />
                </div>
              </div>
              <p className="pt-2 text-[2.25rem] font-extrabold leading-none tracking-[-0.03em] text-accent sm:text-5xl">
                −135 triệu<span className="text-xl font-semibold text-slate-400 sm:text-2xl"> /tháng</span>
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-8 border-t border-white/[0.08] pt-8 lg:border-l lg:border-t-0 lg:pl-14 lg:pt-0">
            <div>
              <h3 className="text-lg font-semibold text-white">4 việc shop đã giao cho AI</h3>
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
                SyncFlow làm được cả 4 việc này cho shop của bạn.
              </p>
              <p className="mt-2 text-sm text-slate-400">
                Số liệu trên là của shop trong bài báo, không phải khách hàng SyncFlow.
              </p>
              <div className="mt-6">
                <Btn href="/contact" variant="accent">
                  Nhận tư vấn cho shop tôi
                </Btn>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
