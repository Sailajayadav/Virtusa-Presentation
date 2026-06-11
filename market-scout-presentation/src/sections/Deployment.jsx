import "./Deployment.css";

const cicdSteps = [
  {
    key: "github",
    label: "GitHub",
    sublabel: "Source repository",
    icon: (
      <svg viewBox="0 0 20 20" fill="none" width="18" height="18" aria-hidden="true">
        <path
          d="M10 2a8 8 0 0 0-2.53 15.59c.4.07.55-.17.55-.38v-1.33c-2.23.48-2.7-1.07-2.7-1.07-.36-.92-.89-1.17-.89-1.17-.73-.5.05-.49.05-.49.8.06 1.23.83 1.23.83.71 1.22 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.83-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.22 2.2.82A7.67 7.67 0 0 1 10 6.84c.68 0 1.36.09 2 .27 1.52-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48v2.19c0 .21.14.46.55.38A8 8 0 0 0 10 2z"
          stroke="currentColor"
          strokeWidth="0.5"
          fill="currentColor"
        />
      </svg>
    ),
  },
  {
    key: "actions",
    label: "GitHub Actions",
    sublabel: "CI/CD automation",
    icon: (
      <svg viewBox="0 0 20 20" fill="none" width="18" height="18" aria-hidden="true">
        <circle cx="10" cy="10" r="2" stroke="currentColor" strokeWidth="1.4" />
        <path d="M10 3v2M10 15v2M3 10h2M15 10h2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M5.05 5.05l1.42 1.42M13.54 13.54l1.41 1.41M5.05 14.95l1.42-1.41M13.54 6.46l1.41-1.41" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    key: "docker",
    label: "Docker",
    sublabel: "Containerised build",
    icon: (
      <svg viewBox="0 0 20 20" fill="none" width="18" height="18" aria-hidden="true">
        <rect x="2" y="8" width="4" height="4" rx="1" stroke="currentColor" strokeWidth="1.3" />
        <rect x="8" y="8" width="4" height="4" rx="1" stroke="currentColor" strokeWidth="1.3" />
        <rect x="14" y="8" width="4" height="4" rx="1" stroke="currentColor" strokeWidth="1.3" />
        <rect x="5" y="4" width="4" height="4" rx="1" stroke="currentColor" strokeWidth="1.3" />
        <rect x="11" y="4" width="4" height="4" rx="1" stroke="currentColor" strokeWidth="1.3" />
        <path d="M1 14.5h18" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M16 14.5c0 1-1 2.5-3 2.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        <path d="M17.5 12.5c1 0 1.5.5 1.5 1.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    key: "azure",
    label: "Azure VM",
    sublabel: "Ubuntu cloud server",
    icon: (
      <svg viewBox="0 0 20 20" fill="none" width="18" height="18" aria-hidden="true">
        <path d="M3 13.5L7.5 4l4 7H8l-1.5 2.5H3z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
        <path d="M8.5 13.5h8.5l-4-7-2 3.5" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    key: "nginx",
    label: "Nginx + SSL",
    sublabel: "Reverse proxy & Certbot",
    icon: (
      <svg viewBox="0 0 20 20" fill="none" width="18" height="18" aria-hidden="true">
        <path d="M10 2L3 5v5c0 4.1 3 7.7 7 8.9C14 17.7 17 14.1 17 10V5L10 2z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M7 10l2 2 4-4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    key: "cloudflare",
    label: "Cloudflare DNS",
    sublabel: "Domain routing & CDN",
    icon: (
      <svg viewBox="0 0 20 20" fill="none" width="18" height="18" aria-hidden="true">
        <circle cx="10" cy="10" r="7.5" stroke="currentColor" strokeWidth="1.4" />
        <path d="M10 2.5c0 0-3.5 3-3.5 7.5s3.5 7.5 3.5 7.5M10 2.5c0 0 3.5 3 3.5 7.5S10 17.5 10 17.5" stroke="currentColor" strokeWidth="1.3" />
        <path d="M2.5 10h15" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        <path d="M3.5 6.5h13M3.5 13.5h13" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    key: "domain",
    label: "Custom Domain",
    sublabel: "market-scout.me",
    icon: (
      <svg viewBox="0 0 20 20" fill="none" width="18" height="18" aria-hidden="true">
        <rect x="2" y="5" width="16" height="12" rx="2" stroke="currentColor" strokeWidth="1.4" />
        <path d="M2 9h16" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        <circle cx="5.5" cy="7" r="1" fill="currentColor" />
        <circle cx="8.5" cy="7" r="1" fill="currentColor" />
      </svg>
    ),
  },
];

const services = [
  { label: "FastAPI Backend",    url: "api.market-scout.me" },
  { label: "React Frontend",     url: "market-scout.me" },
  { label: "Prometheus Metrics", url: "metrics.market-scout.me" },
  { label: "Flower Dashboard",   url: "flower.market-scout.me" },
  { label: "Grafana Monitoring", url: "grafana.market-scout.me" },
];

const infra = [
  { label: "Runtime",    value: "Ubuntu 22.04 LTS" },
  { label: "Containers", value: "Docker Compose" },
  { label: "SSL",        value: "Certbot / Let's Encrypt" },
  { label: "CI/CD",      value: "GitHub Actions" },
  { label: "Registry",   value: "GitHub Container Registry" },
  { label: "Monitoring", value: "Prometheus + Grafana" },
  { label: "CDN",        value: "Cloudflare DNS + CDN" },
];

export default function Deployment() {
  return (
    <section id="deployment" className="section deployment">
      <div className="section-inner deployment__inner">

        {/* ── left: sticky header ── */}
        <div className="deployment__left">
          <div className="section-label reveal">Infrastructure</div>
          <h2 className="section-heading reveal reveal-delay-1">
            Cloud<br /><span>Deployment</span>
          </h2>
          <p className="section-subheading reveal reveal-delay-2">
            Production-grade infrastructure on Microsoft Azure —
            fully containerised, SSL-secured, and CI/CD automated.
          </p>

          <div className="deployment__stat reveal reveal-delay-3">
            <div className="deployment__stat-value">24/7</div>
            <div className="deployment__stat-label">Cloud uptime</div>
          </div>
        </div>

        {/* ── right: scrollable content ── */}
        <div className="deployment__right">

          {/* CI/CD pipeline flow */}
          <div className="deployment__block reveal reveal-delay-1">
            <p className="deployment__block-label">Deployment pipeline</p>
            <div className="deployment__flow" role="list" aria-label="Deployment pipeline steps">
              {cicdSteps.map((step, i) => (
                <div key={`${step.key}-${i}`} className="deployment__flow-item" role="listitem">
                  {i > 0 && (
                    <div className="deployment__flow-connector" aria-hidden="true">
                      <div className="deployment__flow-line">
                        <div className="deployment__flow-dot" />
                      </div>
                      <svg viewBox="0 0 8 8" fill="none" width="8" height="8">
                        <path d="M2 4h4M4 2l2 2-2 2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  )}
                  <div className="deployment__flow-node" style={{ animationDelay: `${i * 0.1}s` }}>
                    <span className="deployment__flow-icon">{step.icon}</span>
                    <span className="deployment__flow-label">{step.label}</span>
                    <span className="deployment__flow-sub">{step.sublabel}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* live services + infra specs */}
          <div className="deployment__cols">

            <div className="deployment__block reveal reveal-delay-2">
              <p className="deployment__block-label">Live services</p>
              <div className="deployment__services">
                {services.map(svc => (
                  <div key={svc.label} className="deployment__service">
                    <span className="deployment__service-dot" aria-hidden="true" />
                    <div className="deployment__service-text">
                      <span className="deployment__service-name">{svc.label}</span>
                      <a
                        href={`https://${svc.url}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="deployment__service-url"
                      >
                        {svc.url}
                      </a>
                    </div>
                    <span className="deployment__service-badge">Live</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="deployment__block reveal reveal-delay-3">
              <p className="deployment__block-label">Infrastructure</p>
              <div className="deployment__infra">
                {infra.map(row => (
                  <div key={row.label} className="deployment__infra-row">
                    <span className="deployment__infra-key">{row.label}</span>
                    <span className="deployment__infra-val">{row.value}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}   