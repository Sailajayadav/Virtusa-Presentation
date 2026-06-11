import "./Optimization.css";

const optimizations = [
  {
    number: "01",
    title: "Redis Cache",
    problem: "Repeated scraping and redundant LLM calls on every run",
    solution: "Cache reports, embeddings, and results in-memory",
    impact: "Eliminates redundant processing",
    icon: (
      <svg viewBox="0 0 20 20" fill="none" width="18" height="18">
        <ellipse cx="10" cy="5" rx="7" ry="2.5" stroke="currentColor" strokeWidth="1.4"/>
        <path d="M3 5v4c0 1.38 3.13 2.5 7 2.5S17 10.38 17 9V5" stroke="currentColor" strokeWidth="1.4"/>
        <path d="M3 9v4c0 1.38 3.13 2.5 7 2.5S17 14.38 17 13V9" stroke="currentColor" strokeWidth="1.4"/>
      </svg>
    ),
  },
  {
    number: "02",
    title: "Celery Workers",
    problem: "Long-running pipelines block API requests",
    solution: "Offload pipelines to asynchronous background workers",
    impact: "Zero frontend blocking",
    icon: (
      <svg viewBox="0 0 20 20" fill="none" width="18" height="18">
        <rect x="2" y="6" width="5" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.4"/>
        <rect x="7.5" y="4" width="5" height="12" rx="1.5" stroke="currentColor" strokeWidth="1.4"/>
        <rect x="13" y="7" width="5" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.4"/>
      </svg>
    ),
  },
  {
    number: "03",
    title: "Parallel Scraping",
    problem: "Sequential scraping makes the pipeline slow",
    solution: "Concurrent URL processing with semaphore control",
    impact: "Dramatically faster throughput",
    icon: (
      <svg viewBox="0 0 20 20" fill="none" width="18" height="18">
        <path d="M4 5v10M10 3v14M16 5v10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
        <path d="M2 5h4M8 3h4M14 5h4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
        <path d="M2 15h4M8 17h4M14 15h4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    number: "04",
    title: "API Key Rotation",
    problem: "Single key hits rate limits under concurrent load",
    solution: "Round-robin distribution across multiple API keys",
    impact: "Uninterrupted pipeline execution",
    icon: (
      <svg viewBox="0 0 20 20" fill="none" width="18" height="18">
        <path d="M3 10a7 7 0 0 1 7-7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
        <path d="M17 10a7 7 0 0 1-7 7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
        <path d="M10 3l2-2M10 3l-2-2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M10 17l2 2M10 17l-2 2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    number: "05",
    title: "Semaphore Control",
    problem: "Unbounded concurrency exhausts system resources",
    solution: "Semaphore gates limit simultaneous operations",
    impact: "Stable execution under load",
    icon: (
      <svg viewBox="0 0 20 20" fill="none" width="18" height="18">
        <rect x="6" y="9" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.4"/>
        <path d="M8 9V7a2 2 0 1 1 4 0v2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
        <circle cx="10" cy="13" r="1" fill="currentColor"/>
      </svg>
    ),
  },
  {
    number: "06",
    title: "Docker Containers",
    problem: "Inconsistent environments across dev and production",
    solution: "Fully containerised services with Docker Compose",
    impact: "Portable, reproducible deployments",
    icon: (
      <svg viewBox="0 0 20 20" fill="none" width="18" height="18">
        <rect x="2" y="8" width="4" height="4" rx="1" stroke="currentColor" strokeWidth="1.3"/>
        <rect x="8" y="8" width="4" height="4" rx="1" stroke="currentColor" strokeWidth="1.3"/>
        <rect x="14" y="8" width="4" height="4" rx="1" stroke="currentColor" strokeWidth="1.3"/>
        <rect x="5" y="4" width="4" height="4" rx="1" stroke="currentColor" strokeWidth="1.3"/>
        <rect x="11" y="4" width="4" height="4" rx="1" stroke="currentColor" strokeWidth="1.3"/>
        <path d="M1 14.5h18" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
        <path d="M16 14.5c0 1-1 2.5-3 2.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
        <path d="M17.5 12.5c1 0 1.5.5 1.5 1.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
      </svg>
    ),
  },
];

export default function Optimization() {
  return (
    <section id="optimization" className="section optimization">
      <div className="section-inner optimization__inner">

        {/* left: sticky header */}
        <div className="optimization__left">
          <div className="section-label reveal">Scroll 8</div>
          <h2 className="section-heading reveal reveal-delay-1">
            Performance<br /><span>Engineering</span>
          </h2>
          <p className="section-subheading reveal reveal-delay-2">
            Six targeted optimizations that separate production-grade
            systems from student projects.
          </p>

          <div className="optimization__stat reveal reveal-delay-3">
            <div className="optimization__stat-value">6</div>
            <div className="optimization__stat-label">Optimizations</div>
          </div>
        </div>

        {/* right: cards */}
        <div className="optimization__track" aria-label="Performance optimizations">
          {optimizations.map((item, i) => (
            <div
              key={item.number}
              className="optimization__card reveal"
              style={{ transitionDelay: `${0.06 * i}s` }}
            >
              {/* connector line between cards */}
              {i > 0 && (
                <div className="optimization__connector" aria-hidden="true">
                  <div className="optimization__connector-line" />
                </div>
              )}

              <div className="optimization__card-inner">
                {/* step number */}
                <span className="optimization__card-num">{item.number}</span>

                {/* icon */}
                <span className="optimization__card-icon" aria-hidden="true">
                  {item.icon}
                </span>

                {/* text body */}
                <div className="optimization__card-body">
                  <span className="optimization__card-title">{item.title}</span>

                  <div className="optimization__card-rows">
                    <div className="optimization__row optimization__row--problem">
                      <span className="optimization__row-label">Problem</span>
                      <span className="optimization__row-value">{item.problem}</span>
                    </div>
                    <div className="optimization__row optimization__row--solution">
                      <span className="optimization__row-label">Solution</span>
                      <span className="optimization__row-value">{item.solution}</span>
                    </div>
                    <div className="optimization__row optimization__row--impact">
                      <span className="optimization__row-label">Impact</span>
                      <span className="optimization__row-value">{item.impact}</span>
                    </div>
                  </div>
                </div>

                {/* badge */}
                <span className="optimization__card-badge">Optimised</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}