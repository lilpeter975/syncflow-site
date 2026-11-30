export type ServiceItem = {
  href: string;
  /** Detail pages other than n8n exist in Vietnamese only. */
  vietnameseOnly: boolean;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  iconPath: string;
};

const BOLT = "M13 10V3L4 14h7v7l9-11h-7z";

export const services: ServiceItem[] = [
  {
    href: "/services/ecommerce",
    vietnameseOnly: true,
    title: "E-Commerce Automation",
    subtitle: "Online store automation",
    description:
      "Order management, revenue reports, SEO blog and keyword tracking, all running automatically. Your store keeps selling 24/7 without anyone sitting at a computer.",
    features: [
      "Automatic order processing and tracking",
      "Daily, weekly and monthly revenue reports",
      "Automated SEO blog writing and publishing",
      "Tracking of 500+ Google keywords",
      "Multichannel inventory sync",
      "Alerts when hot items run low",
    ],
    iconPath:
      "M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z",
  },
  {
    href: "/services/social-media",
    vietnameseOnly: true,
    title: "Social Media Automation",
    subtitle: "Multichannel auto-posting",
    description:
      "One post, published automatically to Facebook, Instagram, X and Telegram. AI writes the caption, picks hashtags and schedules the post for peak hours.",
    features: [
      "Auto-post to Facebook, Instagram, X and Telegram",
      "AI-written captions and hashtags",
      "Smart post scheduling",
      "Performance reports for each channel",
      "Automatic headline A/B tests",
      "Repurpose content into multiple formats",
    ],
    iconPath:
      "M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z",
  },
  {
    href: "/services/operations",
    vietnameseOnly: true,
    title: "Operations Automation",
    subtitle: "Internal operations automation",
    description:
      "Automatic meeting notes, Jira task management and daily progress reports. Your team works more efficiently without micromanagement.",
    features: [
      "Automatic meeting notes and summaries",
      "Jira tasks created and updated automatically",
      "Daily stand-up progress reports",
      "Deadline tracking and reminders",
      "KPIs pulled together from multiple sources",
      "Automated approval workflows",
    ],
    iconPath:
      "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z",
  },
  {
    href: "/services/ai-assistant",
    vietnameseOnly: true,
    title: "AI Assistant 24/7",
    subtitle: "AI assistant on Telegram and chat",
    description:
      "Smart chatbots answer customers 24/7 on Telegram, Facebook Messenger and your website. They understand context, remember history and handle complex requests.",
    features: [
      "Telegram and Messenger chatbots, 24/7",
      "Automatic answers to customer questions",
      "Smart product recommendations",
      "Hand-off to a human when needed",
      "Learns from conversation history",
      "Multilingual (Vietnamese, English, Chinese)",
    ],
    iconPath:
      "M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
  },
  {
    href: "/en/services/n8n",
    vietnameseOnly: false,
    title: "n8n Services",
    subtitle: "Hire us for a full n8n setup",
    description:
      "We build and maintain n8n workflows for your business, connecting Telegram, Google Sheets, Zalo and Haravan. You don't have to learn the tool yourself.",
    features: [
      "n8n set up on your own server",
      "Telegram, Google Sheets, Zalo and Haravan connected",
      "Maintenance and fixes when a workflow breaks",
      "Operating documentation handed over",
    ],
    iconPath: BOLT,
  },
  {
    href: "/services/chatbot-zalo-oa",
    vietnameseOnly: true,
    title: "Zalo OA Chatbot",
    subtitle: "Answer customers on Zalo 24/7",
    description:
      "A bot that answers common questions, looks up orders, recommends products from your catalog and hands over to a real person when needed. Pricing is public.",
    features: [
      "Automatic FAQ answers",
      "Order lookup",
      "Product advice from your catalog",
      "Hand-off to staff on hard questions",
    ],
    iconPath: BOLT,
  },
  {
    href: "/services/bao-cao-ban-hang-telegram",
    vietnameseOnly: true,
    title: "Sales Reports on Telegram",
    subtitle: "Morning numbers, no admin panel needed",
    description:
      "Revenue, orders and low-stock items from Haravan and Shopee, sent straight to Telegram every morning.",
    features: [
      "Yesterday's revenue and order count",
      "Low-stock alerts",
      "Comparison with previous days",
      "Delivered to your team's group",
    ],
    iconPath: BOLT,
  },
  {
    href: "/services/tro-ly-ai-telegram",
    vietnameseOnly: true,
    title: "Personal AI Assistant on Telegram",
    subtitle: "An AI secretary for business owners",
    description:
      "News summaries, reminders, a morning briefing and link reading, all in a single Telegram chat.",
    features: [
      "Morning briefing",
      "Reminders and appointments",
      "Summaries of links and documents",
      "Ask questions any time",
    ],
    iconPath: BOLT,
  },
];
