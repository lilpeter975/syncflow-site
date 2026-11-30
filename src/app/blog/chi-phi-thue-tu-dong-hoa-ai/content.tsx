import Link from "next/link";
import { Callout, H2, H3, P, Table, UL } from "../_shared/PostShell";

const link = "text-primary font-semibold hover:underline";

export default function Content() {
  return (
    <>
      <p className="text-xl text-gray-600 leading-relaxed">
        <strong>Chatbot Zalo OA của SyncFlow tính từ 6 triệu đồng setup và từ 1,5 triệu đồng mỗi tháng, chưa gồm phí Zalo.</strong>{" "}
        Các gói tự động hoá trọn bộ chia làm ba mức: Starter, Growth và Enterprise, mỗi gói gồm một khoản setup một lần và một khoản duy trì hằng tháng. Bài này nói rõ từng khoản tiền đi vào đâu, khoản nào dễ bị bỏ sót khi so báo giá, và những câu hỏi bạn nên hỏi mọi nhà cung cấp trước khi ký.
      </p>

      <H2>Giá Thuê Chatbot Zalo OA</H2>
      <P>
        Chatbot Zalo OA là món đầu tiên nhiều shop thuê, vì khách nhắn Zalo nhiều mà nhân viên không trả lời xuyên đêm được. Cấu trúc giá gồm hai phần:
      </P>
      <Table
        head={["Khoản", "Mức giá", "Dùng cho việc gì"]}
        rows={[
          ["Setup (một lần)", "Từ 6 triệu đồng", "Kết nối Zalo OA, nạp câu hỏi thường gặp và catalog, thiết lập các tình huống chuyển người thật, chạy thử"],
          ["Vận hành (hằng tháng)", "Từ 1,5 triệu đồng", "Theo dõi, chỉnh câu trả lời, bổ sung nội dung và xử lý lỗi"],
          ["Phí Zalo", "Tính riêng theo Zalo", "Phí dịch vụ của nền tảng, không thuộc SyncFlow"],
        ]}
      />
      <P>
        Giá thực tế tăng lên khi chatbot cần tra đơn từ hệ thống bán hàng, tư vấn trên catalog lớn hoặc chạy trên nhiều kênh. Xem thêm tính năng ở <Link href="/services/chatbot-zalo-oa" className={link}>trang chatbot Zalo OA</Link>.
      </P>

      <H2>Giá Các Gói Tự Động Hoá AI</H2>
      <P>
        Khi nhu cầu vượt ra ngoài một chatbot, ví dụ cần cả báo cáo bán hàng, đăng bài và trợ lý nội bộ, các gói dưới đây sẽ kinh tế hơn mua lẻ từng món. Số liệu lấy từ <Link href="/pricing" className={link}>bảng giá công khai</Link>.
      </P>
      <Table
        head={["Gói", "Phù hợp", "Setup (một lần)", "Duy trì (hằng tháng)"]}
        rows={[
          ["Starter", "Shop nhỏ, 1-3 người vận hành, 1-2 quy trình", "5-10 triệu", "3-5 triệu"],
          ["Growth", "Doanh nghiệp đang scale, 3-10 người, 5-8 quy trình", "15-25 triệu", "5-10 triệu"],
          ["Enterprise", "SME 10-50 nhân viên, tuỳ chỉnh theo nhu cầu", "Báo giá riêng, tham khảo 40-60 triệu", "Báo giá riêng"],
        ]}
      />
      <Callout title="Chi phí thường bị bỏ sót khi so báo giá">
        <UL
          items={[
            <>Chi phí dịch vụ bên thứ ba như AI và tin nhắn, tính theo mức dùng thực tế. Hãy hỏi nhà cung cấp ước tính con số này ngay từ đầu.</>,
            <>Phí nền tảng như Zalo, không nằm trong phí của đơn vị triển khai.</>,
            <>Phí bảo trì sau bàn giao. Một hệ thống không ai chăm sẽ hỏng khi dịch vụ liên quan đổi cách kết nối.</>,
          ]}
        />
      </Callout>
      <P>
        Muốn ước lượng trước khoản tiết kiệm, bạn có thể dùng <Link href="/pricing/may-tinh-tiet-kiem" className={link}>máy tính tiết kiệm</Link>: nhập số đơn, bài đăng, tin nhắn mỗi ngày và mức lương, công cụ trả về số giờ và chi phí có thể tiết kiệm. Mọi giả định đều hiển thị để bạn tự chỉnh.
      </P>

      <H2>Tiền Thuê Đổi Lại Được Gì</H2>
      <P>
        Cách dễ nhất để thấy giá có hợp lý hay không là so với chi phí con người cho cùng khối lượng việc. Một bài do Znews đăng ghi nhận một cửa hàng giày ở TP.HCM giảm chi phí nhân sự từ 209 triệu xuống 74 triệu đồng mỗi tháng nhờ 4 trợ lý AI (
        <a
          href="https://lifestyle.zingnews.vn/shop-giay-tphcm-tiet-kiem-135-trieu-dong-sau-4-thang-day-ai-post1698441.html"
          className={link}
          target="_blank"
          rel="noopener noreferrer"
        >
          nguồn: Znews
        </a>
        ). Quy mô và ngành mỗi nơi một khác, nên đừng lấy con số này làm cam kết cho shop của bạn. Nó cho thấy một điều: khi việc lặp lại được giao cho hệ thống, phần chi phí lớn nhất của nhiều doanh nghiệp, tức nhân sự, có thể thay đổi hẳn.
      </P>
      <P>
        Với shop nhỏ, bài toán thường đơn giản hơn nhiều. Chi phí vận hành cố định của chatbot và báo cáo tự động so với việc thuê thêm một người trực inbox và tổng hợp số liệu. Hệ thống không nghỉ phép, không nghỉ đêm và không quên.
      </P>

      <H2>Thuê Dịch Vụ Hay Thuê Thêm Nhân Viên?</H2>
      <P>
        Hai lựa chọn này không loại trừ nhau, nhưng giải quyết hai loại việc khác nhau. Nhân viên giỏi ở chỗ phán đoán, thương lượng và giữ quan hệ với khách quen. Hệ thống giỏi ở chỗ làm đúng một việc lặp lại, mọi ngày, mọi giờ, không sai chính tả và không quên.
      </P>
      <Table
        head={["Tiêu chí", "Thêm một nhân viên", "Dịch vụ tự động hoá"]}
        rows={[
          ["Giờ làm việc", "Theo ca, có ngày nghỉ", "24/7, kể cả đêm và dịp lễ"],
          ["Khi lượng việc tăng gấp nhiều lần", "Phải tuyển và đào tạo thêm", "Xử lý được cùng lúc nhiều tin nhắn"],
          ["Việc cần cảm xúc, thương lượng", "Làm tốt", "Chuyển cho người thật"],
          ["Cách tính chi phí", "Lương cố định mỗi tháng", "Setup một lần cộng phí duy trì hằng tháng"],
        ]}
      />
      <P>
        Cách làm thực dụng là để hệ thống nhận phần việc lặp lại, và giữ nhân viên cho phần cần con người. Khi đó nhân viên của bạn xử lý ít tin nhắn hơn nhưng giá trị hơn.
      </P>

      <H2>Cách Giữ Chi Phí Ở Mức Hợp Lý</H2>
      <UL
        items={[
          <><strong>Bắt đầu từ một việc:</strong> chọn việc gây đau nhất, thường là trả lời khách hoặc báo cáo, thay vì mua cả gói ngay.</>,
          <><strong>Chuẩn bị dữ liệu trước:</strong> danh sách câu hỏi thường gặp và catalog gọn gàng giúp rút ngắn thời gian setup.</>,
          <><strong>Xem xét hằng tháng:</strong> gói có kèm phần review và tối ưu sẽ giúp bạn biết hệ thống đang làm tốt hay cần chỉnh.</>,
          <><strong>Hỏi sớm về chi phí biến đổi:</strong> càng rõ từ đầu, càng ít bất ngờ về sau.</>,
        ]}
      />

      <H2>8 Câu Hỏi Nên Hỏi Trước Khi Thuê</H2>
      <ol className="space-y-3 text-gray-600 my-6 list-decimal pl-6">
        <li><strong className="text-gray-900">Giá đã gồm những gì?</strong> Yêu cầu bảng liệt kê rõ phần setup, phần hằng tháng và phần tính riêng.</li>
        <li><strong className="text-gray-900">Chi phí bên thứ ba ước tính bao nhiêu mỗi tháng?</strong> Một con số có căn cứ, không phải &quot;tuỳ&quot;.</li>
        <li><strong className="text-gray-900">Hệ thống chạy ở đâu và dữ liệu của tôi nằm ở đâu?</strong> Đây là dữ liệu khách hàng của bạn.</li>
        <li><strong className="text-gray-900">Khi AI không chắc câu trả lời thì sao?</strong> Hệ thống tốt phải chuyển cho người thật thay vì đoán.</li>
        <li><strong className="text-gray-900">Ai xử lý khi hệ thống lỗi và sau bao lâu?</strong> Hỏi về hỗ trợ cụ thể, không chỉ lời hứa chung chung.</li>
        <li><strong className="text-gray-900">Tôi có xem lại được toàn bộ cuộc hội thoại không?</strong> Bạn cần kiểm chất lượng và chỉnh dần.</li>
        <li><strong className="text-gray-900">Có chạy thử bằng dữ liệu thật trước khi bàn giao không?</strong></li>
        <li><strong className="text-gray-900">Nếu không hài lòng thì sao?</strong> Hãy đọc kỹ điều khoản; chính sách hoàn phí của SyncFlow được ghi trong mục hỏi đáp của trang bảng giá.</li>
      </ol>

      <H3>Nên bắt đầu với gói nào?</H3>
      <P>
        Hầu hết shop nên bắt đầu nhỏ: một chatbot hoặc một báo cáo tự động giải quyết đúng điểm đau nhất. Khi thấy hiệu quả, mới mở rộng sang quy trình thứ hai và thứ ba. Cách này giữ rủi ro thấp và giúp bạn tự kiểm chứng thay vì tin vào lời hứa. Nếu muốn nhìn các việc nên làm đầu tiên, hãy đọc <Link href="/blog/ai-tu-dong-hoa-cho-doanh-nghiep-nho" className={link}>hướng dẫn AI tự động hoá cho doanh nghiệp nhỏ</Link>.
      </P>
    </>
  );
}
