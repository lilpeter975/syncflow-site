import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import CTAButton from "@/components/CTAButton";

export const metadata: Metadata = {
  title: "Zalo Hẹn Giờ Tự Đăng 9h Sáng Cho Shop — Case Study",
  description:
    "Shop hẹn giờ sẵn các bài Zalo, mỗi sáng 9h bài tự động được đăng.",
};

const stats = [
  { value: "9h", label: "Bài đăng mỗi sáng" },
  { value: "Soạn trước", label: "Viết một lần, đăng đúng giờ" },
  { value: "Zalo", label: "Đến đúng nơi khách đọc" },
];

const results = [
  "Bài Zalo lên đúng 9h mỗi sáng, không phụ thuộc việc chủ shop có nhớ hay không",
  "Soạn nội dung một lần, đăng nhiều ngày liên tiếp",
  "Chủ shop rảnh tay để lo bán hàng và chăm khách",
  "Lịch đăng đều đặn, khách quen thấy shop hoạt động mỗi ngày",
];

export default function ZaloHenGioShowcase() {
  return (
    <>
      <section className="bg-dark-bg py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 justify-center mb-6">
            <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
              E-Commerce
            </span>
            <span className="text-xs font-semibold text-gray-400 bg-gray-800 px-3 py-1 rounded-full">
              Shop online
            </span>
          </div>
          <SectionHeading
            title="Zalo Hẹn Giờ Cho Shop"
            description="Shop soạn sẵn các bài Zalo và hẹn giờ, đúng 9h mỗi sáng bài tự động được đăng, chủ shop không cần nhớ giờ để bấm đăng."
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
            Chủ shop bán hàng cả ngày nên rất khó nhớ đăng bài đúng giờ đẹp. Có hôm quên đăng, có hôm đăng muộn lúc khách đã qua giờ xem điện thoại. Nội dung thì đã soạn xong, chỉ thiếu bước bấm đăng đúng lúc.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mb-6">Giải pháp</h2>
          <div className="space-y-4 mb-8">
            <div className="p-6 rounded-xl bg-gray-50 border border-gray-200">
              <h3 className="font-bold text-gray-900 mb-2">Soạn bài trước, hẹn giờ sẵn</h3>
              <p className="text-gray-600 text-sm">
                Các bài Zalo được chuẩn bị trước và gán ngày giờ đăng cụ thể.
              </p>
            </div>
            <div className="p-6 rounded-xl bg-gray-50 border border-gray-200">
              <h3 className="font-bold text-gray-900 mb-2">Tự đăng lúc 9h sáng</h3>
              <p className="text-gray-600 text-sm">
                Đến 9h mỗi sáng, bài đến lượt được tự động đăng lên Zalo.
              </p>
            </div>
            <div className="p-6 rounded-xl bg-gray-50 border border-gray-200">
              <h3 className="font-bold text-gray-900 mb-2">Kiểm tra sau khi đăng</h3>
              <p className="text-gray-600 text-sm">
                Chủ shop xem lại bài đã lên trên điện thoại để chắc rằng mọi thứ hiển thị đúng.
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
            <a href="/services/chatbot-zalo-oa" className="text-primary font-semibold hover:underline">
              Chatbot Zalo OA →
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
