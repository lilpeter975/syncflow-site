import type { Metadata } from "next";
import { viAlternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Liên Hệ — Đăng Ký Demo Miễn Phí",
  description:
    "Liên hệ SyncFlow để đăng ký tư vấn và demo miễn phí. Phản hồi trong 24 giờ làm việc.",
  alternates: viAlternates("/contact"),
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
