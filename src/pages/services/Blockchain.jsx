import React, { useEffect } from 'react';
import Link from 'next/link';

export default function Blockchain() {
  useEffect(() => {
    document.title = "Blockchain Development — LikeOn Tech, Chennai";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", "LikeOn Tech builds enterprise blockchain solutions — smart contracts, DeFi, supply chain, and NFT platforms on Ethereum, Hyperledger, and Solana. Chennai-based experts.");
    }
  }, []);

  return (
    <div className="blockchain-page fade-in-up">
      {/* Hero Section */}
      <section className="section quantum-grid-bg blockchain-hero">
        <div className="container text-center">
          <span className="badge">Distributed Ledger</span>
          <h1>Enterprise Blockchain <span className="shimmer-text">Solutions</span></h1>
          <p className="hero-subtext">
            Smart Contracts, DeFi, Supply Chain &amp; Decentralized Applications
          </p>
        </div>
      </section>

      {/* Intro & Grammar Fixes Section */}
      <section className="section intro-blockchain-section">
        <div className="container grid-2">
          <div className="content-col text-left">
            <span className="badge badge-green">Overview</span>
            <h2>Securing Value Exchanges</h2>
            <p className="lead-p">
              Blockchain has become the most discussed technology across many businesses, and its scope extends to any domain where value is exchanged.
            </p>
            <p>
              By establishing decentralized ledgers, companies can achieve immutable tracking, tamper-proof record management, and autonomous operations. As one of the leading web and mobile app development companies, LikeOn Tech delivers enterprise blockchain integrations built on Ethereum, Hyperledger Fabric, and Solana.
            </p>
            <p>
              We design smart contracts that manage all currency transactions, asset registries, and multi-signature authorization frameworks with strict mathematical validity.
            </p>
          </div>
          
          <div className="visual-col flex-center">
            {/* SVG Network Mesh Illustration */}
            <div className="mesh-network-card card flex-center">
              <svg viewBox="0 0 100 100" width="100%" height="240px">
                <defs>
                  <linearGradient id="blockchain-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#14b8a6" />
                    <stop offset="100%" stopColor="#6366f1" />
                  </linearGradient>
                </defs>
                {/* Node Lines */}
                <line x1="20" y1="20" x2="50" y2="35" stroke="rgba(255,255,255,0.15)" strokeWidth="2" />
                <line x1="20" y1="20" x2="30" y2="70" stroke="rgba(255,255,255,0.15)" strokeWidth="2" />
                <line x1="50" y1="35" x2="30" y2="70" stroke="rgba(255,255,255,0.15)" strokeWidth="2" />
                <line x1="50" y1="35" x2="80" y2="25" stroke="rgba(255,255,255,0.15)" strokeWidth="2" />
                <line x1="80" y1="25" x2="70" y2="75" stroke="rgba(255,255,255,0.15)" strokeWidth="2" />
                <line x1="50" y1="35" x2="70" y2="75" stroke="rgba(255,255,255,0.15)" strokeWidth="2" />
                <line x1="30" y1="70" x2="70" y2="75" stroke="rgba(255,255,255,0.15)" strokeWidth="2" />

                {/* Nodes */}
                <circle cx="20" cy="20" r="6" fill="url(#blockchain-grad)" />
                <circle cx="50" cy="35" r="8" fill="url(#blockchain-grad)" />
                <circle cx="80" cy="25" r="6" fill="url(#blockchain-grad)" />
                <circle cx="30" cy="70" r="7" fill="url(#blockchain-grad)" />
                <circle cx="70" cy="75" r="7" fill="url(#blockchain-grad)" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="section section-alt use-cases-section">
        <div className="container">
          <div className="section-header text-center">
            <span className="badge">Applications</span>
            <h2>Enterprise Blockchain Use Cases</h2>
            <p className="section-subtitle">Real-world applications where distributed ledger systems solve security, speed, and trust issues.</p>
          </div>

          <div className="grid-3 use-cases-grid">
            {/* 1. Cross-border Payments */}
            <div className="card use-case-card">
              <span className="uc-num">01</span>
              <h4>Cross-Border Payments</h4>
              <p>Eliminate intermediary banking layers and reduce transaction clearing times from days to seconds. Lower remittance fees and improve liquidity management with secure stablecoin architectures.</p>
            </div>

            {/* 2. Supply Chain Tracking */}
            <div className="card use-case-card">
              <span className="uc-num">02</span>
              <h4>Supply Chain Transparency</h4>
              <p>Track materials from raw source to finished customer delivery. Immutable records verify product origin, combat counterfeiting, and automate multi-party customs invoicing.</p>
            </div>

            {/* 3. Healthcare Records */}
            <div className="card use-case-card">
              <span className="uc-num">03</span>
              <h4>Healthcare Cryptographic Records</h4>
              <p>Provide secure, patient-controlled health histories that comply with HIPAA and privacy frameworks. Facilitate interoperable medical record sharing without risking data leaks.</p>
            </div>

            {/* 4. Land Registry */}
            <div className="card use-case-card">
              <span className="uc-num">04</span>
              <h4>Land Registry &amp; Titles</h4>
              <p>Establish a tamper-proof public record for real estate transactions. Prevent fraudulent double-sales and automate tax transfers using smart contracts triggered on contract closure.</p>
            </div>

            {/* 5. Insurance Smart Contracts */}
            <div className="card use-case-card">
              <span className="uc-num">05</span>
              <h4>Insurance Smart Contracts</h4>
              <p>Automate claims payouts for travel delays, agricultural weather anomalies, and logistics incidents by binding smart contracts directly to trusted external data oracles.</p>
            </div>

            {/* 6. Contact Banner Box */}
            <div className="card use-case-card contact-box-special">
              <h4>Build Your Ledger</h4>
              <p>Speak to an enterprise ledger architect about integrating blockchain security into your databases or financial layers.</p>
              <div style={{ marginTop: 'auto', width: '100%' }}>
                <Link href="/contact" className="btn btn-primary w-100" style={{ padding: '0.6rem' }}>Request Consultation &rarr;</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .blockchain-hero {
          padding: 6rem 0 4rem;
        }
        .hero-subtext {
          font-size: 1.2rem;
          max-width: 600px;
          margin: 0 auto;
        }

        .intro-blockchain-section .content-col {
          text-align: left;
        }
        .mesh-network-card {
          width: 100%;
          max-width: 380px;
          padding: 1.5rem !important;
          background: var(--bg-secondary) !important;
          border-color: rgba(99, 102, 241, 0.2) !important;
          box-shadow: 0 15px 35px rgba(99, 102, 241, 0.08) !important;
        }

        /* Use Cases cards */
        .use-case-card {
          text-align: left;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          height: 100%;
        }
        .uc-num {
          font-family: var(--font-heading);
          font-size: 1.5rem;
          font-weight: 800;
          color: var(--accent-teal);
          background: rgba(20, 184, 166, 0.1);
          padding: 0.2rem 0.6rem;
          border-radius: 4px;
          margin-bottom: 1rem;
        }
        .use-case-card h4 {
          color: var(--text-primary);
          margin-bottom: 0.75rem;
        }
        .use-case-card p {
          font-size: 0.9rem;
          margin-bottom: 0;
          line-height: 1.5;
        }
        .contact-box-special {
          border-color: rgba(99, 102, 241, 0.3) !important;
          background: rgba(99, 102, 241, 0.02) !important;
        }
        .contact-box-special h4 {
          color: var(--accent-indigo);
          margin-bottom: 0.5rem;
        }
      `}</style>
    </div>
  );
}
