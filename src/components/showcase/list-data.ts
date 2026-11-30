export type Category = "E-Commerce" | "Gaming" | "Social & Media" | "Trợ lý & Báo cáo" | "Nghiên cứu";

export interface ListItem {
  href: string;
  title: string;
  category: Category;
  industry: string;
  location: string;
  description: string;
  results: string[];
  services: string[];
}

export const categories: Category[] = [
  "E-Commerce",
  "Gaming",
  "Social & Media",
  "Trợ lý & Báo cáo",
  "Nghiên cứu",
];

export const listItems: ListItem[] = [
  {
    href: "/showcases/shopx",
    title: "ShopX",
    category: "E-Commerce",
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
    category: "Social & Media",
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
    category: "Gaming",
    industry: "Gaming Operations",
    location: "TP. Hồ Chí Minh",
    description:
      "Công ty game tự động hoá vận hành nội bộ: ghi chú meeting, theo dõi Jira, quản lý cấu hình game.",
    results: [
      "Meeting notes tự động sau mỗi cuộc họp",
      "Jira task tự động tạo và theo dõi",
      "Quản lý cấu hình 40+ game tự động",
      "Daily standup report tự động lúc 9h sáng",
    ],
    services: ["Operations Automation", "Jira Integration", "Config Management"],
  },
  {
    href: "/showcases/tro-ly-ai-telegram",
    title: "Trợ Lý AI Trên Telegram",
    category: "Trợ lý & Báo cáo",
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
    category: "Gaming",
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
    category: "Trợ lý & Báo cáo",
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
    category: "Social & Media",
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
    category: "Gaming",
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
    category: "Nghiên cứu",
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
    category: "E-Commerce",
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
