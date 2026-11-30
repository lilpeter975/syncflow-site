import { Container, SectionTitle } from "./ui";

const steps = [
  {
    title: "Khảo sát miễn phí",
    body: "Nói chuyện với bạn, xem việc nào đang tốn người nhất và việc nào AI làm được ngay.",
    when: "Miễn phí",
  },
  {
    title: "Thiết lập 1–2 tuần",
    body: "Dựng trợ lý, nối Zalo, Telegram, Sheet, phần mềm bán hàng. Bạn không cần cài đặt gì.",
    when: "1–2 tuần",
  },
  {
    title: "Chạy thử",
    body: "Trợ lý làm việc thật bên cạnh nhân viên. Bạn xem kết quả, góp ý, chúng tôi chỉnh.",
    when: "Song song nhân viên",
  },
  {
    title: "Vận hành",
    body: "Chạy hằng ngày, có người theo dõi và cập nhật khi shop đổi sản phẩm, đổi giá.",
    when: "Hằng ngày",
  },
];

export default function ProcessSteps() {
  return (
    <section className="bg-[#0C1324] py-20 sm:py-28">
      <Container>
        <SectionTitle
          title="Quy trình 4 bước"
          lead="Từ buổi nói chuyện đầu tiên đến lúc trợ lý AI làm việc hằng ngày cho shop."
        />
        <ol className="relative mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <div
            aria-hidden="true"
            className="absolute left-5 top-5 bottom-5 w-px bg-gradient-to-b from-primary via-primary/40 to-transparent sm:hidden lg:block lg:left-5 lg:right-5 lg:top-5 lg:bottom-auto lg:h-px lg:w-auto lg:bg-gradient-to-r"
          />
          {steps.map((s, i) => (
            <li key={s.title} className="relative pl-16 sm:pl-0">
              <span className="absolute left-0 top-0 grid h-10 w-10 place-items-center rounded-full border border-primary/50 bg-dark-bg text-sm font-bold tabular-nums text-white shadow-[0_0_0_6px_#0C1324] sm:relative">
                {i + 1}
              </span>
              <p className="text-xs font-medium text-accent sm:mt-6">{s.when}</p>
              <h3 className="mt-1.5 text-lg font-semibold text-white">{s.title}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-slate-400">{s.body}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
