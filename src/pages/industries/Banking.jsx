import React, { useEffect } from 'react';
import Link from 'next/link';

export default function Banking() {
  useEffect(() => {
    document.title = "Banking & Finance (BFSI) Quantum Security — LikeOn Tech";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", "LikeOn Tech delivers quantum-safe security for the BFSI sector. Secure ISO 8583 payment networks, SWIFT transfers, and COBOL mainframes under PCI-DSS 4.0.");
    }
  }, []);

  return (
    <div className="banking-industry-page fade-in-up">
      {/* Hero */}
      <section className="section quantum-grid-bg banking-hero">
        <div className="container text-center">
          <span className="badge">Industries</span>
          <h1>BFSI Quantum <span className="shimmer-text">Security</span></h1>
          <p className="hero-subtext">
            Securing payment switchboards, core transaction paths, and SWIFT channels against future decryption.
          </p>
          <div style={{ marginTop: '2.5rem' }}>
            <Link href="/quantum-assessment" className="btn btn-primary">Request Payment Path Audit</Link>
          </div>
        </div>
      </section>

      {/* Legacy Core Security */}
      <section className="section section-alt bfsi-core-section">
        <div className="container grid-2">
          <div className="bfsi-content text-left">
            <span className="badge badge-green">Protocols</span>
            <h2>Securing Core Mainframes &amp; Switches</h2>
            <p className="lead-p">
              Payment pathways handling ISO 8583 packets and ATM switch networks rely heavily on legacy ciphers (like Triple-DES and RSA) that are highly susceptible to Shor's algorithm.
            </p>
            <p>
              LikeOn Tech's <strong>QNimAlpha Gateway</strong> acts as a transparent, high-throughput gateway that intercepts unencrypted or weakly-encrypted transaction channels. It translates outgoing traffic into NIST-standard lattice-based ciphers and decrypts incoming PQC frames locally, securing legacy COBOL servers without requiring risky core application updates.
            </p>
            <p>
              This ensures compliance with <strong>PCI-DSS 4.0 (Requirement 6.3.3 / 11.3)</strong> and aligns with the <strong>Reserve Bank of India (RBI)</strong> guidelines on IT and cybersecurity controls.
            </p>
          </div>

          <div className="bfsi-graphic flex-center">
            <div className="card compliance-spec-card text-left">
              <h4>BFSI Compliance Matrix</h4>
              <ul className="compliance-list-detailed">
                <li>
                  <strong>PCI-DSS 4.0:</strong>
                  <p>Upgrades cryptoperiods and transitions algorithms to NIST lattice standards.</p>
                </li>
                <li>
                  <strong>RBI Guidelines:</strong>
                  <p>Establishes data-in-transit security, multi-factor key exchange, and continuous logging.</p>
                </li>
                <li>
                  <strong>SWIFT CSP:</strong>
                  <p>Hardens customer-premises connections and API routes against traffic interception.</p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Target Focus areas */}
      <section className="section banking-areas-section">
        <div className="container">
          <div className="section-header text-center">
            <span className="badge">Use Cases</span>
            <h2>Areas of Integration</h2>
          </div>

          <div className="grid-3 areas-grid">
            {/* Card 1 */}
            <div className="card area-card">
              <h4>ISO 8583 Message Paths</h4>
              <p>Transparent decryption and encryption of payment switch communications, ATM requests, and point-of-sale (POS) terminal authorizations.</p>
            </div>
            
            {/* Card 2 */}
            <div className="card area-card">
              <h4>RTGS &amp; NEFT Gateways</h4>
              <p>Adding post-quantum digital signatures to high-value wholesale clearing transfers, verifying sender authenticity against key theft.</p>
            </div>

            {/* Card 3 */}
            <div className="card area-card">
              <h4>Legacy COBOL DB Links</h4>
              <p>Securing direct database connections and SQL calls from external web APIs to mainframes, blocking intermediate payload theft.</p>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .banking-hero {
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

        /* Compliance SPEC list */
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

