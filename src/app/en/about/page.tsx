import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import CTAButton from "@/components/CTAButton";
import { JsonLd, graph } from "@/lib/jsonld";
import { breadcrumbLdEn } from "@/lib/jsonld-en";
import { enMetadata } from "@/lib/i18n";

export const metadata = enMetadata(
  "/about",
  "About SyncFlow: Pete Nguyễn and AI Automation Services",
  "SyncFlow is owned and run by Pete Nguyễn in Ho Chi Minh City: AI automation setup for small businesses in Vietnam, from sales reports to Zalo chatbots, delivered remotely.",
  true,
);

const whatWeDo = [
  { title: "Automated sales reports", text: "Revenue, order counts and low-stock items from Haravan and Shopee, sent to Telegram every morning." },
  { title: "Zalo OA chatbot", text: "Answers common questions, looks up orders and hands over to a real person when needed." },
  { title: "Posting and content", text: "Multichannel scheduled posting, AI-written drafts, and a person approves before anything is published." },
  { title: "AI assistant for business owners", text: "A morning briefing, reminders and link summaries right inside Telegram." },
];

const principles = [
  "We work on the tools clients already use (Telegram, Google Sheets, Zalo, Haravan, Shopee), without asking you to switch software.",
  "Important actions such as publishing posts or messaging customers always get a person's approval before the machine runs.",
  "Clear pricing from the start: a one-time setup fee plus a monthly maintenance fee, shown on the Pricing page.",
  "We hand over guides so your team can run the system itself, without depending on us.",
];

export default function EnglishAboutPage() {
  return (
    <>
      <JsonLd
        data={graph(
          {
            "@type": "AboutPage",
            url: "https://syncflow.vn/en/about/",
            name: "About SyncFlow",
            inLanguage: "en",
            about: { "@id": "https://syncflow.vn/#org" },
            mainEntity: { "@id": "https://syncflow.vn/#pete" },
          },
          breadcrumbLdEn([["About SyncFlow", "/en/about"]]),
        )}
      />
      <section className="bg-dark-bg py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            tag="About SyncFlow"
            title="AI Automation for Small Businesses in Vietnam"
            description="SyncFlow helps online shops and small businesses cut the repetitive work they do every day with AI, on the tools they already use."
            light
          />
        </div>
      </section>

      <section className="py-20 sm:py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Who is behind SyncFlow</h2>
          <div id="pete" className="flex items-center gap-4 p-6 rounded-2xl border border-gray-200 bg-gray-50 mb-6">
            <div className="w-14 h-14 shrink-0 rounded-full bg-primary/10 text-primary font-bold text-xl flex items-center justify-center">
              PN
            </div>
            <div>
              <p className="text-lg font-bold text-gray-900">Pete Nguyễn</p>
              <p className="text-sm text-gray-500">Owner, SyncFlow · Ho Chi Minh City</p>
            </div>
          </div>
          <p className="text-gray-600 leading-relaxed">
            SyncFlow is owned and run directly by Pete Nguyễn. The workflows in our{" "}
            <Link href="/showcases" hrefLang="vi" className="text-primary hover:underline">Showcases (in Vietnamese)</Link>{" "}
            are systems we built and that are running for real: a 9 AM report for a game company, an 8 AM
            finance bulletin, scheduled Zalo posts for a shop, and automatic LinkedIn posting from a Google
            Sheet. Pete Nguyễn is responsible for the content of every article on the{" "}
            <Link href="/blog" hrefLang="vi" className="text-primary hover:underline">Blog (in Vietnamese)</Link>.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-14 mb-6">What SyncFlow does</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {whatWeDo.map((x) => (
              <Link key={x.title} href="/en/services" className="block p-5 rounded-xl border border-gray-200 hover:border-primary/40 transition-colors">
                <p className="font-semibold text-gray-900 mb-1">{x.title}</p>
                <p className="text-sm text-gray-600">{x.text}</p>
              </Link>
            ))}
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mt-14 mb-4">How we work</h2>
          <ul className="space-y-3 text-gray-600 list-disc pl-5">
            {principles.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
          <p className="mt-4 text-gray-600">
            Our service is delivered remotely, so you can work with us from anywhere.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-14 mb-4">Contact</h2>
          <p className="text-gray-600 leading-relaxed mb-8">
            Email <a href="mailto:hello@syncflow.vn" className="text-primary hover:underline">hello@syncflow.vn</a>
            {" "}· Phone <a href="tel:+84839888188" className="text-primary hover:underline">+84 839 888 188</a> (Vietnam)
            {" "}· Ho Chi Minh City, Vietnam.
          </p>
          <CTAButton href="/en/contact">Book a Free Demo</CTAButton>
        </div>
      </section>
    </>
  );
}
