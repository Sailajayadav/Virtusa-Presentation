import "./Pipeline.css";

const nodes = [
  {
    label: "Guardrails",
    category: "security",
    desc: "OWASP input validation & prompt injection prevention",
    icon: (
      <svg viewBox="0 0 20 20" fill="none" width="18" height="18">
        <path d="M10 2L3 5v5c0 4.1 3 7.7 7 8.9C14 17.7 17 14.1 17 10V5L10 2z"
          stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/>
        <path d="M7 10l2 2 4-4" stroke="currentColor" strokeWidth="1.4"
          strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    label: "Search Agent",
    category: "agent",
    desc: "LLM-powered query planning & Tavily web discovery",
    icon: (
      <svg viewBox="0 0 20 20" fill="none" width="18" height="18">
        <circle cx="9" cy="9" r="5.5" stroke="currentColor" strokeWidth="1.4"/>
        <path d="M13.5 13.5L17 17" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
        <circle cx="9" cy="9" r="2" stroke="currentColor" strokeWidth="1.2"/>
      </svg>
    ),
  },
  {
    label: "Scraper Agent",
    category: "agent",
    desc: "Adaptive multi-tool parallel content extraction",
    icon: (
      <svg viewBox="0 0 20 20" fill="none" width="18" height="18">
        <rect x="2" y="3" width="16" height="11" rx="2" stroke="currentColor" strokeWidth="1.4"/>
        <path d="M6 17h8M10 14v3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
        <path d="M5 8h10M5 11h6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    label: "Date Validation",
    category: "validation",
    desc: "Recency filtering — only fresh, relevant intelligence",
    icon: (
      <svg viewBox="0 0 20 20" fill="none" width="18" height="18">
        <rect x="3" y="4" width="14" height="13" rx="2" stroke="currentColor" strokeWidth="1.4"/>
        <path d="M7 2v3M13 2v3M3 9h14" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
        <path d="M7 13l2 2 4-4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    label: "Content Filter",
    category: "validation",
    desc: "Technical signal extraction & noise removal",
    icon: (
      <svg viewBox="0 0 20 20" fill="none" width="18" height="18">
        <path d="M3 5h14M5 10h10M7 15h6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    label: "Authority Check",
    category: "validation",
    desc: "Source credibility & domain authority scoring",
    icon: (
      <svg viewBox="0 0 20 20" fill="none" width="18" height="18">
        <circle cx="10" cy="10" r="7.5" stroke="currentColor" strokeWidth="1.4"/>
        <path d="M10 6v4l2.5 2.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="10" cy="10" r="1" fill="currentColor"/>
      </svg>
    ),
  },
  {
    label: "Feature Extraction",
    category: "ai",
    desc: "LLM-based structured intelligence extraction",
    icon: (
      <svg viewBox="0 0 20 20" fill="none" width="18" height="18">
        <rect x="2" y="2" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.4"/>
        <rect x="11" y="2" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.4"/>
        <rect x="2" y="11" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.4"/>
        <rect x="11" y="11" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.4"/>
      </svg>
    ),
  },
  {
    label: "SBERT Verification",
    category: "ai",
    desc: "Cross-source semantic similarity & clustering",
    icon: (
      <svg viewBox="0 0 20 20" fill="none" width="18" height="18">
        <path d="M4 10c0-3.3 2.7-6 6-6s6 2.7 6 6-2.7 6-6 6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
        <path d="M10 7v3l2 2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M3 15l3-3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    label: "Confidence Scoring",
    category: "ai",
    desc: "Multi-signal reliability & authority ranking",
    icon: (
      <svg viewBox="0 0 20 20" fill="none" width="18" height="18">
        <path d="M3 15l4-5 3 3 3-4 4 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="15" cy="5" r="2.5" stroke="currentColor" strokeWidth="1.3"/>
      </svg>
    ),
  },
  {
    label: "Synthesis",
    category: "output",
    desc: "Executive report generation with grounded citations",
    icon: (
      <svg viewBox="0 0 20 20" fill="none" width="18" height="18">
        <rect x="3" y="2" width="14" height="16" rx="2" stroke="currentColor" strokeWidth="1.4"/>
        <path d="M6 7h8M6 10h8M6 13h5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
        <path d="M14 13l1.5 1.5L17 13" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
];

const categoryMeta = {
  security:   { label: "Security",   color: "yellow" },
  agent:      { label: "Agent",      color: "blue"   },
  validation: { label: "Validation", color: "green"  },
  ai:         { label: "AI",         color: "purple" },
  output:     { label: "Output",     color: "accent" },
};

export default function Pipeline() {
  return (
    <section id="pipeline" className="section pipeline">
      <div className="section-inner pipeline__inner">

        {/* left: header + legend */}
        <div className="pipeline__left">
          <div className="section-label reveal">Scroll 6</div>
          <h2 className="section-heading reveal reveal-delay-1">
            Intelligence<br /><span>Pipeline</span>
          </h2>
          <p className="section-subheading reveal reveal-delay-2">
            Every article flows through 10 sequential stages —
            from raw web data to verified executive intelligence.
          </p>

          {/* category legend */}
          <div className="pipeline__legend reveal reveal-delay-3">
            {Object.entries(categoryMeta).map(([key, { label, color }]) => (
              <div key={key} className="pipeline__legend-item">
                <span className={`pipeline__legend-dot pipeline__dot--${color}`} aria-hidden="true" />
                <span>{label}</span>
              </div>
            ))}
          </div>

          {/* stat */}
          <div className="pipeline__stat reveal reveal-delay-4">
            <div className="pipeline__stat-value">10</div>
            <div className="pipeline__stat-label">Processing Stages</div>
          </div>
        </div>

        {/* right: vertical pipeline */}
        <div className="pipeline__track" aria-label="Pipeline stages">
          {nodes.map((node, i) => {
            const { color } = categoryMeta[node.category];
            return (
              <div
                key={node.label}
                className="pipeline__node-wrap reveal"
                style={{ transitionDelay: `${0.06 * i}s` }}
              >
                {/* connector line above (not on first) */}
                {i > 0 && (
                  <div className="pipeline__connector" aria-hidden="true">
                    <div className="pipeline__connector-line" />
                    <div className="pipeline__connector-dot" />
                  </div>
                )}

                {/* node card */}
                <div className={`pipeline__node pipeline__node--${color}`}>
                  {/* step number */}
                  <span className="pipeline__node-num">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  {/* icon */}
                  <span className={`pipeline__node-icon pipeline__node-icon--${color}`}
                    aria-hidden="true">
                    {node.icon}
                  </span>

                  {/* text */}
                  <div className="pipeline__node-text">
                    <span className="pipeline__node-label">{node.label}</span>
                    <span className="pipeline__node-desc">{node.desc}</span>
                  </div>

                  {/* category badge */}
                  <span className={`pipeline__node-badge pipeline__badge--${color}`}>
                    {categoryMeta[node.category].label}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}