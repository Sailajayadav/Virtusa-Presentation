import architecture from "../assets/architecture.png";
import "./Architecture.css";

const layers = [
  { num: "01", label: "Users",          color: "muted" },
  { num: "02", label: "Frontend",       color: "blue"  },
  { num: "03", label: "API",            color: "blue"  },
  { num: "04", label: "Agents",         color: "accent"},
  { num: "05", label: "Validation",     color: "accent"},
  { num: "06", label: "Execution",      color: "green" },
  { num: "07", label: "Data",           color: "green" },
  { num: "08", label: "AI Services",    color: "purple"},
  { num: "09", label: "Scheduler",      color: "purple"},
  { num: "10", label: "MCP",            color: "yellow"},
  { num: "11", label: "Monitoring",     color: "yellow"},
  { num: "12", label: "Infrastructure", color: "muted" },
];

export default function Architecture() {
  return (
    <section id="architecture" className="section architecture">
      <div className="section-inner">

        {/* header */}
        <div className="section-label reveal">Scroll 4</div>
        <h2 className="section-heading reveal reveal-delay-1">
          System <span>Architecture</span>
        </h2>
        <p className="section-subheading reveal reveal-delay-2">
          Distributed Autonomous Multi-Agent Intelligence Platform —
          12 architectural layers working in concert.
        </p>

        {/* diagram frame */}
        <div className="arch__frame reveal reveal-delay-3">

          {/* top bar */}
          <div className="arch__bar arch__bar--top">
            <div className="arch__bar-dots" aria-hidden="true">
              <span className="arch__dot arch__dot--red"   />
              <span className="arch__dot arch__dot--yellow"/>
              <span className="arch__dot arch__dot--green" />
            </div>
            <span className="arch__bar-title">
              market-scout · system-architecture.png
            </span>
            <div className="arch__bar-tag">
              <span className="glow-dot" />
              Live on Azure
            </div>
          </div>

          {/* image */}
          <div className="arch__img-wrap">
            <img
              src={architecture}
              alt="Market Scout system architecture diagram showing all 12 layers from users through infrastructure"
              className="arch__img"
            />
          </div>

        </div>

        {/* layer grid */}
        <div className="arch__layers reveal reveal-delay-4">
          <div className="arch__layers-label">12 Architecture Layers</div>
          <div className="arch__layers-grid">
            {layers.map(({ num, label, color }) => (
              <div key={num} className={`arch__layer arch__layer--${color}`}>
                <span className="arch__layer-num">{num}</span>
                <span className="arch__layer-name">{label}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}