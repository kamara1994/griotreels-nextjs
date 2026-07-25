import Link from "next/link";

export default function TermsPage() {
  return (
    <main className="legal-main">
      <section className="legal-shell">
        <div className="legal-panel">
          <Link className="btn btn-secondary" href="/">
            Back to Home
          </Link>
          <div className="eyebrow" style={{ marginTop: 28 }}>
            Terms of service
          </div>
          <h1>Griot Reels Terms of Service</h1>
          <p className="legal-intro">
            Griot Reels is a digital storytelling platform that creates and publishes
            serialized short-form video episodes to official brand channels.
          </p>

          <div className="legal-section">
            <h2>Use of Service</h2>
            <p>
              This website is used to present the Griot Reels brand, demonstrate an internal
              content posting workflow, and support review of the TikTok Developer integration.
              The posting platform is intended for internal brand use only.
            </p>
          </div>

          <div className="legal-section">
            <h2>Content Ownership</h2>
            <p>
              All videos, stories, scripts, captions, visual assets, and brand materials
              created for Griot Reels are original brand content or content prepared for the
              Griot Reels platform. Users may not copy, redistribute, impersonate, or misuse
              Griot Reels content or branding.
            </p>
          </div>

          <div className="legal-section">
            <h2>TikTok Integration</h2>
            <p>
              Griot Reels uses TikTok Login Kit to authorize the official @GriotReels account
              and the TikTok Content Posting API to upload original videos to TikTok drafts.
              Draft uploads are reviewed by a human before publishing.
            </p>
          </div>

          <div className="legal-section">
            <h2>Acceptable Use</h2>
            <ul>
              <li>Do not attempt to access internal posting tools without permission.</li>
              <li>Do not submit false authorization requests or impersonate Griot Reels.</li>
              <li>Do not misuse the website to collect data, disrupt service, or abuse APIs.</li>
            </ul>
          </div>

          <div className="legal-section">
            <h2>Contact</h2>
            <p>
              For questions about Griot Reels, contact the site owner through the official
              Griot Reels website or official Griot Reels social channels.
            </p>
          </div>

          <div className="legal-actions">
            <Link className="btn btn-primary" href="/privacy">
              Read Privacy Policy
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
