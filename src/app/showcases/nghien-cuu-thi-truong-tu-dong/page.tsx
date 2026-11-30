import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import CTAButton from "@/components/CTAButton";

export const metadata: Metadata = {
  title: "Nghiên Cứu Thị Trường Tự Động Vào Google Sheet — Case Study",
  description:
    "Tự gom dữ liệu thị trường như danh sách game, sản phẩm của đối thủ vào Google Sheet để so sánh và phân tích.",
};

const stats = [
  { value: "1 Sheet", label: "Mọi dữ liệu ở một nơi" },
  { value: "Tự gom", label: "Không chép tay từng dòng" },
  { value: "So sánh", label: "Dễ đặt cạnh nhau" },
];

const results = [
  "Dữ liệu thị trường nằm gọn trong một Google Sheet dùng chung",
  "Không còn chép tay từng dòng từ nhiều trang web",
  "Định dạng thống nhất nên dễ lọc, dễ so sánh",
  "Làm mới dữ liệu nhanh khi cần phân tích lại",
];

export default function NghienCuuThiTruongShowcase() {
  return (
    <>
      <section className="bg-dark-bg py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 justify-center mb-6">
            <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
              Market Research
            </span>
            <span className="text-xs font-semibold text-gray-400 bg-gray-800 px-3 py-1 rounded-full">
              Online
            </span>
          </div>
          <SectionHeading
            title="Nghiên Cứu Thị Trường Tự Động"
            description="Dữ liệu thị trường, như danh sách game hay sản phẩm của đối thủ, được tự động gom về một Google Sheet để cả team cùng xem và so sánh."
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
            Muốn hiểu thị trường thì phải biết đối thủ đang bán gì, ra mắt gì. Nhưng dữ liệu nằm trên nhiều trang web, và việc mở từng trang rồi chép tay vào bảng tính vừa chậm vừa dễ sai sót. Đến lúc xong thì số liệu đầu đã cũ.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mb-6">Giải pháp</h2>
          <div className="space-y-4 mb-8">
            <div className="p-6 rounded-xl bg-gray-50 border border-gray-200">
              <h3 className="font-bold text-gray-900 mb-2">Tự thu thập danh sách</h3>
              <p className="text-gray-600 text-sm">
                Hệ thống tự đi lấy danh sách game hoặc sản phẩm của đối thủ từ các nguồn công khai.
              </p>
            </div>
            <div className="p-6 rounded-xl bg-gray-50 border border-gray-200">
              <h3 className="font-bold text-gray-900 mb-2">Gom về Google Sheet</h3>
              <p className="text-gray-600 text-sm">
                Dữ liệu được sắp gọn vào một bảng tính, mỗi dòng một mục, cùng định dạng thống nhất.
              </p>
            </div>
            <div className="p-6 rounded-xl bg-gray-50 border border-gray-200">
              <h3 className="font-bold text-gray-900 mb-2">Cập nhật khi cần</h3>
              <p className="text-gray-600 text-sm">
                Khi cần dữ liệu mới, chạy lại là bảng tính được làm mới, không phải làm lại từ đầu.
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
            <a href="/services/n8n" className="text-primary font-semibold hover:underline">
              Workflow n8n →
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
