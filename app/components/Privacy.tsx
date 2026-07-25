import type { CSSProperties } from "react";

const policies = [
  {
    label: "Account access",
    value: "Only the official @GriotReels TikTok account is authorized.",
    accent: "#34d399",
  },
  {
    label: "Data posture",
    value: "No TikTok user data is collected, stored, sold, or shared.",
    accent: "#2dd4bf",
  },
  {
    label: "Audience data",
    value: "Followers, comments, messages, and private profile data are not accessed.",
    accent: "#f36fa8",
  },
  {
    label: "Purpose",
    value: "Upload original Griot Reels videos to TikTok drafts for review.",
    accent: "#d7aa52",
  },
];

export default function Privacy() {
  return (
    <section className="section" id="privacy">
      <div className="section-inner">
        <div className="fade-up">
          <div className="section-kicker">Data use and privacy</div>
          <div className="section-heading">
            <h2 className="section-title">Built for internal posting, not user data collection.</h2>
            <p className="section-copy">
              The TikTok connection supports a single workflow: authorizing the official brand
              account and uploading original Griot Reels episodes to drafts. The site and demo
              are not designed to analyze, resell, or store audience information.
            </p>
          </div>
        </div>

        <div className="privacy-layout">
          <div className="privacy-statement fade-up">
            <p>
              <strong>Griot Reels does not collect, store, sell, or share TikTok user data.</strong>{" "}
              We do not access followers, comments, messages, private user information, or
              audience analytics for resale or third-party use. The API workflow is limited to
              draft upload for original Griot Reels content on the official brand account.
            </p>
          </div>

          <div className="policy-grid fade-up">
            {policies.map((policy) => (
              <div
                className="policy-tile"
                key={policy.label}
                style={{ "--accent": policy.accent } as CSSProperties}
              >
                <span>{policy.label}</span>
                <strong>{policy.value}</strong>
              </div>
            ))}
          </div>
        </div>

        <div className="legal-actions fade-up">
          <a className="btn btn-secondary" href="/terms">
            Read Terms
          </a>
          <a className="btn btn-primary" href="/privacy">
            Read Privacy Policy
          </a>
        </div>
      </div>
    </section>
  );
}
