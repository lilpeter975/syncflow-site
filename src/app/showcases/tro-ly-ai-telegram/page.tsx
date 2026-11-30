import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import CTAButton from "@/components/CTAButton";

export const metadata: Metadata = {
  title: "Trợ Lý AI Trên Telegram Cho Chủ Doanh Nghiệp — Case Study",
  description:
    "Chủ doanh nghiệp dùng trợ lý AI ngay trong Telegram để nhắc việc, tóm tắt nội dung và đọc link thay mình.",
};

const stats = [
  { value: "24/7", label: "Trợ lý luôn sẵn sàng" },
  { value: "1 app", label: "Làm việc ngay trong Telegram" },
  { value: "3", label: "Việc chính: nhắc, tóm tắt, đọc link" },
];

const results = [
  "Mọi việc nhờ trợ lý diễn ra ngay trong Telegram, không cần chuyển qua công cụ khác",
  "Lịch hẹn và việc cần nhớ được nhắc đúng lúc, ít bị bỏ sót hơn",
  "Nội dung dài được rút gọn thành ý chính, chủ doanh nghiệp nắm tình hình nhanh hơn",
  "Trợ lý trả lời bằng tiếng Việt tự nhiên, dùng như nhắn tin với một người trợ lý thật",
];

export default function TroLyAiTelegramShowcase() {
  return (
    <>
      <section className="bg-dark-bg py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 justify-center mb-6">
            <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
              Trợ lý AI
            </span>
            <span className="text-xs font-semibold text-gray-400 bg-gray-800 px-3 py-1 rounded-full">
              Chủ doanh nghiệp
            </span>
          </div>
          <SectionHeading
            title="Trợ Lý AI Trên Telegram"
            description="Một chủ doanh nghiệp có trợ lý AI riêng ngay trong Telegram: nhắc việc, tóm tắt nội dung dài và đọc link giúp, không cần mở thêm ứng dụng nào."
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
            Chủ doanh nghiệp nhỏ thường tự gánh rất nhiều việc cùng lúc: nhớ lịch hẹn, theo dõi việc đã giao, đọc hàng loạt bài viết và đường link do đối tác, nhân viên gửi sang. Việc dễ bị trôi, thông tin dài không có thời gian đọc, và mỗi lần cần ghi chú lại phải chuyển qua nhiều ứng dụng khác nhau.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mb-6">Giải pháp</h2>
          <div className="space-y-4 mb-8">
            <div className="p-6 rounded-xl bg-gray-50 border border-gray-200">
              <h3 className="font-bold text-gray-900 mb-2">Nhắc việc đúng lúc</h3>
              <p className="text-gray-600 text-sm">
                Chủ doanh nghiệp nhắn một câu bình thường trong Telegram, trợ lý hiểu và nhắc lại đúng thời điểm cần thiết.
              </p>
            </div>
            <div className="p-6 rounded-xl bg-gray-50 border border-gray-200">
              <h3 className="font-bold text-gray-900 mb-2">Tóm tắt nội dung dài</h3>
              <p className="text-gray-600 text-sm">
                Gửi một đoạn văn bản hoặc tài liệu dài, trợ lý trả về bản tóm tắt ngắn gọn, đủ ý chính để ra quyết định.
              </p>
            </div>
            <div className="p-6 rounded-xl bg-gray-50 border border-gray-200">
              <h3 className="font-bold text-gray-900 mb-2">Đọc link thay chủ</h3>
              <p className="text-gray-600 text-sm">
                Dán một đường link bài viết, trợ lý đọc và cho biết nội dung chính, phần nào đáng quan tâm.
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
