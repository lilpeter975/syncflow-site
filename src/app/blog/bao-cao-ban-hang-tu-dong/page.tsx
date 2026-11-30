import type { Metadata } from "next";
import PostShell, { type Faq } from "../_shared/PostShell";
import Content from "./content";

const title = "Báo Cáo Bán Hàng Tự Động Qua Telegram Cho Shop Haravan, Shopee";
const description =
  "Mỗi sáng nhận doanh thu, số đơn, đơn huỷ và hàng sắp hết từ Haravan và Shopee ngay trong Telegram. Cách quản lý đơn hàng tự động mà không mở từng trang admin.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/blog/bao-cao-ban-hang-tu-dong" },
};

const faqs: Faq[] = [
  {
    question: "Báo cáo bán hàng tự động lấy dữ liệu từ đâu?",
    answer:
      "Từ Haravan và Shopee của shop bạn. Các kênh khác có thể được thêm sau khi trao đổi. Chúng tôi chỉ đọc dữ liệu cần cho báo cáo và không chia sẻ cho bên thứ ba.",
  },
  {
    question: "Tôi có chọn được giờ nhận báo cáo không?",
    answer:
      "Có. Mặc định báo cáo gửi lúc 8h sáng, bạn có thể đổi giờ hoặc thêm bản tóm tắt cuối tuần.",
  },
  {
    question: "Báo cáo gửi cho nhiều người trong đội được không?",
    answer:
      "Được. Báo cáo có thể gửi vào Telegram cá nhân của chủ shop hoặc vào nhóm quản lý để cả đội cùng xem một con số.",
  },
  {
    question: "Quản lý đơn tự động nghĩa là gì?",
    answer:
      "Nghĩa là hệ thống theo dõi đơn thay bạn: đơn mới, đơn đang xử lý, đơn huỷ hoặc hoàn, sản phẩm sắp hết hàng, và báo đúng người khi có chỗ cần để mắt. Quyết định vẫn là của bạn, hệ thống chỉ đưa thông tin tới sớm và đủ.",
  },
  {
    question: "Shop mới bán, đơn ít thì có cần không?",
    answer:
      "Càng ít người càng cần, vì chủ shop thường là người tự làm mọi việc. Báo cáo tự động là một trong những quy trình gọn nhất để bắt đầu, và nằm trong gói khởi đầu của chúng tôi.",
  },
];

export default function Page() {
  return (
    <PostShell
      slug="bao-cao-ban-hang-tu-dong"
      category="Báo Cáo"
      date="2026-11-30"
      readTime="8 phút đọc"
      title={title}
      description={description}
      image="https://iili.io/Cq88lkP.jpg"
      imageAlt="Báo cáo bán hàng tự động gửi qua Telegram mỗi sáng từ Haravan và Shopee"
      faqs={faqs}
      ctaTitle="Để Tình Hình Bán Hàng Tự Tìm Đến Bạn Mỗi Sáng"
      ctaText="Chọn chỉ số bạn muốn xem, giờ nhận và người nhận. Chúng tôi nối dữ liệu, gửi bản thử và chỉnh cho đến khi bạn đọc trong vài giây là nắm được tình hình."
    >
      <Content />
    </PostShell>
  );
}
