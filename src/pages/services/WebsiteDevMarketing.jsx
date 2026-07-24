import React, { useEffect } from 'react';
import Link from 'next/link';

export default function WebsiteDevMarketing() {
  useEffect(() => {
    document.title = "Web Development & Digital Marketing — LikeOn Tech, Chennai";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", "LikeOn Tech builds high-performance websites and data-driven digital marketing campaigns. WordPress, React, Next.js, SEO, and hosting.");
    }
  }, []);

  return (
    <div className="web-dev-marketing-page fade-in-up">
      {/* Hero Section */}
      <section className="section quantum-grid-bg dev-marketing-hero">
        <div className="container text-center">
          <span className="badge">Services</span>
          <h1>Website Development &amp; <span className="shimmer-text">Digital Marketing</span></h1>
          <p className="hero-subtext">
            High-performance code married with data-driven audience acquisition strategies to scale your business online.
          </p>
        </div>
      </section>

      {/* Main Core Service: Web Development */}
      <section className="section web-development-section">
        <div className="container">
          <div className="section-grid grid-2">
            <div className="content-col text-left">
              <span className="badge">Engineering</span>
              <h2>Web Development</h2>
              <p className="lead-p">
                We build high-performance web products, ranging from fast-loading landing pages and corporate portals to complex SaaS architectures.
              </p>
              <p>
                Every project is structured from the ground up for maximum page speed, perfect Core Web Vitals, and standard SEO friendliness. We build utilizing WordPress (headless or traditional), React, Next.js, Node.js, and custom cloud architectures.
              </p>
              <ul className="dev-features-list">
                <li>✔️ Custom Headless React/Next.js Implementations</li>
                <li>✔️ Mobile-Responsive Fluid Design systems</li>
                <li>✔️ Security hardening &amp; PCI-DSS ready configurations</li>
                <li>✔️ Static Generation (SSG) and Server-Side Rendering (SSR)</li>
              </ul>
              <div style={{ marginTop: '2rem' }}>
                <Link href="/contact" className="btn btn-primary">Start a Web Project</Link>
              </div>
            </div>
            
            <div className="visual-col flex-center">
              <div className="card code-window-card">
                <div className="code-window-header">
                  <span className="dot red"></span>
                  <span className="dot yellow"></span>
                  <span className="dot green"></span>
                  <span className="window-title">App.jsx</span>
                </div>
                <pre className="code-block-syntax">
                  <code>
{`import React from 'react';
import { QuantumBridge } from '@qbitel/core';

export default function EnterpriseApp() {
  return (
    <QuantumBridge encryption="NIST-FIPS-203">
      <SecurePortal role="admin">
        <Dashboard />
      </SecurePortal>
    </QuantumBridge>
  );
}`}
                  </code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Boxes - Placeholder Fixes */}
      <section className="section section-alt services-boxes-section">
        <div className="container">
          <div className="section-header text-center">
            <span className="badge">Offerings</span>
            <h2>Our Specialized Support Verticals</h2>
            <p className="section-subtitle">Full-service delivery designed to run in production with zero downtime.</p>
          </div>

          <div className="grid-3 services-boxes-grid">
            {/* Box 1: SMM & SEO */}
            <div className="card support-box-card">
              <div className="support-box-icon">📈</div>
              <h3>SEO &amp; Social Media Marketing</h3>
              <p>
                We build your organic presence — keyword research, on-page SEO, backlink strategy, and social media campaigns that drive qualified traffic to your business.
              </p>
              <Link href="/contact" className="btn btn-accent btn-sm-card">Request Consultation</Link>
            </div>

            {/* Box 2: Domain & Hosting */}
            <div className="card support-box-card">
              <div className="support-box-icon">☁️</div>
              <h3>Domain &amp; Hosting</h3>
              <p>
                End-to-end domain management and secure, scalable hosting on AWS, Google Cloud, or your preferred provider — with SSL, CDN, and uptime monitoring included.
              </p>
              <Link href="/contact" className="btn btn-accent btn-sm-card">Request Setup</Link>
            </div>

            {/* Box 3: Web Development */}
            <div className="card support-box-card">
              <div className="support-box-icon">💻</div>
              <h3>Web Development</h3>
              <p>
                Full-stack development from landing pages to enterprise portals. We build on WordPress, React, Next.js, and custom stacks — always optimised for performance and mobile.
              </p>
              <Link href="/contact" className="btn btn-accent btn-sm-card">View Specs</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Main Core Service: Digital Marketing */}
      <section className="section digital-marketing-section">
        <div className="container">
          <div className="section-grid grid-2">
            <div className="visual-col flex-center order-mobile-2">
              <div className="marketing-funnel-visual card">
                <div className="funnel-stage awareness">Awareness (SEO / SMM)</div>
                <div className="funnel-stage consideration">Engagement (Content / Landing)</div>
                <div className="funnel-stage conversion">Conversion (Lead Generation)</div>
              </div>
            </div>

            <div className="content-col text-left order-mobile-1">
              <span className="badge badge-green">Acquisition</span>
              <h2>Digital Marketing</h2>
              <p className="lead-p">
                Attracting visitors is only the first step. We build campaigns designed around client conversion.
              </p>
              <p>
                Our digital marketing team uses analytical data to optimize advertising spend, implement retargeting funnels, and write high-converting copy. We help B2B and technology companies communicate complex ideas clearly to target buyers.
              </p>
              <ul className="dev-features-list">
                <li>✔️ Data-backed Google Ads &amp; LinkedIn Campaign management</li>
                <li>✔️ Content marketing &amp; B2B technical blogging</li>
                <li>✔️ Lead capture form optimization &amp; UX testing</li>
                <li>✔️ Comprehensive weekly analytics reporting</li>
              </ul>
              <div style={{ marginTop: '2rem' }}>
                <Link href="/contact" className="btn btn-primary">Launch Campaign</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .dev-marketing-hero {
          padding: 6rem 0 4rem;
        }
        .hero-subtext {
          font-size: 1.2rem;
          max-width: 600px;
          margin: 0 auto;
        }
        
        .section-grid {
          align-items: center;
        }
        .lead-p {
          font-size: 1.15rem;
          color: var(--text-primary);
        }
        .dev-features-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          margin-top: 1.5rem;
        }
        .dev-features-list li {
          font-size: 0.95rem;
          color: var(--text-secondary);
        }

        /* Code Window CSS Styling */
        .code-window-card {
          width: 100%;
          max-width: 450px;
          padding: 0 !important;
          background: #020617 !important;
          border-color: rgba(255, 255, 255, 0.05) !important;
          text-align: left;
          font-family: monospace;
          overflow: hidden;
        }
        .code-window-header {
          background: #0f172a;
          padding: 0.75rem 1rem;
          display: flex;
          align-items: center;
          gap: 6px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
        }
        .dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
        }
        .dot.red { background: #ef4444; }
        .dot.yellow { background: #eab308; }
        .dot.green { background: #22c55e; }
        .window-title {
          font-size: 0.8rem;
          color: var(--text-muted);
          margin-left: 0.5rem;
        }
        .code-block-syntax {
          padding: 1.5rem;
          margin: 0;
          overflow-x: auto;
          font-size: 0.88rem;
          color: #e2e8f0;
          line-height: 1.5;
        }

        /* Support Box Cards */
        .support-box-card {
          text-align: left;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          height: 100%;
        }
        .support-box-icon {
          font-size: 2.2rem;
          margin-bottom: 1rem;
        }
        .support-box-card h3 {
          margin-bottom: 0.75rem;
          font-size: 1.15rem;
        }
        .support-box-card p {
          font-size: 0.9rem;
          margin-bottom: 1.5rem;
          flex: 1;
          line-height: 1.5;
        }
        .btn-sm-card {
          padding: 0.4rem 1rem;
          font-size: 0.85rem;
          border-radius: 6px;
          width: 100%;
        }

        /* Funnel CSS Graphic */
        .marketing-funnel-visual {
          width: 100%;
          max-width: 380px;
          padding: 2rem !important;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .funnel-stage {
          padding: 1rem;
          text-align: center;
          font-weight: 600;
          font-size: 0.9rem;
          color: var(--bg-primary);
          border-radius: var(--radius-sm);
        }
        .funnel-stage.awareness {
          background: linear-gradient(90deg, #06b6d4, #3b82f6);
          clip-path: polygon(0% 0%, 100% 0%, 85% 100%, 15% 100%);
        }
        .funnel-stage.consideration {
          background: linear-gradient(90deg, #14b8a6, #06b6d4);
          clip-path: polygon(15% 0%, 85% 0%, 72% 100%, 28% 100%);
          color: var(--bg-primary);
          width: 80%;
          margin: 0 auto;
        }
        .funnel-stage.conversion {
          background: linear-gradient(90deg, #10b981, #14b8a6);
          clip-path: polygon(28% 0%, 72% 0%, 60% 100%, 40% 100%);
          width: 60%;
          margin: 0 auto;
        }

        @media (max-width: 768px) {
          .order-mobile-1 { order: 1; }
          .order-mobile-2 { order: 2; }
        }
      `}</style>
    </div>
  );
}
