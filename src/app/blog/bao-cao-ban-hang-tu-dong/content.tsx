import Link from "next/link";
import { H2, H3, P, Table, UL } from "../_shared/PostShell";

const link = "text-primary font-semibold hover:underline";

export default function Content() {
  return (
    <>
      <p className="text-xl text-gray-600 leading-relaxed">
        <strong>Báo cáo bán hàng tự động là một tin nhắn Telegram gửi đúng giờ mỗi sáng, tổng hợp doanh thu hôm qua, số đơn và trạng thái, hàng sắp hết, lấy thẳng từ Haravan và Shopee.</strong>{" "}
        Bạn không phải đăng nhập từng trang admin hay cộng số bằng tay. Bài này mô tả báo cáo gồm những gì, quản lý đơn tự động khác gì so với làm tay, và vì sao thói quen đọc một tin nhắn mỗi sáng đổi cách chủ shop điều hành.
      </p>

      <H2>Một Buổi Sáng Của Chủ Shop Khi Chưa Có Báo Cáo Tự Động</H2>
      <P>
        Bạn mở trang quản trị Haravan xem doanh thu, qua Shopee xem đơn, mở bảng tính đối chiếu, rồi hỏi nhân viên &quot;hôm qua sao đơn ít vậy&quot;. Mất nửa tiếng, và đến cuối vẫn chưa chắc con số nào đúng. Khi shop có thêm kênh bán, thời gian đó nhân lên, còn sai sót cũng vậy.
      </P>
      <P>
        Vấn đề thật không phải là tốn thời gian. Vấn đề là <strong>quyết định bị chậm</strong>: một sản phẩm bán chạy hết hàng mà bạn biết sau ba ngày, một loạt đơn bị huỷ mà không ai để ý. Báo cáo tự động rút ngắn khoảng cách đó từ vài ngày xuống còn một buổi sáng.
      </P>

      <H2>Tin Nhắn Báo Cáo Gồm Những Gì</H2>
      <UL
        items={[
          <>
            <strong>Doanh thu hôm qua</strong> theo từng kênh bán, so với ngày trước đó, trình bày gọn để đọc trong vài giây.
          </>,
          <>
            <strong>Số đơn và trạng thái:</strong> đơn mới, đơn đang xử lý, đơn bị huỷ hoặc hoàn, để biết ngay chỗ nào cần để mắt.
          </>,
          <>
            <strong>Hàng sắp hết:</strong> danh sách sản phẩm tồn kho thấp để kịp nhập thêm, tránh mất đơn vì hết hàng.
          </>,
          <>
            <strong>Nhiều kênh một chỗ:</strong> Haravan và Shopee gom về cùng một bản tóm tắt.
          </>,
        ]}
      />
      <P>
        Báo cáo gửi lúc 8h sáng hoặc giờ bạn chọn, vào Telegram cá nhân hoặc nhóm quản lý. Nếu muốn, có thể thêm bản tóm tắt cuối tuần. Toàn bộ mô tả dịch vụ nằm ở trang <Link href="/services/bao-cao-ban-hang-telegram" className={link}>báo cáo bán hàng qua Telegram</Link>.
      </P>

      <H2>Quản Lý Đơn Tự Động: Từ Nhìn Lại Sang Báo Trước</H2>
      <P>
        Báo cáo buổi sáng cho bạn bức tranh hôm qua. Quản lý đơn tự động đi xa hơn một bước: hệ thống theo dõi liên tục và nhắn khi có điều đáng chú ý trong ngày. Hai thứ này bổ sung cho nhau.
      </P>
      <Table
        head={["", "Làm tay", "Tự động"]}
        rows={[
          ["Xem doanh thu", "Đăng nhập từng kênh, cộng lại", "Một tin nhắn mỗi sáng, đã gom sẵn"],
          ["Đơn mới", "Nhân viên canh trang admin", "Thông báo vào Telegram của đội ngay khi có đơn"],
          ["Đơn huỷ, hoàn", "Phát hiện khi đối soát cuối tuần", "Nằm trong bản tóm tắt hằng ngày"],
          ["Tồn kho thấp", "Biết khi khách hỏi mà hết hàng", "Danh sách cảnh báo trước khi hết"],
          ["Sai sót", "Dễ nhầm khi gõ và cộng tay", "Dữ liệu lấy trực tiếp từ hệ thống bán hàng"],
        ]}
      />
      <P>
        Điểm cần nhấn mạnh: hệ thống không tự quyết thay bạn. Nó đưa thông tin đến đúng người, đúng lúc, còn nhập thêm hàng hay xử lý đơn huỷ vẫn là việc của bạn. Chính vì vậy bạn có thể tin tưởng giao nó chạy mỗi ngày.
      </P>

      <H2>Vì Sao Telegram Là Nơi Nhận Báo Cáo Hợp Lý</H2>
      <UL
        items={[
          <>Bạn đã mở Telegram mỗi ngày, nên không cần học thêm một phần mềm hay nhớ đăng nhập.</>,
          <>Gửi vào nhóm được, cả đội cùng đọc một con số thay vì mỗi người một bản.</>,
          <>Thông báo đến tức thì trên điện thoại, kể cả khi bạn không ngồi trước máy tính.</>,
        ]}
      />

      <H3>Thực tế triển khai</H3>
      <P>
        Một shop wellness ở TP.HCM mà chúng tôi làm việc đã chuyển báo cáo doanh thu hằng tuần sang chạy tự động, cùng với phần theo dõi SEO. Chủ shop không còn dành buổi tối để tổng hợp số liệu. Bạn có thể xem cách hệ thống được ghép lại ở <Link href="/showcases/shopx" className={link}>case study ShopX</Link>.
      </P>

      <H2>Đọc Báo Cáo Sáng Để Làm Gì</H2>
      <P>
        Một bản báo cáo tốt không phải để ngắm, mà để trả lời nhanh ba câu hỏi đầu ngày. Hệ thống chỉ có giá trị khi giúp bạn hành động sớm hơn.
      </P>
      <UL
        items={[
          <><strong>Hôm qua có gì lệch không?</strong> Doanh thu thấp hơn ngày trước hay một kênh đột nhiên im ắng, bạn thấy ngay và hỏi đúng người.</>,
          <><strong>Đơn nào đang cần xử lý?</strong> Đơn đang chờ, đơn huỷ và đơn hoàn hiện rõ để nhân viên không bỏ sót.</>,
          <><strong>Cần nhập hàng gì?</strong> Danh sách tồn kho thấp giúp bạn đặt hàng trước khi khách phát hiện hết hàng.</>,
        ]}
      />
      <P>
        Với shop có nhiều người cùng điều hành, việc cả nhóm nhìn chung một bản số liệu còn tránh được những cuộc tranh luận về &quot;số của ai đúng&quot;. Con số đến từ hệ thống bán hàng, không qua tay ai nhập lại.
      </P>

      <H2>Bảo Mật Và Quyền Truy Cập</H2>
      <P>
        Chủ shop nào cũng lo khi nghe chuyện nối hệ thống bán hàng với bên ngoài. Nguyên tắc của chúng tôi đơn giản: chỉ đọc những dữ liệu cần cho báo cáo, không chia sẻ cho bên thứ ba, và không thay đổi gì trong cửa hàng của bạn. Bạn biết chính xác báo cáo lấy gì và gửi cho ai, vì phạm vi đó được chốt cùng bạn ngay từ đầu.
      </P>
      <P>
        Nếu sau này bạn muốn thêm kênh bán mới hoặc thêm một chỉ số, phần chỉnh sửa chỉ là việc của chúng tôi trong gói duy trì, bạn không phải làm lại từ đầu.
      </P>

      <H2>Quy Trình Triển Khai</H2>
      <ol className="space-y-3 text-gray-600 my-6 list-decimal pl-6">
        <li><strong className="text-gray-900">Chốt nội dung báo cáo:</strong> bạn cho biết cần xem chỉ số nào và gửi cho ai.</li>
        <li><strong className="text-gray-900">Kết nối dữ liệu:</strong> chúng tôi nối Haravan, Shopee và thiết lập Telegram nhận báo cáo.</li>
        <li><strong className="text-gray-900">Chạy thử và chỉnh:</strong> gửi bản thử, chỉnh cách trình bày cho dễ đọc.</li>
        <li><strong className="text-gray-900">Vận hành:</strong> báo cáo gửi đều mỗi sáng, chúng tôi theo dõi để không bị gián đoạn.</li>
      </ol>
      <P>
        Nếu bạn còn đang cân nhắc nên tự động hoá việc nào trước, báo cáo bán hàng là lựa chọn rủi ro thấp nhất vì nó chỉ đọc dữ liệu, không thay đổi gì trong hệ thống bán hàng của bạn. Muốn xem các quy trình khác cùng nhóm, hãy đọc bài <Link href="/blog/n8n-la-gi" className={link}>n8n là gì và 15 quy trình mẫu</Link>.
      </P>
    </>
  );
}
