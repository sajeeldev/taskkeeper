import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

const description = "How Taskkeeper collects, uses and protects personal data.";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description,
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return <LegalPage title={["Privacy", "policy"]} sub={description} />;
}
