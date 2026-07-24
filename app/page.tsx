import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "What is NextEdge AI? | NextEdge AI",
  description: "A simple overview of NextEdge AI for demos, prospects, and onboarding.",
};

export default function Home() {
  return (
    <main className="page">
      <header className="hero">
        <p className="eyebrow">NextEdge AI</p>
        <h1>What is NextEdge AI?</h1>
        <p className="lead">
          NextEdge AI is a white-label platform for teams who want faster, safer,
          and reusable AI-powered data and workflow products.
        </p>
      </header>

      <section className="card">
        <h2>In plain language</h2>
        <p>
          Think of it as a control room for AI workflows. It connects your
          business apps, runs AI operations through consistent connectors, and
          gives you a shared workspace to automate work that used to be manual.
        </p>
      </section>

      <section className="grid">
        <article className="tile">
          <h3>What it can do today</h3>
          <ul>
            <li>
              Run AI chat and assistant-style interactions across configured tools.
            </li>
            <li>Track connectors, jobs, and sync status in one place.</li>
            <li>Keep a clean tenant structure for each client/project context.</li>
          </ul>
        </article>

        <article className="tile">
          <h3>Why teams use it</h3>
          <ul>
            <li>Faster demos with reusable branded workflows.</li>
            <li>Centralized governance for AI tool usage and operations.</li>
            <li>Clear path from prototype to scalable product build.</li>
          </ul>
        </article>

        <article className="tile">
          <h3>How this version is set up</h3>
          <ul>
            <li>Cleanly branded as <strong>NextEdge AI</strong>.</li>
            <li>Public site is built for sharing with partners and stakeholders.</li>
            <li>Designed to sit on AWS and extend toward enterprise deployment.</li>
          </ul>
        </article>
      </section>

      <section className="card">
        <h2>Need the next page?</h2>
        <p>
          I can add a full product landing page next with pricing blocks,
          roadmap, and contact actions.
        </p>
      </section>
    </main>
  );
}