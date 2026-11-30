import type { CaseData } from "./types";

export const casesA: CaseData[] = [
  {
    slug: "shopx",
    tag: "E-Commerce",
    location: "TP. Hồ Chí Minh",
    title: "ShopX",
    summary:
      "Shop wellness tại TPHCM tự động hoá SEO, báo cáo doanh thu và theo dõi từ khoá. Từ vận hành thủ công chuyển sang hệ thống AI thông minh.",
    highlights: [
      { value: "500+", label: "Từ khoá Google được theo dõi" },
      { value: "19", label: "Bài SEO blog tự động" },
      { value: "40%", label: "Tăng traffic organic" },
      { value: "15h", label: "Tiết kiệm mỗi tuần" },
    ],
    context:
      "ShopX là shop bán sản phẩm wellness tại TP.HCM với hơn 1.100 sản phẩm. Team marketing 2 người phải quản lý đồng thời: SEO blog, báo cáo doanh thu, theo dõi từ khoá, đăng bài social media. Mỗi tuần mất 15-20 giờ cho công việc thủ công, không còn thời gian cho chiến lược tăng trưởng.",
    before: [
      "Team marketing 2 người gánh cùng lúc SEO blog, báo cáo, từ khoá và social",
      "Mỗi tuần mất 15-20 giờ cho công việc thủ công",
      "Không còn thời gian cho chiến lược tăng trưởng",
    ],
    after: [
      "AI viết và đăng bài SEO blog theo cấu trúc chuẩn",
      "Hơn 500 từ khoá được theo dõi và phân tích mỗi ngày",
      "Báo cáo doanh thu tự về Telegram mỗi tuần, team tập trung vào chiến lược",
    ],
    solution: [
      {
        title: "SEO Blog Tự Động",
        text: "AI phân tích keyword gap, tự viết bài SEO 3.000+ từ với cấu trúc H1-H6 chuẩn, schema markup, meta tags tối ưu. Đã tạo 19 bài blog trong 2 tháng đầu.",
      },
      {
        title: "Theo Dõi 500+ Từ Khoá",
        text: "Hệ thống tracking thứ hạng Google cho 500+ từ khoá mỗi ngày. Báo cáo xu hướng, phát hiện cơ hội mới, gợi ý nội dung cần ưu tiên.",
      },
      {
        title: "Báo Cáo Doanh Thu Tự Động",
        text: "Mỗi thứ Hai, báo cáo doanh thu tuần trước tự động gửi vào Telegram group. Bao gồm: doanh thu, đơn hàng, sản phẩm bán chạy, so sánh với tuần trước.",
      },
    ],
    results: [
      "Traffic organic tăng 40% trong 2 tháng đầu",
      "19 bài SEO blog được tạo và đăng tự động",
      "500+ từ khoá được theo dõi và phân tích hàng ngày",
      "Báo cáo doanh thu tự động mỗi tuần, không cần làm thủ công",
      "Team marketing tiết kiệm 15 giờ/tuần, tập trung vào chiến lược",
    ],
    service: {
      href: "/services/ecommerce",
      title: "E-Commerce Automation",
      text: "Tự động hoá thương mại điện tử: SEO, báo cáo và vận hành cho shop online.",
    },
  },
  {
    slug: "mediahub",
    tag: "Media & Content",
    location: "World Cup 2026",
    title: "MediaHub",
    summary:
      "Kênh media bóng đá tự động đăng nội dung đa kênh, đa ngôn ngữ cho World Cup 2026. Tự động từ A-Z bằng n8n workflow và AI translation.",
    highlights: [
      { value: "3", label: "Kênh social tự động" },
      { value: "3", label: "Ngôn ngữ hỗ trợ" },
      { value: "50+", label: "Bài/ngày tự động" },
      { value: "0", label: "Nhân sự content" },
    ],
    context:
      "World Cup 2026 có 48 đội, 104 trận đấu trong 1 tháng. MediaHub cần đăng nội dung real-time trên nhiều kênh (Telegram, Facebook, X) bằng nhiều ngôn ngữ (Việt, Anh, Indonesia). Với khối lượng nội dung lớn như vậy, việc đăng thủ công là bất khả thi.",
    before: [
      "48 đội, 104 trận trong 1 tháng, nội dung phải đăng real-time",
      "Mỗi bài phải đăng riêng trên Telegram, Facebook và X",
      "Dịch sang Anh và Indonesia bằng tay, đăng thủ công là bất khả thi",
    ],
    after: [
      "Một bài gốc tự động định dạng và đăng lên 3 kênh",
      "AI dịch sang 3 ngôn ngữ, giữ giọng văn tự nhiên",
      "Từ event đến đăng bài: dưới 5 phút, 0 nhân sự content",
    ],
    solution: [
      {
        title: "n8n Workflow Automation",
        text: "Xây dựng workflow n8n xử lý toàn bộ quy trình: lấy dữ liệu trận đấu từ API, tạo nội dung bằng AI, dịch sang nhiều ngôn ngữ, đăng lên các kênh tự động.",
      },
      {
        title: "AI Translation Đa Ngôn Ngữ",
        text: "Nội dung gốc tiếng Việt được AI tự động dịch sang tiếng Anh và Indonesia. Giữ nguyên giọng văn tự nhiên, không phải dịch máy cứng nhắc.",
      },
      {
        title: "Auto-Post Đa Kênh",
        text: "Một bài viết, tự động định dạng và đăng lên Telegram channel, Facebook page và X. Mỗi nền tảng có format riêng, tối ưu cho từng kênh.",
      },
    ],
    results: [
      "Auto-post thành công lên 3 kênh: Telegram, Facebook, X",
      "Tự động dịch nội dung sang 3 ngôn ngữ",
      "Xử lý 50+ bài/ngày trong mùa World Cup",
      "0 nhân sự content — 100% tự động hoá",
      "Thời gian từ event đến đăng bài: dưới 5 phút",
    ],
    service: {
      href: "/services/social-media",
      title: "Social Media Automation",
      text: "Tự động đăng bài đa kênh, đa ngôn ngữ cho kênh nội dung của bạn.",
    },
    ctaLabel: "Tự Động Hoá Content Của Bạn",
  },
  {
    slug: "gamestudio",
    tag: "Gaming Operations",
    location: "TP. Hồ Chí Minh",
    title: "GameStudio",
    summary:
      "Công ty game tự động hoá vận hành nội bộ: meeting notes, Jira task tracking, quản lý cấu hình 40+ game. Team operations làm việc hiệu quả gấp bội.",
    highlights: [
      { value: "3h", label: "Tiết kiệm mỗi ngày" },
      { value: "40+", label: "Game được quản lý" },
      { value: "100%", label: "Meeting notes tự động" },
      { value: "24/7", label: "Jira monitoring" },
    ],
    context:
      "GameStudio quản lý 40+ game online, mỗi game có cấu hình riêng cần theo dõi. Team operations phải ghi chép meeting thủ công, cập nhật Jira task bằng tay, và theo dõi trạng thái game 24/7. Công việc lặp đi lặp lại chiếm mất 3+ giờ mỗi ngày.",
    before: [
      "Ghi chép meeting thủ công, dễ sót thông tin",
      "Cập nhật Jira task bằng tay và theo dõi trạng thái game 24/7",
      "Công việc lặp đi lặp lại chiếm nhiều giờ mỗi ngày",
    ],
    after: [
      "Meeting notes tự động 100%, gửi vào Telegram ngay sau họp",
      "Jira được theo dõi 24/7, báo quá hạn real-time",
      "Cấu hình 40+ game quản lý ngay từ Telegram",
    ],
    solution: [
      {
        title: "Auto Meeting Notes",
        text: "AI tự động ghi chép và tóm tắt mỗi cuộc họp. Trích xuất action items, người phụ trách và deadline. Gửi kết quả vào Telegram ngay sau khi họp xong.",
      },
      {
        title: "Jira Monitoring",
        text: "Hệ thống theo dõi trạng thái task Jira 24/7. Thông báo khi task quá hạn, khi có thay đổi trạng thái, và tổng hợp báo cáo tiến độ hàng ngày.",
      },
      {
        title: "Game Config Management",
        text: "Quản lý cấu hình 40+ game tự động: thông số game, lịch bảo trì, trạng thái hoạt động. Thay đổi config qua Telegram command, không cần truy cập admin panel.",
      },
    ],
    results: [
      "Meeting notes tự động 100%, không sót thông tin",
      "Jira task tracking 24/7, thông báo quá hạn real-time",
      "Quản lý cấu hình 40+ game từ Telegram",
      "Daily standup report tự động lúc 9h sáng",
    ],
    service: {
      href: "/services/operations",
      title: "Operations Automation",
      text: "Tự động hoá vận hành nội bộ: họp, task, báo cáo và cấu hình.",
    },
    ctaLabel: "Tự Động Hoá Operations Của Bạn",
  },
];
