import Image from "next/image";

export default function Hero() {
  return (
    <section className="hero" id="demo">
      <div className="hero-inner">
        <div className="hero-copy" style={{ animation: "fadeUp 0.9s ease both" }}>
          <div className="eyebrow">West African storytelling for vertical video</div>

          <h1 className="hero-title">
            Griot Reels turns cultural memory into cinematic short-form series.
          </h1>

          <p className="hero-lede">
            Original stories of sacrifice, love, faith, migration, betrayal, and restoration,
            built as serialized episodes for the official @GriotReels TikTok channel.
          </p>

          <p className="hero-note">
            The internal studio prepares one original video at a time, confirms caption and
            destination, authorizes the brand account, then uploads to TikTok drafts with the
            Content Posting API for final human review.
          </p>

          <div className="hero-actions">
            <a className="btn btn-primary" href="#flow">
              Review API Flow
            </a>
            <a className="btn btn-secondary" href="https://tiktok.com/@GriotReels">
              Watch on TikTok
            </a>
          </div>

          <div className="signal-row" aria-label="Griot Reels highlights">
            <div className="signal">
              <b>3</b>
              <span>Launch series with distinct emotional worlds</span>
            </div>
            <div className="signal">
              <b>Draft</b>
              <span>Uploads stay review-ready before publishing</span>
            </div>
            <div className="signal">
              <b>0</b>
              <span>TikTok audience data collected or sold</span>
            </div>
          </div>
        </div>

        <div className="studio" style={{ animation: "fadeUp 0.9s ease 0.16s both" }}>
          <div className="studio-top">
            <div className="window-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <span className="status-pill">Internal posting workspace</span>
          </div>

          <div className="studio-body">
            <div className="field-stack">
              <div className="studio-field">
                <span>Video title</span>
                <strong>Sacrifice: Episode 01 - The Land She Sold</strong>
              </div>
              <div className="studio-field">
                <span>Caption</span>
                <strong>A mother gave everything so her son could cross the ocean. The truth waited ten years.</strong>
              </div>
              <div className="studio-field">
                <span>Destination account</span>
                <strong>Official TikTok account: @GriotReels</strong>
              </div>
              <div className="studio-field">
                <span>Requested scope</span>
                <strong>video.upload for TikTok draft upload</strong>
              </div>
              <div className="studio-submit">Send video to TikTok draft</div>
            </div>

            <div className="phone-preview" aria-label="Vertical episode preview">
              <Image src="/logo.png" alt="Griot Reels episode preview" width={82} height={82} />
              <div className="phone-caption">
                Draft preview ready. Caption, series tag, and ownership confirmed before publishing.
              </div>
            </div>
          </div>

          <div className="ticker" aria-label="Posting safeguards">
            <span>Original content</span>
            <span>Brand account only</span>
            <span>Draft first</span>
            <span>Human review</span>
          </div>
        </div>
      </div>
    </section>
  );
}
