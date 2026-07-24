import React, { useEffect } from 'react';
import Link from 'next/link';

export default function GenerativeAIService() {
  useEffect(() => {
    document.title = "Generative AI Solutions & Agentic Workflows — LikeOn Tech";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", "LikeOn Tech's Generative AI practice builds LLM integrations, RAG systems, and autonomous multi-agent workflows (Qbitel Atlas) for enterprises.");
    }
  }, []);

  return (
    <div className="gen-ai-page fade-in-up">
      {/* Hero */}
      <section className="section quantum-grid-bg ai-hero">
        <div className="container text-center">
          <span className="badge">AI Practice</span>
          <h1>Generative AI &amp; <br /><span className="shimmer-text">Agentic Workflows</span></h1>
          <p className="hero-subtext">
            Designing, building, and deploying autonomous AI systems that execute decisions, automate workflows, and interact securely with your database layers.
          </p>
        </div>
      </section>

      {/* Overview */}
      <section className="section section-alt ai-overview-section">
        <div className="container grid-2">
          <div className="ai-content text-left">
            <span className="badge badge-green">Capabilities</span>
            <h2>Deploy Decision-Making AI</h2>
            <p className="lead-p">
              We build intelligent, adaptive AI systems that move beyond simple chat bubbles to execute real business processes.
            </p>
            <p>
              Our Generative AI practice assists enterprises in fine-tuning Large Language Models (LLMs), building Retrieval-Augmented Generation (RAG) structures, and orchestrating multi-agent networks using our <strong>Qbitel Atlas</strong> workflow engine.
            </p>
            <p>
              By combining AI intelligence with secure databases, we deploy applications that handle compliance reviews, automate customer support streams, and parse heavy documentation securely.
            </p>
          </div>

          <div className="ai-visual flex-center">
            {/* CSS Agentic Network Node Visual */}
            <div className="agent-graphic card">
              <div className="agent-node main pulse-glow-box">Atlas Agent</div>
              <div className="agent-lines">
                <span className="al-line l1"></span>
                <span className="al-line l2"></span>
                <span className="al-line l3"></span>
              </div>
              <div className="sub-nodes">
                <span className="sub-n">RAG</span>
                <span className="sub-n">LLM</span>
                <span className="sub-n">APIs</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Target Focus areas */}
      <section className="section ai-areas-section">
        <div className="container">
          <div className="section-header text-center">
            <span className="badge">Offerings</span>
            <h2>Our AI Integration Portfolio</h2>
          </div>

          <div className="grid-3 areas-grid">
            {/* Card 1 */}
            <div className="card area-card">
              <h4>Agentic Workflows</h4>
              <p>Orchestrate multiple autonomous agents that coordinate tasks, validate outputs, and run database queries with verification loops.</p>
            </div>
            
            {/* Card 2 */}
            <div className="card area-card">
              <h4>Retrieval-Augmented Gen (RAG)</h4>
              <p>Connect LLMs to your private document storage (PDFs, wikis, SQL ledgers) to deliver precise, citation-backed answers without leaks.</p>
            </div>

            {/* Card 3 */}
            <div className="card area-card">
              <h4>LLM Fine-tuning &amp; Guardrails</h4>
              <p>Fine-tune model weights on domain-specific dictionaries and establish strict semantic guardrail checks to block hallucination vulnerabilities.</p>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .ai-hero {
          padding: 6rem 0 4rem;
        }
        .hero-subtext {
          font-size: 1.2rem;
          max-width: 600px;
          margin: 0 auto;
        }

        .ai-content {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        /* Agentic CSS Graphic */
        .agent-graphic {
          width: 100%;
          max-width: 380px;
          height: 280px;
          background: var(--bg-secondary) !important;
          border-color: rgba(6, 182, 212, 0.25) !important;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-direction: column;
        }
        .agent-node.main {
          background: var(--gradient-primary);
          color: var(--bg-primary);
          padding: 0.75rem 1.5rem;
          border-radius: var(--radius-md);
          font-weight: 700;
          font-size: 0.95rem;
          z-index: 2;
        }
        .agent-lines {
          position: absolute;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 1;
        }
        .al-line {
          position: absolute;
          background: rgba(255,255,255,0.08);
          height: 2px;
          transform-origin: 0 0;
          top: 50%;
          left: 50%;
        }
        .al-line.l1 { width: 90px; transform: rotate(-150deg); }
        .al-line.l2 { width: 90px; transform: rotate(-90deg); }
        .al-line.l3 { width: 90px; transform: rotate(-30deg); }
        
        .sub-nodes {
          display: flex;
          justify-content: space-between;
          width: 80%;
          margin-top: 5rem;
          z-index: 2;
        }
        .sub-n {
          background: var(--bg-tertiary);
          border: 1px solid var(--border-color);
          padding: 0.4rem 0.8rem;
          border-radius: var(--radius-sm);
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--accent-cyan);
        }

        .area-card {
          text-align: left;
        }
        .area-card h4 {
          color: var(--accent-cyan);
          margin-bottom: 0.5rem;
        }
        .area-card p {
          font-size: 0.9rem;
          margin-bottom: 0;
          line-height: 1.5;
        }
      `}</style>
    </div>
  );
}
