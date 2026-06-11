import { useEffect, useRef } from "react";
import "./Hero.css";

export default function Hero() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let animId;
    let W, H;
    const PARTICLE_COUNT = 72;
    const CONNECTION_DIST = 140;
    const particles = [];

    const resize = () => {
      W = canvas.width = canvas.offsetWidth;
      H = canvas.height = canvas.offsetHeight;
    };

    class Particle {
      constructor() { this.reset(true); }
      reset(init = false) {
        this.x = Math.random() * W;
        this.y = init ? Math.random() * H : Math.random() * H;
        this.vx = (Math.random() - 0.5) * 0.35;
        this.vy = (Math.random() - 0.5) * 0.35;
        this.r = Math.random() * 1.8 + 0.8;
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;
        if (this.x < 0 || this.x > W) this.vx *= -1;
        if (this.y < 0 || this.y > H) this.vy *= -1;
      }
    }

    resize();
    for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(new Particle());

    const draw = () => {
      ctx.clearRect(0, 0, W, H);

      // connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < CONNECTION_DIST) {
            const alpha = (1 - dist / CONNECTION_DIST) * 0.18;
            ctx.strokeStyle = `rgba(0,170,255,${alpha})`;
            ctx.lineWidth = 0.6;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // dots
      particles.forEach((p) => {
        p.update();
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(0,170,255,0.55)";
        ctx.fill();
      });

      animId = requestAnimationFrame(draw);
    };

    draw();
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section id="hero" className="hero">
      <canvas ref={canvasRef} className="hero__canvas" aria-hidden="true" />

      {/* top border line */}
      <div className="hero__topline" aria-hidden="true" />

      <div className="hero__content">
        {/* eyebrow */}
        <div className="hero__eyebrow animate-fade-down">
          <span className="hero__eyebrow-dot" />
          NRI Institute of Technology · Virtusa Corp
        </div>

        {/* main title */}
        <h1 className="hero__title">
          <span className="hero__title-line animate-fade-up delay-1">
            MARKET INTELLIGENCE
          </span>
          <span className="hero__title-accent animate-fade-up delay-2">
            SCOUT
          </span>
        </h1>

        {/* subtitle */}
        <p className="hero__subtitle animate-fade-up delay-3">
          Distributed Autonomous Multi-Agent<br />
          Competitive Intelligence Platform
        </p>

        {/* stat pills */}
        <div className="hero__stats animate-fade-up delay-4">
          <div className="hero__stat">
            <span className="hero__stat-value">100%</span>
            <span className="hero__stat-label">Retrieval Accuracy</span>
          </div>
          <div className="hero__stat-sep" aria-hidden="true" />
          <div className="hero__stat">
            <span className="hero__stat-value">0%</span>
            <span className="hero__stat-label">Hallucinations</span>
          </div>
          <div className="hero__stat-sep" aria-hidden="true" />
          <div className="hero__stat">
            <span className="hero__stat-value">65s</span>
            <span className="hero__stat-label">Avg. Runtime</span>
          </div>
          <div className="hero__stat-sep" aria-hidden="true" />
          <div className="hero__stat">
            <span className="hero__stat-value">Azure</span>
            <span className="hero__stat-label">Deployed</span>
          </div>
        </div>

        {/* CTA buttons */}
        <div className="hero__ctas animate-fade-up delay-5">
          <a href="#problem" className="hero__btn hero__btn--primary">
            Start Presentation
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
          <a
            href="https://market-scout.me"
            target="_blank"
            rel="noopener noreferrer"
            className="hero__btn hero__btn--ghost"
          >
            Live App
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M2 2h10v10M12 2L2 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>

        {/* scroll hint */}
        <div className="hero__scroll animate-fade-up delay-6" aria-hidden="true">
          <div className="hero__scroll-line" />
          <span>scroll</span>
        </div>
      </div>

      {/* bottom border */}
      <div className="hero__bottomline" aria-hidden="true" />
    </section>
  );
}