import React, { useEffect } from 'react';
import Link from 'next/link';

export default function Bfsi() {
  useEffect(() => {
    document.title = "Banking, Finance & Insurance (BFSI) Quantum Security — LikeOn Tech";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", "LikeOn Tech delivers post-quantum security and advanced analytics for the BFSI sector. Protecting investments, insurance records, and transactional pipelines.");
    }
  }, []);

  return (
    <div className="bfsi-industry-page fade-in-up">
      {/* Hero */}
      <section className="section quantum-grid-bg bfsi-hero">
        <div className="container text-center">
          <span className="badge">Industries</span>
          <h1>BFSI Quantum Solutions &amp; <br /><span className="shimmer-text">Security Hub</span></h1>
          <p className="hero-subtext">
            Securing transactional pathways, optimizing investments, and safeguarding insurance lifecycles against the threat of future quantum decryption.
          </p>
          <div style={{ marginTop: '2.5rem' }}>
            <Link href="/quantum-assessment" className="btn btn-primary">Request BFSI Vulnerability Audit</Link>
          </div>
        </div>
      </section>

      {/* Core Concept: Hardware Meets Software */}
      <section className="section section-alt bfsi-core-section">
        <div className="container grid-2">
          <div className="bfsi-content text-left">
            <span className="badge badge-green">Security &amp; Compliance</span>
            <h2>Securing Core Ledgers &amp; High-Value Routes</h2>
            <p className="lead-p">
              From high-volume bank transaction switchboards (ISO 8583 packets) to 30-50 year insurance policy archives, legacy cryptography is highly vulnerable to quantum decryption.
            </p>
            <p>
              LikeOn Tech's <strong>QNimAlpha Gateway</strong> deploys transparently at the communications layer, translating standard API, SWIFT, and database links into post-quantum cryptographic (PQC) tunnels. It requires zero application code changes and is fully compliant with <strong>PCI-DSS 4.0 (Requirement 6.3.3 / 11.3)</strong> and <strong>RBI IT Control</strong> directives.
            </p>
            <p>
              By wrapping transit payloads in NIST-selected algorithms (such as ML-KEM and ML-DSA), we neutralize "Harvest-Now-Decrypt-Later" (HNDL) threats, ensuring data remain secure for decades.
            </p>
          </div>

          <div className="bfsi-graphic flex-center">
            <div className="card compliance-spec-card text-left">
              <h4>BFSI Security Compliance</h4>
              <ul className="compliance-list-detailed">
                <li>
                  <strong>PCI-DSS 4.0 Alignment:</strong>
                  <p>Updates cryptoperiods and migrates communication pathways to quantum-safe lattice standards.</p>
                </li>
                <li>
                  <strong>SWIFT &amp; NEFT Hardening:</strong>
                  <p>Signs Wholesales transfers with post-quantum digital signatures to block key theft.</p>
                </li>
                <li>
                  <strong>Solvency II &amp; Insurance Archives:</strong>
                  <p>Secures long-term policy records (30-50 year lifecycles) using hybrid quantum/classical ciphers.</p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Use of Quantum & Investments */}
      <section className="section bfsi-quantum-use-cases">
        <div className="container">
          <div className="section-header text-center">
            <span className="badge">Quantum Capabilities</span>
            <h2>How Quantum Drives Financial Performance</h2>
            <p className="section-subtitle">We implement quantum-inspired optimization algorithms and post-quantum security to shape BFSI operations.</p>
          </div>

          <div className="grid-3 cases-grid" style={{ marginTop: '3rem' }}>
            {/* Card 1: Investment Portfolio Optimization */}
            <div className="card case-card">
              <div className="case-icon">📈</div>
              <h4>Investment Portfolio Optimization</h4>
              <p>Applying quantum-inspired algorithms and quadratic unconstrained binary optimization (QUBO) to simulate and optimize asset allocation, minimizing risk and maximizing yield.</p>
            </div>
            
            {/* Card 2: Risk Modeling & Arbitrage */}
            <div className="card case-card">
              <div className="case-icon">⚖️</div>
              <h4>Risk Modeling &amp; Arbitrage</h4>
              <p>Running high-speed Monte Carlo simulations to assess credit risk, model derivatives pricing, and identify real-time arbitrage windows in fractional seconds.</p>
            </div>

            {/* Card 3: Secure Transaction Switchboards */}
            <div className="card case-card">
              <div className="case-icon">🛡️</div>
              <h4>Secure Transaction Switchboards</h4>
              <p>Deploying PQC at ATM networks and payment gateways to secure credit card authorization paths without increasing latency beyond 50ms.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Specific Focus Areas */}
      <section className="section section-alt focus-areas-bfsi">
        <div className="container">
          <div className="section-header text-center">
            <span className="badge">Use Cases</span>
            <h2>Areas of Integration</h2>
          </div>

          <div className="grid-3 areas-grid">
            <div className="card area-card">
              <h4>ISO 8583 Message Tunnels</h4>
              <p>Wrapping ATM requests, POS terminal communications, and card switch exchanges inside post-quantum cryptographic envelopes.</p>
            </div>
            
            <div className="card area-card">
              <h4>ACORD &amp; Claims Portals</h4>
              <p>Securing patient health files, claims documentation, and property appraisal data sent to internal mainframe systems.</p>
            </div>

            <div className="card area-card">
              <h4>Database Backup Archives</h4>
              <p>Encrypting cold storage back-ups and customer histories using hybrid keys that remain unbreakable for over 50 years.</p>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .bfsi-hero {
          padding: 6rem 0 4rem;
        }
        .hero-subtext {
          font-size: 1.2rem;
          max-width: 600px;
          margin: 0 auto;
        }

        .bfsi-content {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        /* Compliance Card */
        .compliance-spec-card {
          width: 100%;
          max-width: 380px;
          background: var(--bg-secondary) !important;
          border-color: rgba(6, 182, 212, 0.2) !important;
        }
        .compliance-list-detailed {
          list-style: none;
          margin-top: 1rem;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }
        .compliance-list-detailed li strong {
          color: var(--accent-cyan);
          font-size: 0.95rem;
          display: block;
          margin-bottom: 0.25rem;
        }
        .compliance-list-detailed li p {
          font-size: 0.85rem;
          margin-bottom: 0;
          line-height: 1.4;
        }

        .case-card, .area-card {
          text-align: left;
          padding: 2rem !important;
        }
        .case-icon {
          font-size: 2.2rem;
          margin-bottom: 1rem;
        }
        .case-card h4, .area-card h4 {
          color: var(--accent-cyan);
          margin-bottom: 0.75rem;
        }
        .case-card p, .area-card p {
          font-size: 0.9rem;
          margin-bottom: 0;
          line-height: 1.5;
        }
      `}</style>
    </div>
  );
}
