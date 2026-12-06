import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

const description = "The terms that apply to using the Taskkeeper website and services.";

export const metadata: Metadata = {
  title: "Terms",
  description,
};

export default function Terms() {
  return <LegalPage title={["Terms of", "service"]} sub={description} />;
}
