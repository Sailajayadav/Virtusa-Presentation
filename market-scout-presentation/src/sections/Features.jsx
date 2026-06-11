import "./Features.css";

const features = [
  {
    number: "01",
    title: "Main Intelligence Pipeline",
    desc: "Full autonomous pipeline — query planning, web scraping, semantic verification, confidence scoring, and LLM synthesis via Planner → Executor → Critic → Memory.",
    tag: "Core",
    icon: (
      <svg viewBox="0 0 20 20" fill="none" width="18" height="18">
        <circle cx="10" cy="4" r="2" stroke="currentColor" strokeWidth="1.4"/>
        <circle cx="10" cy="10" r="2" stroke="currentColor" strokeWidth="1.4"/>
        <circle cx="10" cy="16" r="2" stroke="currentColor" strokeWidth="1.4"/>
        <path d="M10 6v2M10 12v2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
        <path d="M4 10h4M12 10h4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
      </svg>
    ),
    wide: true,
  },
  {
    number: "02",
    title: "RAG Assistant",
    desc: "Conversational Q&A over generated reports. FAISS + SBERT retrieval with hallucination prevention and 100% grounded responses.",
    tag: "Intelligence",
    icon: (
      <svg viewBox="0 0 20 20" fill="none" width="18" height="18">
        <path d="M3 5h14M3 10h10M3 15h7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
        <circle cx="15.5" cy="14.5" r="3" stroke="currentColor" strokeWidth="1.3"/>
        <path d="M17.5 16.5l1.5 1.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    number: "03",
    title: "Comparative Intelligence",
    desc: "Side-by-side company analysis and temporal report comparison. Trend detection across historical timelines.",
    tag: "Analytics",
    icon: (
      <svg viewBox="0 0 20 20" fill="none" width="18" height="18">
        <rect x="2" y="11" width="4" height="7" rx="1" stroke="currentColor" strokeWidth="1.4"/>
        <rect x="8" y="6" width="4" height="12" rx="1" stroke="currentColor" strokeWidth="1.4"/>
        <rect x="14" y="3" width="4" height="15" rx="1" stroke="currentColor" strokeWidth="1.4"/>
      </svg>
    ),
  },
  {
    number: "04",
    title: "Scheduler Automation",
    desc: "Schedule recurring intelligence runs and deliver reports via MCP-based Gmail integration. Fully autonomous, zero manual effort.",
    tag: "Automation",
    icon: (
      <svg viewBox="0 0 20 20" fill="none" width="18" height="18">
        <rect x="3" y="4" width="14" height="13" rx="2" stroke="currentColor" strokeWidth="1.4"/>
        <path d="M7 2v3M13 2v3M3 9h14" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
        <path d="M10 12v2l1.5 1.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    number: "05",
    title: "Custom Settings",
    desc: "Configurable date windows, confidence thresholds, similarity scores, and concurrency limits — tuned per pipeline run.",
    tag: "Config",
    icon: (
      <svg viewBox="0 0 20 20" fill="none" width="18" height="18">
        <circle cx="10" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.4"/>
        <path d="M10 2v2M10 16v2M2 10h2M16 10h2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
        <path d="M4.93 4.93l1.41 1.41M13.66 13.66l1.41 1.41M4.93 15.07l1.41-1.41M13.66 6.34l1.41-1.41" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    number: "06",
    title: "Observability Stack",
    desc: "Real-time monitoring with Prometheus, Grafana dashboards, Flower for Celery workers, and OpenTelemetry distributed tracing.",
    tag: "Infrastructure",
    icon: (
      <svg viewBox="0 0 20 20" fill="none" width="18" height="18">
        <path d="M3 15l4-5 3 3 3-4 4 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="15" cy="5" r="2.5" stroke="currentColor" strokeWidth="1.3"/>
      </svg>
    ),
  },
  {
    number: "07",
    title: "Guided Onboarding",
    desc: "Step-by-step interactive walkthrough for pipeline configuration, report interpretation, and RAG interaction.",
    tag: "UX",
    icon: (
      <svg viewBox="0 0 20 20" fill="none" width="18" height="18">
        <circle cx="10" cy="7" r="3" stroke="currentColor" strokeWidth="1.4"/>
        <path d="M4 17c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
        <path d="M14 2l1.5 1.5L14 5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
];

export default function Features() {
  return (
    <section id="features" className="section features">
      <div className="section-inner features__inner">

        {/* left: sticky header */}
        <div className="features__left">
          <div className="section-label reveal">Scroll 7</div>
          <h2 className="section-heading reveal reveal-delay-1">
            Platform<br /><span>Features</span>
          </h2>
          <p className="section-subheading reveal reveal-delay-2">
            Seven enterprise-grade capabilities working together to deliver
            verified, grounded market intelligence at scale.
          </p>

          {/* stat */}
          <div className="features__stat reveal reveal-delay-3">
            <div className="features__stat-value">7</div>
            <div className="features__stat-label">Core Capabilities</div>
          </div>
        </div>

        {/* right: feature cards grid */}
        <div className="features__grid" aria-label="Feature list">
          {features.map((f, i) => (
            <div
              key={f.number}
              className={`features__card reveal${f.wide ? " features__card--wide" : ""}`}
              style={{ transitionDelay: `${0.06 * i}s` }}
            >
              <span className="features__card-num">{f.number}</span>

              <span className="features__card-icon" aria-hidden="true">
                {f.icon}
              </span>

              <div className="features__card-body">
                <span className="features__card-title">{f.title}</span>
                <span className="features__card-desc">{f.desc}</span>
              </div>

              <span className="features__card-badge">{f.tag}</span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}