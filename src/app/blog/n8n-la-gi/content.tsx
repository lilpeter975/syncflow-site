import Link from "next/link";
import { Callout, H2, H3, P, Table, UL } from "../_shared/PostShell";

const workflows: [string, string][] = [
  ["Đơn mới vào Telegram", "Có đơn trên Haravan hoặc sàn là cả nhóm nhận thông báo ngay, kèm sản phẩm và địa chỉ."],
  ["Báo cáo doanh thu mỗi sáng", "Doanh thu, số đơn và hàng sắp hết gom thành một tin nhắn lúc 8h."],
  ["Đồng bộ đơn hàng vào Google Sheet", "Mỗi đơn tự thành một dòng, không còn gõ lại."],
  ["Chatbot Zalo OA trả lời khách", "Trả lời câu hỏi thường gặp, tra đơn, chuyển người thật khi cần."],
  ["Phân loại tin nhắn khách bằng AI", "Tin hỏi giá, khiếu nại, hỏi đơn được gắn nhãn và chuyển đúng người."],
  ["Nhắc đơn chưa thanh toán", "Đơn treo quá hạn tự nhắc nhân viên hoặc khách."],
  ["Cảnh báo tồn kho thấp", "Sản phẩm sắp hết báo vào Telegram trước khi mất đơn."],
  ["Chăm sóc khách sau mua", "Tin cảm ơn, nhắc đánh giá, nhắc mua lại theo mốc ngày."],
  ["Đăng bài đa kênh", "Một nội dung được duyệt sẽ lên Facebook và các kênh còn lại theo lịch."],
  ["Tóm tắt cuộc họp", "Ghi chú, người phụ trách và hạn chót gửi ngay sau buổi họp."],
  ["Báo cáo tiến độ Jira", "Task quá hạn và tiến độ cả team tổng hợp thành một bản tin."],
  ["Thu lead từ form và quảng cáo", "Khách để lại thông tin là vào bảng theo dõi và báo cho sales."],
  ["Duyệt yêu cầu ngay trong Telegram", "Nghỉ phép, mua sắm được trình và duyệt bằng một cú bấm."],
  ["Bản tin sáng cho chủ doanh nghiệp", "Lịch, việc cần làm và tin đáng chú ý gửi đúng giờ."],
  ["Theo dõi đối thủ và giá thị trường", "Thay đổi đáng chú ý được gom và báo lại cho bạn."],
];

export default function Content() {
  return (
    <>
      <p className="text-xl text-gray-600 leading-relaxed">
        <strong>n8n là nền tảng tự động hoá cho phép nối các ứng dụng bạn đang dùng (Zalo, Telegram, Haravan, Google Sheet, email) và AI thành một quy trình tự chạy.</strong>{" "}
        Có đơn mới, có tin nhắn mới hay đến giờ hẹn, n8n tự làm chuỗi việc đã định sẵn. Bài này giải thích n8n làm được gì, AI agent n8n là gì, khi nào nên thuê thay vì tự làm, và 15 quy trình mà doanh nghiệp Việt hay triển khai nhất.
      </p>

      <H2>n8n Là Gì Và Vì Sao Nhiều Doanh Nghiệp Chọn Nó</H2>
      <P>
        Hãy nghĩ về những việc nhân viên của bạn làm đi làm lại: copy đơn từ sàn sang bảng tính, gõ báo cáo doanh thu cuối ngày, nhắn nhắc khách thanh toán. Mỗi việc đều có quy tắc rõ ràng, và n8n sinh ra để thực hiện đúng loại việc này. Nó hoạt động như một hệ thống dây dẫn vô hình giữa các phần mềm của bạn.
      </P>
      <P>
        So với nhiều công cụ cùng loại, n8n được ưa chuộng ở phần linh hoạt: có thể chạy trên máy chủ riêng để dữ liệu nằm trong tầm kiểm soát của bạn, nối được hầu hết dịch vụ phổ biến, và gắn AI vào bất kỳ bước nào trong quy trình. Điểm này đặc biệt hợp với doanh nghiệp Việt, vì các quy trình thực tế thường pha trộn Zalo, Telegram, Haravan và Google Sheet chứ không nằm gọn trong một phần mềm nước ngoài.
      </P>

      <H2>AI Agent n8n: Khi Quy Trình Biết Suy Nghĩ</H2>
      <P>
        Quy trình tự động hoá truyền thống chỉ chạy theo luật cố định: nếu A thì làm B. <strong>AI agent trong n8n thêm khả năng hiểu nội dung và tự chọn bước tiếp theo</strong> trong phạm vi bạn cho phép. Nó đọc tin nhắn của khách, hiểu khách đang hỏi giá hay đang khiếu nại, tra dữ liệu sản phẩm rồi mới trả lời hoặc chuyển cho người thật.
      </P>
      <Table
        head={["", "Tự động hoá theo luật", "AI agent n8n"]}
        rows={[
          ["Cách làm việc", "Làm đúng kịch bản đã viết", "Hiểu nội dung rồi chọn hành động phù hợp"],
          ["Phù hợp với", "Việc có dữ liệu và quy tắc rõ ràng", "Việc có văn bản tự do như tin nhắn, email, ghi chú"],
          ["Ví dụ", "Có đơn mới thì báo vào Telegram", "Đọc tin khách, phân loại, soạn câu trả lời, chuyển người khi nhạy cảm"],
          ["Kiểm soát", "Rất chặt, kết quả luôn như nhau", "Chặt vừa đủ nhờ giới hạn quyền và bước chuyển cho người thật"],
        ]}
      />
      <P>
        Trong thực tế, hệ thống tốt thường kết hợp cả hai: phần số liệu chạy theo luật để luôn chính xác, phần ngôn ngữ giao cho AI để tự nhiên. Đó cũng là cách chatbot của chúng tôi vận hành, như bạn có thể thấy ở <Link href="/services/chatbot-zalo-oa" className="text-primary font-semibold hover:underline">dịch vụ chatbot Zalo OA</Link>.
      </P>

      <H2>15 Quy Trình n8n Doanh Nghiệp Việt Hay Dùng</H2>
      <P>
        Dưới đây là danh sách những quy trình chúng tôi thường dựng cho shop và doanh nghiệp nhỏ. Không phải cái nào cũng cần cùng lúc; hầu hết khách bắt đầu với 2-3 cái đau nhất.
      </P>
      <ol className="space-y-3 text-gray-600 my-6 list-decimal pl-6">
        {workflows.map(([name, desc]) => (
          <li key={name}>
            <strong className="text-gray-900">{name}.</strong> {desc}
          </li>
        ))}
      </ol>

      <H2>Thuê Hay Tự Làm n8n?</H2>
      <P>
        Dựng một quy trình đơn giản không quá khó với người thích mày mò. Nhưng thứ làm doanh nghiệp mất thời gian không nằm ở lần dựng đầu tiên. Nó nằm ở những việc diễn ra sau đó: workflow lỗi lúc nửa đêm, dịch vụ đổi cách kết nối, dữ liệu sai làm báo cáo sai.
      </P>
      <Table
        head={["Tiêu chí", "Tự làm", "Thuê SyncFlow"]}
        rows={[
          ["Thời gian của bạn", "Tự học, dựng, thử và sửa lỗi", "Chỉ mô tả việc cần làm và duyệt kết quả"],
          ["Máy chủ và bảo mật", "Tự cài, tự sao lưu, tự cập nhật", "Dựng trên máy chủ riêng của bạn, có cấu hình bảo mật và sao lưu"],
          ["Khi workflow lỗi", "Bạn là người phát hiện và sửa", "Đội ngũ theo dõi và xử lý"],
          ["Kết nối Zalo, Haravan, Telegram", "Phải tự tìm cách nối cho từng nơi", "Đã làm nhiều lần cho doanh nghiệp Việt"],
          ["Chi phí", "Rẻ lúc đầu, tốn công về sau", "Phí rõ ràng, xem tại bảng giá"],
        ]}
      />
      <Callout title="Nên tự làm khi nào?">
        <P>Khi bạn có người rảnh, thích công nghệ và việc cần tự động hoá không ảnh hưởng trực tiếp đến doanh thu. Còn nếu quy trình chạm tới đơn hàng, khách hàng hay tiền, việc có người chịu trách nhiệm vận hành sẽ quan trọng hơn tiết kiệm vài triệu ban đầu.</P>
      </Callout>

      <H2>Thuê SyncFlow Dựng n8n Thì Nhận Được Gì</H2>
      <UL
        items={[
          <>
            <strong>Khảo sát quy trình thật của bạn:</strong> chúng tôi nghe cách shop đang vận hành rồi thiết kế quy trình khớp với nó, thay vì bắt bạn đổi cách làm.
          </>,
          <>
            <strong>Hệ thống sẵn sàng dùng:</strong> máy chủ riêng, bảo mật và sao lưu được cấu hình sẵn, bạn không phải đọc tài liệu kỹ thuật.
          </>,
          <>
            <strong>Chạy thử bằng dữ liệu thật</strong> cùng bạn trước khi bàn giao.
          </>,
          <>
            <strong>Bảo trì và bổ sung:</strong> lỗi được xử lý, nhu cầu mới được thêm vào khi doanh nghiệp lớn lên.
          </>,
        ]}
      />
      <P>
        Chi tiết gói và quy trình làm việc nằm ở trang <Link href="/services/n8n" className="text-primary font-semibold hover:underline">dịch vụ n8n của SyncFlow</Link>. Nếu muốn nhìn tổng thể hơn trước khi chọn công cụ, bài <Link href="/blog/ai-tu-dong-hoa-cho-doanh-nghiep-nho" className="text-primary font-semibold hover:underline">AI tự động hoá cho doanh nghiệp nhỏ</Link> là điểm bắt đầu tốt.
      </P>

      <H3>Bắt đầu từ đâu?</H3>
      <P>
        Liệt kê 3 việc nhân viên của bạn lặp lại nhiều nhất trong tuần. Việc nào có quy tắc rõ ràng và tốn nhiều giờ nhất chính là ứng viên số một để chuyển sang n8n.
      </P>
    </>
  );
}
