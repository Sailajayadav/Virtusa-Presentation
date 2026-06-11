import "./Problem.css";

const traditionalSteps = [
  { icon: "📰", label: "Research Company Blogs" },
  { icon: "📦", label: "Research Product Releases" },
  { icon: "💻", label: "Search GitHub Repositories" },
  { icon: "📡", label: "Track Industry News" },
  { icon: "📋", label: "Create Executive Reports" },
];

const scoutSteps = [
  { icon: "🏢", label: "Enter Company Name" },
  { icon: "⚙️", label: "Autonomous Pipeline" },
  { icon: "✅", label: "Cross Verification" },
  { icon: "📊", label: "Confidence Scoring" },
  { icon: "🚀", label: "Executive Report" },
];

export default function Problem() {
  return (
    <section id="problem" className="section problem">
      <div className="section-inner">

        {/* eyebrow */}
        <div className="section-label reveal">The Problem</div>
        <h2 className="section-heading reveal reveal-delay-1">
          From <span>hours</span> to seconds
        </h2>
        <p className="section-subheading reveal reveal-delay-2">
          Competitive intelligence today is manual, slow, and inconsistent.
          Market Scout eliminates the bottleneck entirely.
        </p>

        {/* split comparison */}
        <div className="problem__grid reveal reveal-delay-3">

          {/* LEFT — Traditional */}
          <div className="problem__card problem__card--bad">
            <div className="problem__card-header">
              <div className="problem__badge problem__badge--red">
                Manual Process
              </div>
              <h3 className="problem__card-title">Traditional Research</h3>
            </div>

            <ul className="problem__steps">
              {traditionalSteps.map((s, i) => (
                <li key={i} className="problem__step problem__step--bad">
                  <span className="problem__step-icon" aria-hidden="true">
                    <svg viewBox="0 0 16 16" width="14" height="14" fill="none">
                      <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.2"/>
                      <path d="M5 8h6M8 5v6" stroke="currentColor" strokeWidth="1.4"
                        strokeLinecap="round" transform="rotate(45 8 8)"/>
                    </svg>
                  </span>
                  <span>{s.label}</span>
                </li>
              ))}
            </ul>

            <div className="problem__time problem__time--bad">
              <span className="problem__time-value">4–6</span>
              <span className="problem__time-unit">Hours</span>
            </div>
          </div>

          {/* DIVIDER */}
          <div className="problem__vs" aria-hidden="true">
            <div className="problem__vs-line" />
            <div className="problem__vs-badge">VS</div>
            <div className="problem__vs-line" />
          </div>

          {/* RIGHT — Market Scout */}
          <div className="problem__card problem__card--good">
            {/* glow ring */}
            <div className="problem__card-glow" aria-hidden="true" />

            <div className="problem__card-header">
              <div className="problem__badge problem__badge--blue">
                Autonomous AI
              </div>
              <h3 className="problem__card-title">Market Scout</h3>
            </div>

            <ul className="problem__steps">
              {scoutSteps.map((s, i) => (
                <li key={i} className="problem__step problem__step--good"
                  style={{ animationDelay: `${0.1 + i * 0.08}s` }}>
                  <span className="problem__step-icon" aria-hidden="true">
                    <svg viewBox="0 0 16 16" width="14" height="14" fill="none">
                      <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.2"/>
                      <path d="M5 8l2 2 4-4" stroke="currentColor" strokeWidth="1.4"
                        strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </span>
                  <span>{s.label}</span>
                </li>
              ))}
            </ul>

            <div className="problem__time problem__time--good">
              <span className="problem__time-value">~65</span>
              <span className="problem__time-unit">Seconds</span>
            </div>
          </div>

        </div>

        {/* bottom callout */}
        <div className="problem__callout reveal reveal-delay-4">
          <span className="problem__callout-icon" aria-hidden="true">⚡</span>
          <p>
            Market Scout delivers <strong>360× faster</strong> intelligence
            than traditional research workflows — with higher accuracy and
            zero manual effort.
          </p>
        </div>

      </div>
    </section>
  );
}