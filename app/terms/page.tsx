import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms of use for the Character Counter website.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <section className="panel page-copy">
      <h1 className="section-title">Terms of Use</h1>
      <p>
        Character Counter is provided on an as-is basis for general informational and productivity use.
        While the tool aims to be accurate, you should verify results when exact compliance is critical.
      </p>
      <p>
        You may use the site for personal or commercial work, but you may not abuse,
        disrupt, or attempt to reverse engineer hosting infrastructure or security systems.
      </p>
      <p>
        These terms may be updated over time as the site evolves.
      </p>
    </section>
  );
}
