import "./Overview.css";

const companies = ["Google", "OpenAI", "Microsoft", "Anthropic", "Meta"];

const outputs = [
  { label: "Executive Intelligence Report", icon: "doc" },
  { label: "Confidence Scores", icon: "score" },
  { label: "RAG Conversational Q&A", icon: "chat" },
  { label: "Comparative Analysis", icon: "compare" },
];

function DocIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <rect x="2" y="1" width="11" height="14" rx="2" stroke="currentColor" strokeWidth="1.3"/>
      <path d="M5 6h7M5 9h7M5 12h4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
      <path d="M13 1v4h3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}
function ScoreIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path d="M2 13l4-4 3 3 4-5 3 2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="14" cy="4" r="2.5" stroke="currentColor" strokeWidth="1.3"/>
    </svg>
  );
}
function ChatIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path d="M3 3h12a1 1 0 011 1v7a1 1 0 01-1 1H6l-3 3V4a1 1 0 011-1z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/>
    </svg>
  );
}
function CompareIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <rect x="2" y="4" width="6" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.3"/>
      <rect x="10" y="4" width="6" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.3"/>
      <path d="M8 9h2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
    </svg>
  );
}

const iconMap = { doc: DocIcon, score: ScoreIcon, chat: ChatIcon, compare: CompareIcon };

export default function Overview() {
  return (
    <section id="overview" className="section overview">
      <div className="section-inner">

        {/* eyebrow + heading */}
        <div className="overview__header">
          <div className="section-label reveal">What is Market Scout?</div>
          <h2 className="section-heading reveal reveal-delay-1">
            Any company. Any market.<br />
            <span>Intelligence in 65 seconds.</span>
          </h2>
        </div>

        {/* animated flow diagram */}
        <div className="overview__flow reveal reveal-delay-2" aria-label="Market Scout pipeline: companies flow in, intelligence flows out">

          {/* INPUT — company names */}
          <div className="overview__col overview__col--inputs">
            <div className="overview__col-label">Input</div>
            {companies.map((name, i) => (
              <div
                key={name}
                className="overview__company"
                style={{ animationDelay: `${i * 0.12}s` }}
              >
                {name}
              </div>
            ))}
          </div>

          {/* ARROW left */}
          <div className="overview__arrow" aria-hidden="true">
            <div className="overview__arrow-track">
              <div className="overview__arrow-dot" />
            </div>
            <svg className="overview__arrow-head" width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M1 7h11M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>

          {/* CENTER — Market Scout core */}
          <div className="overview__core">
            <div className="overview__core-ring" aria-hidden="true" />
            <div className="overview__core-ring overview__core-ring--2" aria-hidden="true" />
            <div className="overview__core-inner">
              <div className="overview__core-label">Market Intelligence</div>
              <div className="overview__core-name">SCOUT</div>
              <div className="overview__core-tags">
                <span className="tag tag-accent">LangGraph</span>
                <span className="tag tag-accent">NVIDIA NIM</span>
                <span className="tag tag-accent">RAG</span>
              </div>
            </div>
          </div>

          {/* ARROW right */}
          <div className="overview__arrow" aria-hidden="true">
            <div className="overview__arrow-track">
              <div className="overview__arrow-dot overview__arrow-dot--delay" />
            </div>
            <svg className="overview__arrow-head" width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M1 7h11M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>

          {/* OUTPUT — intelligence products */}
          <div className="overview__col overview__col--outputs">
            <div className="overview__col-label">Output</div>
            {outputs.map(({ label, icon }, i) => {
              const Icon = iconMap[icon];
              return (
                <div
                  key={label}
                  className="overview__output"
                  style={{ animationDelay: `${0.2 + i * 0.1}s` }}
                >
                  <span className="overview__output-icon"><Icon /></span>
                  <span>{label}</span>
                </div>
              );
            })}
          </div>

        </div>

        {/* prose description */}
        <div className="overview__prose reveal reveal-delay-3">
          <p>
            Market Intelligence Scout is a <strong>Distributed Autonomous
            Multi-Agent Intelligence Platform</strong> designed to help
            organizations continuously monitor competitor technical
            developments. The platform automatically discovers, verifies,
            scores, and summarizes technical signals from public sources —
            enabling decision makers to stay ahead of market competition.
          </p>
        </div>

      </div>
    </section>
  );
}