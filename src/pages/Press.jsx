import React, { useEffect } from 'react';
import Link from 'next/link';

export default function Press() {
  useEffect(() => {
    document.title = "Press & Media Coverage — LikeOn Tech";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", "View LikeOn Tech's press mentions, cybersecurity awards, and technical publications. Read our featured OSFY Magazine May 2026 article on QNimAlpha Gateway.");
    }
  }, []);

  return (
    <div className="press-page fade-in-up">
      {/* Hero */}
      <section className="section quantum-grid-bg press-hero">
        <div className="container text-center">
          <span className="badge">Media</span>
          <h1>Press &amp; <span className="shimmer-text">Publications</span></h1>
          <p className="hero-subtext">
            Track our public announcements, academic publications, and press coverage of our post-quantum cryptography work.
          </p>
        </div>
      </section>

      {/* Featured Press OSFY */}
      <section className="section featured-press-section">
        <div className="container">
          <div className="card featured-press-card text-left">
            <div className="osfy-badge-large">
              <span className="logo-box">OSFY</span>
              <span>Open Source For You Magazine — May 2026 Issue</span>
            </div>
            
            <h2>"QNimAlpha Gateway: India's Transparent Quantum-Safe Proxy Gateway"</h2>
            <p className="case-overview">
              Our flagship platform was featured in a 4-page technical analysis in OSFY Magazine. The article detailed our low-level C++ reverse-proxy architecture and explained how lattice-based cryptography can secure legacy mainframe ports.
            </p>
            
            <div className="article-highlights-grid">
              <div className="highlight-col">
                <h4>Key Editorial Points:</h4>
                <ul className="highlight-bullets">
                  <li><strong>Lattice Cryptography:</strong> Explanation of ML-KEM and ML-DSA ciphers and their resilience to Shor's quantum factorization algorithm.</li>
                  <li><strong>Proxy Translation:</strong> How QNimAlpha Gateway handles network translation at the transport layer, requiring zero app-level changes.</li>
                  <li><strong>Low Latency:</strong> Verified results showing less than 50 milliseconds of cryptographic latency overhead in high-TPS stress tests.</li>
                </ul>
              </div>
              <div className="highlight-col flex-center">
                <div className="magazine-cover-visual card">
                  <div className="cover-title">OSFY</div>
                  <div className="cover-sub">MAY 2026</div>
                  <div className="cover-topic">QNimAlpha PQC</div>
                  <span className="cover-strip">EXCLUSIVE REVIEW</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Other mentions & Awards */}
      <section className="section section-alt mentions-section">
        <div className="container">
          <div className="section-header text-center">
            <span className="badge">Awards &amp; Talks</span>
            <h2>Recognition &amp; Publications</h2>
          </div>

          <div className="grid-2 mentions-grid">
            {/* Mention 1 */}
            <div className="card mention-card text-left">
              <span className="mention-date">October 2025</span>
              <h3>Open Source Security Summit 2025</h3>
              <p>
                VP of Technology <strong>Prabakaran Kannan</strong> presented a paper titled <em>"Securing TN3270E Legacy Sockets: A Hybrid Cryptographic Reverse Proxy Approach"</em>. The talk focused on securing BPO terminal sessions using PQC ciphers.
              </p>
            </div>

            {/* Mention 2 */}
            <div className="card mention-card text-left">
              <span className="mention-date">August 2025</span>
              <h3>Cybersecurity Innovator Award</h3>
              <p>
                LikeOn Tech was nominated as a finalist for the <em>Quantum Security Innovator of the Year</em> award at the annual Cybersecurity Excellence Awards, recognizing our contribution to open-source post-quantum modules.
              </p>
            </div>
          </div>
        </div>
      </section>

      {style => null}
      <style>{`
        .press-hero {
          padding: 6rem 0 4rem;
        }
        .hero-subtext {
          font-size: 1.2rem;
          max-width: 600px;
          margin: 0 auto;
        }

        /* OSFY Large Card */
        .featured-press-card {
          padding: 3rem !important;
          border-color: rgba(217, 119, 6, 0.25) !important;
          box-shadow: 0 15px 35px rgba(217, 119, 6, 0.08) !important;
        }
        .osfy-badge-large {
          display: inline-flex;
          align-items: center;
          gap: 0.75rem;
          font-size: 0.95rem;
          font-weight: 600;
          color: #d97706;
          margin-bottom: 1.5rem;
        }
        .osfy-badge-large .logo-box {
          background: #d97706;
          color: white;
          padding: 0.25rem 0.5rem;
          font-weight: 800;
          border-radius: 4px;
          font-size: 0.85rem;
        }
        .featured-press-card h2 {
          font-size: clamp(1.5rem, 3vw, 2rem);
          margin-bottom: 1rem;
        }
        .article-highlights-grid {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 3rem;
          margin-top: 2rem;
          border-top: 1px solid var(--border-color);
          padding-top: 2rem;
        }
        @media (max-width: 768px) {
          .article-highlights-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
        }
        .highlight-col h4 {
          color: var(--text-primary);
          margin-bottom: 1rem;
        }
        .highlight-bullets {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }
        .highlight-bullets li {
          font-size: 0.92rem;
          color: var(--text-secondary);
        }
        .highlight-bullets li strong {
          color: var(--accent-cyan);
        }

        /* Magazine Cover CSS Visual */
        .magazine-cover-visual {
          width: 140px;
          height: 190px;
          background: #d97706 !important;
          border-color: rgba(255, 255, 255, 0.1) !important;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: space-between;
          padding: 1rem !important;
          color: white;
          font-family: var(--font-heading);
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.4) !important;
          transform: rotate(5deg);
        }
        .cover-title {
          font-size: 2.2rem;
          font-weight: 800;
        }
        .cover-sub {
          font-size: 0.65rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          border-top: 1px solid white;
          border-bottom: 1px solid white;
          padding: 2px 0;
          width: 100%;
          text-align: center;
        }
        .cover-topic {
          font-size: 0.95rem;
          font-weight: 700;
          text-align: center;
          margin: 10px 0;
        }
        .cover-strip {
          background: white;
          color: #d97706;
          font-size: 0.55rem;
          font-weight: 800;
          padding: 2px 6px;
          border-radius: 2px;
          text-transform: uppercase;
        }

        /* Mentions */
        .mentions-grid {
          gap: 2rem;
        }
        .mention-card {
          display: flex;
          flex-direction: column;
        }
        .mention-date {
          font-size: 0.8rem;
          color: var(--accent-teal);
          font-weight: 700;
          text-transform: uppercase;
          margin-bottom: 0.5rem;
        }
        .mention-card h3 {
          font-size: 1.2rem;
          margin-bottom: 0.75rem;
        }
        .mention-card p {
          font-size: 0.9rem;
          margin-bottom: 0;
          line-height: 1.5;
        }
      `}</style>
    </div>
  );
}

