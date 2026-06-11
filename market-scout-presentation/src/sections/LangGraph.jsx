import langgraph from "../assets/langgraph.png";
import "./LangGraph.css";

const agentPattern = [
  { step: "Planner",  desc: "Decomposes objectives into search strategies" },
  { step: "Executor", desc: "Runs agents, scrapers & validation nodes"      },
  { step: "Critic",   desc: "Evaluates output quality & triggers retries"   },
  { step: "Memory",   desc: "Persists state across the full workflow"        },
];

const nodeTypes = [
  { label: "Agent Nodes",      hint: "LLM-driven reasoning",      color: "blue"   },
  { label: "Processing Nodes", hint: "Deterministic validation",  color: "green"  },
  { label: "Router Nodes",     hint: "Conditional branching",     color: "purple" },
  { label: "Memory Nodes",     hint: "State persistence",         color: "yellow" },
];

export default function LangGraph() {
  return (
    <section id="langgraph" className="section langgraph">
      <div className="section-inner">

        {/* header */}
        <div className="section-label reveal">Scroll 5</div>
        <h2 className="section-heading reveal reveal-delay-1">
          LangGraph <span>Orchestration</span>
        </h2>
        <p className="section-subheading reveal reveal-delay-2">
          The brain of Market Scout — a stateful graph engine that
          coordinates every agent, validates every output, and recovers
          from every failure.
        </p>

        

        {/* diagram — white bg since image is a light-mode diagram */}
        <div className="lg__frame reveal reveal-delay-4">

          {/* top bar */}
          <div className="lg__bar">
            <div className="lg__bar-dots" aria-hidden="true">
              <span className="lg__dot lg__dot--red"    />
              <span className="lg__dot lg__dot--yellow" />
              <span className="lg__dot lg__dot--green"  />
            </div>
            <span className="lg__bar-title">
              LangGraph · Multi-Agent Workflow State Machine
            </span>
            <span className="lg__bar-badge">GraphState</span>
          </div>

          {/* image on white */}
          <div className="lg__img-wrap">
            <img
              src={langgraph}
              alt="LangGraph multi-agent orchestration diagram showing the Planner, Executor, Critic and Memory workflow with node connections"
              className="lg__img"
            />
          </div>

        </div>

        {/* node type legend */}
        <div className="lg__legend reveal reveal-delay-5">
          {nodeTypes.map(({ label, hint, color }) => (
            <div key={label} className={`lg__legend-item lg__legend-item--${color}`}>
              <span className={`lg__legend-dot lg__legend-dot--${color}`} aria-hidden="true" />
              <div>
                <div className="lg__legend-label">{label}</div>
                <div className="lg__legend-hint">{hint}</div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}