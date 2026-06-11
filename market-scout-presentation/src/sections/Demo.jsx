import "./Demo.css";

export default function Demo() {
  return (
    <section id="demo" className="section demo">
      <div className="section-inner demo__inner">

        {/* left: sticky header */}
        <div className="demo__left">
          <div className="section-label reveal">Scroll 9</div>
          <h2 className="section-heading reveal reveal-delay-1">
            Live<br /><span>Demo</span>
          </h2>
          <p className="section-subheading reveal reveal-delay-2">
            Ten stages. One pipeline. Real intelligence.
          </p>
        </div>

        {/* right: hype block */}
        <div className="demo__right reveal reveal-delay-2">

          <p className="demo__hype-eyebrow">— enough slides</p>

          <h3 className="demo__hype-heading">
            Let's see it<br />
            <span>actually work.</span>
          </h3>

          <p className="demo__hype-body">
            Everything you've seen — the agents, the pipeline, the
            verification, the RAG — it's not a mockup. It's not a
            prototype. It's running right now on Azure, waiting for
            a company name.
          </p>

          <p className="demo__hype-body">
            Type any company. Hit run. Watch ten autonomous stages
            execute in real time and come back with a verified,
            grounded intelligence report in under 90 seconds.
          </p>

          <div className="demo__hype-stats">
            <div className="demo__hype-stat">
              <span className="demo__hype-stat-value">65s</span>
              <span className="demo__hype-stat-label">Avg. runtime</span>
            </div>
            <div className="demo__hype-stat">
              <span className="demo__hype-stat-value">10</span>
              <span className="demo__hype-stat-label">Pipeline stages</span>
            </div>
            <div className="demo__hype-stat">
              <span className="demo__hype-stat-value">0%</span>
              <span className="demo__hype-stat-label">Hallucinations</span>
            </div>
            <div className="demo__hype-stat">
              <span className="demo__hype-stat-value">100%</span>
              <span className="demo__hype-stat-label">Retrieval accuracy</span>
            </div>
          </div>

          <a
            href="https://market-scout.me"
            target="_blank"
            rel="noopener noreferrer"
            className="demo__cta"
            aria-label="Open live application"
          >
            <span className="demo__cta-dot" aria-hidden="true" />
            <span className="demo__cta-label">Open Live Application</span>
            <svg viewBox="0 0 16 16" fill="none" width="14" height="14" aria-hidden="true">
              <path d="M3 13L13 3M13 3H7M13 3v6"
                stroke="currentColor" strokeWidth="1.6"
                strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>

          <p className="demo__hype-footnote">
            Deployed on Azure &nbsp;·&nbsp; Docker &nbsp;·&nbsp;
            FastAPI &nbsp;·&nbsp; React 19 &nbsp;·&nbsp; Custom Domain + SSL
          </p>

        </div>

      </div>
    </section>
  );
}