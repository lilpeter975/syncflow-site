import Link from "next/link";
import CTAButton from "@/components/CTAButton";
import { breadcrumbLd } from "@/lib/jsonld";

export interface Faq {
  question: string;
  answer: string;
}

interface PostShellProps {
  slug: string;
  category: string;
  date: string;
  readTime: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  faqs: Faq[];
  ctaTitle: string;
  ctaText: string;
  children: React.ReactNode;
}

const SITE = "https://syncflow.vn";

export function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="text-2xl font-bold text-gray-900 mt-12 mb-4">{children}</h2>;
}

export function H3({ children }: { children: React.ReactNode }) {
  return <h3 className="text-xl font-bold text-gray-900 mt-8 mb-3">{children}</h3>;
}

export function P({ children }: { children: React.ReactNode }) {
  return <p className="text-gray-600 leading-relaxed">{children}</p>;
}

export function UL({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="space-y-3 text-gray-600 my-6">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

export function Callout({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-primary/5 border border-primary/20 rounded-xl p-6 my-8">
      <h3 className="font-bold text-gray-900 mb-3">{title}</h3>
      <div className="text-gray-600 space-y-3">{children}</div>
    </div>
  );
}

export function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto my-8">
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="bg-gray-50">
            {head.map((h) => (
              <th key={h} className="text-left p-4 font-semibold text-gray-900 border border-gray-200">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className={i % 2 ? "bg-gray-50" : ""}>
              {row.map((cell, j) => (
                <td
                  key={j}
                  className={`p-4 border border-gray-200 ${j === 0 ? "font-semibold text-gray-900" : "text-gray-700"}`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function PostShell({
  slug,
  category,
  date,
  readTime,
  title,
  description,
  image,
  imageAlt,
  faqs,
  ctaTitle,
  ctaText,
  children,
}: PostShellProps) {
  const url = `${SITE}/blog/${slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: title,
        description,
        image,
        datePublished: date,
        dateModified: date,
        inLanguage: "vi-VN",
        mainEntityOfPage: url,
        author: { "@id": `${SITE}/#pete` },
        publisher: { "@id": `${SITE}/#org` },
      },
      breadcrumbLd([
        ["Blog", "/blog"],
        [title, `/blog/${slug}`],
      ]),
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="bg-dark-bg py-20 sm:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center gap-3 justify-center mb-6">
            <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
              {category}
            </span>
            <span className="text-xs text-gray-400">{date}</span>
            <span className="text-xs text-gray-400">{readTime}</span>
            <Link href="/about" className="text-xs text-gray-400 hover:text-white">
              Pete Nguyễn
            </Link>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
            {title}
          </h1>
        </div>
      </section>

      <div className="bg-white pt-8">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <img src={image} alt={imageAlt} className="w-full rounded-2xl shadow-lg" loading="lazy" />
        </div>
      </div>

      <article className="py-16 sm:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-lg prose-gray max-w-none">
          {children}

          <H2>Câu Hỏi Thường Gặp</H2>
          <div className="space-y-6">
            {faqs.map((f) => (
              <div key={f.question}>
                <h3 className="font-bold text-gray-900 mb-2">{f.question}</h3>
                <p className="text-gray-600 leading-relaxed">{f.answer}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 p-8 rounded-2xl bg-gray-50 border border-gray-200 text-center">
            <h3 className="text-xl font-bold text-gray-900 mb-3">{ctaTitle}</h3>
            <p className="text-gray-600 mb-6">{ctaText}</p>
            <CTAButton href="/contact" variant="primary">
              Đặt Lịch Tư Vấn Miễn Phí
            </CTAButton>
          </div>

          <div className="mt-8 pt-8 border-t border-gray-200">
            <Link href="/blog" className="text-primary font-semibold hover:underline">
              &larr; Quay lại Blog
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
