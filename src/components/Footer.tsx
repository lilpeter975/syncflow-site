"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { beVietnam } from "@/components/home/fonts";
import { isEnglishPath, twinPath } from "@/lib/i18n";


const footerLinks = {
  "Dịch Vụ": [
    { label: "E-Commerce", href: "/services/ecommerce" },
    { label: "Social Media", href: "/services/social-media" },
    { label: "Vận Hành", href: "/services/operations" },
    { label: "AI Assistant", href: "/services/ai-assistant" },
    { label: "Chatbot Zalo OA", href: "/services/chatbot-zalo-oa" },
    { label: "Dịch vụ n8n", href: "/services/n8n" },
  ],
  "Công Ty": [
    { label: "Showcases", href: "/showcases" },
    { label: "Bảng Giá", href: "/pricing" },
    { label: "Tích Hợp", href: "/tich-hop" },
    { label: "Máy Tính Tiết Kiệm", href: "/pricing/may-tinh-tiet-kiem" },
    { label: "Blog", href: "/blog" },
    { label: "FAQ", href: "/faq" },
    { label: "Về SyncFlow", href: "/about" },
  ],
  "Liên Hệ": [
    { label: "hello@syncflow.vn", href: "mailto:hello@syncflow.vn" },
    { label: "08 39 888 188", href: "tel:0839888188" },
    { label: "TP. Hồ Chí Minh, Việt Nam", href: "#" },
  ],
};

const footerLinksEn = {
  Services: [
    { label: "All services", href: "/en/services" },
    { label: "n8n services", href: "/en/services/n8n" },
  ],
  Company: [
    { label: "Pricing", href: "/en/pricing" },
    { label: "About SyncFlow", href: "/en/about" },
    { label: "Contact", href: "/en/contact" },
  ],
  Contact: [
    { label: "hello@syncflow.vn", href: "mailto:hello@syncflow.vn" },
    { label: "+84 839 888 188", href: "tel:+84839888188" },
    { label: "Ho Chi Minh City, Vietnam", href: "#" },
  ],
};

export default function Footer() {
  const pathname = usePathname();
  const en = isEnglishPath(pathname);
  const twin = twinPath(pathname);
  const columns = en ? footerLinksEn : footerLinks;
  return (
    <footer lang={en ? "en" : undefined} className={`${beVietnam.className} relative overflow-hidden border-t border-white/[0.08] bg-[#070B16] text-slate-400`}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:gap-10">
          <div className="col-span-2 md:col-span-1">
            <span className="text-xl font-bold block mb-4">
              <span className="text-white">Sync</span><span className="text-primary-light">Flow</span>
            </span>
            <p className="max-w-xs text-sm leading-relaxed">
              {en
                ? "AI automation for business. We help small businesses save time, cut operating costs and grow sustainably."
                : "Tự động hoá doanh nghiệp bằng AI. Giúp doanh nghiệp nhỏ Việt Nam tiết kiệm thời gian, giảm chi phí vận hành và tăng trưởng bền vững."}
            </p>
          </div>

          {Object.entries(columns).map(([title, links]) => (
            <div key={title}>
              <h3 className="mb-4 text-sm font-semibold text-white">{title}</h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm">&copy; 2026 SyncFlow. All rights reserved.</p>
          <div className="flex gap-6 text-sm">
            {!en && (
              <>
                <Link href="/faq" className="hover:text-white transition-colors">
                  Chính Sách Bảo Mật
                </Link>
                <Link href="/faq" className="hover:text-white transition-colors">
                  Điều Khoản Sử Dụng
                </Link>
              </>
            )}
            {twin && (
              <Link href={twin} lang={en ? "vi" : "en"} hrefLang={en ? "vi" : "en"} className="hover:text-white transition-colors">
                {en ? "Vietnamese" : "English"}
              </Link>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
