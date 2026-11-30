import type { CaseData } from "./types";
import { socialService } from "./cases-b";

export const casesC: CaseData[] = [
  {
    slug: "tu-quay-clip-quang-cao-game",
    tag: "Gaming Marketing",
    location: "Công ty game",
    title: "Tự Quay Clip Quảng Cáo Game",
    summary:
      "Clip gameplay dùng làm quảng cáo được quay hoàn toàn tự động, không cần có người ngồi chơi và quay màn hình.",
    highlights: [
      { value: "Tự động", label: "Không cần người quay" },
      { value: "Clip", label: "Sẵn sàng đưa vào quảng cáo" },
      { value: "Khi cần", label: "Quay khi cần, không chờ lịch" },
    ],
    context:
      "Muốn quảng bá game thì cần clip gameplay thật, nhưng việc quay clip rất mất công: phải có người chơi, bật phần mềm quay, chơi lại nhiều lần để có một đoạn đẹp rồi cắt ghép. Mỗi game mới hay mỗi chiến dịch mới lại lặp lại từ đầu.",
    before: [
      "Phải có người chơi, bật phần mềm quay",
      "Chơi lại nhiều lần để có một đoạn đẹp rồi cắt ghép",
      "Mỗi game mới hay chiến dịch mới lại lặp lại từ đầu",
    ],
    after: [
      "Hệ thống tự mở game, chơi theo kịch bản và ghi lại màn hình",
      "Clip gameplay sẵn sàng làm quảng cáo, đăng được ngay",
      "Game cập nhật thì cho hệ thống quay lại, không cần gọi người",
    ],
    solution: [
      {
        title: "Tự vận hành game để quay",
        text: "Hệ thống tự mở game, chơi theo kịch bản định sẵn và ghi lại màn hình.",
      },
      {
        title: "Clip sẵn để dùng",
        text: "Kết quả là các đoạn clip gameplay rõ ràng, sẵn sàng đưa vào quảng cáo hoặc đăng mạng xã hội.",
      },
      {
        title: "Quay lại bất cứ lúc nào",
        text: "Khi game cập nhật hoặc cần bản mới, chỉ việc cho hệ thống quay lại thay vì gọi người.",
      },
    ],
    results: [
      "Không cần người ngồi quay màn hình cho từng clip",
      "Clip gameplay sẵn sàng làm quảng cáo, đăng được ngay",
      "Quay lại dễ dàng khi game có bản cập nhật",
      "Team marketing dành thời gian cho ý tưởng thay vì thao tác quay",
    ],
    service: socialService,
  },
  {
    slug: "nghien-cuu-thi-truong-tu-dong",
    tag: "Market Research",
    location: "Online",
    title: "Nghiên Cứu Thị Trường Tự Động",
    summary:
      "Dữ liệu thị trường, như danh sách game hay sản phẩm của đối thủ, được tự động gom về một Google Sheet để cả team cùng xem và so sánh.",
    highlights: [
      { value: "1 Sheet", label: "Mọi dữ liệu ở một nơi" },
      { value: "Tự gom", label: "Không chép tay từng dòng" },
      { value: "So sánh", label: "Dễ đặt cạnh nhau" },
    ],
    context:
      "Muốn hiểu thị trường thì phải biết đối thủ đang bán gì, ra mắt gì. Nhưng dữ liệu nằm trên nhiều trang web, và việc mở từng trang rồi chép tay vào bảng tính vừa chậm vừa dễ sai sót. Đến lúc xong thì số liệu đầu đã cũ.",
    before: [
      "Dữ liệu đối thủ nằm trên nhiều trang web",
      "Mở từng trang rồi chép tay vào bảng tính, vừa chậm vừa dễ sai sót",
      "Đến lúc xong thì số liệu đầu đã cũ",
    ],
    after: [
      "Dữ liệu tự gom về một Google Sheet dùng chung",
      "Định dạng thống nhất, dễ lọc và so sánh",
      "Cần số mới thì chạy lại, không phải làm lại từ đầu",
    ],
    solution: [
      {
        title: "Tự thu thập danh sách",
        text: "Hệ thống tự đi lấy danh sách game hoặc sản phẩm của đối thủ từ các nguồn công khai.",
      },
      {
        title: "Gom về Google Sheet",
        text: "Dữ liệu được sắp gọn vào một bảng tính, mỗi dòng một mục, cùng định dạng thống nhất.",
      },
      {
        title: "Cập nhật khi cần",
        text: "Khi cần dữ liệu mới, chạy lại là bảng tính được làm mới, không phải làm lại từ đầu.",
      },
    ],
    results: [
      "Dữ liệu thị trường nằm gọn trong một Google Sheet dùng chung",
      "Không còn chép tay từng dòng từ nhiều trang web",
      "Định dạng thống nhất nên dễ lọc, dễ so sánh",
      "Làm mới dữ liệu nhanh khi cần phân tích lại",
    ],
    service: {
      href: "/services/n8n",
      title: "Workflow n8n",
      text: "Thu thập dữ liệu và nối các công cụ lại bằng workflow tự chạy.",
    },
  },
  {
    slug: "zalo-hen-gio-cho-shop",
    tag: "E-Commerce",
    location: "Shop online",
    title: "Zalo Hẹn Giờ Cho Shop",
    summary:
      "Shop soạn sẵn các bài Zalo và hẹn giờ, đúng 9h mỗi sáng bài tự động được đăng, chủ shop không cần nhớ giờ để bấm đăng.",
    highlights: [
      { value: "9h", label: "Bài đăng mỗi sáng" },
      { value: "Soạn trước", label: "Viết một lần, đăng đúng giờ" },
      { value: "Zalo", label: "Đến đúng nơi khách đọc" },
    ],
    context:
      "Chủ shop bán hàng cả ngày nên rất khó nhớ đăng bài đúng giờ đẹp. Có hôm quên đăng, có hôm đăng muộn lúc khách đã qua giờ xem điện thoại. Nội dung thì đã soạn xong, chỉ thiếu bước bấm đăng đúng lúc.",
    before: [
      "Bán hàng cả ngày nên khó nhớ đăng bài đúng giờ đẹp",
      "Có hôm quên đăng, có hôm đăng muộn lúc khách đã qua giờ xem điện thoại",
      "Nội dung soạn xong nhưng thiếu bước bấm đăng đúng lúc",
    ],
    after: [
      "Bài Zalo lên đúng 9h mỗi sáng, không phụ thuộc việc có nhớ hay không",
      "Soạn nội dung một lần, đăng nhiều ngày liên tiếp",
      "Chủ shop rảnh tay lo bán hàng và chăm khách",
    ],
    solution: [
      {
        title: "Soạn bài trước, hẹn giờ sẵn",
        text: "Các bài Zalo được chuẩn bị trước và gán ngày giờ đăng cụ thể.",
      },
      {
        title: "Tự đăng lúc 9h sáng",
        text: "Đến 9h mỗi sáng, bài đến lượt được tự động đăng lên Zalo.",
      },
      {
        title: "Kiểm tra sau khi đăng",
        text: "Chủ shop xem lại bài đã lên trên điện thoại để chắc rằng mọi thứ hiển thị đúng.",
      },
    ],
    results: [
      "Bài Zalo lên đúng 9h mỗi sáng, không phụ thuộc việc chủ shop có nhớ hay không",
      "Soạn nội dung một lần, đăng nhiều ngày liên tiếp",
      "Chủ shop rảnh tay để lo bán hàng và chăm khách",
      "Lịch đăng đều đặn, khách quen thấy shop hoạt động mỗi ngày",
    ],
    service: {
      href: "/services/chatbot-zalo-oa",
      title: "Chatbot Zalo OA",
      text: "Trả lời khách trên Zalo 24/7 bằng chatbot.",
    },
  },
];
