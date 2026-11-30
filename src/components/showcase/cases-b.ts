import type { CaseData } from "./types";

const telegramService = {
  href: "/services/tro-ly-ai-telegram",
  title: "Trợ Lý AI Telegram",
  text: "Thư ký AI ngay trong Telegram: nhắc việc, tóm tắt, báo cáo mỗi sáng.",
};

export const socialService = {
  href: "/services/social-media",
  title: "Tự Động Hoá Social Media",
  text: "Soạn một lần, tự đăng đúng giờ trên các kênh social của bạn.",
};

export const casesB: CaseData[] = [
  {
    slug: "tro-ly-ai-telegram",
    tag: "Trợ lý AI",
    location: "Chủ doanh nghiệp",
    title: "Trợ Lý AI Trên Telegram",
    summary:
      "Một chủ doanh nghiệp có trợ lý AI riêng ngay trong Telegram: nhắc việc, tóm tắt nội dung dài và đọc link giúp, không cần mở thêm ứng dụng nào.",
    highlights: [
      { value: "24/7", label: "Trợ lý luôn sẵn sàng" },
      { value: "1 app", label: "Làm việc ngay trong Telegram" },
      { value: "3", label: "Việc chính: nhắc, tóm tắt, đọc link" },
    ],
    context:
      "Chủ doanh nghiệp nhỏ thường tự gánh rất nhiều việc cùng lúc: nhớ lịch hẹn, theo dõi việc đã giao, đọc hàng loạt bài viết và đường link do đối tác, nhân viên gửi sang. Việc dễ bị trôi, thông tin dài không có thời gian đọc, và mỗi lần cần ghi chú lại phải chuyển qua nhiều ứng dụng khác nhau.",
    before: [
      "Tự nhớ lịch hẹn và việc đã giao, dễ bị trôi",
      "Bài viết, đường link gửi sang liên tục mà không có thời gian đọc",
      "Mỗi lần ghi chú lại phải chuyển qua nhiều ứng dụng khác nhau",
    ],
    after: [
      "Lịch hẹn và việc cần nhớ được nhắc đúng lúc",
      "Nội dung dài được rút gọn thành ý chính để ra quyết định",
      "Mọi việc diễn ra ngay trong Telegram, trả lời bằng tiếng Việt tự nhiên",
    ],
    solution: [
      {
        title: "Nhắc việc đúng lúc",
        text: "Chủ doanh nghiệp nhắn một câu bình thường trong Telegram, trợ lý hiểu và nhắc lại đúng thời điểm cần thiết.",
      },
      {
        title: "Tóm tắt nội dung dài",
        text: "Gửi một đoạn văn bản hoặc tài liệu dài, trợ lý trả về bản tóm tắt ngắn gọn, đủ ý chính để ra quyết định.",
      },
      {
        title: "Đọc link thay chủ",
        text: "Dán một đường link bài viết, trợ lý đọc và cho biết nội dung chính, phần nào đáng quan tâm.",
      },
    ],
    results: [
      "Mọi việc nhờ trợ lý diễn ra ngay trong Telegram, không cần chuyển qua công cụ khác",
      "Lịch hẹn và việc cần nhớ được nhắc đúng lúc, ít bị bỏ sót hơn",
      "Nội dung dài được rút gọn thành ý chính, chủ doanh nghiệp nắm tình hình nhanh hơn",
      "Trợ lý trả lời bằng tiếng Việt tự nhiên, dùng như nhắn tin với một người trợ lý thật",
    ],
    service: telegramService,
  },
  {
    slug: "bao-cao-9h-cong-ty-game",
    tag: "Gaming Operations",
    location: "Công ty game",
    title: "Báo Cáo Vận Hành 9h Sáng",
    summary:
      "Một công ty game nhận báo cáo vận hành tự động lúc 9h mỗi sáng vào group Telegram, gồm doanh thu theo từng game, từng đối tác và các cảnh báo bất thường.",
    highlights: [
      { value: "9h", label: "Báo cáo gửi mỗi sáng" },
      { value: "Group", label: "Cả team cùng thấy một bản" },
      { value: "Cảnh báo", label: "Số bất thường được nêu rõ" },
    ],
    context:
      "Mỗi sáng, team vận hành phải mở nhiều hệ thống khác nhau, lấy số của từng game và từng đối tác rồi ghép lại thành một bản tổng hợp. Việc này tốn thời gian, dễ lệch số giữa người này với người kia, và những biến động bất thường đôi khi chỉ được phát hiện muộn.",
    before: [
      "Mỗi sáng mở nhiều hệ thống, lấy số từng game và từng đối tác",
      "Ghép tay thành bản tổng hợp, dễ lệch số giữa người này với người kia",
      "Biến động bất thường đôi khi phát hiện muộn",
    ],
    after: [
      "Báo cáo tự xuất hiện trong group Telegram đúng 9h",
      "Cả team cùng nhìn một bản số liệu duy nhất",
      "Bất thường được nêu rõ ngay từ đầu ngày, dễ xử lý sớm",
    ],
    solution: [
      {
        title: "Báo cáo tự gửi lúc 9h",
        text: "Đúng 9h mỗi sáng, một bản báo cáo vận hành tự động xuất hiện trong group Telegram của team.",
      },
      {
        title: "Doanh thu theo game và đối tác",
        text: "Số liệu được chia theo từng game và từng đối tác, nhìn một lượt là biết đâu tăng, đâu giảm.",
      },
      {
        title: "Cảnh báo bất thường",
        text: "Những khoản lệch khỏi mức thường thấy được đánh dấu ngay trong báo cáo để team xử lý sớm.",
      },
    ],
    results: [
      "Báo cáo có trước 9h mỗi sáng, không cần nhắc",
      "Không còn người ngồi gom số bằng tay từ nhiều nguồn",
      "Cả team cùng nhìn một bản số liệu duy nhất trong group",
      "Bất thường được nêu rõ ngay từ đầu ngày, dễ xử lý sớm",
    ],
    service: {
      href: "/services/operations",
      title: "Tự Động Hoá Vận Hành",
      text: "Báo cáo, theo dõi và cảnh báo vận hành tự chạy mỗi ngày.",
    },
  },
  {
    slug: "ban-tin-tai-chinh-8h",
    tag: "Tin Tức & Thị Trường",
    location: "Online",
    title: "Bản Tin Thị Trường 8h Sáng",
    summary:
      "Bản tin thị trường và tin tức quan trọng được tổng hợp và gửi tự động vào Telegram lúc 8h mỗi sáng, để người nhận nắm tình hình trước khi vào ngày làm việc.",
    highlights: [
      { value: "8h", label: "Bản tin gửi mỗi sáng" },
      { value: "1 tin", label: "Gọn trong một lần đọc" },
      { value: "Telegram", label: "Nhận ngay trên điện thoại" },
    ],
    context:
      "Người làm việc với thị trường cần biết tin mới trước khi bắt đầu ngày, nhưng tin nằm rải rác ở nhiều trang, nhiều nguồn. Đọc hết thì mất cả buổi sáng, bỏ qua thì sợ lỡ một thông tin quan trọng.",
    before: [
      "Tin nằm rải rác ở nhiều trang, nhiều nguồn",
      "Đọc hết thì mất cả buổi sáng",
      "Bỏ qua thì sợ lỡ một thông tin quan trọng",
    ],
    after: [
      "Bản tin có sẵn lúc 8h mỗi sáng, không cần ai soạn",
      "Thông tin quan trọng được tóm gọn, đọc xong trong một lần",
      "Nhận trực tiếp trên Telegram, tiện xem mọi lúc",
    ],
    solution: [
      {
        title: "Tự gom tin từ nhiều nguồn",
        text: "Hệ thống thu thập tin thị trường và tin tức liên quan, loại bỏ phần trùng lặp.",
      },
      {
        title: "Tóm tắt thành bản tin gọn",
        text: "Nội dung được viết lại ngắn gọn bằng tiếng Việt, ưu tiên những điểm đáng chú ý nhất.",
      },
      {
        title: "Gửi đúng 8h sáng",
        text: "Bản tin đến Telegram vào giờ cố định mỗi ngày, đọc được ngay trên điện thoại.",
      },
    ],
    results: [
      "Bản tin có sẵn lúc 8h mỗi sáng, không cần ai soạn",
      "Không còn phải mở nhiều trang tin để tự tổng hợp",
      "Thông tin quan trọng được tóm gọn, đọc nhanh trong một lần",
      "Nhận trực tiếp trên Telegram, tiện xem mọi lúc",
    ],
    service: telegramService,
  },
  {
    slug: "linkedin-tu-dang-tu-sheet",
    tag: "Social Media",
    location: "Cá nhân & doanh nghiệp",
    title: "LinkedIn Tự Đăng Từ Google Sheet",
    summary:
      "Bài LinkedIn được soạn sẵn trong Google Sheet. Khi chủ tài khoản duyệt xong, bài tự động được đăng lên LinkedIn mà không cần thao tác thêm.",
    highlights: [
      { value: "Sheet", label: "Soạn và duyệt ở một nơi" },
      { value: "Duyệt", label: "Chỉ đăng khi đã đồng ý" },
      { value: "Tự động", label: "Đăng không cần mở LinkedIn" },
    ],
    context:
      "Duy trì LinkedIn đều đặn là việc dễ bị bỏ dở. Bài viết nằm rải rác trong ghi chú, đến lúc đăng lại phải mở LinkedIn, dán nội dung, chỉnh định dạng. Bận một tuần là lịch đăng đứt quãng, trong khi người đăng vẫn muốn kiểm soát từng bài trước khi lên sóng.",
    before: [
      "Bài viết nằm rải rác trong ghi chú",
      "Mỗi lần đăng phải mở LinkedIn, dán nội dung, chỉnh định dạng",
      "Bận một tuần là lịch đăng đứt quãng",
    ],
    after: [
      "Bài viết được quản lý gọn trong một bảng tính duy nhất",
      "Chỉ bài đã duyệt mới được đăng, vẫn kiểm soát từng bài",
      "Tự đăng lên LinkedIn, lịch đều hơn, ít phụ thuộc việc nhớ giờ",
    ],
    solution: [
      {
        title: "Kho bài trong Google Sheet",
        text: "Toàn bộ bài viết được soạn và sắp xếp trong một bảng tính quen thuộc, dễ xem và dễ sửa.",
      },
      {
        title: "Bước duyệt rõ ràng",
        text: "Chỉ những bài chủ tài khoản đã đánh dấu đồng ý mới được đưa đi đăng.",
      },
      {
        title: "Tự đăng sau khi duyệt",
        text: "Bài đã duyệt tự động lên LinkedIn, không cần mở ứng dụng để dán và đăng thủ công.",
      },
    ],
    results: [
      "Bài viết được quản lý gọn trong một bảng tính duy nhất",
      "Không bài nào được đăng khi chưa qua bước duyệt",
      "Không còn phải mở LinkedIn để dán bài thủ công",
      "Lịch đăng đều hơn, ít phụ thuộc vào việc nhớ giờ đăng",
    ],
    service: socialService,
  },
];
