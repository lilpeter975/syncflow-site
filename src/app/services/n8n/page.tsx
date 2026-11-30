import type { Metadata } from "next";
import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import CTAButton from "@/components/CTAButton";
import ServiceHero from "../_components/ServiceHero";
import FlowDiagram from "@/components/mockups/FlowDiagram";
import { JsonLd, graph, breadcrumbLd, serviceLd } from "@/lib/jsonld";
import { viAlternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Dịch Vụ n8n Việt Nam — Thuê Setup n8n, Nối Zalo, Telegram, Haravan",
  description:
    "Dịch vụ n8n cho doanh nghiệp Việt: thuê setup n8n, kết nối Zalo, Telegram, Haravan, Google Sheet và bảo trì workflow ổn định lâu dài.",
  alternates: viAlternates("/services/n8n"),
};

const features = [
  {
    "title": "Setup n8n Trọn Gói",
    "description": "Chúng tôi dựng n8n trên máy chủ riêng của bạn, cấu hình bảo mật và sao lưu. Bạn nhận một hệ thống sẵn sàng dùng, không phải đọc tài liệu kỹ thuật."
  },
  {
    "title": "Nối Zalo Và Telegram",
    "description": "Đơn mới, tin nhắn khách, cảnh báo nội bộ được đẩy thẳng vào Zalo hoặc Telegram của đội ngũ, đúng người và đúng lúc."
  },
  {
    "title": "Kết Nối Haravan",
    "description": "Đơn hàng, tồn kho và khách hàng từ Haravan được đưa vào quy trình tự động, bớt hẳn việc nhập tay và đối chiếu."
  },
  {
    "title": "Đồng Bộ Google Sheet",
    "description": "Dữ liệu tự chảy vào Google Sheet theo cấu trúc bạn muốn, để báo cáo và đối soát luôn cập nhật mà không cần copy thủ công."
  },
  {
    "title": "Workflow Theo Quy Trình Của Bạn",
    "description": "Chúng tôi lắng nghe cách shop đang vận hành rồi thiết kế workflow khớp với nó, thay vì bắt bạn đổi cách làm."
  },
  {
    "title": "Bảo Trì Và Hỗ Trợ",
    "description": "Workflow lỗi, API đổi, nhu cầu thay đổi: đội ngũ theo dõi và xử lý để hệ thống không dừng giữa chừng."
  }
];

const steps = [
  {
    "title": "Khảo sát",
    "description": "Trao đổi về quy trình hiện tại, công cụ đang dùng và việc bạn muốn tự động hoá."
  },
  {
    "title": "Thiết kế",
    "description": "Chốt danh sách workflow cần làm, dữ liệu đi từ đâu đến đâu và ai nhận thông báo."
  },
  {
    "title": "Triển khai và chạy thử",
    "description": "Dựng hệ thống, chạy thử với dữ liệu thật cùng bạn trước khi bàn giao."
  },
  {
    "title": "Bảo trì",
    "description": "Theo dõi vận hành, sửa lỗi và bổ sung workflow mới khi nhu cầu thay đổi."
  }
];

const faqs = [
  {
    "question": "n8n là gì và có phù hợp với shop nhỏ không?",
    "answer": "n8n là công cụ tự động hoá cho phép nối nhiều ứng dụng với nhau. Shop nhỏ dùng tốt khi có những việc lặp lại mỗi ngày như xử lý đơn, báo cáo hay nhắc việc."
  },
  {
    "question": "Tôi có cần biết lập trình để thuê setup n8n không?",
    "answer": "Không. Bạn chỉ cần mô tả việc muốn làm, phần dựng và vận hành do SyncFlow đảm nhận."
  },
  {
    "question": "Dịch vụ có nối được Zalo, Telegram, Haravan và Google Sheet không?",
    "answer": "Có. Đây là những kết nối chúng tôi thường làm cho doanh nghiệp Việt. Các công cụ khác sẽ được đánh giá khi khảo sát."
  },
  {
    "question": "Sau khi bàn giao có được hỗ trợ tiếp không?",
    "answer": "Có. Gói bảo trì giúp bạn có người xử lý khi workflow gặp lỗi hoặc cần chỉnh sửa."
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

export default function N8nServicePage() {
  return (
    <>
      <JsonLd data={graph(breadcrumbLd([["Dịch vụ", "/services"], [String(metadata.title), "/services/n8n"]]), serviceLd("/services/n8n", String(metadata.title), String(metadata.description)))} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <ServiceHero
        tag="Dịch vụ n8n"
        title="Dịch Vụ n8n Việt Nam: Setup, Kết Nối, Bảo Trì"
        description="Bạn muốn tự động hoá bằng n8n nhưng không có thời gian dựng và chăm hệ thống? SyncFlow nhận thuê setup n8n trọn gói, nối các công cụ bạn đang dùng và bảo trì để workflow chạy đều mỗi ngày."
        primary={{ href: "/contact", label: "Nhận Tư Vấn Miễn Phí" }}
        secondary={{ href: "/pricing", label: "Xem Bảng Giá" }}
        mockup={<FlowDiagram />}
      />

      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading tag="Tính năng" title="Bạn Nhận Được Gì Khi Thuê Setup n8n" />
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
            <Link href="/services/operations" className="text-primary font-medium hover:underline">Xem thêm dịch vụ Tự Động Hoá Vận Hành</Link>
            {" · "}
            <Link href="/pricing" className="text-primary font-medium hover:underline">Bảng giá dịch vụ</Link>
          </p>
        </div>
      </section>

      <section className="py-20 sm:py-24 bg-dark-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Giao việc lặp lại cho n8n, để đội ngũ tập trung vào khách hàng
          </h2>
          <p className="text-lg text-gray-400 mb-8">
            Kể cho chúng tôi việc bạn đang làm tay mỗi ngày, chúng tôi sẽ đề xuất workflow phù hợp.
          </p>
          <CTAButton href="/contact" variant="primary" size="lg">
            Nhận Tư Vấn Miễn Phí
          </CTAButton>
        </div>
      </section>
    </>
  );
}
