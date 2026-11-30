import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import CTAButton from "@/components/CTAButton";

export const metadata: Metadata = {
  title: "Bản Tin Tài Chính 8h Sáng Tự Động — Case Study",
  description:
    "Bản tin thị trường và tin tức tự động gửi lúc 8h mỗi sáng vào Telegram, đọc nhanh trước khi bắt đầu ngày làm việc.",
};

const stats = [
  { value: "8h", label: "Bản tin gửi mỗi sáng" },
  { value: "1 tin", label: "Gọn trong một lần đọc" },
  { value: "Telegram", label: "Nhận ngay trên điện thoại" },
];

const results = [
  "Bản tin có sẵn lúc 8h mỗi sáng, không cần ai soạn",
  "Không còn phải mở nhiều trang tin để tự tổng hợp",
  "Thông tin quan trọng được tóm gọn, đọc nhanh trong một lần",
  "Nhận trực tiếp trên Telegram, tiện xem mọi lúc",
];

export default function BanTinTaiChinh8hShowcase() {
  return (
    <>
      <section className="bg-dark-bg py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 justify-center mb-6">
            <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
              Tin Tức & Thị Trường
            </span>
            <span className="text-xs font-semibold text-gray-400 bg-gray-800 px-3 py-1 rounded-full">
              Online
            </span>
          </div>
          <SectionHeading
            title="Bản Tin Thị Trường 8h Sáng"
            description="Bản tin thị trường và tin tức quan trọng được tổng hợp và gửi tự động vào Telegram lúc 8h mỗi sáng, để người nhận nắm tình hình trước khi vào ngày làm việc."
            light
          />
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl sm:text-4xl font-bold text-white">{stat.value}</div>
                <div className="text-sm text-gray-400 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Bối cảnh</h2>
          <p className="text-gray-600 text-lg leading-relaxed mb-8">
            Người làm việc với thị trường cần biết tin mới trước khi bắt đầu ngày, nhưng tin nằm rải rác ở nhiều trang, nhiều nguồn. Đọc hết thì mất cả buổi sáng, bỏ qua thì sợ lỡ một thông tin quan trọng.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mb-6">Giải pháp</h2>
          <div className="space-y-4 mb-8">
            <div className="p-6 rounded-xl bg-gray-50 border border-gray-200">
              <h3 className="font-bold text-gray-900 mb-2">Tự gom tin từ nhiều nguồn</h3>
              <p className="text-gray-600 text-sm">
                Hệ thống thu thập tin thị trường và tin tức liên quan, loại bỏ phần trùng lặp.
              </p>
            </div>
            <div className="p-6 rounded-xl bg-gray-50 border border-gray-200">
              <h3 className="font-bold text-gray-900 mb-2">Tóm tắt thành bản tin gọn</h3>
              <p className="text-gray-600 text-sm">
                Nội dung được viết lại ngắn gọn bằng tiếng Việt, ưu tiên những điểm đáng chú ý nhất.
              </p>
            </div>
            <div className="p-6 rounded-xl bg-gray-50 border border-gray-200">
              <h3 className="font-bold text-gray-900 mb-2">Gửi đúng 8h sáng</h3>
              <p className="text-gray-600 text-sm">
                Bản tin đến Telegram vào giờ cố định mỗi ngày, đọc được ngay trên điện thoại.
              </p>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-6">Kết quả</h2>
          <ul className="space-y-3 mb-12">
            {results.map((result) => (
              <li key={result} className="flex items-start gap-3 text-gray-700">
                <svg className="w-5 h-5 text-green-500 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                {result}
              </li>
            ))}
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mb-6">Dịch vụ liên quan</h2>
          <p className="text-gray-600 mb-12">
            <a href="/services/tro-ly-ai-telegram" className="text-primary font-semibold hover:underline">
              Trợ Lý AI Telegram →
            </a>
          </p>

          <div className="text-center">
            <CTAButton href="/contact" variant="primary" size="lg">
              Bạn Muốn Kết Quả Tương Tự?
            </CTAButton>
          </div>
        </div>
      </section>
    </>
  );
}
