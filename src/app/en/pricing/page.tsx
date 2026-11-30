import SectionHeading from "@/components/SectionHeading";
import CTAButton from "@/components/CTAButton";
import { JsonLd, graph } from "@/lib/jsonld";
import { breadcrumbLdEn, serviceLdEn } from "@/lib/jsonld-en";
import { enMetadata } from "@/lib/i18n";
import { faqs, tiers } from "./data";

export const metadata = enMetadata(
  "/pricing",
  "Affordable AI Automation Pricing: Setup + Monthly Plans (USD)",
  "Affordable AI automation pricing from a Vietnam-based agency: Starter, Growth and Enterprise plans with a one-time setup fee plus a monthly maintenance fee, in USD.",
);

const tierServices = tiers.map((tier) => {
  const service = serviceLdEn("/en/pricing", `SyncFlow ${tier.name}`, tier.description);
  if (!tier.setupRange || !tier.monthlyRange) return service;
  const offer = (name: string, [minPrice, maxPrice]: [number, number], extra = {}) => ({
    "@type": "Offer",
    name,
    priceCurrency: "USD",
    priceSpecification: { "@type": "PriceSpecification", priceCurrency: "USD", minPrice, maxPrice, ...extra },
  });
  return {
    ...service,
    offers: [
      offer("Setup fee (one-time)", tier.setupRange),
      offer("Monthly maintenance", tier.monthlyRange, { unitText: "MONTH" }),
    ],
  };
});

const check = (
  <svg className="w-5 h-5 text-green-500 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
  </svg>
);

const cross = (
  <svg className="w-5 h-5 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
  </svg>
);

export default function EnglishPricingPage() {
  return (
    <>
      <JsonLd data={graph(breadcrumbLdEn([["Pricing", "/en/pricing"]]), ...tierServices)} />
      <section className="bg-dark-bg py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            tag="Pricing"
            title="One-Time Setup + Monthly Maintenance"
            description="The setup fee covers the initial installation. The monthly fee covers ongoing maintenance, support and updates. All prices are shown in US dollars (USD)."
            light
          />
        </div>
      </section>

      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {tiers.map((tier) => (
              <div
                key={tier.name}
                className={`relative p-8 rounded-2xl border ${
                  tier.popular ? "border-primary shadow-xl shadow-primary/10 ring-2 ring-primary" : "border-gray-200"
                }`}
              >
                {tier.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-white text-xs font-bold px-4 py-1 rounded-full">
                    Most popular
                  </span>
                )}
                <h3 className="text-2xl font-bold text-gray-900">{tier.name}</h3>
                <p className="text-sm text-gray-500 mt-2">{tier.description}</p>

                {tier.setupPrice ? (
                  <div className="mt-6 mb-2">
                    <p className="text-xs text-gray-400 uppercase font-semibold mb-1">Setup fee (one-time)</p>
                    <span className="text-4xl font-bold text-gray-900">{tier.setupPrice}</span>
                  </div>
                ) : (
                  <div className="mt-6 mb-2">
                    <p className="text-xs text-gray-400 uppercase font-semibold mb-1">Setup + maintenance</p>
                    <span className="text-3xl font-bold text-gray-900">Custom quote</span>
                  </div>
                )}

                {tier.monthlyPrice && (
                  <div className="mb-6">
                    <p className="text-xs text-gray-400 uppercase font-semibold mb-1 mt-4">Monthly maintenance</p>
                    <span className="text-2xl font-bold text-primary">{tier.monthlyPrice}</span>
                    <span className="text-gray-500 ml-1 text-sm">/month</span>
                  </div>
                )}

                {tier.note && <p className="text-xs text-gray-400 italic mb-4">* {tier.note}</p>}

                <CTAButton href="/en/contact" variant={tier.popular ? "primary" : "outline"} size="md">
                  {tier.setupPrice ? "Get Started" : "Contact Us for a Quote"}
                </CTAButton>

                <div className="mt-8 pt-8 border-t border-gray-200">
                  <h4 className="font-semibold text-gray-900 mb-4">Includes:</h4>
                  <ul className="space-y-3">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-sm text-gray-600">
                        {check}
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {tier.notIncluded && (
                    <>
                      <h4 className="font-semibold text-gray-400 mb-4 mt-6">Not included:</h4>
                      <ul className="space-y-3">
                        {tier.notIncluded.map((feature) => (
                          <li key={feature} className="flex items-start gap-3 text-sm text-gray-400">
                            {cross}
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-10 text-center text-sm text-gray-500">
            All prices are shown in US dollars (USD), converted from our Vietnamese dong (VND) price list at about 25,829 VND per USD and rounded.
          </p>
        </div>
      </section>

      <section className="py-20 sm:py-28 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading tag="FAQ" title="Frequently Asked Questions About Pricing" />
          <div className="mt-12 space-y-6">
            {faqs.map((faq) => (
              <div key={faq.q} className="p-6 rounded-xl bg-white border border-gray-200">
                <h3 className="font-bold text-gray-900 mb-2">{faq.q}</h3>
                <p className="text-gray-600 text-sm">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Not sure which plan fits?</h2>
          <p className="text-lg text-gray-600 mb-8">
            Get in touch. A free 30-minute consultation, and we&apos;ll help you pick the best plan.
          </p>
          <CTAButton href="/en/contact" variant="primary" size="lg">
            Book a Consultation
          </CTAButton>
        </div>
      </section>
    </>
  );
}
