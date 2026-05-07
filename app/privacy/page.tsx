import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy details for the Character Counter website.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <section className="panel page-copy">
      <h1 className="section-title">Privacy Policy</h1>
      <p>
        Character Counter is designed to be privacy-friendly. Text you type into the tool
        is processed in your browser and is not intentionally stored or transmitted by the tool itself.
      </p>
      <p>
        Basic hosting logs may be collected by your hosting provider for security, analytics,
        and performance monitoring. If analytics or ads are added in the future, this page should be updated.
      </p>
      <p>
        If you contact the site owner directly, any information you share in that message may be used
        to respond to your request.
      </p>
    </section>
  );
}
