import type { Metadata } from "next";
import PrivacyContent from "../components/PrivacyContent";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy, LGPD & GDPR compliance, cookie usage, and contact form data handling for Joji Ariki's portfolio.",
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPage() {
  return <PrivacyContent />;
}
