import React, { useEffect } from 'react';
import Link from 'next/link';

export default function About() {
  useEffect(() => {
    document.title = "About LikeOn Tech | Quantum-Safe ICT Company, Chennai";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", "Founded in 2022 in Chennai, LikeOn Tech delivers quantum-safe ICT solutions — QNimAlpha Gateway, generative AI, data analytics, blockchain, and web development.");
    }
  }, []);

  return (
    <div className="about-page fade-in-up">
      {/* Hero Section */}
      <section className="section quantum-grid-bg about-hero">
        <div className="container text-center">
          <span className="badge">Our Identity</span>
          <h1>Technology with Purpose, <br /><span className="shimmer-text">Precision &amp; Quantum Vision</span></h1>
          <p className="hero-subtext">
            Architecting next-generation security and intelligence solutions from Chennai, India.
          </p>
        </div>
      </section>

      {/* Stats Block */}
      <section className="section-alt stats-block">
        <div className="container grid-3 text-center">
          <div className="stat-item">
            <h2 className="shimmer-text">3+</h2>
            <p>Years of Growth</p>
          </div>
          <div className="stat-item">
            <h2 className="shimmer-text">7+</h2>
            <p>Service Verticals</p>
          </div>
          <div className="stat-item">
            <h2 className="shimmer-text">50+</h2>
            <p>Projects Delivered</p>
          </div>
        </div>
      </section>

      {/* Who We Are Section */}
      <section className="section who-we-are-section">
        <div className="container grid-2">
          <div className="who-content">
            <span className="badge">Who We Are</span>
            <h2>Our Mission</h2>
            <p>
              LikeOn Tech is a Chennai-based quantum-safe ICT company specializing in enterprise security, AI, and digital transformation. We are the builders of QNimAlpha Gateway — India's first open-source, quantum-safe protocol intelligence platform, published in OSFY Magazine (May 2026).
            </p>
            <p>
              Founded in 2022, we grew from a custom software development company into a pioneer of post-quantum cryptography. We help banks, insurance firms, and BPOs adapt their infrastructure to meet modern data regulations and defend against tomorrow's quantum-powered threats.
            </p>
          </div>
          <div className="who-visual card flex-center">
            <div className="network-nodes-visual">
              <span className="node center"></span>
              <span className="node child c1"></span>
              <span className="node child c2"></span>
              <span className="node child c3"></span>
              <span className="line l1"></span>
              <span className="line l2"></span>
              <span className="line l3"></span>
            </div>
          </div>
        </div>
      </section>

      {/* Journey Timeline */}
      <section className="section section-alt journey-section">
        <div className="container">
          <div className="section-header text-center">
            <span className="badge">Timeline</span>
            <h2>Our Journey</h2>
          </div>

          <div className="timeline">
            {/* Year 2022 */}
            <div className="timeline-item left">
              <div className="timeline-content card">
                <span className="timeline-year">2022</span>
                <h4>Company Inception</h4>
                <p>Founded in December 2022. Established our main operations in Chennai, offering enterprise web development and cloud consulting services.</p>
              </div>
            </div>

            {/* Year 2023 - 2024 */}
            <div className="timeline-item right">
              <div className="timeline-content card">
                <span className="timeline-year">2023–2024</span>
                <h4>Expanding Verticals</h4>
                <p>Diversified our services to include Advanced Analytics, Big Data engineering, and Enterprise Blockchain solutions. Delivered over 30 custom products for regional clients.</p>
              </div>
            </div>

            {/* Year 2025+ */}
            <div className="timeline-item left">
              <div className="timeline-content card">
                <span className="timeline-year">2025+</span>
                <h4>The Quantum Security Era</h4>
                <p>
                  Launched QNimAlpha Gateway (published in OSFY Magazine, May 2026) — India's first quantum-safe protocol security platform. Expanding rapidly into BFSI, Insurance, and BPO verticals with post-quantum cryptography solutions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Advisory & Board Section */}
      <section className="section board-section">
        <div className="container">
          <div className="section-header text-center">
            <span className="badge">Leadership</span>
            <h2>Board & Advisory</h2>
            <p className="section-subtitle">Guiding LikeOn Tech's strategic growth and engineering excellence.</p>
          </div>

          <div className="grid-2 board-grid">
            <div className="card member-card">
              <div className="member-avatar">👤</div>
              <h3>Dr. M. V. Srinath</h3>
              <span className="member-role">Chairman &amp; Chief Advisor</span>
              <p className="member-bio">
                Renowned academician and researcher with over 25 years of experience in computer science, network protocols, and engineering education. Dr. Srinath provides overall strategic guidance and oversees research governance.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Press Coverage & Compliance */}
      <section className="section section-alt press-compliance-section">
        <div className="container">
          <div className="grid-2">
            {/* Press Card */}
            <div className="card press-card-details">
              <span className="badge">Featured Press</span>
              <h3>OSFY Magazine — May 2026</h3>
              <p>
                Our flagship platform, <strong>QNimAlpha Gateway</strong>, was featured in the Open Source For You (OSFY) Magazine May 2026 issue. The article highlighted how our platform enables seamless migration of legacy mainframe protocols (ISO 8583, SIP, TN3270E) to post-quantum cryptographic standards without requiring expensive code rewrites.
              </p>
              <Link href="/press" className="btn btn-accent">Read Full Press Coverage</Link>
            </div>

            {/* Compliance badges */}
            <div className="card compliance-card-details">
              <span className="badge badge-green">Security &amp; Trust</span>
              <h3>Standards &amp; Compliance</h3>
              <p>We build all our products and services to align with international regulatory guidelines:</p>
              <ul className="compliance-list">
                <li><strong>NIST PQC</strong>: Complete support for FIPS 203 (ML-KEM), 204 (ML-DSA), and 205 (SLH-DSA).</li>
                <li><strong>PCI-DSS 4.0</strong>: Standard-compliant transport layers for secure payments.</li>
                <li><strong>DPDP Act 2023</strong>: Complies with India's strict digital data protection guidelines.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Get in touch banner */}
      <section className="section get-in-touch-about">
        <div className="container text-center">
          <h2>Ready to Secure Your Systems?</h2>
          <p>Contact our Chennai headquarters to schedule a technical briefing or request a product demo.</p>
          <div className="about-contact-details">
            <p>✉️ <a href="mailto:info@likeontech.com" className="shimmer-text">info@likeontech.com</a> | 📞 <a href="tel:+918148372405" className="shimmer-text">+91 8148372405</a></p>
            <p>📍 Office 09-L, Third Floor, Akshaya HQ, OMR, Kazhipattur, Tamil Nadu — 603103</p>
          </div>
          <div style={{ marginTop: '2rem' }}>
            <Link href="/contact" className="btn btn-primary">Get in Touch</Link>
          </div>
        </div>
      </section>

      <style>{`
        .about-hero {
          padding: 6rem 0 4rem;
        }
        .hero-subtext {
          font-size: 1.2rem;
          max-width: 600px;
          margin: 0 auto;
        }
        .stats-block {
          padding: 2rem 0;
        }
        .stat-item h2 {
          font-size: 2.8rem;
          font-weight: 800;
          margin-bottom: 0.25rem;
        }
        .stat-item p {
          font-size: 0.95rem;
          font-weight: 600;
          color: var(--text-muted);
          text-transform: uppercase;
          margin-bottom: 0;
        }

        /* Who We Are */
        .who-content {
          text-align: left;
        }

        /* Network Node CSS Visual */
        .network-nodes-visual {
          position: relative;
          width: 200px;
          height: 200px;
        }
        .node {
          position: absolute;
          border-radius: 50%;
          background: var(--accent-cyan);
          box-shadow: 0 0 15px var(--accent-cyan);
        }
        .node.center {
          width: 40px;
          height: 40px;
          top: 80px;
          left: 80px;
          background: var(--gradient-primary);
          z-index: 2;
        }
        .node.child {
          width: 20px;
          height: 20px;
          z-index: 2;
        }
        .node.c1 { top: 20px; left: 30px; background-color: var(--accent-teal); }
        .node.c2 { top: 30px; left: 150px; background-color: var(--accent-blue); }
        .node.c3 { top: 150px; left: 90px; background-color: var(--accent-indigo); }
        
        .line {
          position: absolute;
          background: rgba(255, 255, 255, 0.1);
          transform-origin: 0 0;
          height: 2px;
          z-index: 1;
        }
        .line.l1 { width: 85px; top: 100px; left: 100px; transform: rotate(-135deg); }
        .line.l2 { width: 80px; top: 100px; left: 100px; transform: rotate(-45deg); }
        .line.l3 { width: 70px; top: 100px; left: 100px; transform: rotate(90deg); }

        /* Timeline styling */
        .timeline {
          position: relative;
          max-width: 800px;
          margin: 4rem auto 0;
        }
        .timeline::after {
          content: '';
          position: absolute;
          width: 2px;
          background-color: var(--border-color);
          top: 0;
          bottom: 0;
          left: 50%;
          margin-left: -1px;
        }
        @media (max-width: 768px) {
          .timeline::after {
            left: 31px;
          }
        }
        .timeline-item {
          padding: 10px 40px;
          position: relative;
          background-color: inherit;
          width: 50%;
        }
        @media (max-width: 768px) {
          .timeline-item {
            width: 100%;
            padding-left: 70px;
            padding-right: 25px;
          }
          .timeline-item.left, .timeline-item.right {
            left: 0;
          }
        }
        .timeline-item::after {
          content: '';
          position: absolute;
          width: 16px;
          height: 16px;
          right: -8px;
          background-color: var(--bg-primary);
          border: 4px solid var(--accent-cyan);
          top: 30px;
          border-radius: 50%;
          z-index: 1;
        }
        .timeline-item.right::after {
          left: -8px;
        }
        @media (max-width: 768px) {
          .timeline-item::after, .timeline-item.right::after {
            left: 23px;
          }
        }
        .timeline-item.left {
          left: 0;
        }
        .timeline-item.right {
          left: 50%;
        }
        .timeline-content {
          padding: 1.5rem;
          background-color: var(--bg-secondary) !important;
          border-color: var(--border-color) !important;
          text-align: left;
        }
        .timeline-year {
          display: inline-block;
          font-weight: 700;
          color: var(--accent-cyan);
          margin-bottom: 0.5rem;
          font-size: 1.1rem;
        }
        .timeline-content h4 {
          margin-bottom: 0.5rem;
        }
        .timeline-content p {
          font-size: 0.9rem;
          margin-bottom: 0;
        }

        /* Board Grid */
        .board-grid {
          gap: 2.5rem;
          margin-top: 3rem;
        }
        .member-card {
          text-align: left;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }
        .member-avatar {
          font-size: 3rem;
          margin-bottom: 1rem;
        }
        .member-role {
          font-size: 0.9rem;
          color: var(--accent-teal);
          font-weight: 600;
          margin-bottom: 1rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .member-bio {
          font-size: 0.92rem;
          line-height: 1.5;
        }

        /* Compliance */
        .compliance-list {
          list-style: none;
          margin-top: 1rem;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }
        .compliance-list li {
          font-size: 0.9rem;
          color: var(--text-secondary);
        }
        .compliance-list li strong {
          color: var(--text-primary);
        }

        .about-contact-details {
          margin-top: 1.5rem;
          font-size: 1rem;
          color: var(--text-secondary);
        }
        .about-contact-details p {
          margin-bottom: 0.5rem;
        }
      `}</style>
    </div>
  );
}

