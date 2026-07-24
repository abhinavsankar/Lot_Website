import React, { useEffect } from 'react';
import Link from 'next/link';

export default function Insurance() {
  useEffect(() => {
    document.title = "Insurance Industry Data Security — LikeOn Tech";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", "Protect insurance policy records and customer health histories for their 30-50 year lifecycles with LikeOn Tech's post-quantum encryption.");
    }
  }, []);

  return (
    <div className="insurance-industry-page fade-in-up">
      {/* Hero */}
      <section className="section quantum-grid-bg insurance-hero">
        <div className="container text-center">
          <span className="badge">Industries</span>
          <h1>Insurance Data <span className="shimmer-text">Safe-keeping</span></h1>
          <p className="hero-subtext">
            Securing customer archives, underwriting records, and claims portals for 30–50 year data lifecycles.
          </p>
          <div style={{ marginTop: '2.5rem' }}>
            <Link href="/quantum-assessment" className="btn btn-primary">Book Long-term Security Audit</Link>
          </div>
        </div>
      </section>

      {/* Underwriting Lifecycles */}
      <section className="section section-alt ins-lifecycle-section">
        <div className="container grid-2">
          <div className="ins-content text-left">
            <span className="badge badge-green">Lifecycles</span>
            <h2>The 30–50 Year Cryptographic Challenge</h2>
            <p className="lead-p">
              Insurance companies hold personal, medical, and financial records that must legally remain confidential for decades.
            </p>
            <p>
              Under current security paradigms, files encrypted using RSA or standard AES-GCM are vulnerable to retroactive decryption (HNDL attacks). If a policyholder's details are recorded by a malicious actor today, they will be readable using a quantum computer before the policy expires.
            </p>
            <p>
              We integrate <strong>Qbitel Shield</strong> key management and <strong>QNimAlpha Gateway</strong> protocol security directly into insurance claims processing switches. We secure ACORD XML web services, X12 EDI files, and customer database queries to safeguard long-term liabilities and verify compliance with <strong>Solvency II</strong>.
            </p>
          </div>

          <div className="ins-graphic flex-center">
            <div className="card ins-spec-card text-left">
              <h4>Insurance Protocol Security</h4>
              <ul className="compliance-list-detailed">
                <li>
                  <strong>ACORD XML &amp; EDI:</strong>
                  <p>Upgrades SOAP and REST transfer paths carrying claims data to post-quantum tunnels.</p>
                </li>
                <li>
                  <strong>Underwriting Archives:</strong>
                  <p>Securing cold database backups using hybrid ciphers (NIST PQC + classic AES-256).</p>
                </li>
                <li>
                  <strong>Solvency II:</strong>
                  <p>Ensuring operational risk mitigations extend to modern cryptographic integrity requirements.</p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Target Focus areas */}
      <section className="section insurance-areas-section">
        <div className="container">
          <div className="section-header text-center">
            <span className="badge">Use Cases</span>
            <h2>Secure Insurance Integrations</h2>
          </div>

          <div className="grid-3 areas-grid">
            <div className="card area-card">
              <h4>Claims Submissions</h4>
              <p>Protects patient health history and property claims sent from web portals to internal mainframe systems, preventing traffic sniffing.</p>
            </div>
            
            <div className="card area-card">
              <h4>Third-Party APIs</h4>
              <p>Secures connection paths between insurance platforms and hospital networks, verifying doctor signatures autonomously.</p>
            </div>

            <div className="card area-card">
              <h4>Database Backups</h4>
              <p>Hardens archive encryption keys with NIST level 5 signatures, ensuring archived customer folders remain secure for 50 years.</p>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .insurance-hero {
          padding: 6rem 0 4rem;
        }
        .hero-subtext {
          font-size: 1.2rem;
          max-width: 600px;
          margin: 0 auto;
        }

        .ins-content {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        .ins-spec-card {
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

