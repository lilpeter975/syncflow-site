import type { Metadata } from "next";
import PostShell, { type Faq } from "../_shared/PostShell";
import Content from "./content";

const title = "Tự Động Hoá Văn Phòng: Báo Cáo Jira, Ghi Chú Họp, Đăng Bài FB";
const description =
  "Tự động hoá văn phòng bằng AI: báo cáo tiến độ Jira mỗi sáng, ghi chú cuộc họp có người phụ trách và hạn chót, đăng bài Facebook theo lịch. Làm được gì, kết quả ra sao.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/blog/tu-dong-hoa-van-phong" },
};

const faqs: Faq[] = [
  {
    question: "Tự động hoá văn phòng nên bắt đầu từ việc nào?",
    answer:
      "Hãy bắt đầu từ việc lặp lại mỗi ngày hoặc mỗi tuần, có quy tắc rõ ràng và tốn nhiều giờ của nhiều người, như tổng hợp tiến độ, ghi chú họp hoặc đăng bài theo lịch. Làm xong một việc, thấy hiệu quả rồi mới mở rộng.",
  },
  {
    question: "AI ghi chú họp có sót ý hay ghi sai không?",
    answer:
      "Không hệ thống nào hoàn hảo, nên bản ghi chú của chúng tôi luôn gửi cho các thành viên xem lại. Mục tiêu là bạn đọc và chỉnh vài phút thay vì ngồi viết cả buổi, đồng thời hạn chế việc quên giao việc sau họp.",
  },
  {
    question: "Báo cáo Jira tự động gửi đi đâu?",
    answer:
      "Thường là một nhóm Telegram của team, gửi đúng giờ mỗi sáng, ví dụ trước giờ standup. Task quá hạn hoặc bị block cũng có thể được nhắn riêng cho người liên quan.",
  },
  {
    question: "Đăng bài Facebook tự động có mất kiểm soát nội dung không?",
    answer:
      "Không. Quy trình được dựng để bạn duyệt trước khi bài lên. AI hỗ trợ viết caption và lên lịch, còn quyết định đăng thuộc về bạn.",
  },
  {
    question: "Doanh nghiệp bao nhiêu người thì nên tự động hoá văn phòng?",
    answer:
      "Không có mốc cố định. Chỉ cần một việc lặp lại làm nhiều người mất giờ mỗi tuần là đã đáng cân nhắc. Gói Starter phù hợp nhóm nhỏ, gói Growth cho đội 3-10 người.",
  },
];

export default function Page() {
  return (
    <PostShell
      slug="tu-dong-hoa-van-phong"
      category="Vận Hành"
      date="2026-11-30"
      readTime="8 phút đọc"
      title={title}
      description={description}
      image="https://iili.io/Cq88lkP.jpg"
      imageAlt="Tự động hoá văn phòng: báo cáo Jira, ghi chú cuộc họp và đăng bài Facebook bằng AI"
      faqs={faqs}
      ctaTitle="Trả Giờ Làm Việc Lại Cho Đội Của Bạn"
      ctaText="Cho chúng tôi biết đội đang mất thời gian vào những việc nào. Chúng tôi chỉ ra việc đáng tự động hoá trước và dựng thử cùng bạn."
    >
      <Content />
    </PostShell>
  );
}
