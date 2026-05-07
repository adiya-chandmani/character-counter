import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "Learn what Character Counter does and who it helps.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <section className="panel page-copy">
      <h1 className="section-title">About Character Counter</h1>
      <p>
        Character Counter is a lightweight text utility for anyone who needs fast,
        reliable counts without distractions. It helps writers, students, editors,
        marketers, and social teams measure text before they publish or submit.
      </p>
      <p>
        The tool focuses on the numbers people actually need: characters, characters
        without spaces, words, spaces, sentences, paragraphs, and an estimated reading time.
      </p>
      <p>
        It is built as a static-first Next.js site so the experience stays fast,
        accessible, and simple to deploy.
      </p>
    </section>
  );
}
