import React, { useEffect } from 'react';
import Link from 'next/link';

export default function QuantumSecurityHub() {
  useEffect(() => {
    document.title = "Quantum Security Hub — LikeOn Tech";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", "Explore LikeOn Tech's Quantum Security Hub. Protect your enterprise networks and mainframes from quantum decryptions using post-quantum cryptography.");
    }
  }, []);

  return (
    <div className="quantum-hub-page fade-in-up">
      {/* Hero */}
      <section className="section quantum-grid-bg hub-hero">
        <div className="container text-center">
          <span className="badge">PQC Hub</span>
          <h1>Quantum-Safe <span className="shimmer-text">Enterprise Security</span></h1>
          <p className="hero-subtext">
            Prepare your databases, legacy applications, and communication channels for the post-quantum era before adversaries decrypt your archived data.
          </p>
          <div style={{ marginTop: '2.5rem' }}>
            <Link href="/quantum-assessment" className="btn btn-primary">Book Free Risk Assessment</Link>
          </div>
        </div>
      </section>

      {/* The Threat Section */}
      <section className="section section-alt threat-section">
        <div className="container grid-2">
          <div className="threat-info text-left">
            <span className="badge" style={{ borderColor: '#ef4444', color: '#ef4444', background: 'rgba(239, 68, 68, 0.1)' }}>The Risk</span>
            <h2>Harvest-Now-Decrypt-Later (HNDL)</h2>
            <p>
              Adversaries are currently recording encrypted B2B network transmissions. Because current public-key encryption (RSA, Diffie-Hellman, ECC) relies on mathematical problems that quantum computers can solve instantly, this data will become completely exposed once cryptographically relevant quantum hardware is operational.
            </p>
            <p>
              If your database payloads, healthcare records, or financial transfers must remain confidential for 10, 20, or 50 years, **your system is already vulnerable today.**
            </p>
            <div className="pqc-alert-box">
              <strong>⚠️ Critical Regulatory Shift:</strong> The transition to Post-Quantum Cryptography (PQC) is being mandated globally, with NIST releasing final standards and Indian regulatory bodies outlining transition guidelines.
            </div>
          </div>
          
          <div className="threat-visual flex-center">
            <div className="card threat-card-graphic text-left">
              <h4>Quantum vs Legacy Encryption</h4>
              <div className="comparison-metric">
                <span className="comp-label">RSA-2048 / ECC</span>
                <span className="comp-value bad">Vulnerable to Shor's Algorithm</span>
              </div>
              <div className="comparison-metric">
                <span className="comp-label">NIST ML-KEM / ML-DSA</span>
                <span className="comp-value good">Quantum-Safe (Lattice-Based)</span>
              </div>
              <div className="comparison-metric">
                <span className="comp-label">Migration Overhead</span>
                <span className="comp-value neutral">Zero Code Changes via QNimAlpha Gateway</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quantum Portfolios */}
      <section className="section portfolios-section">
        <div className="container">
          <div className="section-header text-center">
            <span className="badge">Offerings</span>
            <h2>Our Quantum Solutions Ecosystem</h2>
            <p className="section-subtitle">Comprehensive security coverage for APIs, transport networks, and data storage.</p>
          </div>

          <div className="grid-3 portfolio-grid">
            {/* QNimAlpha Gateway */}
            <div className="card solution-card">
              <span className="sol-icon">🌉</span>
              <h3>QNimAlpha Gateway</h3>
              <span className="sol-tag">Protocol Proxy</span>
              <p>Transparent network-layer reverse proxy that upgrades legacy protocols (ISO 8583, SIP, DB sockets) to NIST PQC standards with zero application code modifications.</p>
              <Link href="/products/qnimalpha-gateway" className="suite-link">Learn More &rarr;</Link>
            </div>

            {/* Qbitel Shield */}
            <div className="card solution-card">
              <span className="sol-icon">🔒</span>
              <h3>Qbitel Shield</h3>
              <span className="sol-tag">Key Management</span>
              <p>Enterprise post-quantum key vaulting, signing services, and hardware-bound QRNG key generators designed to secure data-at-rest configurations.</p>
              <Link href="/products#shield" className="suite-link">Learn More &rarr;</Link>
            </div>

            {/* Assessment */}
            <div className="card solution-card assessment-cta-card">
              <span className="sol-icon">📋</span>
              <h3>Protocol Assessment</h3>
              <span className="sol-tag">Discovery Service</span>
              <p>A comprehensive 48-hour discovery scan that identifies unencrypted internal network routes, outdated ciphers, and registers HNDL vulnerability scores.</p>
              <Link href="/quantum-assessment" className="btn btn-primary btn-sm-card" style={{ marginTop: 'auto' }}>Book Free Audit &rarr;</Link>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .hub-hero {
          padding: 6rem 0 4rem;
        }
        .hero-subtext {
          font-size: 1.2rem;
          max-width: 600px;
          margin: 0 auto;
        }

        .threat-info {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }
        .pqc-alert-box {
          border-left: 3px solid #ef4444;
          background: rgba(239, 68, 68, 0.05);
          padding: 1rem;
          border-radius: 4px;
          margin-top: 1rem;
          font-size: 0.9rem;
          color: var(--text-secondary);
        }

        /* Threat Graph card */
        .threat-card-graphic {
          width: 100%;
          max-width: 380px;
          background: var(--bg-secondary) !important;
          border-color: rgba(239, 68, 68, 0.2) !important;
        }
        .comparison-metric {
          margin-top: 1.25rem;
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 0.75rem;
        }
        .comparison-metric:last-child {
          border-bottom: none;
          padding-bottom: 0;
        }
        .comp-label {
          font-size: 0.8rem;
          color: var(--text-muted);
          text-transform: uppercase;
          display: block;
          margin-bottom: 4px;
        }
        .comp-value {
          font-weight: 700;
          font-size: 1.05rem;
        }
        .comp-value.bad { color: #ef4444; }
        .comp-value.good { color: var(--accent-cyan); }
        .comp-value.neutral { color: var(--accent-teal); }

        /* Solutions grid */
        .sol-icon {
          font-size: 2rem;
          margin-bottom: 1rem;
        }
        .sol-tag {
          font-size: 0.8rem;
          color: var(--accent-teal);
          font-weight: 600;
          text-transform: uppercase;
          margin-bottom: 1rem;
        }
        .assessment-cta-card {
          border-color: rgba(6, 182, 212, 0.3) !important;
          background: rgba(6, 182, 212, 0.02) !important;
        }
      `}</style>
    </div>
  );
}

