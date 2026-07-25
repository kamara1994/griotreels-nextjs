import Link from "next/link";

export default function PrivacyPage() {
  return (
    <main className="legal-main">
      <section className="legal-shell">
        <div className="legal-panel">
          <Link className="btn btn-secondary" href="/">
            Back to Home
          </Link>
          <div className="eyebrow" style={{ marginTop: 28 }}>
            Privacy policy
          </div>
          <h1>Griot Reels Privacy Policy</h1>
          <p className="legal-intro">
            Griot Reels respects privacy and keeps its TikTok developer integration narrow.
            This website demonstrates a content posting workflow for original Griot Reels
            videos on the official brand account.
          </p>

          <div className="legal-section">
            <h2>Information We Collect</h2>
            <p>
              Griot Reels does not collect, store, sell, or share TikTok user data. We do
              not collect followers, comments, messages, private profile data, or audience
              analytics through this demo website.
            </p>
          </div>

          <div className="legal-section">
            <h2>TikTok API Use</h2>
            <p>
              Griot Reels uses TikTok Login Kit only to authorize the official @GriotReels
              TikTok account. We use the TikTok Content Posting API only to upload original
              Griot Reels video content to TikTok drafts for human review before publishing.
            </p>
          </div>

          <div className="legal-section">
            <h2>What We Do Not Access</h2>
            <ul>
              <li>We do not access private messages or private profile information.</li>
              <li>We do not scrape comments, followers, or audience lists.</li>
              <li>We do not sell, rent, trade, or share user information with third parties.</li>
              <li>We do not publish automatically without review by the brand owner.</li>
            </ul>
          </div>

          <div className="legal-section">
            <h2>Data Sharing</h2>
            <p>
              Griot Reels does not sell, rent, trade, or share user data with third parties.
              The integration is for internal brand content posting only.
            </p>
          </div>

          <div className="legal-section">
            <h2>Contact</h2>
            <p>
              For privacy questions, contact the site owner through the official Griot Reels
              website or official Griot Reels social channels.
            </p>
          </div>

          <div className="legal-actions">
            <Link className="btn btn-primary" href="/terms">
              Read Terms
            </Link>
            <Link className="btn btn-secondary" href="/auth/callback">
              OAuth Callback
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
