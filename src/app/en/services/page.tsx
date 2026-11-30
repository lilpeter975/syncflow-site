import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import CTAButton from "@/components/CTAButton";
import { JsonLd, graph } from "@/lib/jsonld";
import { breadcrumbLdEn } from "@/lib/jsonld-en";
import { enMetadata } from "@/lib/i18n";
import { services } from "./data";

export const metadata = enMetadata(
  "/services",
  "AI Automation Services: n8n, Chatbots, Reports, Assistants",
  "Outsource AI automation to a Vietnam-based agency: e-commerce, social media, operations and AI assistants, plus n8n setup, Telegram reports and Zalo chatbots.",
);

export default function EnglishServicesPage() {
  return (
    <>
      <JsonLd data={graph(breadcrumbLdEn([["Services", "/en/services"]]))} />
      <section className="relative overflow-hidden bg-dark-bg py-20 sm:py-28">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(37,99,235,0.25),transparent_60%),radial-gradient(ellipse_at_bottom_right,rgba(249,115,22,0.10),transparent_50%)]"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            tag="Services"
            title="End-to-End AI Automation Solutions"
            description="Four groups of solutions for small businesses, from selling online to internal operations. SyncFlow is an AI automation agency in Vietnam that takes the repetitive work off your team."
            light
          />
        </div>
      </section>

      <section className="py-20 sm:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <article
              key={service.href}
              className="group flex flex-col rounded-3xl border border-gray-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-primary-light text-white flex items-center justify-center shadow-lg shadow-primary/25">
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={service.iconPath} />
                  </svg>
                </div>
                <span className="text-4xl font-bold text-gray-200" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <span className="mt-6 text-primary font-semibold text-sm uppercase tracking-wide">
                {service.subtitle}
              </span>
              <h2 className="text-2xl font-bold text-gray-900 mt-2 mb-3">{service.title}</h2>
              <p className="text-gray-600 leading-relaxed mb-6">{service.description}</p>
              <ul className="space-y-2.5 mb-8 border-t border-gray-100 pt-6">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-gray-600">
                    <svg className="w-5 h-5 text-green-500 shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
              <div className="mt-auto">
                <CTAButton href={service.href}>
                  {service.vietnameseOnly ? "Learn more (page in Vietnamese)" : "Learn more"}
                </CTAButton>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="relative bg-dark-bg overflow-hidden py-20">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.15),transparent_60%)]" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Not sure where to start?</h2>
          <p className="mt-4 text-lg text-gray-400">
            Book a free consultation. We&apos;ll analyze your process and suggest the best-fit solution.
          </p>
          <div className="mt-8">
            <CTAButton href="/en/contact" variant="primary" size="lg">
              Book a Free Consultation
            </CTAButton>
          </div>
          <p className="mt-6 text-sm text-gray-500">
            <Link href="/en/pricing" className="text-primary-light hover:underline">See pricing</Link>
          </p>
        </div>
      </section>
    </>
  );
}
