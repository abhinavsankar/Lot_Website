import React, { useEffect } from 'react';
import Link from 'next/link';

export default function Retail() {
  useEffect(() => {
    document.title = "Retail & E-Commerce Quantum Security — LikeOn Tech";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", "LikeOn Tech secures the retail and e-commerce sector against quantum decryption. Protect consumer transaction pathways and loyalty data.");
    }
  }, []);

  return (
    <div className="retail-industry-page fade-in-up">
      {/* Hero */}
      <section className="section quantum-grid-bg retail-hero">
        <div className="container text-center">
          <span className="badge">Industries</span>
          <h1>Retail, E-Commerce &amp; <br /><span className="shimmer-text">Quantum Security</span></h1>
          <p className="hero-subtext">
            Securing digital payment switchboards, guarding customer databases, and tracking anti-counterfeit supply lines using post-quantum cryptography.
          </p>
          <div style={{ marginTop: '2.5rem' }}>
            <Link href="/quantum-assessment" className="btn btn-primary">Book Transaction Path Audit</Link>
          </div>
        </div>
      </section>

      {/* Core Retail Issues & Solutions */}
      <section className="section section-alt retail-overview-section">
        <div className="container grid-2">
          <div className="retail-content text-left">
            <span className="badge badge-green">Transactional Integrity</span>
            <h2>Securing the Point of Purchase</h2>
            <p className="lead-p">
              E-Commerce databases and retail point-of-sale (POS) systems handle millions of daily transactions, saving sensitive credit card profiles, addresses, and loyalty profiles.
            </p>
            <p>
              Under standard TLS and SSL connections, this data can be intercepted and stored for future decryption using Shor's algorithm. LikeOn Tech's <strong>QNimAlpha Gateway</strong> establishes quantum-safe tunnels between edge payment terminals and central processing switches.
            </p>
            <p>
              By updating standard cryptographic handshake steps to Kyber standards, we encrypt transaction data immediately at the cash register or browser checkout, ensuring absolute privacy for your consumer profiles.
            </p>
          </div>

          <div className="retail-visual flex-center">
            {/* CSS Cart/Secure Shield Graphic */}
            <div className="retail-graphic card">
              <div className="cart-circles">
                <span className="cc cc1"></span>
                <span className="cc cc2"></span>
                <span className="cc cc3"></span>
              </div>
              <div className="retail-icon-wrapper">
                <span className="r-icon">🛒</span>
                <span className="lock-overlay">🔒</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Target Focus areas */}
      <section className="section retail-areas-section">
        <div className="container">
          <div className="section-header text-center">
            <span className="badge">Use Cases</span>
            <h2>How E-Commerce &amp; Retail benefit from PQC</h2>
          </div>

          <div className="grid-3 areas-grid">
            {/* Card 1: E-Commerce Transaction Security */}
            <div className="card area-card">
              <div className="area-icon">💳</div>
              <h4>E-Commerce Payment Paths</h4>
              <p>Adding quantum-safe API encryption key exchanges to e-commerce checkout paths, preventing the capture and storage of customer bank cards.</p>
            </div>
            
            {/* Card 2: Consumer Data Privacy */}
            <div className="card area-card">
              <div className="area-icon">👥</div>
              <h4>Loyalty Program &amp; GDPR Safekeeping</h4>
              <p>Protecting centralized database tables containing user addresses, emails, and purchasing patterns with post-quantum folder encryption.</p>
            </div>

            {/* Card 3: Anti-Counterfeiting Ledger */}
            <div className="card area-card">
              <div className="area-icon">🏷️</div>
              <h4>Anti-Counterfeiting Tracking</h4>
              <p>Securing RFID and barcode verification systems with quantum-safe blockchain protocols to track luxury items from factory to shop shelves.</p>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .retail-hero {
          padding: 6rem 0 4rem;
        }
        .hero-subtext {
          font-size: 1.2rem;
          max-width: 600px;
          margin: 0 auto;
        }

        .retail-content {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        /* Retail secure visual */
        .retail-graphic {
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
        .cart-circles .cc {
          position: absolute;
          border: 1px solid rgba(6, 182, 212, 0.15);
          border-radius: 50%;
          animation: spinCartCircles 6s infinite linear;
        }
        .cc.cc1 { width: 150px; height: 150px; animation-duration: 4s; }
        .cc.cc2 { width: 200px; height: 200px; animation-duration: 8s; animation-direction: reverse; }
        .cc.cc3 { width: 250px; height: 250px; }

        .retail-icon-wrapper {
          position: relative;
          font-size: 4.5rem;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .lock-overlay {
          position: absolute;
          font-size: 2rem;
          bottom: -5px;
          right: -5px;
          background: var(--bg-secondary);
          border: 2px solid var(--accent-cyan);
          border-radius: 50%;
          width: 44px;
          height: 44px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 0 10px rgba(6, 182, 212, 0.4);
        }

        @keyframes spinCartCircles {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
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
