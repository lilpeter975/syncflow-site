import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://syncflow.vn";

  const pages = [
    "",
    "/services",
    "/services/ecommerce",
    "/services/social-media",
    "/services/operations",
    "/services/ai-assistant",
    "/pricing",
    "/showcases",
    "/showcases/shopx",
    "/showcases/mediahub",
    "/showcases/gamestudio",
    "/blog",
    "/blog/ai-tu-dong-hoa-cho-doanh-nghiep-nho",
    "/blog/chatbot-ai-cho-shop-online",
    "/blog/n8n-la-gi",
    "/blog/chi-phi-thue-tu-dong-hoa-ai",
    "/blog/tro-ly-ai-tren-telegram",
    "/blog/bao-cao-ban-hang-tu-dong",
    "/blog/tu-dong-hoa-van-phong",
    "/contact",
    "/faq",
    "/about",
    "/services/n8n",
    "/services/chatbot-zalo-oa",
    "/services/bao-cao-ban-hang-telegram",
    "/services/tro-ly-ai-telegram",
    "/pricing/may-tinh-tiet-kiem",
    "/tich-hop",
    "/tich-hop/zalo",
    "/tich-hop/telegram",
    "/tich-hop/haravan",
    "/tich-hop/shopee",
    "/tich-hop/jira",
    "/showcases/tro-ly-ai-telegram",
    "/showcases/bao-cao-9h-cong-ty-game",
    "/showcases/ban-tin-tai-chinh-8h",
    "/showcases/linkedin-tu-dang-tu-sheet",
    "/showcases/tu-quay-clip-quang-cao-game",
    "/showcases/nghien-cuu-thi-truong-tu-dong",
    "/showcases/zalo-hen-gio-cho-shop",
    "/en",
    "/en/services",
    "/en/services/n8n",
    "/en/pricing",
    "/en/about",
    "/en/contact",
  ];

  return pages.map((page) => ({
    url: `${baseUrl}${page}/`,
    lastModified: new Date(),
    changeFrequency: page === "" ? "weekly" : "monthly",
    priority: page === "" ? 1 : page.split("/").length <= 2 ? 0.8 : 0.6,
  }));
}
