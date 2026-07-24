import React, { useEffect } from 'react';
import Link from 'next/link';

export default function CaseStudies() {
  useEffect(() => {
    document.title = "Case Studies — LikeOn Tech";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", "Explore our anonymized B2B case studies. Read how LikeOn Tech helped BFSI and BPO clients secure their legacy mainframes and VoIP lines.");
    }
  }, []);

  return (
    <div className="case-studies-page fade-in-up">
      {/* Hero */}
      <section className="section quantum-grid-bg case-hero">
        <div className="container text-center">
          <span className="badge">Outcomes</span>
          <h1>Client Case <span className="shimmer-text">Studies</span></h1>
          <p className="hero-subtext">
            Read how LikeOn Tech deploys post-quantum cryptography and data analytics to protect and scale enterprise systems.
          </p>
        </div>
      </section>

      {/* Case studies list */}
      <section className="section cases-list-section">
        <div className="container cases-container">
          
          {/* Case Study 1 */}
          <div className="card case-detail-card text-left">
            <span className="case-badge-type">BFSI / BANKING</span>
            <h2>National Bank Mainframe PQC Upgrade</h2>
            <p className="case-overview">
              <strong>Overview:</strong> Securing legacy payment switches (ISO 8583) and mainframe database connection strings from future quantum decryptions.
            </p>
            
            <div className="case-grid">
              <div className="case-column">
                <h4>The Challenge</h4>
                <p>
                  A leading national bank was routing payment validation data between regional ATM switches and a legacy COBOL-based central ledger. The network used RSA-2048 keys, creating a severe vulnerability to Harvest-Now-Decrypt-Later (HNDL) sweeps. Rewriting the core mainframe code to support lattice cryptography was estimated to take 2 years and cost $1.5M.
                </p>
              </div>
              <div className="case-column">
                <h4>The Solution</h4>
                <p>
                  The bank deployed <strong>QNimAlpha Gateway</strong> proxies at the transaction switchboard gateways. QNimAlpha Gateway intercepted the legacy TCP/IP sockets, negotiated NIST ML-KEM key exchanges with modern endpoint terminals, and transferred decrypted packets locally over secure loopback interfaces to the mainframe, avoiding app changes.
                </p>
              </div>
            </div>

            <div className="case-metrics-bar">
              <div className="metric">
                <span className="m-val">25 Days</span>
                <span className="m-lbl">Deployment Timeline</span>
              </div>
              <div className="metric">
                <span className="m-val">Zero</span>
                <span className="m-lbl">Mainframe Code Changes</span>
              </div>
              <div className="metric">
                <span className="m-val">&lt;15ms</span>
                <span className="m-lbl">Average Latency Overhead</span>
              </div>
              <div className="metric">
                <span className="m-val">100%</span>
                <span className="m-lbl">PQC Readiness Achieved</span>
              </div>
            </div>
          </div>

          {/* Case Study 2 */}
          <div className="card case-detail-card text-left section-alt-card">
            <span className="case-badge-type text-teal">BPO / OPERATIONS</span>
            <h2>Multi-National Call Center SIP Hardening</h2>
            <p className="case-overview">
              <strong>Overview:</strong> Securing VoIP customer streams, signaling pathways, and TN3270E terminal routes across global support desks.
            </p>
            
            <div className="case-grid">
              <div className="case-column">
                <h4>The Challenge</h4>
                <p>
                  A global BPO company with call centers in Chennai was routing customer credit verification forms and live voice streams over SIP channels to regional insurance databases. The SIP packets and agent database queries were unencrypted internally, representing a major risk under PCI-DSS 4.0 regulations.
                </p>
              </div>
              <div className="case-column">
                <h4>The Solution</h4>
                <p>
                  LikeOn Tech established secure quantum-safe tunnel proxies using QNimAlpha Gateway for all voice signaling trunks and agent terminal sessions (TN3270E). This encrypted the operational pipelines at the network level, providing centralized cryptographic logging across all client servers.
                </p>
              </div>
            </div>

            <div className="case-metrics-bar">
              <div className="metric">
                <span className="m-val">5,000+</span>
                <span className="m-lbl">Simultaneous SIP Lines Secured</span>
              </div>
              <div className="metric">
                <span className="m-val">85%</span>
                <span className="m-lbl">Audit Cost Reductions</span>
              </div>
              <div className="metric">
                <span className="m-val">99.999%</span>
                <span className="m-lbl">System Uptime Maintained</span>
              </div>
              <div className="metric">
                <span className="m-val">PCI-DSS</span>
                <span className="m-lbl">Compliance Audit Approved</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* CTA Box */}
      <section className="section case-cta-section">
        <div className="container text-center">
          <h2>Secure Your Infrastructure Today</h2>
          <p className="hero-subtext">Request a free risk assessment to see how QNimAlpha Gateway fits into your network topography.</p>
          <div style={{ marginTop: '2rem' }}>
            <Link href="/quantum-assessment" className="btn btn-primary">Book Free Assessment</Link>
          </div>
        </div>
      </section>

      <style>{`
        .case-hero {
          padding: 6rem 0 4rem;
        }
        .hero-subtext {
          font-size: 1.2rem;
          max-width: 600px;
          margin: 0 auto;
        }

        .cases-container {
          display: flex;
          flex-direction: column;
          gap: 3rem;
        }
        .case-detail-card {
          padding: 3rem !important;
          position: relative;
        }
        .section-alt-card {
          border-color: rgba(20, 184, 166, 0.25) !important;
        }
        .case-badge-type {
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          background: rgba(6, 182, 212, 0.1);
          color: var(--accent-cyan);
          padding: 0.3rem 0.65rem;
          border-radius: 4px;
          display: inline-block;
          margin-bottom: 1.5rem;
        }
        .case-badge-type.text-teal {
          background: rgba(20, 184, 166, 0.1);
          color: var(--accent-teal);
        }
        .case-overview {
          font-size: 1.05rem;
          margin-bottom: 2rem;
          padding-bottom: 1.5rem;
          border-bottom: 1px solid var(--border-color);
        }
        .case-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 3rem;
        }
        @media (max-width: 768px) {
          .case-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
        }
        .case-column h4 {
          color: var(--text-primary);
          margin-bottom: 0.5rem;
        }
        .case-column p {
          font-size: 0.92rem;
          margin-bottom: 0;
          line-height: 1.55;
        }

        /* Metrics Bar */
        .case-metrics-bar {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.5rem;
          margin-top: 2.5rem;
          border-top: 1px solid var(--border-color);
          padding-top: 2rem;
          text-align: center;
        }
        @media (max-width: 768px) {
          .case-metrics-bar {
            grid-template-columns: repeat(2, 1fr);
            gap: 2rem;
          }
        }
        .metric {
          display: flex;
          flex-direction: column;
        }
        .m-val {
          font-family: var(--font-heading);
          font-size: 1.8rem;
          font-weight: 800;
          color: var(--accent-cyan);
          line-height: 1.2;
        }
        .section-alt-card .m-val {
          color: var(--accent-teal);
        }
        .m-lbl {
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: uppercase;
          color: var(--text-muted);
          letter-spacing: 0.05em;
          margin-top: 4px;
        }
      `}</style>
    </div>
  );
}

