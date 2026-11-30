import { Btn, Container } from "./ui";

export default function FinalCTA() {
  return (
    <section className="relative isolate overflow-hidden bg-dark-bg py-24 sm:py-32">
      <div className="sf-grid-bg absolute inset-0 -z-10 opacity-70" />
      <div className="absolute bottom-0 left-1/2 -z-10 h-[28rem] w-[48rem] -translate-x-1/2 translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(37,99,235,0.35),transparent)]" />
      <Container className="text-center">
        <h2 className="mx-auto max-w-3xl text-balance text-[2rem] font-extrabold leading-[1.1] tracking-[-0.03em] text-white sm:text-5xl">
          Việc nào trong shop bạn nên giao cho AI trước?
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-pretty text-base leading-relaxed text-slate-300 sm:text-lg">
          Đặt một buổi khảo sát miễn phí. Chúng tôi xem quy trình của bạn và đề xuất trợ lý phù hợp — không mất
          phí, không ràng buộc.
        </p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Btn href="/contact">Đặt lịch khảo sát miễn phí</Btn>
          <Btn href="/showcases" variant="ghost">
            Xem việc đã dựng
          </Btn>
        </div>
      </Container>
    </section>
  );
}
