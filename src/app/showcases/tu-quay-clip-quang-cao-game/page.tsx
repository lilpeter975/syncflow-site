import type { Metadata } from "next";
import CaseLayout from "@/components/showcase/CaseLayout";
import { getCase } from "@/components/showcase/cases";

export const metadata: Metadata = {
  title: "Tự Quay Clip Quảng Cáo Game — Case Study",
  description:
    "Tự động quay clip gameplay để làm quảng cáo, không cần người ngồi quay màn hình.",
};

export default function Page() {
  return <CaseLayout data={getCase("tu-quay-clip-quang-cao-game")} />;
}
