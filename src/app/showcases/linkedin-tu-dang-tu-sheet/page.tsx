import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import CTAButton from "@/components/CTAButton";

export const metadata: Metadata = {
  title: "LinkedIn Tự Đăng Từ Google Sheet — Case Study",
  description:
    "Bài LinkedIn soạn sẵn trong Google Sheet, duyệt xong là tự động đăng lên trang cá nhân.",
};

const stats = [
  { value: "Sheet", label: "Soạn và duyệt ở một nơi" },
  { value: "Duyệt", label: "Chỉ đăng khi đã đồng ý" },
  { value: "Tự động", label: "Đăng không cần mở LinkedIn" },
];

const results = [
  "Bài viết được quản lý gọn trong một bảng tính duy nhất",
  "Không bài nào được đăng khi chưa qua bước duyệt",
  "Không còn phải mở LinkedIn để dán bài thủ công",
  "Lịch đăng đều hơn, ít phụ thuộc vào việc nhớ giờ đăng",
];

export default function LinkedInTuDangShowcase() {
  return (
    <>
      <section className="bg-dark-bg py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 justify-center mb-6">
            <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
              Social Media
            </span>
            <span className="text-xs font-semibold text-gray-400 bg-gray-800 px-3 py-1 rounded-full">
              Cá nhân & doanh nghiệp
            </span>
          </div>
          <SectionHeading
            title="LinkedIn Tự Đăng Từ Google Sheet"
            description="Bài LinkedIn được soạn sẵn trong Google Sheet. Khi chủ tài khoản duyệt xong, bài tự động được đăng lên LinkedIn mà không cần thao tác thêm."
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
            Duy trì LinkedIn đều đặn là việc dễ bị bỏ dở. Bài viết nằm rải rác trong ghi chú, đến lúc đăng lại phải mở LinkedIn, dán nội dung, chỉnh định dạng. Bận một tuần là lịch đăng đứt quãng, trong khi người đăng vẫn muốn kiểm soát từng bài trước khi lên sóng.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mb-6">Giải pháp</h2>
          <div className="space-y-4 mb-8">
            <div className="p-6 rounded-xl bg-gray-50 border border-gray-200">
              <h3 className="font-bold text-gray-900 mb-2">Kho bài trong Google Sheet</h3>
              <p className="text-gray-600 text-sm">
                Toàn bộ bài viết được soạn và sắp xếp trong một bảng tính quen thuộc, dễ xem và dễ sửa.
              </p>
            </div>
            <div className="p-6 rounded-xl bg-gray-50 border border-gray-200">
              <h3 className="font-bold text-gray-900 mb-2">Bước duyệt rõ ràng</h3>
              <p className="text-gray-600 text-sm">
                Chỉ những bài chủ tài khoản đã đánh dấu đồng ý mới được đưa đi đăng.
              </p>
            </div>
            <div className="p-6 rounded-xl bg-gray-50 border border-gray-200">
              <h3 className="font-bold text-gray-900 mb-2">Tự đăng sau khi duyệt</h3>
              <p className="text-gray-600 text-sm">
                Bài đã duyệt tự động lên LinkedIn, không cần mở ứng dụng để dán và đăng thủ công.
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
            <a href="/services/social-media" className="text-primary font-semibold hover:underline">
              Tự Động Hoá Social Media →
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
