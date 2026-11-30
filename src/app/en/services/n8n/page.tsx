import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import CTAButton from "@/components/CTAButton";
import ServiceHero from "@/app/services/_components/ServiceHero";
import FlowDiagram from "@/components/mockups/FlowDiagram";
import { JsonLd, graph } from "@/lib/jsonld";
import { breadcrumbLdEn, serviceLdEn } from "@/lib/jsonld-en";
import { enMetadata } from "@/lib/i18n";
import { faqs, features, steps } from "./data";

const TITLE = "Hire an n8n Expert: Done-for-You n8n Setup, Integrations & Maintenance";
const DESCRIPTION =
  "Hire an n8n expert in Vietnam. We set up n8n, connect Telegram, Google Sheets, Zalo and Haravan, and maintain your workflows, delivered remotely at an affordable price.";

export const metadata = enMetadata("/services/n8n", TITLE, DESCRIPTION, true);

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  inLanguage: "en",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};

const flowCopy = {
  order: "New order",
  workflow: "Workflow",
  notify: "Notify the team",
  sheet: "Add a new row",
  sheetName: "Google Sheets",
  aria: "Diagram: Haravan through n8n to Telegram and Google Sheets",
  caption: "Illustrative data",
};

export default function EnglishN8nPage() {
  return (
    <>
      <JsonLd
        data={graph(
          breadcrumbLdEn([
            ["Services", "/en/services"],
            ["n8n Services", "/en/services/n8n"],
          ]),
          serviceLdEn("/en/services/n8n", "n8n setup, integration and maintenance", DESCRIPTION),
        )}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <ServiceHero
        tag="n8n services"
        title="Hire an n8n Expert: Setup, Integrations, Maintenance"
        description="Want to automate with n8n but don't have the time to build and look after the system? SyncFlow offers done-for-you n8n setup, connects the tools you already use and maintains it so your workflows run every day. We work remotely with clients."
        primary={{ href: "/en/contact", label: "Get a Free Consultation" }}
        secondary={{ href: "/en/pricing", label: "See Pricing" }}
        mockup={<FlowDiagram copy={flowCopy} />}
      />

      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading tag="Features" title="What You Get When You Hire Us to Set Up n8n" />
          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="p-7 rounded-2xl border border-gray-200 bg-white shadow-sm hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300"
              >
                <h3 className="text-lg font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading tag="Process" title="How We Deliver" />
          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <div key={step.title} className="p-7 rounded-2xl bg-white border border-gray-200 shadow-sm text-center">
                <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-primary font-bold text-xs">
                  Step {i + 1}
                </span>
                <h3 className="font-bold text-gray-900 text-lg mt-1 mb-2">{step.title}</h3>
                <p className="text-gray-500 text-sm">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading tag="FAQ" title="Quick Answers Before You Decide" />
          <div className="mt-12 space-y-6">
            {faqs.map((faq) => (
              <div key={faq.question} className="p-6 rounded-2xl border border-gray-200 bg-gray-50/70 hover:border-primary/30 transition-colors">
                <h3 className="font-bold text-gray-900 mb-2">{faq.question}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-center text-sm text-gray-500">
            <Link href="/en/services" className="text-primary font-medium hover:underline">All services</Link>
            {" · "}
            <Link href="/en/pricing" className="text-primary font-medium hover:underline">Pricing</Link>
          </p>
        </div>
      </section>

      <section className="py-20 sm:py-24 bg-dark-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Hand the repetitive work to n8n, so your team can focus on customers
          </h2>
          <p className="text-lg text-gray-400 mb-8">
            Tell us what you do by hand every day, and we&apos;ll suggest the right workflow.
          </p>
          <CTAButton href="/en/contact" variant="primary" size="lg">
            Get a Free Consultation
          </CTAButton>
        </div>
      </section>
    </>
  );
}
