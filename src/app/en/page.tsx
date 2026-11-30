import HomeEn from "@/components/home-en/HomeEn";
import { enMetadata } from "@/lib/i18n";

export const metadata = enMetadata(
  "",
  "SyncFlow: AI Automation Agency in Vietnam | n8n, Chatbots, Reports",
  "Outsource AI automation to SyncFlow, an affordable AI automation agency in Vietnam. n8n workflows, Telegram sales reports, chatbots and AI assistants, set up in 1–2 weeks.",
  true,
);

export default function EnglishHomePage() {
  return <HomeEn />;
}
