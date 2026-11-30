import type { Metadata } from "next";
import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import CTAButton from "@/components/CTAButton";
import ServiceHero from "../_components/ServiceHero";
import TelegramReport from "@/components/mockups/TelegramReport";
import { JsonLd, graph, breadcrumbLd, serviceLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Báo Cáo Bán Hàng Tự Động Qua Telegram — Haravan, Shopee",
  description:
    "Báo cáo bán hàng tự động gửi qua Telegram mỗi sáng từ Haravan và Shopee: doanh thu, số đơn, hàng sắp hết. Không cần mở admin từng sàn.",
};

const features = [
  {
    "title": "Doanh Thu Hôm Qua",
    "description": "Tổng doanh thu theo từng kênh bán và so với ngày trước đó, trình bày gọn để đọc trong vài giây."
  },
  {
    "title": "Số Đơn Và Trạng Thái",
    "description": "Đơn mới, đơn đang xử lý, đơn bị huỷ hoặc hoàn, để bạn biết ngay chỗ nào cần để mắt."
  },
  {
    "title": "Hàng Sắp Hết",
    "description": "Danh sách sản phẩm tồn kho thấp để bạn kịp nhập thêm, tránh mất đơn vì hết hàng."
  },
  {
    "title": "Gửi Mỗi Sáng Đúng Giờ",
    "description": "Báo cáo gửi lúc 8h sáng hoặc giờ bạn chọn, vào Telegram cá nhân hoặc nhóm quản lý."
  },
  {
    "title": "Nhiều Kênh Một Chỗ",
    "description": "Haravan và Shopee gom về cùng một bản tóm tắt, không phải cộng số bằng tay."
  }
];

const steps = [
  {
    "title": "Chốt nội dung báo cáo",
    "description": "Bạn cho biết cần xem chỉ số nào và gửi cho ai."
  },
  {
    "title": "Kết nối dữ liệu",
    "description": "Chúng tôi nối Haravan, Shopee và thiết lập Telegram nhận báo cáo."
  },
  {
    "title": "Chạy thử và chỉnh",
    "description": "Gửi bản thử, chỉnh cách trình bày cho dễ đọc."
  },
  {
    "title": "Chạy tự động",
    "description": "Báo cáo gửi đều mỗi sáng, chúng tôi theo dõi để không bị gián đoạn."
  }
];

const faqs = [
  {
    "question": "Báo cáo lấy dữ liệu từ đâu?",
    "answer": "Từ Haravan và Shopee của shop bạn. Các kênh khác có thể được thêm sau khi trao đổi."
  },
  {
    "question": "Tôi có thể chọn giờ nhận báo cáo không?",
    "answer": "Có. Mặc định gửi lúc 8h sáng, bạn có thể đổi giờ hoặc thêm bản tóm tắt cuối tuần."
  },
  {
    "question": "Gửi cho nhiều người trong đội được không?",
    "answer": "Được. Báo cáo có thể gửi vào nhóm Telegram để cả đội cùng xem."
  },
  {
    "question": "Dữ liệu của shop có an toàn không?",
    "answer": "Chúng tôi chỉ đọc dữ liệu cần cho báo cáo và không chia sẻ cho bên thứ ba."
  }
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};

export default function SalesReportTelegramPage() {
  return (
    <>
      <JsonLd data={graph(breadcrumbLd([["Dịch vụ", "/services"], [String(metadata.title), "/services/bao-cao-ban-hang-telegram"]]), serviceLd("/services/bao-cao-ban-hang-telegram", String(metadata.title), String(metadata.description)))} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <ServiceHero
        tag="Báo cáo Telegram"
        title="Báo Cáo Bán Hàng Tự Động Qua Telegram"
        description="Mỗi sáng, tình hình bán hàng của shop nằm sẵn trong Telegram: doanh thu, số đơn, hàng sắp hết. Dữ liệu lấy từ Haravan và Shopee, bạn không phải đăng nhập từng nơi để xem."
        primary={{ href: "/contact", label: "Nhận Báo Cáo Mẫu" }}
        secondary={{ href: "/pricing", label: "Xem Bảng Giá" }}
        mockup={<TelegramReport />}
      />

      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading tag="Tính năng" title="Một Tin Nhắn Đủ Nắm Tình Hình" />
          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="p-7 rounded-2xl border border-gray-200 bg-white shadow-sm hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300"
              >
                <h3 className="text-lg font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading tag="Triển khai" title="Quy Trình Triển Khai" />
          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <div key={step.title} className="p-7 rounded-2xl bg-white border border-gray-200 shadow-sm text-center">
                <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-primary font-bold text-xs">Bước {i + 1}</span>
                <h3 className="font-bold text-gray-900 text-lg mt-1 mb-2">{step.title}</h3>
                <p className="text-gray-500 text-sm">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading tag="Câu hỏi thường gặp" title="Giải Đáp Nhanh Trước Khi Bạn Quyết Định" />
          <div className="mt-12 space-y-6">
            {faqs.map((faq) => (
              <div key={faq.question} className="p-6 rounded-2xl border border-gray-200 bg-gray-50/70 hover:border-primary/30 transition-colors">
                <h3 className="font-bold text-gray-900 mb-2">{faq.question}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-center text-sm text-gray-500">
            <Link href="/services/ecommerce" className="text-primary font-medium hover:underline">Xem thêm giải pháp E-Commerce Automation</Link>
            {" · "}
            <Link href="/pricing" className="text-primary font-medium hover:underline">Bảng giá dịch vụ</Link>
          </p>
        </div>
      </section>

      <section className="py-20 sm:py-24 bg-dark-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Biết tình hình shop trước khi uống xong ly cà phê sáng
          </h2>
          <p className="text-lg text-gray-400 mb-8">
            Liên hệ để nhận bản báo cáo mẫu theo đúng dữ liệu shop của bạn.
          </p>
          <CTAButton href="/contact" variant="primary" size="lg">
            Nhận Báo Cáo Mẫu
          </CTAButton>
        </div>
      </section>
    </>
  );
}
