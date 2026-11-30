import type { Metadata } from "next";
import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Showcases — Khách Hàng Thành Công",
  description:
    "Những doanh nghiệp thực tế đã sử dụng SyncFlow để tự động hoá và tăng trưởng. E-commerce, media, gaming operations.",
};

const showcases = [
  {
    href: "/showcases/shopx",
    title: "ShopX",
    industry: "E-Commerce",
    location: "TP. Hồ Chí Minh",
    description:
      "Shop wellness tự động hoá SEO và báo cáo doanh thu. Từ tracking thủ công chuyển sang hệ thống AI theo dõi 500 từ khoá và tạo 19 bài blog SEO tự động.",
    results: [
      "500+ từ khoá Google được theo dõi hàng ngày",
      "19 bài SEO blog tự động, tăng 40% traffic organic",
      "Báo cáo doanh thu tự động mỗi tuần qua Telegram",
      "Tiết kiệm 15 giờ/tuần cho team marketing",
    ],
    services: ["E-Commerce Automation", "SEO Blog", "Reporting"],
  },
  {
    href: "/showcases/mediahub",
    title: "MediaHub",
    industry: "Media & Content",
    location: "Online",
    description:
      "Kênh media World Cup 2026 tự động đăng bài đa kênh, đa ngôn ngữ. Workflow n8n phân phối nội dung lên Telegram, Facebook và X trong nhiều ngôn ngữ.",
    results: [
      "Auto-post lên 3 kênh: Telegram, Facebook, X",
      "Tự động dịch sang 3 ngôn ngữ (Việt, Anh, Indo)",
      "Workflow n8n xử lý 50+ bài/ngày",
      "0 nhân sự content — 100% tự động",
    ],
    services: ["Social Media Automation", "AI Translation", "n8n Workflow"],
  },
  {
    href: "/showcases/gamestudio",
    title: "GameStudio",
    industry: "Gaming Operations",
    location: "TP. Hồ Chí Minh",
    description:
      "Công ty game tự động hoá vận hành nội bộ: ghi chú meeting, theo dõi Jira, quản lý cấu hình game. Team operations làm việc hiệu quả hơn 3 giờ mỗi ngày.",
    results: [
      "Meeting notes tự động sau mỗi cuộc họp",
      "Jira task tự động tạo và theo dõi",
      "Quản lý cấu hình 40+ game tự động",
      "Tiết kiệm 3 giờ/ngày cho team operations",
    ],
    services: ["Operations Automation", "Jira Integration", "Config Management"],
  },
  {
    href: "/showcases/tro-ly-ai-telegram",
    title: "Trợ Lý AI Trên Telegram",
    industry: "Trợ Lý AI",
    location: "Chủ doanh nghiệp",
    description:
      "Chủ doanh nghiệp có trợ lý AI ngay trong Telegram: nhắc việc, tóm tắt nội dung dài và đọc link thay mình.",
    results: [
      "Nhắc việc đúng lúc ngay trong Telegram",
      "Tóm tắt nội dung dài thành ý chính",
      "Đọc link và báo lại nội dung chính",
      "Không cần mở thêm ứng dụng nào",
    ],
    services: ["Trợ Lý AI", "Telegram", "Nhắc Việc"],
  },
  {
    href: "/showcases/bao-cao-9h-cong-ty-game",
    title: "Báo Cáo Vận Hành 9h Sáng",
    industry: "Gaming Operations",
    location: "Công ty game",
    description:
      "Công ty game nhận báo cáo vận hành tự động lúc 9h mỗi sáng vào group Telegram: doanh thu theo game, theo đối tác và cảnh báo bất thường.",
    results: [
      "Báo cáo có trước 9h mỗi sáng",
      "Doanh thu chia theo game và đối tác",
      "Cảnh báo bất thường nêu rõ trong báo cáo",
      "Không còn người ngồi gom số tay",
    ],
    services: ["Operations", "Báo Cáo Tự Động", "Telegram"],
  },
  {
    href: "/showcases/ban-tin-tai-chinh-8h",
    title: "Bản Tin Thị Trường 8h Sáng",
    industry: "Tin Tức & Thị Trường",
    location: "Online",
    description:
      "Bản tin thị trường và tin tức tự động gửi vào Telegram lúc 8h mỗi sáng, đọc nhanh trước khi bắt đầu ngày làm việc.",
    results: [
      "Bản tin có sẵn lúc 8h mỗi sáng",
      "Tự gom tin từ nhiều nguồn",
      "Tóm gọn, đọc xong trong một lần",
      "Nhận ngay trên Telegram",
    ],
    services: ["Bản Tin Tự Động", "AI Tóm Tắt", "Telegram"],
  },
  {
    href: "/showcases/linkedin-tu-dang-tu-sheet",
    title: "LinkedIn Tự Đăng Từ Google Sheet",
    industry: "Social Media",
    location: "Cá nhân & doanh nghiệp",
    description:
      "Bài LinkedIn soạn sẵn trong Google Sheet, duyệt xong là tự động đăng, không cần mở LinkedIn.",
    results: [
      "Soạn và quản lý bài trong Google Sheet",
      "Chỉ đăng những bài đã được duyệt",
      "Không cần dán bài thủ công",
      "Lịch đăng đều, ít bị đứt quãng",
    ],
    services: ["LinkedIn", "Google Sheets", "Social Media"],
  },
  {
    href: "/showcases/tu-quay-clip-quang-cao-game",
    title: "Tự Quay Clip Quảng Cáo Game",
    industry: "Gaming Marketing",
    location: "Công ty game",
    description:
      "Tự động quay clip gameplay làm quảng cáo, không cần người ngồi quay màn hình.",
    results: [
      "Không cần người ngồi quay",
      "Clip sẵn sàng đưa vào quảng cáo",
      "Quay lại dễ dàng khi game cập nhật",
      "Team tập trung vào ý tưởng",
    ],
    services: ["Quay Clip Tự Động", "Social Media", "Gaming"],
  },
  {
    href: "/showcases/nghien-cuu-thi-truong-tu-dong",
    title: "Nghiên Cứu Thị Trường Tự Động",
    industry: "Market Research",
    location: "Online",
    description:
      "Tự gom dữ liệu thị trường, như danh sách game hay sản phẩm đối thủ, vào Google Sheet để so sánh và phân tích.",
    results: [
      "Dữ liệu gom về một Google Sheet",
      "Không còn chép tay từng dòng",
      "Định dạng thống nhất, dễ so sánh",
      "Làm mới dữ liệu khi cần",
    ],
    services: ["n8n Workflow", "Google Sheets", "Thu Thập Dữ Liệu"],
  },
  {
    href: "/showcases/zalo-hen-gio-cho-shop",
    title: "Zalo Hẹn Giờ Cho Shop",
    industry: "E-Commerce",
    location: "Shop online",
    description:
      "Shop hẹn giờ sẵn các bài Zalo, mỗi sáng 9h bài tự động được đăng, chủ shop không cần nhớ giờ.",
    results: [
      "Bài lên đúng 9h mỗi sáng",
      "Soạn một lần, đăng nhiều ngày",
      "Chủ shop rảnh tay lo bán hàng",
      "Lịch đăng đều đặn mỗi ngày",
    ],
    services: ["Zalo", "Hẹn Giờ Đăng Bài", "E-Commerce"],
  },
];

export default function ShowcasesPage() {
  return (
    <>
      <section className="bg-dark-bg py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            tag="Showcases"
            title="Khách Hàng Thành Công Với SyncFlow"
            description="Những doanh nghiệp thực tế tại Việt Nam đã tiết kiệm thời gian, giảm chi phí và tăng trưởng nhờ AI automation."
            light
          />
        </div>
      </section>

      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {showcases.map((showcase) => (
            <Link
              key={showcase.href}
              href={showcase.href}
              className="group block rounded-2xl border border-gray-200 hover:border-primary/30 hover:shadow-xl transition-all duration-300 overflow-hidden"
            >
              <div className="p-8 sm:p-12">
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
                    {showcase.industry}
                  </span>
                  <span className="text-xs font-semibold text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                    {showcase.location}
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors">
                  {showcase.title}
                </h2>
                <p className="text-gray-600 text-lg leading-relaxed mb-8 max-w-3xl">
                  {showcase.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  {showcase.results.map((result) => (
                    <div key={result} className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-green-500 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span className="text-sm text-gray-700 font-medium">{result}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2">
                  {showcase.services.map((service) => (
                    <span key={service} className="text-xs text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                      {service}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
