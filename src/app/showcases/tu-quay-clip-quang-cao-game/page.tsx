import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import CTAButton from "@/components/CTAButton";

export const metadata: Metadata = {
  title: "Tự Quay Clip Quảng Cáo Game — Case Study",
  description:
    "Tự động quay clip gameplay để làm quảng cáo, không cần người ngồi quay màn hình.",
};

const stats = [
  { value: "0", label: "Người phải ngồi quay" },
  { value: "Clip", label: "Sẵn sàng đưa vào quảng cáo" },
  { value: "Tự động", label: "Quay khi cần, không chờ lịch" },
];

const results = [
  "Không cần người ngồi quay màn hình cho từng clip",
  "Clip gameplay sẵn sàng làm quảng cáo, đăng được ngay",
  "Quay lại dễ dàng khi game có bản cập nhật",
  "Team marketing dành thời gian cho ý tưởng thay vì thao tác quay",
];

export default function TuQuayClipGameShowcase() {
  return (
    <>
      <section className="bg-dark-bg py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 justify-center mb-6">
            <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
              Gaming Marketing
            </span>
            <span className="text-xs font-semibold text-gray-400 bg-gray-800 px-3 py-1 rounded-full">
              Công ty game
            </span>
          </div>
          <SectionHeading
            title="Tự Quay Clip Quảng Cáo Game"
            description="Clip gameplay dùng làm quảng cáo được quay hoàn toàn tự động, không cần có người ngồi chơi và quay màn hình."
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
            Muốn quảng bá game thì cần clip gameplay thật, nhưng việc quay clip rất mất công: phải có người chơi, bật phần mềm quay, chơi lại nhiều lần để có một đoạn đẹp rồi cắt ghép. Mỗi game mới hay mỗi chiến dịch mới lại lặp lại từ đầu.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mb-6">Giải pháp</h2>
          <div className="space-y-4 mb-8">
            <div className="p-6 rounded-xl bg-gray-50 border border-gray-200">
              <h3 className="font-bold text-gray-900 mb-2">Tự vận hành game để quay</h3>
              <p className="text-gray-600 text-sm">
                Hệ thống tự mở game, chơi theo kịch bản định sẵn và ghi lại màn hình.
              </p>
            </div>
            <div className="p-6 rounded-xl bg-gray-50 border border-gray-200">
              <h3 className="font-bold text-gray-900 mb-2">Clip sẵn để dùng</h3>
              <p className="text-gray-600 text-sm">
                Kết quả là các đoạn clip gameplay rõ ràng, sẵn sàng đưa vào quảng cáo hoặc đăng mạng xã hội.
              </p>
            </div>
            <div className="p-6 rounded-xl bg-gray-50 border border-gray-200">
              <h3 className="font-bold text-gray-900 mb-2">Quay lại bất cứ lúc nào</h3>
              <p className="text-gray-600 text-sm">
                Khi game cập nhật hoặc cần bản mới, chỉ việc cho hệ thống quay lại thay vì gọi người.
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
