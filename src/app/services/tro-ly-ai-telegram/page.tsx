import type { Metadata } from "next";
import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import CTAButton from "@/components/CTAButton";

export const metadata: Metadata = {
  title: "Trợ Lý AI Cá Nhân Trên Telegram Cho Chủ Doanh Nghiệp",
  description:
    "Trợ lý AI cá nhân trên Telegram cho chủ doanh nghiệp: tóm tắt tin tức, nhắc việc, bản tin sáng, đọc và tóm tắt link giúp bạn.",
};

const features = [
  {
    "title": "Tóm Tắt Tin",
    "description": "Bạn quan tâm lĩnh vực nào, trợ lý gom và tóm tắt tin liên quan để bạn nắm nhanh mà không phải lướt nhiều nguồn."
  },
  {
    "title": "Nhắc Việc",
    "description": "Nhắn một câu như đang nói chuyện, trợ lý ghi lại và nhắc đúng lúc bạn cần."
  },
  {
    "title": "Bản Tin Buổi Sáng",
    "description": "Mỗi sáng bạn nhận một bản tin gồm lịch, việc cần làm và tin đáng chú ý, gửi lúc 8h hoặc giờ bạn chọn."
  },
  {
    "title": "Đọc Link Giúp Bạn",
    "description": "Gửi một bài báo hoặc tài liệu dài, trợ lý đọc và trả về ý chính để bạn quyết định có cần đọc kỹ không."
  },
  {
    "title": "Hỏi Đáp Ngay Trong Telegram",
    "description": "Cần soạn tin, tra nhanh một thông tin hay nhờ gợi ý, bạn hỏi ngay trên ứng dụng đang dùng hằng ngày."
  }
];

const steps = [
  {
    "title": "Trao đổi nhu cầu",
    "description": "Bạn cho biết công việc, lĩnh vực quan tâm và thói quen trong ngày."
  },
  {
    "title": "Thiết lập trợ lý",
    "description": "Chúng tôi cấu hình trợ lý riêng cho bạn trên Telegram."
  },
  {
    "title": "Dùng thử và chỉnh",
    "description": "Bạn dùng vài ngày, chúng tôi điều chỉnh cho đúng cách bạn làm việc."
  },
  {
    "title": "Vận hành",
    "description": "Trợ lý chạy đều mỗi ngày, bổ sung tính năng khi bạn cần."
  }
];

const faqs = [
  {
    "question": "Trợ lý có đọc tin nhắn riêng tư của tôi không?",
    "answer": "Không. Trợ lý chỉ xử lý những nội dung bạn chủ động gửi cho nó."
  },
  {
    "question": "Tôi cần cài thêm ứng dụng nào không?",
    "answer": "Không. Mọi thứ diễn ra trong Telegram bạn đang dùng."
  },
  {
    "question": "Tôi chọn được chủ đề cho bản tin sáng không?",
    "answer": "Được. Bạn chọn lĩnh vực, nguồn quan tâm và giờ nhận bản tin."
  },
  {
    "question": "Trợ lý có dùng được cho cả đội không?",
    "answer": "Có thể mở rộng cho nhóm quản lý. Hãy liên hệ để được tư vấn cách làm."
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

export default function TelegramAIAssistantPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <section className="bg-dark-bg py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            tag="Trợ lý AI Telegram"
            title="Trợ Lý AI Cá Nhân Trên Telegram"
            description="Một trợ lý luôn có sẵn trong Telegram của bạn: tóm tắt tin, nhắc việc, gửi bản tin buổi sáng và đọc giúp những đường link dài. Dành cho chủ doanh nghiệp bận rộn."
            light
          />
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <CTAButton href="/contact" variant="primary" size="lg">
              Đăng Ký Dùng Thử
            </CTAButton>
            <CTAButton href="/pricing" variant="outline-light" size="lg">
              Xem Bảng Giá
            </CTAButton>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading tag="Tính năng" title="Trợ Lý Giúp Bạn Việc Gì" />
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="p-6 rounded-2xl border border-gray-200 hover:border-primary/30 hover:shadow-lg transition-all duration-300"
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
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <div key={step.title} className="p-6 rounded-2xl bg-white border border-gray-200 text-center">
                <span className="text-primary font-bold text-sm">Bước {i + 1}</span>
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
              <div key={faq.question} className="p-6 rounded-2xl border border-gray-200">
                <h3 className="font-bold text-gray-900 mb-2">{faq.question}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-center text-sm text-gray-500">
            <Link href="/services/ai-assistant" className="text-primary font-medium hover:underline">Xem thêm AI Assistant cho doanh nghiệp</Link>
            {" · "}
            <Link href="/pricing" className="text-primary font-medium hover:underline">Bảng giá dịch vụ</Link>
          </p>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Có thêm một trợ lý mà không cần tuyển thêm người
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Đăng ký dùng thử để cảm nhận trợ lý trên chính Telegram của bạn.
          </p>
          <CTAButton href="/contact" variant="primary" size="lg">
            Đăng Ký Dùng Thử
          </CTAButton>
        </div>
      </section>
    </>
  );
}
