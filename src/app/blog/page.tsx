import type { Metadata } from "next";
import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import { JsonLd, graph, breadcrumbLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Blog — Kiến Thức AI Automation",
  description:
    "Bài viết về AI automation, tự động hoá doanh nghiệp, SEO, social media marketing cho doanh nghiệp nhỏ Việt Nam.",
};

const posts = [
  {
    slug: "n8n-la-gi",
    title: "n8n Là Gì? AI Agent n8n, Thuê Hay Tự Làm Và 15 Quy Trình Mẫu",
    excerpt:
      "n8n nối Zalo, Telegram, Haravan và AI thành quy trình tự chạy. AI agent n8n là gì, nên thuê hay tự làm, và 15 quy trình doanh nghiệp Việt hay dùng.",
    date: "2026-11-30",
    readTime: "9 phút đọc",
    category: "Công Cụ",
  },
  {
    slug: "chi-phi-thue-tu-dong-hoa-ai",
    title: "Chi Phí Thuê Tự Động Hoá AI Và Chatbot Zalo: Giá Thực Tế 2026",
    excerpt:
      "Chatbot Zalo OA từ 6 triệu setup, từ 1,5 triệu/tháng. Bảng giá theo gói, khoản phí hay bị bỏ sót và 8 câu hỏi nên hỏi trước khi thuê.",
    date: "2026-11-30",
    readTime: "8 phút đọc",
    category: "Bảng Giá",
  },
  {
    slug: "tro-ly-ai-tren-telegram",
    title: "Trợ Lý AI Trên Telegram Cho Chủ Doanh Nghiệp Và Shop Haravan",
    excerpt:
      "Bản tin sáng, nhắc việc, tóm tắt link ngay trong Telegram cho chủ doanh nghiệp, cùng chatbot Zalo trả lời khách cho shop Haravan.",
    date: "2026-11-30",
    readTime: "8 phút đọc",
    category: "Trợ Lý AI",
  },
  {
    slug: "bao-cao-ban-hang-tu-dong",
    title: "Báo Cáo Bán Hàng Tự Động Qua Telegram Cho Shop Haravan, Shopee",
    excerpt:
      "Mỗi sáng nhận doanh thu, số đơn, đơn huỷ và hàng sắp hết từ Haravan và Shopee trong Telegram, không cần mở từng trang admin.",
    date: "2026-11-30",
    readTime: "8 phút đọc",
    category: "Báo Cáo",
  },
  {
    slug: "tu-dong-hoa-van-phong",
    title: "Tự Động Hoá Văn Phòng: Báo Cáo Jira, Ghi Chú Họp, Đăng Bài FB",
    excerpt:
      "Báo cáo tiến độ Jira mỗi sáng, ghi chú họp có người phụ trách và hạn chót, đăng bài Facebook theo lịch. Làm được gì và đổi được gì cho đội.",
    date: "2026-11-30",
    readTime: "8 phút đọc",
    category: "Vận Hành",
  },
  {
    slug: "ai-tu-dong-hoa-cho-doanh-nghiep-nho",
    title: "AI Tự Động Hoá Cho Doanh Nghiệp Nhỏ Việt Nam — Hướng Dẫn Từ A-Z 2026",
    excerpt:
      "Hướng dẫn đầy đủ về cách áp dụng AI tự động hoá cho doanh nghiệp nhỏ tại Việt Nam. Từ khái niệm cơ bản đến triển khai thực tế, với ví dụ cụ thể và chi phí tham khảo.",
    date: "2026-06-01",
    readTime: "12 phút đọc",
    category: "Hướng Dẫn",
  },
  {
    slug: "chatbot-ai-cho-shop-online",
    title: "Chatbot AI Cho Shop Online — Tại Sao Khách Hàng Đi Mất Khi Bạn Không Trả Lời?",
    excerpt:
      "85% khách hàng không quay lại nếu tin nhắn không được trả lời trong 5 phút. Tìm hiểu cách chatbot AI giúp shop online giữ chân khách, tăng doanh thu 20%.",
    date: "2026-06-08",
    readTime: "8 phút đọc",
    category: "Chatbot AI",
  },
];

export default function BlogPage() {
  return (
    <>
      <JsonLd data={graph(breadcrumbLd([["Blog", "/blog"]]))} />
      <section className="bg-dark-bg py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            tag="Blog"
            title="Kiến Thức AI Automation"
            description="Chia sẻ kiến thức, kinh nghiệm và hướng dẫn thực tế về AI automation cho doanh nghiệp nhỏ Việt Nam."
            light
          />
        </div>
      </section>

      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {posts.map((post, index) => (
              <Link
                key={index}
                href={`/blog/${post.slug}`}
                className="group block p-8 rounded-2xl border border-gray-200 hover:border-primary/30 hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
                    {post.category}
                  </span>
                  <span className="text-xs text-gray-400">{post.date}</span>
                  <span className="text-xs text-gray-400">{post.readTime}</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors">
                  {post.title}
                </h2>
                <p className="text-gray-600 leading-relaxed">
                  {post.excerpt}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
