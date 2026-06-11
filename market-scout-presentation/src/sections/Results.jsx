// src/sections/Results.jsx

const metrics = [
  { value: "100%", label: "Retrieval Accuracy" },
  { value: "100%", label: "HTTP Success Rate" },
  { value: "0%", label: "Hallucination Rate" },
  { value: "0", label: "Service Crashes" },
  { value: "65s", label: "Average Runtime" },
  { value: "81%", label: "Pipeline Success Rate" }
];

export default function Results() {
  return (
    <section id="results" className="min-h-screen px-10 py-24">

      <h1 className="text-6xl font-bold text-center mb-20">
        Performance Results
      </h1>

      <div className="grid md:grid-cols-3 gap-6">

        {metrics.map((metric, index) => (
          <div
            key={index}
            className="bg-[#0f172a] p-10 rounded-2xl text-center"
          >
            <div className="text-5xl font-bold text-cyan-400">
              {metric.value}
            </div>

            <div className="mt-4">
              {metric.label}
            </div>
          </div>
        ))}

      </div>

    </section>
  );
}