import HeroMockup from "./HeroMockup";
import { IconCheck } from "./icons";
import { Btn, Container } from "./ui";

const assurances = ["Khảo sát miễn phí", "Chạy trong 1–2 tuần", "Không cần biết kỹ thuật"];

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-dark-bg pb-20 pt-28 sm:pt-32 lg:pb-28">
      <div className="sf-grid-bg absolute inset-0 -z-10" />
      <div className="sf-glow absolute -top-40 left-1/2 -z-10 h-[36rem] w-[56rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(37,99,235,0.28),transparent)]" />
      <Container className="grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        <div className="sf-rise">
          <h1 className="text-balance text-[2.5rem] font-extrabold leading-[1.06] tracking-[-0.035em] text-white sm:text-[3.5rem] lg:text-[4rem]">
            Nhân viên AI trực shop <span className="text-accent">24/7</span>. Bạn ngủ, đơn vẫn chốt.
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-[1.0625rem] leading-relaxed text-slate-300 sm:text-lg">
            SyncFlow dựng trợ lý AI trả lời khách trên Zalo, gửi báo cáo bán hàng qua Telegram mỗi sáng và
            lên nội dung quảng cáo — chạy ngay trên Haravan, Shopee, Google Sheet bạn đang dùng.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Btn href="/contact">Nhận khảo sát miễn phí</Btn>
            <Btn href="/pricing" variant="ghost">
              Xem bảng giá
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
          <HeroMockup />
        </div>
      </Container>
    </section>
  );
}
