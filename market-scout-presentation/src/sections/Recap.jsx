// src/sections/Recap.jsx
import { useEffect, useRef, useState } from "react";
import "./Recap.css";

const achievements = [
  { label: "Multi-Agent AI System",      tag: "LangGraph" },
  { label: "LangGraph Orchestration",    tag: "Planner → Critic" },
  { label: "RAG Assistant",              tag: "FAISS + SBERT" },
  { label: "Azure Deployment",           tag: "Production" },
  { label: "Security & Guardrails",      tag: "OWASP" },
  { label: "Observability Stack",        tag: "Prometheus" },
  { label: "Production Infrastructure",  tag: "Docker + CI/CD" },
  { label: "Validated Through Testing",  tag: "100% RAG accuracy" },
];

function CheckIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" width="14" height="14" aria-hidden="true">
      <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.3" />
      <path d="M5 8l2 2 4-4" stroke="currentColor" strokeWidth="1.4"
        strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Particle({ style }) {
  return <span className="recap__particle" style={style} aria-hidden="true" />;
}

export default function Recap() {
  const [visible, setVisible] = useState(false);
  const [stamped, setStamped] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          setTimeout(() => setStamped(true), 900);
        }
      },
      { threshold: 0.25 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const particles = Array.from({ length: 18 }, (_, i) => ({
    left: `${8 + (i * 5.3) % 84}%`,
    top: `${10 + (i * 7.7) % 75}%`,
    animationDelay: `${(i * 0.17).toFixed(2)}s`,
    animationDuration: `${2.8 + (i % 4) * 0.5}s`,
    width: `${2 + (i % 3)}px`,
    height: `${2 + (i % 3)}px`,
    opacity: 0.12 + (i % 5) * 0.06,
  }));

  return (
    <section
      id="recap"
      className={`section recap${visible ? " recap--visible" : ""}`}
      ref={sectionRef}
    >
      {/* ambient particles */}
      {particles.map((p, i) => <Particle key={i} style={p} />)}

      <div className="section-inner recap__inner">

        {/* top label */}
        <div className="section-label recap__eyebrow">Project summary</div>

        {/* main title */}
        <div className="recap__title-wrap">
          <h2 className="recap__title">
            Market Intelligence<br />
            <span className="recap__title-accent">Scout</span>
          </h2>
          <div className="recap__title-line" aria-hidden="true" />
        </div>

        {/* achievement grid */}
        <ul className="recap__grid" role="list">
          {achievements.map((item, i) => (
            <li
              key={item.label}
              className="recap__item"
              style={{ animationDelay: `${0.1 + i * 0.08}s` }}
            >
              <span className="recap__item-check"><CheckIcon /></span>
              <span className="recap__item-label">{item.label}</span>
              <span className="recap__item-tag">{item.tag}</span>
            </li>
          ))}
        </ul>

        {/* stamp */}
        <div className={`recap__stamp-wrap${stamped ? " recap__stamp-wrap--go" : ""}`} aria-hidden="true">
          <div className="recap__stamp">
            <div className="recap__stamp-ring" />
            <div className="recap__stamp-ring recap__stamp-ring--2" />
            <div className="recap__stamp-inner">
              <div className="recap__stamp-line1">Production</div>
              <div className="recap__stamp-line2">DEPLOYED</div>
              <div className="recap__stamp-line3">✦ Validated ✦</div>
            </div>
          </div>
        </div>

        {/* thank you */}
        <div className="recap__thanks">
          <p className="recap__thanks-label">From the team</p>
          <h3 className="recap__thanks-heading">Thank You</h3>
          <p className="recap__thanks-sub">
            Built with LangGraph, NVIDIA NIM, RAG, Celery, and a lot of late nights.
          </p>
        </div>

        {/* bottom bar */}
        <div className="recap__bar" aria-hidden="true">
          <div className="recap__bar-track">
            <div className="recap__bar-fill" />
          </div>
          <span className="recap__bar-label">market-scout.me</span>
        </div>

      </div>
    </section>
  );
}