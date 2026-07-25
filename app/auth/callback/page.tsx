import Link from "next/link";

const callbackFacts = [
  ["Purpose", "OAuth redirect URI for TikTok Login Kit"],
  ["Account", "Official @GriotReels brand account"],
  ["Data", "No TikTok user data stored or sold"],
];

export default function TikTokAuthCallback() {
  return (
    <main className="callback-main">
      <section className="callback-shell">
        <div className="callback-panel">
          <Link className="btn btn-secondary" href="/">
            Back to Home
          </Link>
          <div className="eyebrow" style={{ marginTop: 28 }}>
            TikTok authorization callback
          </div>
          <h1>Authorization received by Griot Reels.</h1>
          <p className="callback-intro">
            This route is reserved as the OAuth redirect URI for the Griot Reels TikTok
            Developer integration. After authorization, TikTok redirects the authorized
            brand account back here so the posting workflow can continue.
          </p>
          <p className="callback-intro">
            Griot Reels uses Login Kit only to authorize the official @GriotReels account
            and uses the Content Posting API only to upload original videos to TikTok drafts.
          </p>

          <div className="callback-grid">
            {callbackFacts.map(([label, value]) => (
              <div className="review-item" key={label}>
                <span>{label}</span>
                <strong>{value}</strong>
              </div>
            ))}
          </div>

          <div className="legal-actions" style={{ justifyContent: "center" }}>
            <Link className="btn btn-primary" href="/privacy">
              Privacy Policy
            </Link>
            <Link className="btn btn-secondary" href="/terms">
              Terms
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
