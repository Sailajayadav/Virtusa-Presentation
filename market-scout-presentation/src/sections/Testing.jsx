// src/sections/Testing.jsx
import "./Testing.css";
import TestingCarousel from "../components/TestingCarousel";

const functional = [
  "Guardrails",
  "Search Agent",
  "Scraper Agent",
  "Email Delivery",
  "End-to-End Pipeline",
  "Celery Concurrency",
];

const rag = [
  { label: "Retrieval accuracy",      value: "100%" },
  { label: "Semantic success",         value: "100%" },
  { label: "Incorrect retrieval",      value: "0%" },
  { label: "Hallucination prevention", value: "100%" },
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

export default function Testing() {
  return (
    <section id="testing" className="section testing">
      <div className="section-inner">

        <div className="testing__header">
          <div className="section-label reveal">Quality assurance</div>
          <h2 className="section-heading reveal reveal-delay-1">
            Testing &amp;<br /><span>Validation</span>
          </h2>
          <p className="section-subheading testing__subheading reveal reveal-delay-2">
            Every pipeline stage is independently validated — from
            guardrails to end-to-end execution — before production deployment.
          </p>
        </div>

        <div className="testing__carousel reveal reveal-delay-2">
          <TestingCarousel />
        </div>

      </div>
    </section>
  );
}