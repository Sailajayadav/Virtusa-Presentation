import { useEffect } from "react";
import Hero from "./sections/Hero";
import Problem from "./sections/Problem";
import Overview from "./sections/Overview";
import Technology from "./sections/Technology";
import Architecture from "./sections/Architecture";
import LangGraph from "./sections/LangGraph";
import Pipeline from "./sections/Pipeline";
import Features from "./sections/Features";
import Optimization from "./sections/Optimization";
import Demo from "./sections/Demo";
import Deployment from "./sections/Deployment";
import Testing from "./sections/Testing";
import Results from "./sections/Results";
import Recap from "./sections/Recap";
import "./App.css";

function App() {
  useEffect(() => {
    // Intersection Observer for scroll-reveal animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -60px 0px" }
    );

    const revealEls = document.querySelectorAll(".reveal");
    revealEls.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="app-root">
      <Hero />
      <Problem />
      <Overview />
      <Technology />
      <Architecture />
      <LangGraph />
      <Pipeline />
      <Features />
      <Optimization />
      <Demo />
      <Deployment />
      <Testing />
      <Recap />
    </div>
  );
}

export default App;