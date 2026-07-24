import React, { useEffect } from 'react';
import Link from 'next/link';

export default function TransportationLogistics() {
  useEffect(() => {
    document.title = "Transportation & Logistics Quantum Solutions — LikeOn Tech";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", "LikeOn Tech shapes the future of logistics with quantum. We design quantum-inspired routing optimizations and secure telemetry routes.");
    }
  }, []);

  return (
    <div className="logistics-industry-page fade-in-up">
      {/* Hero */}
      <section className="section quantum-grid-bg logistics-hero">
        <div className="container text-center">
          <span className="badge">Industries</span>
          <h1>Transportation &amp; <br /><span className="shimmer-text">Quantum Logistics</span></h1>
          <p className="hero-subtext">
            Solving routing optimization bottlenecks, enhancing global supply chain resiliency, and securing connected vehicle networks against cryptographic threats.
          </p>
          <div style={{ marginTop: '2.5rem' }}>
            <Link href="/quantum-assessment" className="btn btn-primary">Book Logistics Architecture Audit</Link>
          </div>
        </div>
      </section>

      {/* Core Logistics Problems & Solutions */}
      <section className="section section-alt logistics-overview-section">
        <div className="container grid-2">
          <div className="logistics-content text-left">
            <span className="badge badge-green">Supply Chain Optimization</span>
            <h2>Solving the Travelling Salesperson Dilemma</h2>
            <p className="lead-p">
              Distributing goods across hundreds of locations represents an exponential mathematical challenge that traditional computing clusters struggle to optimize in real-time.
            </p>
            <p>
              LikeOn Tech leverages **quantum-inspired optimization models** to resolve complex multi-stop routes, vehicle scheduling, and depot locations. By transforming routing arrays into quadratic unconstrained binary optimization (QUBO) structures, we simulate solutions on hardware accelerators, reducing fuel usage, vehicle wear, and delivery times.
            </p>
            <p>
              In parallel, our <strong>QNimAlpha Gateway</strong> safeguards fleet communications and GPS telemetry streams. We wrap V2X and fleet telemetry records in lightweight quantum-resistant ciphers to prevent interception and manipulation.
            </p>
          </div>

          <div className="logistics-visual flex-center">
            {/* CSS Nodes Optimization Map Graphic */}
            <div className="logistics-graphic card">
              <div className="city-dots">
                <span className="dot d1"></span>
                <span className="dot d2"></span>
                <span className="dot d3"></span>
                <span className="dot d4"></span>
                <span className="dot d5"></span>
              </div>
              <svg className="routes-svg" viewBox="0 0 100 100" style={{ width: '100%', height: '100%', position: 'absolute', top: 0, left: 0 }}>
                <path d="M20,30 L50,15 L80,40 L60,80 L30,70 Z" fill="none" stroke="var(--accent-cyan)" strokeWidth="2" strokeDasharray="5,5" />
                <path d="M20,30 L80,40 L30,70 L50,15 L60,80 Z" fill="none" stroke="var(--accent-teal)" strokeWidth="3" className="optimized-path" />
              </svg>
              <div className="optimized-badge">Quantum Route Active</div>
            </div>
          </div>
        </div>
      </section>

      {/* Target Focus areas */}
      <section className="section logistics-areas-section">
        <div className="container">
          <div className="section-header text-center">
            <span className="badge">Use Cases</span>
            <h2>Bridging Logistics With Quantum</h2>
          </div>

          <div className="grid-3 areas-grid">
            {/* Card 1: Route Optimization */}
            <div className="card area-card">
              <div className="area-icon">🚛</div>
              <h4>Combinatorial Fleet Optimization</h4>
              <p>Minimizing fuel usage and logistics overheads by routing fleets dynamically according to traffic, weather, and pickup schedules using quantum-inspired annealers.</p>
            </div>
            
            {/* Card 2: Connected Vehicle (V2X) Security */}
            <div className="card area-card">
              <div className="area-icon">🛡️</div>
              <h4>Connected Fleet &amp; Telematics Security</h4>
              <p>Securing connected car communications, engine diagnostic streams, and GPS telemetry channels with lightweight post-quantum digital signatures.</p>
            </div>

            {/* Card 3: Resilient Supply Chains */}
            <div className="card area-card">
              <div className="area-icon">📦</div>
              <h4>Supply Chain Ledger Verification</h4>
              <p>Hardening supply chain ledgers and smart contracts against decryption, protecting verification routes and bills-of-lading from counterfeit intervention.</p>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .logistics-hero {
          padding: 6rem 0 4rem;
        }
        .hero-subtext {
          font-size: 1.2rem;
          max-width: 600px;
          margin: 0 auto;
        }

        .logistics-content {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        /* Route optimization map visual */
        .logistics-graphic {
          width: 100%;
          max-width: 320px;
          height: 320px;
          background: rgba(15, 23, 42, 0.95) !important;
          border-color: rgba(6, 182, 212, 0.2) !important;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          border-radius: var(--radius-md) !important;
        }
        .city-dots .dot {
          position: absolute;
          width: 10px;
          height: 10px;
          background: white;
          border-radius: 50%;
          z-index: 5;
          box-shadow: 0 0 10px white;
        }
        .city-dots .dot.d1 { top: 30%; left: 20%; background-color: var(--accent-cyan); box-shadow: 0 0 10px var(--accent-cyan); }
        .city-dots .dot.d2 { top: 15%; left: 50%; }
        .city-dots .dot.d3 { top: 40%; left: 80%; }
        .city-dots .dot.d4 { top: 80%; left: 60%; background-color: var(--accent-teal); box-shadow: 0 0 10px var(--accent-teal); }
        .city-dots .dot.d5 { top: 70%; left: 30%; }

        .routes-svg .optimized-path {
          stroke-dasharray: 1000;
          stroke-dashoffset: 1000;
          animation: drawPath 5s infinite alternate ease-in-out;
        }
        
        .optimized-badge {
          position: absolute;
          bottom: 12px;
          font-size: 0.75rem;
          font-family: monospace;
          background: rgba(20, 184, 166, 0.15);
          color: var(--accent-teal);
          border: 1px solid rgba(20, 184, 166, 0.3);
          padding: 3px 8px;
          border-radius: 4px;
          z-index: 6;
        }

        @keyframes drawPath {
          to { stroke-dashoffset: 0; }
        }

        .area-card {
          text-align: left;
          padding: 2rem !important;
        }
        .area-icon {
          font-size: 2.2rem;
          margin-bottom: 1rem;
        }
        .area-card h4 {
          color: var(--accent-cyan);
          margin-bottom: 0.75rem;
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
