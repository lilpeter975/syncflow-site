export interface Integration {
  slug: string;
  name: string;
  title: string;
  description: string;
  intro: string;
  automations: { title: string; description: string }[];
  service: { href: string; label: string };
}

export const integrations: Integration[] = [
  {
    slug: "zalo",
    name: "Zalo OA",
    title: "Tích Hợp Zalo OA — Chatbot Và Chăm Sóc Khách Tự Động",
    description:
      "Kết nối Zalo Official Account với AI: trả lời khách, chốt đơn, nhắc lịch và chuyển tiếp nhân viên ngay trên kênh khách Việt quen dùng nhất.",
    intro:
      "Zalo là nơi nhiều khách hàng Việt Nam nhắn tin hỏi mua hàng. Chúng tôi kết nối Zalo OA của bạn với AI để tin nhắn nào cũng được phản hồi, còn nhân viên chỉ xử lý những ca cần người thật.",
    automations: [
      { title: "Trả lời tin nhắn khách", description: "AI trả lời câu hỏi về sản phẩm, giá, chính sách theo đúng dữ liệu của doanh nghiệp bạn." },
      { title: "Thu thập thông tin đặt hàng", description: "Hỏi và ghi nhận tên, số điện thoại, địa chỉ, sản phẩm khách chọn rồi đẩy vào hệ thống." },
      { title: "Chuyển tiếp cho nhân viên", description: "Gặp câu hỏi phức tạp, hội thoại được giao cho đúng người kèm toàn bộ lịch sử trao đổi." },
      { title: "Tin nhắn chăm sóc sau bán", description: "Gửi thông báo trạng thái đơn, nhắc lịch hẹn và lời cảm ơn đúng thời điểm." },
      { title: "Gắn nhãn và phân loại khách", description: "Tự phân loại khách theo nhu cầu để đội kinh doanh biết ưu tiên ai trước." },
    ],
    service: { href: "/services/chatbot-zalo-oa", label: "Dịch vụ Chatbot Zalo OA" },
  },
  {
    slug: "telegram",
    name: "Telegram",
    title: "Tích Hợp Telegram — Báo Cáo Bán Hàng Và Trợ Lý AI",
    description:
      "Nhận báo cáo doanh thu, cảnh báo và trợ lý AI ngay trong Telegram. Chủ doanh nghiệp nắm số liệu mà không cần mở nhiều phần mềm.",
    intro:
      "Telegram gọn nhẹ, nhận tin tức thì, rất hợp để làm trung tâm báo cáo và điều phối. Chúng tôi đưa số liệu và công cụ AI vào chính nhóm chat mà đội của bạn đang dùng.",
    automations: [
      { title: "Báo cáo doanh thu định kỳ", description: "Tổng hợp đơn hàng, doanh thu, sản phẩm bán chạy và gửi vào nhóm theo lịch bạn chọn." },
      { title: "Cảnh báo bất thường", description: "Thông báo khi doanh thu lệch xa mức thường ngày, tồn kho thấp hoặc có đơn cần xử lý gấp." },
      { title: "Trợ lý AI trong nhóm chat", description: "Hỏi bằng tiếng Việt như 'hôm nay bán được bao nhiêu đơn', AI trả lời từ dữ liệu thật." },
      { title: "Ghi chú họp và giao việc", description: "Biên bản và việc cần làm được gửi vào nhóm ngay sau cuộc họp." },
    ],
    service: { href: "/services/bao-cao-ban-hang-telegram", label: "Dịch vụ Báo cáo bán hàng Telegram" },
  },
  {
    slug: "haravan",
    name: "Haravan",
    title: "Tích Hợp Haravan — Tự Động Hoá Vận Hành Cửa Hàng Online",
    description:
      "Kết nối Haravan với báo cáo, chatbot và quy trình xử lý đơn để giảm việc nhập tay cho cửa hàng thương mại điện tử.",
    intro:
      "Dữ liệu đơn hàng, sản phẩm và khách hàng trên Haravan là nguồn rất giá trị. Chúng tôi nối nguồn đó với các công cụ tự động để đội vận hành bớt việc lặp đi lặp lại.",
    automations: [
      { title: "Đồng bộ và theo dõi đơn hàng", description: "Đơn mới được ghi nhận, phân loại và thông báo cho bộ phận liên quan." },
      { title: "Báo cáo bán hàng tự động", description: "Doanh thu, sản phẩm bán chạy, tỷ lệ huỷ đơn được tổng hợp thành báo cáo đọc nhanh." },
      { title: "Cảnh báo tồn kho", description: "Báo khi sản phẩm sắp hết để kịp nhập thêm." },
      { title: "Chatbot tư vấn theo danh mục", description: "AI tư vấn khách dựa trên sản phẩm và giá đang có trên cửa hàng." },
      { title: "Nội dung sản phẩm", description: "Hỗ trợ soạn mô tả sản phẩm và bài đăng quảng bá từ thông tin có sẵn." },
    ],
    service: { href: "/services/ecommerce", label: "Dịch vụ Tự động hoá E-commerce" },
  },
  {
    slug: "shopee",
    name: "Shopee",
    title: "Tích Hợp Shopee — Quản Lý Đơn Và Chăm Sóc Khách Hiệu Quả",
    description:
      "Tự động hoá việc xử lý đơn, theo dõi doanh thu và trả lời khách trên Shopee để người bán tập trung vào sản phẩm.",
    intro:
      "Bán trên sàn nghĩa là đơn về liên tục, tin nhắn dồn dập. Chúng tôi giúp gom dữ liệu từ gian hàng Shopee vào một nơi và tự động hoá các thao tác lặp lại.",
    automations: [
      { title: "Gom đơn hàng về một nơi", description: "Theo dõi đơn Shopee cùng các kênh bán khác trong một báo cáo chung." },
      { title: "Báo cáo doanh thu theo gian hàng", description: "Tổng hợp doanh thu, đơn huỷ, đơn hoàn để bạn thấy gian hàng nào đang tốt." },
      { title: "Gợi ý trả lời tin nhắn khách", description: "AI soạn sẵn câu trả lời cho các câu hỏi phổ biến về sản phẩm và vận chuyển." },
      { title: "Nhắc xử lý đơn", description: "Thông báo những đơn sắp quá hạn xác nhận hoặc giao hàng." },
    ],
    service: { href: "/services/ecommerce", label: "Dịch vụ Tự động hoá E-commerce" },
  },
  {
    slug: "jira",
    name: "Jira",
    title: "Tích Hợp Jira — Tự Động Hoá Quản Lý Công Việc Nội Bộ",
    description:
      "Biến nội dung cuộc họp thành task trên Jira, theo dõi tiến độ và báo cáo tự động cho đội vận hành.",
    intro:
      "Việc họp xong rồi quên giao việc là chuyện rất thường gặp. Chúng tôi nối ghi chú cuộc họp, chat nội bộ với Jira để công việc được ghi nhận và theo dõi đầy đủ.",
    automations: [
      { title: "Tạo task từ cuộc họp", description: "Việc cần làm được rút ra từ biên bản và tạo thành task có người phụ trách, hạn chót." },
      { title: "Nhắc việc sắp đến hạn", description: "Gửi nhắc trong chat cho người được giao trước khi task quá hạn." },
      { title: "Báo cáo tiến độ", description: "Tổng hợp task hoàn thành, đang làm và bị chậm thành báo cáo hàng tuần." },
      { title: "Tạo task từ tin nhắn", description: "Yêu cầu từ khách hoặc đồng nghiệp trong chat được chuyển thành task chỉ với một thao tác." },
    ],
    service: { href: "/services/operations", label: "Dịch vụ Tự động hoá vận hành" },
  },
];

export function getIntegration(slug: string) {
  return integrations.find((i) => i.slug === slug);
}
