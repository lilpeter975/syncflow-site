import type { Metadata } from "next";
import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import CTAButton from "@/components/CTAButton";
import ServiceHero from "../_components/ServiceHero";
import ZaloChat from "@/components/mockups/ZaloChat";
import { JsonLd, graph, breadcrumbLd, serviceLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Chatbot Zalo OA Cho Shop — Trả Lời Khách, Tra Đơn, Tư Vấn Sản Phẩm",
  description:
    "Chatbot Zalo OA cho shop online: trả lời câu hỏi thường gặp, tra cứu đơn hàng, tư vấn sản phẩm từ catalog và chuyển cho người thật khi cần.",
};

const PRICE = { setup: "từ 6.000.000đ", monthly: "từ 1.500.000đ/tháng" };

const features = [
  {
    "title": "Trả Lời Câu Hỏi Thường Gặp",
    "description": "Giờ mở cửa, phí ship, chính sách đổi trả, cách thanh toán: chatbot trả lời theo đúng nội dung shop đã duyệt, không nói lung tung."
  },
  {
    "title": "Tra Cứu Đơn Hàng",
    "description": "Khách gửi mã đơn hoặc số điện thoại, chatbot báo trạng thái đơn từ hệ thống bán hàng của shop, nhân viên không phải tra giúp."
  },
  {
    "title": "Tư Vấn Sản Phẩm Từ Catalog",
    "description": "Khách mô tả nhu cầu, chatbot gợi ý sản phẩm trong catalog của shop kèm thông tin cần thiết để khách quyết định."
  },
  {
    "title": "Chuyển Cho Người Thật",
    "description": "Gặp câu hỏi nhạy cảm hoặc khách muốn nói chuyện với nhân viên, chatbot chuyển cuộc trò chuyện và giữ nguyên nội dung đã trao đổi."
  },
  {
    "title": "Giọng Điệu Của Shop",
    "description": "Chatbot xưng hô và nói chuyện theo phong cách thương hiệu của bạn, thân thiện và đúng ngữ cảnh người Việt."
  }
];

const steps = [
  {
    "title": "Thu thập nội dung",
    "description": "Bạn cung cấp câu hỏi thường gặp, chính sách và catalog sản phẩm."
  },
  {
    "title": "Thiết lập chatbot",
    "description": "Chúng tôi kết nối Zalo OA, nạp dữ liệu và thiết lập các tình huống chuyển người thật."
  },
  {
    "title": "Chạy thử",
    "description": "Cùng bạn thử nhiều tình huống thực tế và chỉnh lại cách trả lời."
  },
  {
    "title": "Vận hành và cải thiện",
    "description": "Theo dõi các câu hỏi chatbot chưa trả lời tốt và bổ sung dần."
  }
];

const faqs = [
  {
    "question": "Chatbot có thay thế hoàn toàn nhân viên không?",
    "answer": "Không. Chatbot lo những câu lặp lại, còn việc cần con người sẽ được chuyển cho nhân viên của shop."
  },
  {
    "question": "Shop cần chuẩn bị gì để dùng chatbot Zalo OA?",
    "answer": "Cần có Zalo OA, danh sách câu hỏi thường gặp và catalog sản phẩm. Phần còn lại chúng tôi hỗ trợ."
  },
  {
    "question": "Chatbot tra được đơn hàng ở hệ thống nào?",
    "answer": "Tuỳ hệ thống shop đang dùng, ví dụ Haravan hoặc Google Sheet. Chúng tôi sẽ xác nhận khi khảo sát."
  },
  {
    "question": "Giá dịch vụ là bao nhiêu?",
    "answer": "Xem khối giá phía trên hoặc liên hệ để nhận báo giá phù hợp quy mô shop."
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

export default function ChatbotZaloOAPage() {
  return (
    <>
      <JsonLd data={graph(breadcrumbLd([["Dịch vụ", "/services"], [String(metadata.title), "/services/chatbot-zalo-oa"]]), serviceLd("/services/chatbot-zalo-oa", String(metadata.title), String(metadata.description)))} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <ServiceHero
        tag="Chatbot Zalo OA"
        title="Chatbot Zalo OA Cho Shop Của Bạn"
        description="Khách nhắn Zalo OA của shop lúc nào cũng được trả lời: hỏi giá, hỏi đơn, nhờ tư vấn sản phẩm. Câu nào cần người thật, chatbot chuyển ngay cho nhân viên."
        primary={{ href: "/contact", label: "Đăng Ký Demo" }}
        secondary={{ href: "/pricing", label: "Xem Bảng Giá" }}
        mockup={<ZaloChat />}
      />

      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading tag="Tính năng" title="Chatbot Làm Được Gì Cho Shop" />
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
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading tag="Bảng giá" title="Chi Phí Chatbot Zalo OA" />
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="p-7 rounded-2xl bg-white border border-gray-200 shadow-sm text-center">
              <h3 className="font-bold text-gray-900 text-lg mb-2">Phí thiết lập</h3>
              <p className="text-2xl font-bold text-primary">{PRICE.setup}</p>
            </div>
            <div className="p-7 rounded-2xl bg-white border border-gray-200 shadow-sm text-center">
              <h3 className="font-bold text-gray-900 text-lg mb-2">Phí duy trì hằng tháng</h3>
              <p className="text-2xl font-bold text-primary">{PRICE.monthly}</p>
            </div>
          </div>
          <p className="mt-6 text-center text-sm text-gray-500">
            Chưa gồm phí Zalo OA (xác thực, ZNS) nếu có. Founding client giảm phí setup.
          </p>
          <p className="mt-2 text-center text-sm text-gray-500">
            Giá phụ thuộc số kênh và độ phức tạp dữ liệu. Xem thêm tại{" "}
            <Link href="/pricing" className="text-primary font-medium hover:underline">bảng giá chung</Link>.
          </p>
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
            <Link href="/services/ai-assistant" className="text-primary font-medium hover:underline">Xem thêm AI Assistant đa kênh</Link>
            {" · "}
            <Link href="/pricing" className="text-primary font-medium hover:underline">Bảng giá dịch vụ</Link>
          </p>
        </div>
      </section>

      <section className="py-20 sm:py-24 bg-dark-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Để Zalo OA của shop luôn có người trả lời
          </h2>
          <p className="text-lg text-gray-400 mb-8">
            Đăng ký demo để xem chatbot trả lời với chính dữ liệu của shop bạn.
          </p>
          <CTAButton href="/contact" variant="primary" size="lg">
            Đăng Ký Demo
          </CTAButton>
        </div>
      </section>
    </>
  );
}
