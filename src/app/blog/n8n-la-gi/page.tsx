import type { Metadata } from "next";
import PostShell, { type Faq } from "../_shared/PostShell";
import Content from "./content";

const title = "n8n Là Gì? AI Agent n8n, Thuê Hay Tự Làm Và 15 Quy Trình Mẫu";
const description =
  "n8n là công cụ nối ứng dụng và AI thành quy trình tự chạy. Tìm hiểu AI agent n8n, nên thuê hay tự làm, cùng 15 quy trình mẫu cho doanh nghiệp Việt.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/blog/n8n-la-gi" },
};

const faqs: Faq[] = [
  {
    question: "n8n là gì?",
    answer:
      "n8n là nền tảng tự động hoá cho phép nối nhiều ứng dụng và dịch vụ AI thành một quy trình tự chạy. Khi có đơn mới, tin nhắn mới hoặc đến giờ hẹn, n8n tự thực hiện chuỗi việc bạn đã định sẵn mà không cần ai bấm tay.",
  },
  {
    question: "n8n có miễn phí không?",
    answer:
      "n8n có bản cài trên máy chủ riêng và bản chạy trên nền tảng của hãng. Phần phần mềm có thể rẻ, nhưng chi phí thật nằm ở công dựng quy trình, máy chủ, bảo mật, sao lưu và bảo trì. Khi thuê SyncFlow, bạn trả một khoản gọn thay vì tự gánh các việc đó.",
  },
  {
    question: "AI agent n8n khác gì chatbot thông thường?",
    answer:
      "Chatbot chủ yếu trả lời câu hỏi. AI agent trong n8n còn tra dữ liệu, gọi công cụ và thực hiện hành động như tạo đơn, ghi vào Google Sheet hay gửi báo cáo, trong phạm vi quyền bạn cho phép.",
  },
  {
    question: "Tôi không biết lập trình thì có thuê được không?",
    answer:
      "Được. Bạn chỉ cần mô tả việc đang làm bằng tay mỗi ngày. SyncFlow khảo sát, dựng, chạy thử cùng bạn và bảo trì sau khi bàn giao.",
  },
  {
    question: "n8n nối được Zalo, Telegram, Haravan và Google Sheet không?",
    answer:
      "Có. Đây là những kết nối SyncFlow thường làm cho doanh nghiệp Việt. Các công cụ khác bạn đang dùng sẽ được đánh giá trong buổi khảo sát đầu tiên.",
  },
];

export default function Page() {
  return (
    <PostShell
      slug="n8n-la-gi"
      category="Công Cụ"
      date="2026-11-30"
      readTime="9 phút đọc"
      title={title}
      description={description}
      image="https://iili.io/Cq88lkP.jpg"
      imageAlt="n8n là gì: quy trình tự động hoá nối Zalo, Telegram, Haravan và AI cho doanh nghiệp Việt"
      faqs={faqs}
      ctaTitle="Để SyncFlow Dựng Quy Trình n8n Cho Bạn"
      ctaText="Kể cho chúng tôi việc bạn đang làm tay mỗi ngày. Chúng tôi chỉ ra việc nào nên tự động hoá trước và báo giá rõ ràng, không ràng buộc."
    >
      <Content />
    </PostShell>
  );
}
