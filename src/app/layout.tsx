import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "SyncFlow — Tự Động Hoá Doanh Nghiệp Bằng AI",
    template: "%s | SyncFlow",
  },
  description:
    "SyncFlow giúp doanh nghiệp nhỏ Việt Nam tự động hoá quy trình bằng AI. Chatbot Zalo, báo cáo bán hàng qua Telegram, n8n, setup trong 1–2 tuần.",
  metadataBase: new URL("https://syncflow.vn"),
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: "https://syncflow.vn",
    siteName: "SyncFlow",
    title: "SyncFlow — Tự Động Hoá Doanh Nghiệp Bằng AI",
    description:
      "Giúp doanh nghiệp nhỏ Việt Nam tự động hoá quy trình bằng AI. Chatbot Zalo, báo cáo Telegram, n8n.",
  },
  alternates: { canonical: "./" },
  robots: {
    index: true,
    follow: true,
  },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://syncflow.vn/#org",
      name: "SyncFlow",
      url: "https://syncflow.vn",
      logo: "https://syncflow.vn/icon-512.png",
      email: "hello@syncflow.vn",
      telephone: "+84839888188",
      address: {
        "@type": "PostalAddress",
        addressLocality: "TP. Hồ Chí Minh",
        addressCountry: "VN",
      },
      description:
        "Dịch vụ tự động hoá doanh nghiệp bằng AI cho doanh nghiệp nhỏ Việt Nam.",
      founder: { "@id": "https://syncflow.vn/#pete" },
    },
    {
      "@type": "Person",
      "@id": "https://syncflow.vn/#pete",
      name: "Pete Nguyễn",
      jobTitle: "Owner",
      url: "https://syncflow.vn/about/",
      worksFor: { "@id": "https://syncflow.vn/#org" },
    },
    {
      "@type": "WebSite",
      "@id": "https://syncflow.vn/#website",
      url: "https://syncflow.vn",
      name: "SyncFlow",
      inLanguage: "vi",
      publisher: { "@id": "https://syncflow.vn/#org" },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <head>
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-FK36JV89EV" />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-FK36JV89EV');`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-white text-gray-900">
        <Header />
        <main className="flex-1 pt-16">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
