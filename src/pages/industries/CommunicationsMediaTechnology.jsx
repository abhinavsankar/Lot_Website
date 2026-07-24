import React, { useEffect } from 'react';
import Link from 'next/link';

export default function CommunicationsMediaTechnology() {
  useEffect(() => {
    document.title = "Communications, Media & Technology (CMT) Quantum Security — LikeOn Tech";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", "LikeOn Tech secures CMT sectors against quantum vulnerabilities. We protect telecommunications routing, SaaS APIs, and media distribution tunnels with PQC.");
    }
  }, []);

  return (
    <div className="cmt-industry-page fade-in-up">
      {/* Hero */}
      <section className="section quantum-grid-bg cmt-hero">
        <div className="container text-center">
          <span className="badge">Industries</span>
          <h1>Communications, Media &amp; <br /><span className="shimmer-text">Technology (CMT)</span></h1>
          <p className="hero-subtext">
            Securing 5G/6G fiber networks, high-value streaming distribution channels, and cloud microservices with transparent, high-throughput post-quantum encryption.
          </p>
          <div style={{ marginTop: '2.5rem' }}>
            <Link href="/quantum-assessment" className="btn btn-primary">Request Infrastructure Audit</Link>
          </div>
        </div>
      </section>

      {/* Core CMT Challenges */}
      <section className="section section-alt cmt-overview-section">
        <div className="container grid-2">
          <div className="cmt-content text-left">
            <span className="badge badge-green">Network Protection</span>
            <h2>Hardening High-Throughput Backhauls</h2>
            <p className="lead-p">
              Telecommunications networks and SaaS platforms route massive volumes of sensitive customer data, proprietary IP, and API payloads over standard fiber channels.
            </p>
            <p>
              Under current encryption paradigms, fiber traffic can be tapped and recorded for retrospective decryption. LikeOn Tech's <strong>QNimAlpha Gateway</strong> bridges physical routing infrastructure with post-quantum algorithms. We encrypt fiber transit packets (OTN, DWDM layers) and API gRPC/REST tunnels using Kyber/Lattice standards, enabling secure high-bandwidth streams.
            </p>
            <p>
              Our solution integrates with physical **Quantum Key Distribution (QKD)** hardware to offer dual-layered, future-proof network switches that run at wire speed.
            </p>
          </div>

          <div className="cmt-visual flex-center">
            {/* CSS Telecom Fiber/Laser Grid Graphic */}
            <div className="fiber-graphic card">
              <div className="fiber-nodes">
                <span className="f-node main">PQC Hub</span>
                <span className="f-node edge e1">5G Node</span>
                <span className="f-node edge e2">Cloud</span>
                <span className="f-node edge e3">SaaS</span>
              </div>
              <div className="laser-beams">
                <span className="beam b1"></span>
                <span className="beam b2"></span>
                <span className="beam b3"></span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Target Focus areas */}
      <section className="section cmt-areas-section">
        <div className="container">
          <div className="section-header text-center">
            <span className="badge">Use Cases</span>
            <h2>How CMT Benefits From Quantum Security</h2>
          </div>

          <div className="grid-3 areas-grid">
            {/* Card 1: 5G/6G Backhaul Security */}
            <div className="card area-card">
              <div className="area-icon">📡</div>
              <h4>5G &amp; 6G Core Backhaul</h4>
              <p>Protects cellular base station tunnels and core routing boards from active packet capturing, ensuring subscriber privacy against national-level sniffing.</p>
            </div>
            
            {/* Card 2: High-Value Media Distribution */}
            <div className="card area-card">
              <div className="area-icon">🎬</div>
              <h4>Media &amp; Entertainment DRM</h4>
              <p>Securing high-resolution video assets, master files, and intellectual property streams in transit to streaming networks and CDN nodes.</p>
            </div>

            {/* Card 3: Cloud & SaaS API Tunnels */}
            <div className="card area-card">
              <div className="area-icon">☁️</div>
              <h4>Cloud &amp; SaaS API Tunnels</h4>
              <p>Encrypting database replication queues, microservices gRPC traffic, and key API requests between edge portals and centralized clouds.</p>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .cmt-hero {
          padding: 6rem 0 4rem;
        }
        .hero-subtext {
          font-size: 1.2rem;
          max-width: 600px;
          margin: 0 auto;
        }

        .cmt-content {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        /* Fiber Network Visual */
        .fiber-graphic {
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
        .fiber-nodes {
          position: absolute;
          width: 100%;
          height: 100%;
          top: 0;
          left: 0;
          z-index: 5;
        }
        .f-node {
          position: absolute;
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 0.75rem;
          font-weight: 600;
          font-family: monospace;
          color: white;
        }
        .f-node.main {
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          background: var(--gradient-primary);
          box-shadow: 0 0 15px var(--accent-cyan);
          border: 1px solid white;
        }
        .f-node.edge {
          background: #1e293b;
          border: 1px solid #334155;
        }
        .f-node.edge.e1 { top: 40px; left: 40px; }
        .f-node.edge.e2 { top: 60px; right: 40px; }
        .f-node.edge.e3 { bottom: 50px; left: 50%; transform: translateX(-50%); }

        .laser-beams {
          position: absolute;
          width: 100%;
          height: 100%;
          z-index: 2;
        }
        .beam {
          position: absolute;
          background: linear-gradient(90deg, transparent, var(--accent-teal), transparent);
          height: 2px;
          transform-origin: left center;
        }
        .beam.b1 {
          top: 50px;
          left: 50px;
          width: 120px;
          transform: rotate(35deg);
          animation: laserPulse 2s infinite linear;
        }
        .beam.b2 {
          top: 70px;
          right: 50px;
          width: 110px;
          transform: rotate(135deg);
          animation: laserPulse 2.5s infinite linear;
        }
        .beam.b3 {
          bottom: 60px;
          left: 50%;
          width: 80px;
          transform: rotate(-90deg);
          animation: laserPulse 1.8s infinite linear;
        }

        @keyframes laserPulse {
          0% { opacity: 0.2; }
          50% { opacity: 1; }
          100% { opacity: 0.2; }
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
