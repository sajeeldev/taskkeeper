import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

const description = "The cookies the Taskkeeper website uses and how to control them.";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description,
};

export default function Cookies() {
  return <LegalPage title={["Cookie", "policy"]} sub={description} />;
}
