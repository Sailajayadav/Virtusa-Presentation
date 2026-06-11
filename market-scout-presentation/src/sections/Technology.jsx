import "./Technology.css";

const techStack = [
  {
    name: "LangGraph",
    desc: "Multi-Agent Orchestration",
    category: "AI Core",
    detail: "Graph-based agent workflows with state management, conditional routing & retry loops",
  },
  {
    name: "NVIDIA NIM",
    desc: "LLM Inference",
    category: "AI Core",
    detail: "LLaMA 3.3 70B for autonomous reasoning, planning, extraction & synthesis",
  },
  {
    name: "SBERT",
    desc: "Semantic Verification",
    category: "AI Core",
    detail: "Sentence embeddings for cross-source verification & hallucination prevention",
  },
  {
    name: "FAISS",
    desc: "Vector Retrieval",
    category: "AI Core",
    detail: "Facebook AI Similarity Search for fast RAG-based conversational retrieval",
  },
  {
    name: "Celery",
    desc: "Distributed Execution",
    category: "Infrastructure",
    detail: "Asynchronous task queue for concurrent multi-pipeline execution",
  },
  {
    name: "Redis",
    desc: "Cache & Message Broker",
    category: "Infrastructure",
    detail: "In-memory store for caching, rate limiting, queue management & session state",
  },
  {
    name: "PostgreSQL",
    desc: "Persistent Storage",
    category: "Infrastructure",
    detail: "Relational storage for reports, analytics metadata & scheduling data",
  },
  {
    name: "Docker",
    desc: "Containerization",
    category: "Infrastructure",
    detail: "Isolated containers for every service — consistent across all environments",
  },
  {
    name: "FastAPI",
    desc: "Backend APIs",
    category: "Platform",
    detail: "High-performance async Python framework handling all backend API routes",
  },
  {
    name: "React",
    desc: "Frontend Dashboard",
    category: "Platform",
    detail: "Component-based UI for intelligence reports, analytics & RAG chatbot",
  },
  {
    name: "Azure",
    desc: "Cloud Deployment",
    category: "Platform",
    detail: "VM + Static Web Apps deployment with GitHub Actions CI/CD pipelines",
  },
  {
    name: "MCP",
    desc: "Communication Layer",
    category: "Platform",
    detail: "Model Context Protocol for structured Gmail API integration & email delivery",
  },
];

const categoryColors = {
  "AI Core":       "blue",
  "Infrastructure": "green",
  "Platform":      "purple",
};

// Minimal inline SVG icons per tech
const icons = {
  LangGraph:   <svg viewBox="0 0 24 24" fill="none"><circle cx="5" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.5"/><circle cx="19" cy="6" r="2.5" stroke="currentColor" strokeWidth="1.5"/><circle cx="19" cy="18" r="2.5" stroke="currentColor" strokeWidth="1.5"/><path d="M7.4 11.1L16.7 7M7.4 12.9L16.7 17" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg>,
  "NVIDIA NIM":<svg viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.5"/><rect x="13" y="3" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.5"/><rect x="3" y="13" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.5"/><rect x="13" y="13" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.5"/></svg>,
  SBERT:       <svg viewBox="0 0 24 24" fill="none"><path d="M12 3C7 3 3 7 3 12s4 9 9 9 9-4 9-9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/><path d="M12 8v4l3 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><circle cx="19" cy="6" r="2" stroke="currentColor" strokeWidth="1.3"/></svg>,
  FAISS:       <svg viewBox="0 0 24 24" fill="none"><path d="M3 12h4M17 12h4M12 3v4M12 17v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/><circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.5"/><circle cx="12" cy="12" r="7" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2"/></svg>,
  Celery:      <svg viewBox="0 0 24 24" fill="none"><rect x="3" y="14" width="5" height="7" rx="1" stroke="currentColor" strokeWidth="1.5"/><rect x="9.5" y="9" width="5" height="12" rx="1" stroke="currentColor" strokeWidth="1.5"/><rect x="16" y="3" width="5" height="18" rx="1" stroke="currentColor" strokeWidth="1.5"/></svg>,
  Redis:       <svg viewBox="0 0 24 24" fill="none"><ellipse cx="12" cy="7" rx="8" ry="3" stroke="currentColor" strokeWidth="1.5"/><path d="M4 7v5c0 1.66 3.58 3 8 3s8-1.34 8-3V7" stroke="currentColor" strokeWidth="1.5"/><path d="M4 12v5c0 1.66 3.58 3 8 3s8-1.34 8-3v-5" stroke="currentColor" strokeWidth="1.5"/></svg>,
  PostgreSQL:  <svg viewBox="0 0 24 24" fill="none"><ellipse cx="12" cy="6" rx="8" ry="3" stroke="currentColor" strokeWidth="1.5"/><path d="M4 6v6c0 1.66 3.58 3 8 3s8-1.34 8-3V6" stroke="currentColor" strokeWidth="1.5"/><path d="M4 12v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6" stroke="currentColor" strokeWidth="1.5"/></svg>,
  Docker:      <svg viewBox="0 0 24 24" fill="none"><rect x="2" y="11" width="20" height="8" rx="2" stroke="currentColor" strokeWidth="1.5"/><rect x="5" y="8" width="4" height="3" stroke="currentColor" strokeWidth="1.3"/><rect x="10" y="8" width="4" height="3" stroke="currentColor" strokeWidth="1.3"/><rect x="10" y="5" width="4" height="3" stroke="currentColor" strokeWidth="1.3"/><path d="M18 11c1-1 3-1 3 1" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg>,
  FastAPI:     <svg viewBox="0 0 24 24" fill="none"><path d="M13 3L4 14h8l-1 7 9-11h-8l1-7z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/></svg>,
  React:       <svg viewBox="0 0 24 24" fill="none"><ellipse cx="12" cy="12" rx="10" ry="4" stroke="currentColor" strokeWidth="1.4"/><ellipse cx="12" cy="12" rx="10" ry="4" stroke="currentColor" strokeWidth="1.4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" stroke="currentColor" strokeWidth="1.4" transform="rotate(120 12 12)"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>,
  Azure:       <svg viewBox="0 0 24 24" fill="none"><path d="M13 3L4 19h6l2-4h4l-3-6 4-6h-4z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/><path d="M10 15l4 4h6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  MCP:         <svg viewBox="0 0 24 24" fill="none"><rect x="9" y="3" width="6" height="4" rx="1" stroke="currentColor" strokeWidth="1.4"/><rect x="3" y="17" width="6" height="4" rx="1" stroke="currentColor" strokeWidth="1.4"/><rect x="15" y="17" width="6" height="4" rx="1" stroke="currentColor" strokeWidth="1.4"/><path d="M12 7v4M12 11l-5 6M12 11l5 6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>,
};

export default function Technology() {
  const categories = [...new Set(techStack.map((t) => t.category))];

  return (
    <section id="technology" className="section technology">
      <div className="section-inner">

        <div className="section-label reveal">Stack</div>
        <h2 className="section-heading reveal reveal-delay-1">
          Technology <span>Stack</span>
        </h2>
        <p className="section-subheading reveal reveal-delay-2">
          Every layer purpose-built — from LLM orchestration to cloud deployment.
        </p>

        {/* category legend */}
        <div className="tech__legend reveal reveal-delay-3">
          {categories.map((cat) => (
            <div key={cat} className="tech__legend-item">
              <span className={`tech__legend-dot tech__legend-dot--${categoryColors[cat]}`} aria-hidden="true" />
              <span>{cat}</span>
            </div>
          ))}
        </div>

        {/* grid */}
        <div className="tech__grid">
          {techStack.map((tech, i) => {
            const color = categoryColors[tech.category];
            return (
              <div
                key={tech.name}
                className={`tech__card tech__card--${color} reveal`}
                style={{ transitionDelay: `${0.05 * (i % 8)}s` }}
              >
                <div className="tech__card-top">
                  <span className={`tech__icon tech__icon--${color}`} aria-hidden="true">
                    {icons[tech.name]}
                  </span>
                  <span className={`tech__cat-dot tech__cat-dot--${color}`} aria-hidden="true" />
                </div>
                <h3 className="tech__name">{tech.name}</h3>
                <p className="tech__desc">{tech.desc}</p>
                <p className="tech__detail">{tech.detail}</p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}