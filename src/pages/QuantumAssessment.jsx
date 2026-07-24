import React, { useEffect, useState } from 'react';

export default function QuantumAssessment() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    org: '',
    nodesCount: 'under-50',
    desc: ''
  });

  useEffect(() => {
    document.title = "Quantum Risk Assessment — LikeOn Tech";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", "Request a free 48-hour protocol discovery and quantum risk assessment to identify HNDL vulnerabilities in your enterprise network.");
    }
  }, []);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Assessment Form Submitted:", formData);
    setFormSubmitted(true);
  };

  return (
    <div className="assessment-page fade-in-up">
      {/* Hero */}
      <section className="section quantum-grid-bg assessment-hero">
        <div className="container text-center">
          <span className="badge">Lead Generation</span>
          <h1>Free 48-Hour Quantum <br /><span className="shimmer-text">Risk Assessment</span></h1>
          <p className="hero-subtext">
            Audit your internal network protocols, discover unencrypted data channels, and receive a comprehensive Harvest-Now-Decrypt-Later vulnerability scorecard.
          </p>
        </div>
      </section>

      {/* Main split */}
      <section className="section main-assessment-section">
        <div className="container assessment-grid">
          {/* Deliverables Column */}
          <div className="deliverables-col text-left">
            <span className="badge badge-green">Deliverables</span>
            <h2>What You Receive</h2>
            <p>
              Our engineering team deploys a lightweight, non-invasive discovery agent on your gateway or network switch to analyze protocol metadata.
            </p>
            
            <div className="deliverables-list">
              <div className="d-item card">
                <span className="d-icon">📋</span>
                <div>
                  <h4>1. Cryptographic Inventory</h4>
                  <p>A complete registry of all active protocols (APIs, databases, legacy mainframe switches) and their current cipher configurations.</p>
                </div>
              </div>

              <div className="d-item card">
                <span className="d-icon">⚠️</span>
                <div>
                  <h4>2. HNDL Scorecard</h4>
                  <p>A quantified threat score illustrating which data streams are vulnerable to retroactive quantum decryption attacks.</p>
                </div>
              </div>

              <div className="d-item card">
                <span className="d-icon">🗺️</span>
                <div>
                  <h4>3. PQC Roadmap</h4>
                  <p>Step-by-step instructions on deploying transparent PQC gateways (like QNimAlpha Gateway) to secure high-risk paths in under 30 days.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Column */}
          <div className="assessment-form-col">
            <div className="card form-box-card">
              {formSubmitted ? (
                <div className="form-success text-center">
                  <span className="success-icon">✔️</span>
                  <h3>Assessment Booked</h3>
                  <p>Thank you, <strong>{formData.name}</strong>. An enterprise security engineer will reach out to you at <strong>{formData.email}</strong> to coordinate the secure credentials transfer and set up the discovery agent.</p>
                  <button onClick={() => setFormSubmitted(false)} className="btn btn-secondary">Submit Another Request</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="assessment-form">
                  <div className="form-group">
                    <label className="form-label" htmlFor="name">Contact Name</label>
                    <input required className="form-control" type="text" id="name" name="name" value={formData.name} onChange={handleInputChange} placeholder="Anand Kumar" />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="email">Work Email</label>
                    <input required className="form-control" type="email" id="email" name="email" value={formData.email} onChange={handleInputChange} placeholder="anand@company.com" />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="phone">Phone Number</label>
                    <input required className="form-control" type="tel" id="phone" name="phone" value={formData.phone} onChange={handleInputChange} placeholder="+91 8148372405" />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="org">Organization</label>
                    <input required className="form-control" type="text" id="org" name="org" value={formData.org} onChange={handleInputChange} placeholder="e.g. Indian National Bank" />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="nodesCount">Estimated Network Nodes</label>
                    <select className="form-control" id="nodesCount" name="nodesCount" value={formData.nodesCount} onChange={handleInputChange}>
                      <option value="under-50">Under 50 active channels</option>
                      <option value="50-200">50 to 200 channels</option>
                      <option value="over-200">Over 200 channels</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="desc">Architecture Notes (Optional)</label>
                    <textarea rows="3" className="form-control" id="desc" name="desc" value={formData.desc} onChange={handleInputChange} placeholder="e.g. legacy mainframes, API ciphers, DB sockets..."></textarea>
                  </div>
                  <button type="submit" className="btn btn-primary w-100">Request Free Audit</button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .assessment-hero {
          padding: 6rem 0 4rem;
        }
        .hero-subtext {
          font-size: 1.2rem;
          max-width: 600px;
          margin: 0 auto;
        }

        .assessment-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: start;
        }
        @media (max-width: 1024px) {
          .assessment-grid {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
        }
        .deliverables-list {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          margin-top: 2rem;
        }
        .d-item {
          display: flex;
          gap: 1.25rem;
          align-items: flex-start;
          text-align: left;
        }
        .d-icon {
          font-size: 1.75rem;
          background: rgba(20, 184, 166, 0.1);
          padding: 0.5rem;
          border-radius: var(--radius-sm);
        }
        .d-item h4 {
          font-size: 1.05rem;
          margin-bottom: 0.25rem;
          color: var(--text-primary);
        }
        .d-item p {
          font-size: 0.9rem;
          margin-bottom: 0;
          line-height: 1.4;
        }

        .form-box-card {
          padding: 2.5rem !important;
        }
      `}</style>
    </div>
  );
}

