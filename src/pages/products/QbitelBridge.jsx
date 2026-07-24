import React, { useEffect, useState } from 'react';
import Link from 'next/link';

export default function QNimAlphaGateway() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    org: '',
    role: '',
    useCase: 'banking',
    notes: ''
  });

  useEffect(() => {
    document.title = "QNimAlpha Gateway — Quantum-Safe Security | LikeOn Tech";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", "QNimAlpha Gateway — India's quantum-safe protocol intelligence platform. AI-powered protocol discovery, NIST FIPS 203/204/205 PQC encryption, 78% autonomous threat response. Zero code changes. PCI-DSS 4.0 ready.");
    }
  }, []);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Demo Request Submitted:", formData);
    setFormSubmitted(true);
  };

  return (
    <div className="qbitel-page fade-in-up">
      {/* Product Hero */}
      <section className="section quantum-grid-bg qbitel-hero">
        <div className="container">
          <div className="qbitel-hero-grid">
            <div className="hero-info text-left">
              <div className="osfy-badge">
                <span className="badge-logo">OSFY</span>
                <span>Featured in OSFY Magazine, May 2026</span>
              </div>
              <h1 className="shimmer-text glow-text">QNimAlpha Gateway</h1>
              <p className="subtitle">Quantum-Safe Protocol Intelligence Platform</p>
              <p className="description">
                Future-proof legacy IT infrastructure, databases, and communication layers against Harvest-Now-Decrypt-Later (HNDL) quantum threats. QNimAlpha Gateway functions at the protocol level to intercept, translate, and encrypt transactions in real-time.
              </p>
              <div className="btn-group">
                <a href="#request-demo" className="btn btn-primary">Request a Demo</a>
                <Link href="/quantum-assessment" className="btn btn-secondary">Book Protocol Assessment</Link>
              </div>
            </div>
            
            <div className="hero-graphic-col flex-center">
              <img 
                src="/quantum_security.png" 
                alt="QNimAlpha Gateway network proxy architecture diagram" 
                className="pulse-glow-box" 
                style={{ maxWidth: '400px', width: '100%', borderRadius: 'var(--radius-lg)', border: '1px solid rgba(6, 182, 212, 0.25)', boxShadow: 'var(--shadow-lg)' }} 
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Specs Grid */}
      <section className="section section-alt specs-section">
        <div className="container">
          <div className="section-header text-center">
            <span className="badge">Specifications</span>
            <h2>Platform Capabilities</h2>
          </div>

          <div className="grid-3 specs-grid">
            <div className="card spec-card">
              <h4>Zero Code Changes</h4>
              <p>Deploy QNimAlpha Gateway as a transparent reverse-proxy or API gateway. Legacy applications continue to communicate natively without a single line of code rewritten.</p>
            </div>
            
            <div className="card spec-card">
              <h4>NIST Level 5 Cryptography</h4>
              <p>Fully supports current post-quantum cryptography standards: ML-KEM (FIPS 203), ML-DSA (FIPS 204), and SLH-DSA (FIPS 205) for maximum long-term security.</p>
            </div>

            <div className="card spec-card">
              <h4>Autonomous Protocol Discovery</h4>
              <p>Built-in AI discovery engines map out undocumented internal APIs, socket connections, and database ports to establish a complete cryptographic inventory.</p>
            </div>

            <div className="card spec-card">
              <h4>High-Throughput Performance</h4>
              <p>Engineered in low-level Rust and C++ to handle over 10,000 transactions per second (TPS) per node, with less than 50 milliseconds of latency overhead.</p>
            </div>

            <div className="card spec-card">
              <h4>Autonomous Threat Response</h4>
              <p>Automatically detects cryptographic anomalies, routing changes, and unauthorized handshakes, mitigating attacks autonomously in 78% of test scenarios.</p>
            </div>

            <div className="card spec-card">
              <h4>PCI-DSS 4.0 &amp; DPDP Compliant</h4>
              <p>Addresses core encryption and logging rules mandated by RBI, PCI Security Standards Council, and India's Digital Personal Data Protection Act 2023.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Research Roadmap */}
      <section className="section roadmap-section">
        <div className="container">
          <div className="section-header text-center">
            <span className="badge">Development</span>
            <h2>Research Roadmap 2025–2026</h2>
            <p className="section-subtitle">Tracking our ongoing efforts to advance quantum-safe security.</p>
          </div>

          <div className="roadmap-timeline-horizontal">
            {/* Phase 1 */}
            <div className="roadmap-node completed">
              <span className="roadmap-status">Completed</span>
              <h4>Q1 2025</h4>
              <p>Autonomous Protocol Discovery engine launched. Successfully parses legacy network traffic to map unencrypted APIs.</p>
            </div>

            {/* Phase 2 */}
            <div className="roadmap-node completed">
              <span className="roadmap-status">Completed</span>
              <h4>Q2 2025</h4>
              <p>Vite-React Dashboard &amp; NIST FIPS 203/204/205 PQC algorithm integrations completed. Ready for production trials.</p>
            </div>

            {/* Phase 3 */}
            <div className="roadmap-node in-progress">
              <span className="roadmap-status status-ip">In Progress</span>
              <h4>Q3 2025–Q1 2026</h4>
              <p>Hardware Security Module (HSM) bindings. Native interfacing with Thales, Utimaco, and AWS CloudHSM devices.</p>
            </div>

            {/* Phase 4 */}
            <div className="roadmap-node planned">
              <span className="roadmap-status status-pl">Planned</span>
              <h4>Q2–Q4 2026</h4>
              <p>Multi-Agent Consensus Verification. Distributing transaction validation across decentralized security nodes.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Demo Form Section */}
      <section className="section section-alt form-section" id="request-demo">
        <div className="container form-container-grid">
          <div className="form-info text-left">
            <span className="badge">Get Started</span>
            <h2>Request a Demo &amp; Technical Briefing</h2>
            <p>
              Schedule a 30-minute deep-dive with our engineering team. We will demonstrate QNimAlpha Gateway running against legacy endpoints and outline a deployment roadmap for your organization.
            </p>
            <div className="contacts-details">
              <p><strong>Product Inquiries:</strong> <a href="mailto:hello@likeontech.com" className="shimmer-text">hello@likeontech.com</a></p>
              <p><strong>Corporate Inquiries:</strong> <a href="mailto:info@likeontech.com" className="shimmer-text">info@likeontech.com</a></p>
              <p><strong>Customer Hotline:</strong> <a href="tel:+918148372405" className="shimmer-text">+91 8148372405</a></p>
            </div>
          </div>

          <div className="form-box-card card">
            {formSubmitted ? (
              <div className="form-success text-center">
                <span className="success-icon">✔️</span>
                <h3>Demo Request Received</h3>
                <p>Thank you. A security architect from LikeOn Tech will contact you at <strong>{formData.email}</strong> within 24 hours to schedule your briefing.</p>
                <button onClick={() => setFormSubmitted(false)} className="btn btn-secondary">Submit Another Request</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="demo-form">
                <div className="form-group">
                  <label className="form-label" htmlFor="name">Work Name</label>
                  <input required className="form-control" type="text" id="name" name="name" value={formData.name} onChange={handleInputChange} placeholder="e.g. Anand Kumar" />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="email">Work Email</label>
                  <input required className="form-control" type="email" id="email" name="email" value={formData.email} onChange={handleInputChange} placeholder="e.g. anand@company.com" />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="org">Organization</label>
                  <input required className="form-control" type="text" id="org" name="org" value={formData.org} onChange={handleInputChange} placeholder="e.g. Indian National Bank" />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="useCase">Primary Protocol Need</label>
                  <select className="form-control" id="useCase" name="useCase" value={formData.useCase} onChange={handleInputChange}>
                    <option value="banking">Banking (ISO 8583, SWIFT, Mainframe)</option>
                    <option value="insurance">Insurance (ACORD XML, Database Call)</option>
                    <option value="bpo">BPO &amp; VoIP (SIP, VoIP Streams, TN3270E)</option>
                    <option value="api">Web &amp; Cloud (REST API, WebSockets)</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="notes">Project Outline / Notes</label>
                  <textarea rows="3" className="form-control" id="notes" name="notes" value={formData.notes} onChange={handleInputChange} placeholder="Briefly describe your environment or timeline..."></textarea>
                </div>
                <button type="submit" className="btn btn-primary w-100">Submit Demo Request</button>
              </form>
            )}
          </div>
        </div>
      </section>

      <style>{`
        .qbitel-hero {
          padding: 8rem 0 5rem;
        }
        .qbitel-hero-grid {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 4rem;
          align-items: center;
        }
        @media (max-width: 1024px) {
          .qbitel-hero-grid {
            grid-template-columns: 1fr;
            text-align: center;
          }
        }
        .osfy-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--border-color);
          padding: 0.4rem 0.8rem;
          border-radius: 6px;
          font-size: 0.85rem;
          margin-bottom: 1rem;
          color: var(--text-secondary);
        }
        .badge-logo {
          background: #d97706;
          color: white;
          padding: 0.1rem 0.3rem;
          border-radius: 3px;
          font-weight: 700;
          font-size: 0.75rem;
        }
        .qbitel-hero h1 {
          font-size: clamp(3rem, 6vw, 4.5rem);
          margin-bottom: 0.25rem;
        }
        .qbitel-hero .subtitle {
          font-size: 1.25rem;
          color: var(--accent-cyan);
          font-weight: 600;
          margin-bottom: 1.5rem;
        }
        .qbitel-hero .description {
          font-size: 1.1rem;
          margin-bottom: 2.5rem;
          max-width: 650px;
        }
        @media (max-width: 1024px) {
          .qbitel-hero .description {
            margin: 0 auto 2.5rem;
          }
          .osfy-badge {
            justify-content: center;
          }
          .btn-group {
            justify-content: center;
          }
        }

        /* Architecture Visual */
        .bridge-arch-visual {
          width: 100%;
          max-width: 350px;
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          background: var(--bg-secondary) !important;
        }
        .layer-block {
          width: 100%;
          border: 1px solid var(--border-color);
          padding: 1rem;
          border-radius: var(--radius-md);
          background: rgba(255, 255, 255, 0.01);
          text-align: center;
        }
        .layer-block.qbitel {
          background: rgba(6, 182, 212, 0.05);
          border-color: rgba(6, 182, 212, 0.3);
        }
        .layer-block strong {
          color: var(--accent-cyan);
          display: block;
          margin-bottom: 0.25rem;
        }
        .layer-block p {
          margin: 0;
          font-size: 0.8rem;
          color: var(--text-muted);
        }
        .flow-arrow {
          margin: 0.5rem 0;
          font-size: 1.2rem;
          color: var(--text-muted);
          display: flex;
          flex-direction: column;
          align-items: center;
          font-weight: 700;
        }
        .pqc-label {
          font-size: 0.7rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: #ef4444;
          margin-top: 2px;
        }
        .pqc-label.secure {
          color: var(--accent-teal);
        }

        /* Specs section */
        .spec-card h4 {
          color: var(--accent-cyan);
          margin-bottom: 0.75rem;
          font-size: 1.15rem;
        }
        .spec-card p {
          font-size: 0.9rem;
          margin-bottom: 0;
          line-height: 1.5;
        }

        /* Roadmap Timeline styling */
        .roadmap-timeline-horizontal {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.5rem;
          margin-top: 3rem;
          position: relative;
        }
        @media (max-width: 1024px) {
          .roadmap-timeline-horizontal {
            grid-template-columns: 1fr;
            gap: 2.5rem;
          }
        }
        .roadmap-node {
          background: var(--bg-secondary);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          padding: 1.5rem;
          text-align: left;
          position: relative;
        }
        .roadmap-node.completed {
          border-color: rgba(16, 185, 129, 0.25);
          background: rgba(16, 185, 129, 0.01);
        }
        .roadmap-node.in-progress {
          border-color: rgba(245, 158, 11, 0.25);
          background: rgba(245, 158, 11, 0.01);
        }
        .roadmap-status {
          display: inline-block;
          font-size: 0.7rem;
          font-weight: 700;
          text-transform: uppercase;
          padding: 0.2rem 0.5rem;
          border-radius: 4px;
          background: rgba(16, 185, 129, 0.15);
          color: var(--accent-green);
          margin-bottom: 0.75rem;
        }
        .roadmap-status.status-ip {
          background: rgba(245, 158, 11, 0.15);
          color: #f59e0b;
        }
        .roadmap-status.status-pl {
          background: rgba(255, 255, 255, 0.05);
          color: var(--text-muted);
        }
        .roadmap-node h4 {
          margin-bottom: 0.5rem;
        }
        .roadmap-node p {
          font-size: 0.88rem;
          margin: 0;
          line-height: 1.4;
        }

        /* Demo form layout */
        .form-container-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
        }
        @media (max-width: 1024px) {
          .form-container-grid {
            grid-template-columns: 1fr;
          }
        }
        .contacts-details {
          margin-top: 2rem;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          font-size: 0.95rem;
        }
        .form-box-card {
          padding: 2.5rem !important;
        }
        .w-100 {
          width: 100%;
        }
        .form-success {
          padding: 2rem 0;
        }
        .success-icon {
          font-size: 3rem;
          display: block;
          margin-bottom: 1rem;
        }
        .form-success h3 {
          margin-bottom: 0.5rem;
        }
        .form-success p {
          font-size: 0.95rem;
          margin-bottom: 1.5rem;
        }
      `}</style>
    </div>
  );
}

