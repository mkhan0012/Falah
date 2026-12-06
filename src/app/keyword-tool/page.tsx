import KeywordTool from "@/components/tools/KeywordTool";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free SEO Keyword & Intent Planner | Vyoma Media",
  description: "Organize buyer search queries across commercial, comparison, and informational stages with Vyoma Media's free keyword intent planner.",
  alternates: {
    canonical: "https://vyomamedia.co.in/keyword-tool",
  },
};

export default function KeywordToolPage() {
  return (
    <main className="pt-32">
      <KeywordTool />
    </main>
  );
}
