import { Metadata } from "next";
import SummitClient from "./SummitClient";

export const metadata: Metadata = {
  title: "Free Online Presence Audit for Invest Telangana Delegates | Vyoma Media",
  description:
    "Send us your website. In 24 hours we will tell you what is stopping customers from finding and trusting you.",
  alternates: {
    canonical: "https://vyomamedia.co.in/summit",
  },
};

export default function SummitPage() {
  return <SummitClient />;
}
