export type Tier = {
  name: string;
  /** Display strings are USD equivalents of the VND prices on the Vietnamese page (25,829 VND/USD). */
  setupPrice: string | null;
  monthlyPrice: string | null;
  /** Numeric USD ranges for JSON-LD offers. */
  setupRange?: [number, number];
  monthlyRange?: [number, number];
  description: string;
  popular?: boolean;
  features: string[];
  notIncluded?: string[];
  note?: string;
};

export const tiers: Tier[] = [
  {
    name: "Starter",
    setupPrice: "$190–$390",
    monthlyPrice: "$120–$190",
    setupRange: [190, 390],
    monthlyRange: [120, 190],
    description: "For small shops with 1–3 people running operations. Start by automating the most basic tasks.",
    features: [
      "1–2 automated workflows",
      "Weekly revenue report via Telegram",
      "Auto-posting to 1 social media channel",
      "Basic FAQ chatbot (50 questions)",
      "Email support during business hours",
      "Monthly maintenance and updates",
      "1 training session",
    ],
    notIncluded: ["Custom dashboard", "ERP/CRM integration", "Multilingual AI assistant", "Dedicated account manager"],
    note: "Third-party API costs not included",
  },
  {
    name: "Growth",
    setupPrice: "$580–$970",
    monthlyPrice: "$190–$390",
    setupRange: [580, 970],
    monthlyRange: [190, 390],
    description: "For growing businesses with 3–10 people. Multichannel, multi-workflow automation.",
    popular: true,
    features: [
      "5–8 automated workflows",
      "Real-time reporting dashboard",
      "Multichannel auto-posting (FB, IG, X, TG)",
      "24/7 AI assistant on Telegram",
      "Weekly automated SEO blog",
      "Meeting notes + Jira integration",
      "Tracking of 500+ SEO keywords",
      "Priority support via Telegram",
      "3 team training sessions",
      "Monthly review and optimization",
    ],
    notIncluded: ["ERP/CRM integration", "Dedicated account manager"],
    note: "Third-party API costs not included",
  },
  {
    name: "Enterprise",
    setupPrice: null,
    monthlyPrice: null,
    description: "For SMEs with 10–50 employees. A complete solution, fully customized to your needs.",
    features: [
      "Unlimited automated workflows",
      "Custom dashboard + KPI tracking",
      "Multilingual AI assistant (Vietnamese, English, Chinese)",
      "ERP, CRM and accounting software integration",
      "Dedicated account manager",
      "99.9% uptime SLA",
      "Unlimited team training",
      "Quarterly automation strategy consulting",
      "Custom workflows on request",
      "Priority for new feature development",
      "Advanced data security and backup",
      "24/7 support hotline",
    ],
  },
];

export const faqs = [
  {
    q: "What is the setup fee?",
    a: "The setup fee is a one-time cost to install, configure and integrate the initial automation system for your business. It covers process analysis, workflow design, installation and training.",
  },
  {
    q: "What does the monthly maintenance fee include?",
    a: "It includes system maintenance, workflow updates, bug fixes, technical support and performance tuning. Third-party API costs (if any) are not included.",
  },
  {
    q: "What are third-party API costs?",
    a: "Some features use outside services such as AI (OpenAI, Anthropic), SMS or email marketing. These costs depend on your actual usage, typically $0–$75 per month on the Starter plan.",
  },
  {
    q: "Can I upgrade or downgrade my plan?",
    a: "Yes. You can change plans at any time. Fees are prorated for the remaining time in the month.",
  },
  {
    q: "How long does setup take?",
    a: "Starter: 1 week. Growth: 1–2 weeks. Enterprise: 2–4 weeks depending on complexity.",
  },
  {
    q: "Is there a refund policy?",
    a: "Yes. You get a 100% refund of the maintenance fee within the first 30 days if you're not satisfied with the service.",
  },
];
