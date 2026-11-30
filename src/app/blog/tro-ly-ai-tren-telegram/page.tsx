import type { Metadata } from "next";
import PostShell, { type Faq } from "../_shared/PostShell";
import Content from "./content";

const title = "Trợ Lý AI Trên Telegram Cho Chủ Doanh Nghiệp Và Shop Haravan";
const description =
  "Trợ lý AI trên Telegram gửi bản tin sáng, nhắc việc, tóm tắt link cho chủ doanh nghiệp; chatbot Zalo trả lời khách cho shop Haravan. Làm được gì và dùng thế nào.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/blog/tro-ly-ai-tren-telegram" },
};

const faqs: Faq[] = [
  {
    question: "Trợ lý AI trên Telegram làm được những gì?",
    answer:
      "Trợ lý gửi bản tin buổi sáng gồm lịch và việc cần làm, tóm tắt tin theo lĩnh vực bạn quan tâm, nhắc việc khi bạn nhắn một câu, đọc giúp link dài và trả lời câu hỏi nhanh ngay trong Telegram.",
  },
  {
    question: "Trợ lý có đọc tin nhắn riêng tư của tôi không?",
    answer:
      "Không. Trợ lý chỉ xử lý những nội dung bạn chủ động gửi cho nó. Bạn cũng không cần cài thêm ứng dụng nào ngoài Telegram đang dùng.",
  },
  {
    question: "Chatbot cho shop Haravan có tra được đơn hàng không?",
    answer:
      "Có thể. Chatbot Zalo OA tra trạng thái đơn từ hệ thống bán hàng của shop, ví dụ Haravan hoặc Google Sheet, và chúng tôi xác nhận cách kết nối cụ thể trong buổi khảo sát.",
  },
  {
    question: "Chatbot có thay thế hoàn toàn nhân viên chăm sóc khách không?",
    answer:
      "Không. Chatbot lo những câu lặp lại như giá, ship, đổi trả. Khi gặp tình huống nhạy cảm hoặc khách muốn nói chuyện với người, nó chuyển cuộc trò chuyện cho nhân viên và giữ nguyên nội dung đã trao đổi.",
  },
  {
    question: "Trợ lý Telegram có dùng cho cả đội quản lý được không?",
    answer:
      "Có thể mở rộng cho nhóm quản lý, ví dụ gửi bản tin hoặc báo cáo vào nhóm Telegram. Phạm vi cụ thể được chốt khi trao đổi nhu cầu.",
  },
];

export default function Page() {
  return (
    <PostShell
      slug="tro-ly-ai-tren-telegram"
      category="Trợ Lý AI"
      date="2026-11-30"
      readTime="8 phút đọc"
      title={title}
      description={description}
      image="https://iili.io/Cq88lkP.jpg"
      imageAlt="Trợ lý AI trên Telegram gửi bản tin sáng và nhắc việc cho chủ doanh nghiệp"
      faqs={faqs}
      ctaTitle="Có Một Trợ Lý Riêng Trong Telegram Của Bạn"
      ctaText="Cho chúng tôi biết công việc, lĩnh vực quan tâm và thói quen trong ngày. Chúng tôi dựng trợ lý cho bạn dùng thử vài ngày rồi chỉnh cho đúng cách bạn làm việc."
    >
      <Content />
    </PostShell>
  );
}
