import type { CSSProperties } from "react";

const steps = [
  {
    number: "01",
    title: "Prepare Original Episode",
    accent: "#2dd4bf",
    soft: "rgba(45, 212, 191, 0.34)",
    text: "The studio selects a finished vertical episode created for Griot Reels and verifies ownership before upload.",
  },
  {
    number: "02",
    title: "Confirm Posting Details",
    accent: "#a78bfa",
    soft: "rgba(167, 139, 250, 0.34)",
    text: "Title, caption, series name, account destination, and draft status are reviewed before the API request is made.",
  },
  {
    number: "03",
    title: "Authorize Brand Account",
    accent: "#f36fa8",
    soft: "rgba(243, 111, 168, 0.34)",
    text: "TikTok Login Kit is used only to authorize the official @GriotReels account for the posting workflow.",
  },
  {
    number: "04",
    title: "Upload Draft for Review",
    accent: "#34d399",
    soft: "rgba(52, 211, 153, 0.34)",
    text: "The Content Posting API uploads the video as a TikTok draft, where a human reviews it before publishing.",
  },
];

const reviewItems = [
  ["API product", "TikTok Content Posting API"],
  ["Scope", "video.upload for draft upload"],
  ["Account", "Official @GriotReels account only"],
  ["Publishing", "Human review before public post"],
];

export default function ApiFlow() {
  return (
    <section className="section flow-section" id="flow">
      <div className="section-inner">
        <div className="fade-up">
          <div className="section-kicker">Developer integration</div>
          <div className="section-heading">
            <h2 className="section-title">A transparent draft-upload flow for TikTok review.</h2>
            <p className="section-copy">
              The integration is intentionally narrow: it exists to move original Griot Reels
              videos into TikTok drafts for the brand account. It does not scrape audiences,
              mine comments, collect private data, or publish without review.
            </p>
          </div>
        </div>

        <div className="flow-layout">
          <aside className="review-panel fade-up" aria-label="API review summary">
            <div className="panel-title">Review summary</div>
            <div className="review-list">
              {reviewItems.map(([label, value]) => (
                <div className="review-item" key={label}>
                  <span>{label}</span>
                  <strong>{value}</strong>
                </div>
              ))}
            </div>
          </aside>

          <div className="flow-grid">
            {steps.map((step) => (
              <article
                className="flow-card fade-up"
                key={step.number}
                style={
                  {
                    "--accent": step.accent,
                    "--accent-soft": step.soft,
                  } as CSSProperties
                }
              >
                <div className="flow-number">{step.number}</div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
