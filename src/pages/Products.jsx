import React, { useEffect } from 'react';
import Link from 'next/link';

export default function Products() {
  useEffect(() => {
    document.title = "Products — LikeOn Tech | Quantum-Safe ICT Solutions";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", "Explore LikeOn Tech's QNimAlpha suite — a cohesive ecosystem of quantum-safe and AI-driven platforms.");
    }
  }, []);

  return (
    <div className="products-page fade-in-up">
      {/* Hero Section */}
      <section className="section quantum-grid-bg products-hero">
        <div className="container text-center">
          <span className="badge">Innovations</span>
          <h1>Our Products &amp; <span className="shimmer-text">Solutions</span></h1>
          <p className="hero-subtext">
            Enterprise platforms engineering the intersection of post-quantum cryptography, agentic AI, and distributed systems.
          </p>
          <div className="hero-image-container flex-center" style={{ marginTop: '2.5rem' }}>
            <img 
              src="/quantum_hardware.png" 
              alt="Quantum safe hardware key distribution" 
              className="pulse-glow-box" 
              style={{ maxWidth: '500px', width: '100%', borderRadius: 'var(--radius-lg)', border: '1px solid rgba(6, 182, 212, 0.25)', boxShadow: 'var(--shadow-lg)' }} 
            />
          </div>
        </div>
      </section>

      {/* QNimAlpha Suite */}
      <section className="section section-alt qnimalpha-suite-section">
        <div className="container">
          <div className="section-header text-center">
            <span className="badge">The QNimAlpha Suite</span>
            <h2>A cohesive ecosystem of quantum-safe and AI-driven platforms.</h2>
          </div>

          <div className="grid-2 suite-grid">
            {/* QNimAlpha Gateway */}
            <div className="card suite-card" id="gateway">
              <span className="suite-icon">📊</span>
              <h3>QNimAlpha Gateway</h3>
              <span className="suite-type">Quantum Machine Learning</span>
              <p>
                QNimAlpha Gateway utilizes quantum-inspired ML algorithms to model financial risk, conduct predictive analytics, and process high-speed data streams for time-to-insight reductions.
              </p>
              <Link href="/products/qnimalpha-gateway" className="suite-link">Learn about the Gateway &rarr;</Link>
            </div>

            {/* QNimAlpha Shield */}
            <div className="card suite-card" id="shield">
              <span className="suite-icon">🔒</span>
              <h3>QNimAlpha Shield</h3>
              <span className="suite-type">PQC Key Management</span>
              <p>
                Advanced post-quantum cryptographic key storage, key generation (QRNG support), and secure vaulting designed to protect B2B data assets over 30-to-50 year lifecycles.
              </p>
              <Link href="/quantum-security" className="suite-link">Explore PQC Cryptography &rarr;</Link>
            </div>

            {/* QNimAlpha Sense */}
            <div className="card suite-card" id="sense">
              <span className="suite-icon">📡</span>
              <h3>QNimAlpha Sense</h3>
              <span className="suite-type">Quantum Sensing Interface</span>
              <p>
                High-precision hardware-software interface layer for secure IoT pipelines, quantum communication nodes, and optical encryption switching systems.
              </p>
              <Link href="/contact" className="suite-link">Request Sensing Specs &rarr;</Link>
            </div>

            {/* QNimAlpha Atlas */}
            <div className="card suite-card" id="atlas">
              <span className="suite-icon">🤖</span>
              <h3>QNimAlpha Atlas</h3>
              <span className="suite-type">Agentic AI Workflows</span>
              <p>
                Deploy autonomous multi-agent AI systems that automate operations, orchestrate complex data ETL pipelines, and conduct threat assessment monitoring in real-time.
              </p>
              <Link href="/services/generative-ai" className="suite-link">Explore Agentic AI &rarr;</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Core Enterprise Solutions */}
      <section className="section enterprise-solutions-section">
        <div className="container">
          <div className="section-header text-center">
            <span className="badge">Capabilities</span>
            <h2>Enterprise Dev &amp; Security Services</h2>
          </div>

          <div className="grid-3 solutions-grid">
            {/* Gen AI */}
            <div className="card solution-card">
              <h3>Generative AI</h3>
              <p>
                Our Generative AI practice builds intelligent, adaptive AI systems — from LLM-powered automation to agentic workflows and retrieval-augmented generation (RAG). We deploy AI that makes real business decisions, not just demos.
              </p>
              <Link href="/services/generative-ai" className="solution-link">Generative AI Details &rarr;</Link>
            </div>

            {/* Web Dev */}
            <div className="card solution-card">
              <h3>Web Development</h3>
              <p>
                We build high-performance websites and digital products — from corporate portals to SaaS platforms. Every project is built with scalability, speed, and UX at its core. WordPress, React, Next.js, and custom stacks.
              </p>
              <Link href="/website-development-digital-marketing" className="solution-link">Web Dev Details &rarr;</Link>
            </div>

            {/* Blockchain */}
            <div className="card solution-card">
              <h3>Blockchain</h3>
              <p>
                Enterprise blockchain solutions: smart contracts, DeFi infrastructure, supply chain transparency, and NFT platforms. We build on Ethereum, Hyperledger Fabric, and Solana.
              </p>
              <Link href="/blockchain" className="solution-link">Blockchain Details &rarr;</Link>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .products-hero {
          padding: 6rem 0 4rem;
        }
        .hero-subtext {
          font-size: 1.2rem;
          max-width: 600px;
          margin: 0 auto;
        }

        /* Flagship Card */
        .flagship-card {
          border-color: rgba(6, 182, 212, 0.25) !important;
          box-shadow: 0 20px 40px rgba(6, 182, 212, 0.1) !important;
          padding: 3rem !important;
          text-align: left;
        }
        .flagship-badge {
          display: inline-block;
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          background: rgba(6, 182, 212, 0.1);
          color: var(--accent-cyan);
          padding: 0.35rem 0.85rem;
          border-radius: 4px;
          margin-bottom: 1.5rem;
        }
        .flagship-grid {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 4rem;
          align-items: center;
        }
        @media (max-width: 1024px) {
          .flagship-grid {
            grid-template-columns: 1fr;
          }
        }
        .product-category {
          display: block;
          font-size: 1.1rem;
          color: var(--accent-teal);
          font-weight: 600;
          margin-top: -0.5rem;
          margin-bottom: 1.5rem;
        }
        .flagship-info .desc {
          font-size: 1.1rem;
          color: var(--text-primary);
        }
        .technical-highlight {
          border-left: 3px solid var(--accent-cyan);
          padding-left: 1rem;
          margin-bottom: 1.5rem;
          font-size: 0.95rem;
        }
        .spec-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          margin-bottom: 2rem;
          font-size: 0.92rem;
        }
        .spec-list li strong {
          color: var(--text-primary);
        }
        .btn-group {
          display: flex;
          gap: 1rem;
        }

        /* 3D Rotating CSS Cube Visual */
        .cube-3d-visual {
          position: relative;
          width: 160px;
          height: 160px;
          transform-style: preserve-3d;
          animation: spinCube 12s infinite linear;
        }
        .cube-face {
          position: absolute;
          width: 160px;
          height: 160px;
          background: rgba(6, 182, 212, 0.1);
          border: 2px solid rgba(6, 182, 212, 0.4);
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: var(--font-heading);
          font-weight: 700;
          font-size: 1rem;
          color: var(--accent-cyan);
          box-shadow: inset 0 0 20px rgba(6, 182, 212, 0.2);
        }
        .cube-face.front  { transform: rotateY(0deg) translateZ(80px); }
        .cube-face.back   { transform: rotateY(180deg) translateZ(80px); }
        .cube-face.left   { transform: rotateY(-90deg) translateZ(80px); }
        .cube-face.right  { transform: rotateY(90deg) translateZ(80px); }
        .cube-face.top    { transform: rotateX(90deg) translateZ(80px); }
        .cube-face.bottom { transform: rotateX(-90deg) translateZ(80px); }

        @keyframes spinCube {
          0% { transform: rotateX(0deg) rotateY(0deg); }
          100% { transform: rotateX(360deg) rotateY(360deg); }
        }

        /* Suite cards */
        .suite-card {
          text-align: left;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }
        .suite-icon {
          font-size: 2.2rem;
          margin-bottom: 1rem;
        }
        .suite-type {
          font-size: 0.85rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--accent-teal);
          margin-bottom: 1rem;
        }
        .suite-card p {
          font-size: 0.95rem;
          margin-bottom: 1.5rem;
          flex: 1;
        }
        .suite-link {
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--accent-cyan);
        }

        /* Solutions grid */
        .solution-card {
          text-align: left;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          height: 100%;
        }
        .solution-card h3 {
          margin-bottom: 1rem;
          color: var(--accent-cyan);
        }
        .solution-card p {
          font-size: 0.92rem;
          margin-bottom: 1.5rem;
          flex: 1;
          line-height: 1.5;
        }
        .solution-link {
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--text-primary);
        }
      `}</style>
    </div>
  );
}

