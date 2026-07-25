import type { CSSProperties } from "react";

const series = [
  {
    number: "01",
    label: "Legacy drama",
    title: "Sacrifice",
    accent: "#f36fa8",
    soft: "rgba(243, 111, 168, 0.34)",
    wash: "rgba(243, 111, 168, 0.16)",
    theme: "Family / immigration / memory",
    description:
      "Stories about parents, children, migration, and the brutal choices people make so the next generation can stand taller.",
    hook:
      "She sold her only land to send her son abroad. Years later, he returned with a secret that changed the meaning of her sacrifice.",
  },
  {
    number: "02",
    label: "Relationship thriller",
    title: "Broken Vows",
    accent: "#f97316",
    soft: "rgba(249, 115, 22, 0.34)",
    wash: "rgba(249, 115, 22, 0.14)",
    theme: "Love / betrayal / public truth",
    description:
      "High-retention relationship stories built around loyalty, hidden children, old promises, public shame, and forgiveness.",
    hook:
      "He stood at the altar ready to marry her, until a stranger entered the church with a baby and called him father.",
  },
  {
    number: "03",
    label: "Faith redemption",
    title: "Ashes to Grace",
    accent: "#a78bfa",
    soft: "rgba(167, 139, 250, 0.34)",
    wash: "rgba(167, 139, 250, 0.16)",
    theme: "Faith / failure / restoration",
    description:
      "Faith-centered episodes about people who lose status, certainty, and comfort before finding grace on the other side.",
    hook:
      "The pastor everyone trusted had one buried secret. When it surfaced, the whole city had to choose between judgment and mercy.",
  },
];

export default function Series() {
  return (
    <section className="section series-section" id="series">
      <div className="section-inner">
        <div className="fade-up">
          <div className="section-kicker">Original serialized content</div>
          <div className="section-heading">
            <h2 className="section-title">Three worlds, one storytelling engine.</h2>
            <p className="section-copy">
              Each series is designed for daily vertical distribution: clear emotional stakes,
              fast episode hooks, culturally grounded characters, and cliffhangers that invite
              the audience back without losing the soul of the story.
            </p>
          </div>
        </div>

        <div className="series-grid">
          {series.map((item) => (
            <article
              className="series-card fade-up"
              key={item.title}
              style={
                {
                  "--accent": item.accent,
                  "--accent-soft": item.soft,
                  "--wash": item.wash,
                } as CSSProperties
              }
            >
              <div className="series-meta">
                <div className="series-number">{item.number}</div>
                <div className="series-badge">Daily episode track</div>
              </div>
              <div className="series-label">{item.label}</div>
              <h3 className="series-title">{item.title}</h3>
              <div className="series-theme">{item.theme}</div>
              <p className="series-description">{item.description}</p>
              <div className="hook-box">
                <span>Sample episode hook</span>
                <p>{item.hook}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="slate-band fade-up">
          <p>
            The public brand is storytelling. The private workflow is a production desk:
            every uploaded episode is original, captioned, routed to the official brand
            account, and left in draft status until a person approves it.
          </p>
          <strong>Output: short-form video episodes</strong>
        </div>
      </div>
    </section>
  );
}
