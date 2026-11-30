import Link from "next/link";
import { H2, H3, P, Table, UL } from "../_shared/PostShell";

const link = "text-primary font-semibold hover:underline";

export default function Content() {
  return (
    <>
      <p className="text-xl text-gray-600 leading-relaxed">
        <strong>Trợ lý AI trên Telegram là một tài khoản chat luôn sẵn sàng trong ứng dụng bạn đã mở mỗi ngày: mỗi sáng gửi bản tin, nhắc việc khi bạn nhắn một câu, đọc giúp link dài và trả lời câu hỏi nhanh.</strong>{" "}
        Với chủ doanh nghiệp, giá trị nằm ở chỗ không phải mở thêm phần mềm nào. Bài này giải thích trợ lý làm được gì, khác ChatGPT thông thường ở đâu, và vì sao shop dùng Haravan nên đặt thêm chatbot trả lời khách ở phía còn lại.
      </p>

      <H2>Vì Sao Chủ Doanh Nghiệp Cần Trợ Lý Trong Telegram</H2>
      <P>
        Chủ doanh nghiệp nhỏ thường là người đọc nhiều nhất và có ít thời gian nhất: tin ngành, email, link bạn bè gửi, nhắc việc rải rác trên giấy nhớ và đầu óc. Mỗi thứ nằm ở một nơi khác nhau. Một trợ lý trong Telegram gom chúng về một cuộc trò chuyện duy nhất, nơi bạn vốn đã nhắn tin cả ngày.
      </P>
      <P>
        Khác với việc tự mở một công cụ chat AI rồi gõ lại bối cảnh mỗi lần, trợ lý của SyncFlow được cấu hình riêng cho bạn: biết lĩnh vực bạn quan tâm, giờ bạn muốn nhận bản tin và cách bạn thích được trả lời.
      </P>

      <H2>Trợ Lý Giúp Bạn Những Việc Gì</H2>
      <UL
        items={[
          <>
            <strong>Bản tin buổi sáng:</strong> lịch, việc cần làm và tin đáng chú ý gửi lúc 8h hoặc giờ bạn chọn. Bạn mở máy là nắm được ngày hôm nay.
          </>,
          <>
            <strong>Tóm tắt tin theo lĩnh vực:</strong> bạn chọn chủ đề, trợ lý gom và tóm tắt, bạn khỏi lướt nhiều nguồn.
          </>,
          <>
            <strong>Nhắc việc bằng một câu:</strong> nhắn như nói chuyện, trợ lý ghi lại và nhắc đúng lúc.
          </>,
          <>
            <strong>Đọc link giúp bạn:</strong> gửi một bài báo hoặc tài liệu dài, nhận lại ý chính để quyết định có cần đọc kỹ không.
          </>,
          <>
            <strong>Hỏi đáp tại chỗ:</strong> soạn tin cho khách, tra nhanh một thông tin, xin gợi ý, tất cả ngay trong Telegram.
          </>,
        ]}
      />
      <P>
        Về riêng tư, trợ lý chỉ xử lý những gì bạn chủ động gửi cho nó. Chi tiết gói và cách thiết lập nằm ở trang <Link href="/services/tro-ly-ai-telegram" className={link}>dịch vụ trợ lý AI Telegram</Link>.
      </P>

      <H2>Phía Còn Lại: Chatbot Trả Lời Khách Cho Shop Haravan</H2>
      <P>
        Trợ lý Telegram chăm sóc người chủ. Nhưng với shop bán hàng, áp lực lớn nhất lại đến từ phía khách: tin nhắn hỏi giá, hỏi ship, hỏi đơn đến suốt ngày và cả đêm. Shop chạy trên Haravan có lợi thế, vì dữ liệu sản phẩm và đơn hàng đã nằm sẵn trong hệ thống, chatbot chỉ cần được nối vào đúng chỗ.
      </P>
      <P>
        <Link href="/services/chatbot-zalo-oa" className={link}>Chatbot Zalo OA</Link> làm bốn việc chính: trả lời câu hỏi thường gặp theo đúng nội dung shop đã duyệt, tra trạng thái đơn khi khách gửi mã đơn hoặc số điện thoại, tư vấn sản phẩm từ catalog của shop, và chuyển cho nhân viên khi tình huống cần người thật. Giọng điệu được chỉnh theo thương hiệu để khách không thấy lạ lẫm.
      </P>
      <H3>Một ví dụ về quy mô thay đổi</H3>
      <P>
        Theo Znews, một cửa hàng giày ở TP.HCM đã giảm chi phí nhân sự từ 209 triệu xuống 74 triệu đồng mỗi tháng sau khi dùng 4 trợ lý AI (
        <a
          href="https://lifestyle.zingnews.vn/shop-giay-tphcm-tiet-kiem-135-trieu-dong-sau-4-thang-day-ai-post1698441.html"
          className={link}
          target="_blank"
          rel="noopener noreferrer"
        >
          đọc bài gốc trên Znews
        </a>
        ). Mỗi doanh nghiệp một khác, nên đây là minh hoạ về hướng đi chứ không phải mức bạn sẽ đạt. Điểm đáng chú ý là kết quả đến từ việc giao nhiều đầu việc lặp lại cho các trợ lý chuyên biệt, thay vì chờ một công cụ làm được tất cả.
      </P>

      <H2>Hai Trợ Lý, Hai Việc Khác Nhau</H2>
      <Table
        head={["", "Trợ lý Telegram cho chủ", "Chatbot Zalo OA cho shop"]}
        rows={[
          ["Phục vụ ai", "Chủ doanh nghiệp, quản lý", "Khách hàng của shop"],
          ["Kênh", "Telegram", "Zalo OA của shop"],
          ["Việc chính", "Bản tin sáng, nhắc việc, tóm tắt link và tin", "Trả lời câu hỏi, tra đơn, tư vấn sản phẩm"],
          ["Dữ liệu dùng", "Nội dung bạn gửi và chủ đề bạn chọn", "Catalog, chính sách, trạng thái đơn của shop"],
          ["Khi gặp ca khó", "Hỏi lại bạn", "Chuyển cho nhân viên kèm nội dung đã chat"],
        ]}
      />
      <P>
        Nhiều khách của chúng tôi dùng cả hai: chatbot gánh phần khách hàng, còn chủ shop nhận kết quả vận hành qua Telegram. Nếu bạn quan tâm cách chatbot giữ chân khách ngoài giờ, hãy đọc bài <Link href="/blog/chatbot-ai-cho-shop-online" className={link}>chatbot AI cho shop online</Link>.
      </P>

      <H2>Một Ngày Dùng Trợ Lý Trông Như Thế Nào</H2>
      <P>
        Hình dung một chủ shop điển hình. Tám giờ sáng, điện thoại hiện bản tin: lịch hôm nay, ba việc cần làm và vài tin trong ngành bạn theo dõi. Giữa buổi, một đối tác gửi báo giá dài, bạn chuyển sang trợ lý và nhận lại ý chính trong vài dòng để quyết định có cần ngồi đọc kỹ hay không. Đang lái xe nhớ ra chuyện cần gọi nhà cung cấp, bạn nhắn một câu, trợ lý ghi lại và nhắc vào đúng giờ bạn muốn.
      </P>
      <P>
        Không có bước nào đòi hỏi bạn mở ứng dụng lạ hay học cách dùng. Mọi thứ diễn ra bằng ngôn ngữ thường ngày, ngay trong ô chat quen thuộc.
      </P>

      <H2>Chọn Trợ Lý Hay Chatbot Trước?</H2>
      <UL
        items={[
          <><strong>Chọn trợ lý Telegram trước</strong> nếu chính bạn là nút thắt: quá nhiều thông tin để đọc, quá nhiều việc để nhớ.</>,
          <><strong>Chọn chatbot Zalo trước</strong> nếu khách hàng là nút thắt: tin nhắn dồn dập, trả lời chậm, mất đơn ngoài giờ.</>,
          <><strong>Làm cả hai</strong> khi shop đã có nhịp bán ổn định và bạn muốn vừa chăm khách vừa nắm vận hành mà không tăng người.</>,
        ]}
      />

      <H2>Quy Trình Làm Việc Với SyncFlow</H2>
      <ol className="space-y-3 text-gray-600 my-6 list-decimal pl-6">
        <li><strong className="text-gray-900">Trao đổi nhu cầu:</strong> công việc, lĩnh vực quan tâm, thói quen trong ngày, hoặc câu hỏi thường gặp và catalog nếu là chatbot.</li>
        <li><strong className="text-gray-900">Thiết lập:</strong> chúng tôi cấu hình trợ lý hoặc kết nối Zalo OA và nạp dữ liệu.</li>
        <li><strong className="text-gray-900">Dùng thử và chỉnh:</strong> bạn dùng thật vài ngày, chúng tôi điều chỉnh theo phản hồi.</li>
        <li><strong className="text-gray-900">Vận hành:</strong> hệ thống chạy đều, chúng tôi theo dõi và bổ sung khi bạn cần.</li>
      </ol>
      <P>
        Bạn không cần biết kỹ thuật ở bất kỳ bước nào. Việc của bạn là nói rõ mình muốn gì; việc của chúng tôi là biến nó thành một hệ thống chạy ổn định.
      </P>
    </>
  );
}
