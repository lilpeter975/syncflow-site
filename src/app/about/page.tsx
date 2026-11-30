import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import CTAButton from "@/components/CTAButton";

const lamGi = [
  { title: "Báo cáo bán hàng tự động", text: "Doanh thu, số đơn, hàng sắp hết từ Haravan và Shopee gửi qua Telegram mỗi sáng.", href: "/services/bao-cao-ban-hang-telegram" },
  { title: "Chatbot Zalo OA", text: "Trả lời câu hỏi thường gặp, tra đơn và chuyển cho người thật khi cần.", href: "/services/chatbot-zalo-oa" },
  { title: "Đăng bài và nội dung", text: "Lên lịch đăng bài đa kênh, viết nháp bằng AI, người duyệt trước khi đăng.", href: "/services/social-media" },
  { title: "Trợ lý AI cho chủ doanh nghiệp", text: "Bản tin sáng, nhắc việc, tóm tắt link ngay trong Telegram.", href: "/services/tro-ly-ai-telegram" },
];

const nguyenTac = [
  "Làm trên công cụ khách đang dùng (Zalo, Telegram, Haravan, Shopee, Google Sheet), không bắt đổi phần mềm.",
  "Việc quan trọng như đăng bài, gửi khách luôn có người duyệt trước khi máy chạy.",
  "Giá rõ từ đầu: phí setup 1 lần và phí duy trì hàng tháng, xem ở trang Bảng giá.",
  "Bàn giao hướng dẫn để đội của bạn tự vận hành, không phụ thuộc vào chúng tôi.",
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-dark-bg py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            tag="Về SyncFlow"
            title="Tự Động Hoá AI Cho Doanh Nghiệp Nhỏ Việt Nam"
            description="SyncFlow giúp shop online và doanh nghiệp nhỏ bỏ bớt việc lặp lại mỗi ngày bằng AI, trên đúng những công cụ bạn đang dùng."
            light
          />
        </div>
      </section>

      <section className="py-20 sm:py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Ai đứng sau SyncFlow</h2>
          <div id="pete" className="flex items-center gap-4 p-6 rounded-2xl border border-gray-200 bg-gray-50 mb-6">
            <div className="w-14 h-14 shrink-0 rounded-full bg-primary/10 text-primary font-bold text-xl flex items-center justify-center">
              PN
            </div>
            <div>
              <p className="text-lg font-bold text-gray-900">Pete Nguyễn</p>
              <p className="text-sm text-gray-500">Owner, SyncFlow · TP. Hồ Chí Minh</p>
            </div>
          </div>
          <p className="text-gray-600 leading-relaxed">
            SyncFlow do Pete Nguyễn sở hữu và trực tiếp vận hành. Các quy trình trong mục{" "}
            <Link href="/showcases" className="text-primary hover:underline">Showcases</Link> là hệ thống
            chúng tôi đã dựng và đang chạy thật: báo cáo 9 giờ sáng cho công ty game, bản tin tài chính 8 giờ,
            bài Zalo hẹn giờ cho shop, tự đăng LinkedIn từ Google Sheet. Mọi bài viết trên{" "}
            <Link href="/blog" className="text-primary hover:underline">Blog</Link> đều do Pete Nguyễn chịu
            trách nhiệm nội dung.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-14 mb-6">SyncFlow làm gì</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {lamGi.map((x) => (
              <Link key={x.href} href={x.href} className="block p-5 rounded-xl border border-gray-200 hover:border-primary/40 transition-colors">
                <p className="font-semibold text-gray-900 mb-1">{x.title}</p>
                <p className="text-sm text-gray-600">{x.text}</p>
              </Link>
            ))}
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mt-14 mb-4">Cách chúng tôi làm việc</h2>
          <ul className="space-y-3 text-gray-600 list-disc pl-5">
            {nguyenTac.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mt-14 mb-4">Liên hệ</h2>
          <p className="text-gray-600 leading-relaxed mb-8">
            Email <a href="mailto:hello@syncflow.vn" className="text-primary hover:underline">hello@syncflow.vn</a>
            {" "}· Điện thoại <a href="tel:0839888188" className="text-primary hover:underline">08 39 888 188</a>
            {" "}· TP. Hồ Chí Minh, Việt Nam.
          </p>
          <CTAButton href="/contact">Đăng ký demo miễn phí</CTAButton>
        </div>
      </section>
    </>
  );
}
