import type { Metadata } from "next";
import PostShell, { type Faq } from "../_shared/PostShell";
import Content from "./content";

const title = "Chi Phí Thuê Tự Động Hoá AI Và Chatbot Zalo: Giá Thực Tế 2026";
const description =
  "Thuê chatbot Zalo OA từ 6 triệu setup, từ 1,5 triệu/tháng. Bảng giá tự động hoá AI theo gói, khoản phí hay bị bỏ sót và 8 câu hỏi cần hỏi trước khi thuê.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/blog/chi-phi-thue-tu-dong-hoa-ai" },
};

const faqs: Faq[] = [
  {
    question: "Thuê chatbot Zalo OA giá bao nhiêu?",
    answer:
      "Chatbot Zalo OA của SyncFlow tính từ 6 triệu đồng phí setup một lần và từ 1,5 triệu đồng mỗi tháng cho phần vận hành. Mức này chưa gồm phí dịch vụ của Zalo. Giá cuối cùng phụ thuộc số câu hỏi, quy mô catalog và hệ thống cần tra đơn.",
  },
  {
    question: "Giá tự động hoá AI cho doanh nghiệp nhỏ là bao nhiêu?",
    answer:
      "Theo bảng giá công khai, gói Starter có phí setup 5-10 triệu và phí duy trì 3-5 triệu mỗi tháng, gói Growth setup 15-25 triệu và duy trì 5-10 triệu mỗi tháng. Gói Enterprise báo giá riêng theo phạm vi, tham khảo khoảng 40-60 triệu.",
  },
  {
    question: "Ngoài phí của SyncFlow tôi còn phải trả gì?",
    answer:
      "Có thể có chi phí dịch vụ bên thứ ba như AI, tin nhắn hoặc phí của nền tảng như Zalo. Các khoản này tăng theo mức sử dụng thực tế và chúng tôi ước tính cho bạn từ đầu để không bị bất ngờ.",
  },
  {
    question: "Thuê ngoài hay thuê nhân viên rẻ hơn?",
    answer:
      "Hai lựa chọn giải quyết việc khác nhau. Nhân viên làm tốt việc cần phán đoán và quan hệ, còn tự động hoá làm tốt việc lặp lại 24/7. Nhiều doanh nghiệp giữ người cho việc cần con người và giao việc lặp lại cho hệ thống.",
  },
  {
    question: "Bao lâu thì thấy hiệu quả?",
    answer:
      "Với các quy trình đơn giản như báo cáo tự động hoặc chatbot câu hỏi thường gặp, bạn thường thấy ngay sau khi chạy thử xong vì việc lặp lại biến mất khỏi ngày làm việc. Chúng tôi chốt phạm vi và thời gian cụ thể sau buổi khảo sát.",
  },
];

export default function Page() {
  return (
    <PostShell
      slug="chi-phi-thue-tu-dong-hoa-ai"
      category="Bảng Giá"
      date="2026-11-30"
      readTime="8 phút đọc"
      title={title}
      description={description}
      image="https://iili.io/Cq88Ghg.jpg"
      imageAlt="Chi phí thuê chatbot Zalo OA và tự động hoá AI cho doanh nghiệp nhỏ Việt Nam"
      faqs={faqs}
      ctaTitle="Nhận Báo Giá Đúng Với Quy Mô Của Bạn"
      ctaText="Cho chúng tôi biết bạn đang làm tay những việc gì. Bạn nhận lại danh sách việc nên làm trước, chi phí cụ thể và con số tiết kiệm ước tính."
    >
      <Content />
    </PostShell>
  );
}
