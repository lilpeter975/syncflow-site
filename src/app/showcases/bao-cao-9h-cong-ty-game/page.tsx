import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import CTAButton from "@/components/CTAButton";

export const metadata: Metadata = {
  title: "Báo Cáo Vận Hành 9h Sáng Cho Công Ty Game — Case Study",
  description:
    "Công ty game nhận báo cáo vận hành tự động lúc 9h mỗi sáng trong group Telegram: doanh thu theo game, theo đối tác và cảnh báo bất thường.",
};

const stats = [
  { value: "9h", label: "Báo cáo gửi mỗi sáng" },
  { value: "Group", label: "Cả team cùng thấy một bản" },
  { value: "Cảnh báo", label: "Số bất thường được nêu rõ" },
];

const results = [
  "Báo cáo có trước 9h mỗi sáng, không cần nhắc",
  "Không còn người ngồi gom số bằng tay từ nhiều nguồn",
  "Cả team cùng nhìn một bản số liệu duy nhất trong group",
  "Bất thường được nêu rõ ngay từ đầu ngày, dễ xử lý sớm",
];

export default function BaoCao9hShowcase() {
  return (
    <>
      <section className="bg-dark-bg py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 justify-center mb-6">
            <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
              Gaming Operations
            </span>
            <span className="text-xs font-semibold text-gray-400 bg-gray-800 px-3 py-1 rounded-full">
              Công ty game
            </span>
          </div>
          <SectionHeading
            title="Báo Cáo Vận Hành 9h Sáng"
            description="Một công ty game nhận báo cáo vận hành tự động lúc 9h mỗi sáng vào group Telegram, gồm doanh thu theo từng game, từng đối tác và các cảnh báo bất thường."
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
            Mỗi sáng, team vận hành phải mở nhiều hệ thống khác nhau, lấy số của từng game và từng đối tác rồi ghép lại thành một bản tổng hợp. Việc này tốn thời gian, dễ lệch số giữa người này với người kia, và những biến động bất thường đôi khi chỉ được phát hiện muộn.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mb-6">Giải pháp</h2>
          <div className="space-y-4 mb-8">
            <div className="p-6 rounded-xl bg-gray-50 border border-gray-200">
              <h3 className="font-bold text-gray-900 mb-2">Báo cáo tự gửi lúc 9h</h3>
              <p className="text-gray-600 text-sm">
                Đúng 9h mỗi sáng, một bản báo cáo vận hành tự động xuất hiện trong group Telegram của team.
              </p>
            </div>
            <div className="p-6 rounded-xl bg-gray-50 border border-gray-200">
              <h3 className="font-bold text-gray-900 mb-2">Doanh thu theo game và đối tác</h3>
              <p className="text-gray-600 text-sm">
                Số liệu được chia theo từng game và từng đối tác, nhìn một lượt là biết đâu tăng, đâu giảm.
              </p>
            </div>
            <div className="p-6 rounded-xl bg-gray-50 border border-gray-200">
              <h3 className="font-bold text-gray-900 mb-2">Cảnh báo bất thường</h3>
              <p className="text-gray-600 text-sm">
                Những khoản lệch khỏi mức thường thấy được đánh dấu ngay trong báo cáo để team xử lý sớm.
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
            <a href="/services/operations" className="text-primary font-semibold hover:underline">
              Tự Động Hoá Vận Hành →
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
