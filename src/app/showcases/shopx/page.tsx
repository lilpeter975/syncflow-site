import type { Metadata } from "next";
import CaseLayout from "@/components/showcase/CaseLayout";
import { getCase } from "@/components/showcase/cases";

export const metadata: Metadata = {
  title: "ShopX — E-Commerce Automation Case Study",
  description:
    "Shop wellness TPHCM tự động hoá SEO và báo cáo doanh thu. 500+ keywords tracked, 19 SEO blogs, weekly auto-reports.",
};

export default function Page() {
  return <CaseLayout data={getCase("shopx")} />;
}
