import Link from "next/link";
import type { ComponentType, SVGProps } from "react";
import { IconArrow, IconCart, IconChat, IconFlow, IconMegaphone, IconReport, IconSpark } from "./icons";
import { Container, SectionTitle } from "./ui";

type Service = {
  href: string;
  title: string;
  body: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
};

const services: Service[] = [
  {
    href: "/services/chatbot-zalo-oa",
    title: "Chatbot Zalo OA",
    body: "Trả lời khách, tư vấn size, báo giá và lên đơn ngay trong Zalo — cả lúc nửa đêm.",
    Icon: IconChat,
  },
  {
    href: "/services/bao-cao-ban-hang-telegram",
    title: "Báo cáo bán hàng qua Telegram",
    body: "Mỗi sáng nhận doanh thu, đơn mới, hàng sắp hết trên điện thoại. Không mở máy tính.",
    Icon: IconReport,
  },
  {
    href: "/services/tro-ly-ai-telegram",
    title: "Trợ lý AI trên Telegram",
    body: "Hỏi số liệu, nhờ soạn nội dung, nhắc việc cho team — nhắn như nhắn cho nhân viên.",
    Icon: IconSpark,
  },
  {
    href: "/services/n8n",
    title: "Quy trình tự động n8n",
    body: "Nối các phần mềm rời rạc thành một dòng chảy: đơn về, tự ghi Sheet, tự báo nhóm.",
    Icon: IconFlow,
  },
  {
    href: "/services/ecommerce",
    title: "Tự động hoá shop online",
    body: "Đơn hàng, tồn kho, blog SEO cho shop trên Haravan, Shopify, Shopee.",
    Icon: IconCart,
  },
  {
    href: "/services/social-media",
    title: "Nội dung & mạng xã hội",
    body: "AI lên hình, viết caption, hẹn giờ đăng Facebook, Zalo, Telegram đều đặn.",
    Icon: IconMegaphone,
  },
];

export default function ServicesGrid() {
  return (
    <section className="bg-dark-bg py-20 sm:py-28">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionTitle
            title="Giao việc gì cho AI trước?"
            lead="Bắt đầu từ một việc tốn người nhất. Mỗi trợ lý được dựng riêng theo cách shop bạn đang bán."
          />
          <Link
            href="/services"
            className="sf-focus inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-primary-light hover:text-white"
          >
            Tất cả dịch vụ <IconArrow className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 grid overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-3 [&>*]:bg-dark-bg gap-px">
          {services.map(({ href, title, body, Icon }) => (
            <Link
              key={href}
              href={href}
              className="sf-focus group relative flex flex-col gap-4 p-6 transition-colors duration-300 hover:!bg-[#0F1830] sm:p-8"
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl border border-primary/30 bg-primary/10 text-primary-light transition-colors duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-white">
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-lg font-semibold text-white">{title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-slate-400">{body}</p>
              </div>
              <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-medium text-slate-300 transition-colors group-hover:text-white">
                Xem chi tiết
                <IconArrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
