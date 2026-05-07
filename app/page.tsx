import type { Metadata } from "next";
import { CounterTool } from "@/components/counter-tool";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const features = [
  "Live character count with and without spaces",
  "Word, sentence, paragraph, and reading time estimates",
  "Fast browser-based tool for essays, SEO titles, captions, and bios",
];

export default function Home() {
  return (
    <div className="hero">
      <section className="hero-card">
        <p className="note">Free online text analysis tool</p>
        <h1>Count characters, words, and spaces instantly.</h1>
        <p>
          Use this free character counter to check tweet length, meta title fit,
          essay word count, or social caption limits in real time.
        </p>
        <div className="badge-row" aria-label="Key benefits">
          {features.map((feature) => (
            <div className="badge" key={feature}>
              {feature}
            </div>
          ))}
        </div>
      </section>

      <CounterTool />

      <section className="panel">
        <h2 className="section-title">Who this character counter helps</h2>
        <div className="feature-grid">
          <article className="copy-card">
            <h3>Writers & students</h3>
            <p>Track assignments, abstracts, and personal statements without opening another app.</p>
          </article>
          <article className="copy-card">
            <h3>SEO teams</h3>
            <p>Measure title tags, meta descriptions, and headline drafts before publishing.</p>
          </article>
          <article className="copy-card">
            <h3>Social media managers</h3>
            <p>Keep captions, bios, and short-form posts inside strict platform limits.</p>
          </article>
        </div>
      </section>

      <section className="panel page-copy">
        <h2 className="section-title">How to use the tool</h2>
        <p>
          Paste or type into the text box, and the counts update instantly in your browser.
          Use <span className="kbd">Load sample</span> if you want to test the interface first,
          or <span className="kbd">Clear text</span> to start over.
        </p>
      </section>
    </div>
  );
}
