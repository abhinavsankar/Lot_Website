import React, { useEffect, useState } from 'react';
import Link from 'next/link';

export default function Blog() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    document.title = "Blog — Quantum Security, AI & Tech Insights | LikeOn Tech";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", "LikeOn Tech's blog: expert articles on quantum-safe security, post-quantum cryptography, generative AI, and digital transformation for Indian enterprises.");
    }
  }, []);

  const blogPosts = [
    {
      id: 1,
      title: "What is the Harvest-Now-Decrypt-Later Threat? (And Why Indian Banks Must Act Now)",
      date: "July 2026",
      author: "Prabakaran Kannan",
      category: "quantum",
      keyword: "harvest now decrypt later India",
      summary: "Understanding HNDL attacks and why BFSI security teams must migrate to post-quantum cryptographic standards immediately to secure customer data repositories.",
      content: "Indian financial systems are facing a silent, high-impact threat: Harvest-Now-Decrypt-Later (HNDL). Adversaries are actively intercepting and storing encrypted enterprise traffic (SWIFT messages, ISO 8583 payment data, internal database transfers). While this data cannot be decrypted today, it is being archived. Once cryptographically relevant quantum computers (CRQCs) emerge, this data will be decrypted retroactively. For financial institutions with long-term data liabilities, the risk window is already open. Protecting legacy systems today requires deploying NIST-standardized algorithms (ML-KEM, ML-DSA) at the gateway layer."
    },
    {
      id: 2,
      title: "QNimAlpha Gateway Explained: How It Protects Legacy COBOL Systems Without Code Changes",
      date: "July 2026",
      author: "Prabakaran Kannan",
      category: "quantum",
      keyword: "QNimAlpha Gateway COBOL security",
      summary: "A technical breakdown of QNimAlpha Gateway's transparent reverse-proxy architecture, securing legacy mainframe networks without requiring code rewrites.",
      content: "Mainframe infrastructure running COBOL-based ledger systems handles billions of transactions daily. Rewriting these legacy systems to implement post-quantum cryptography (PQC) is financially and operationally prohibitive. QNimAlpha Gateway solves this challenge by operating as a high-throughput, low-latency cryptographic proxy. It intercepts standard legacy traffic at the network edge, performs FIPS 203 PQC handshakes with modern clients, and delivers decrypted payloads locally to legacy mainframe inputs. This zero-touch integration enables complete quantum readiness for legacy COBOL servers in under 30 days."
    },
    {
      id: 3,
      title: "RBI Cybersecurity Framework 2024 + Post-Quantum Cryptography: What You Need to Know",
      date: "August 2026",
      author: "Dr. M. V. Srinath",
      category: "compliance",
      keyword: "RBI cybersecurity quantum",
      summary: "Analyzing the RBI's latest security updates and how Indian banks can achieve compliance using quantum-safe transport layer mechanisms.",
      content: "The Reserve Bank of India (RBI) has updated its cybersecurity guidelines, emphasizing the need for robust data-in-transit encryption and forward secrecy. With quantum computing accelerating PQC adoption timelines globally, Indian banks must audit their cryptographic inventories. The 2024 RBI updates lay down clear requirements for strong, non-deprecated algorithms. Integrating QNimAlpha Gateway into banking API gateways ensures adherence to current transport regulations while proactively securing ledger databases from quantum decryptions."
    },
    {
      id: 4,
      title: "DPDP Act 2023 + Quantum Computing: India's Biggest Data Security Risk",
      date: "August 2026",
      author: "Dr. M. V. Srinath",
      category: "compliance",
      keyword: "DPDP Act quantum security India",
      summary: "How the Digital Personal Data Protection Act penalties overlap with cryptographic vulnerabilities in legacy transport protocols.",
      content: "Under India's Digital Personal Data Protection (DPDP) Act 2023, data fiduciaries face severe financial penalties for failing to prevent personal data breaches. Legacy encryption layers (like RSA-2048 and ECDH) are highly susceptible to quantum decryptions. In an era where archived traffic can be decrypted by third parties, failing to upgrade key exchanges to post-quantum standards represents a critical compliance risk. Implementing quantum-safe key management is essential to safeguard user records and satisfy regulatory audits."
    }
  ];

  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          post.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          post.content.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="blog-page fade-in-up">
      {/* Hero */}
      <section className="section quantum-grid-bg blog-hero">
        <div className="container text-center">
          <span className="badge">Insights</span>
          <h1>LikeOn Tech <span className="shimmer-text">Blog</span></h1>
          <p className="hero-subtext">
            Expert articles on quantum-safe security, post-quantum cryptography, generative AI, and digital transformation for Indian enterprises.
          </p>
        </div>
      </section>

      {/* Filter and Search Bar */}
      <section className="blog-controls-section">
        <div className="container controls-flex">
          <div className="categories-tabs">
            <button className={`tab-btn ${selectedCategory === 'all' ? 'active' : ''}`} onClick={() => setSelectedCategory('all')}>All Posts</button>
            <button className={`tab-btn ${selectedCategory === 'quantum' ? 'active' : ''}`} onClick={() => setSelectedCategory('quantum')}>Quantum Security</button>
            <button className={`tab-btn ${selectedCategory === 'compliance' ? 'active' : ''}`} onClick={() => setSelectedCategory('compliance')}>Compliance &amp; Laws</button>
          </div>
          
          <div className="search-bar-container">
            <input 
              type="text" 
              className="form-control search-input" 
              placeholder="Search posts..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* Blog list */}
      <section className="section blog-list-section">
        <div className="container">
          {filteredPosts.length > 0 ? (
            <div className="grid-2 blog-posts-grid">
              {filteredPosts.map(post => (
                <article key={post.id} className="card blog-post-card">
                  <div className="post-meta">
                    <span className="post-date">{post.date}</span>
                    <span className="divider">•</span>
                    <span className="post-author">By {post.author}</span>
                    <span className="post-cat-badge">{post.category}</span>
                  </div>
                  <h3>{post.title}</h3>
                  <p className="post-summary">{post.summary}</p>
                  <div className="post-full-content-box">
                    <strong>Technical Briefing:</strong>
                    <p>{post.content}</p>
                  </div>
                  <div className="post-footer">
                    <span className="keyword-tag">Focus: <code>{post.keyword}</code></span>
                    <Link href="/quantum-assessment" className="btn btn-accent btn-sm-card" style={{ width: 'auto' }}>
                      Discuss This Topic &rarr;
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="no-posts-found text-center card">
              <h3>No Articles Found</h3>
              <p>Try adjusting your search query or switching categories.</p>
              <button onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }} className="btn btn-primary">Reset Filters</button>
            </div>
          )}
        </div>
      </section>

      <style>{`
        .blog-hero {
          padding: 6rem 0 4rem;
        }
        .hero-subtext {
          font-size: 1.2rem;
          max-width: 600px;
          margin: 0 auto;
        }

        .blog-controls-section {
          background-color: var(--bg-secondary);
          border-top: 1px solid var(--border-color);
          border-bottom: 1px solid var(--border-color);
          padding: 1.5rem 0;
        }
        .controls-flex {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 2rem;
        }
        @media (max-width: 768px) {
          .controls-flex {
            flex-direction: column;
            align-items: stretch;
            gap: 1rem;
          }
        }
        .categories-tabs {
          display: flex;
          gap: 0.5rem;
        }
        .tab-btn {
          font-size: 0.9rem;
          font-weight: 600;
          padding: 0.5rem 1rem;
          border-radius: var(--radius-sm);
          color: var(--text-secondary);
          cursor: pointer;
          background: transparent;
          border: 1px solid transparent;
          transition: all var(--transition-fast);
        }
        .tab-btn:hover, .tab-btn.active {
          color: var(--accent-cyan);
          background: rgba(6, 182, 212, 0.05);
          border-color: rgba(6, 182, 212, 0.15);
        }
        .search-bar-container {
          max-width: 300px;
          width: 100%;
        }
        .search-input {
          padding: 0.5rem 1rem;
          font-size: 0.9rem;
          border-radius: 6px;
        }

        /* Blog Post Cards */
        .blog-post-card {
          text-align: left;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          height: 100%;
        }
        .post-meta {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.8rem;
          color: var(--text-muted);
          margin-bottom: 1rem;
          flex-wrap: wrap;
        }
        .post-cat-badge {
          background: rgba(6, 182, 212, 0.1);
          color: var(--accent-cyan);
          font-weight: 700;
          text-transform: uppercase;
          padding: 0.15rem 0.5rem;
          border-radius: 4px;
          font-size: 0.72rem;
          letter-spacing: 0.05em;
          margin-left: 0.5rem;
        }
        .blog-post-card h3 {
          font-size: 1.25rem;
          margin-bottom: 0.75rem;
          color: var(--text-primary);
        }
        .post-summary {
          font-size: 0.92rem;
          line-height: 1.5;
          margin-bottom: 1.5rem;
        }
        .post-full-content-box {
          background: rgba(255, 255, 255, 0.015);
          border: 1px dashed var(--border-color);
          border-radius: var(--radius-md);
          padding: 1rem;
          margin-bottom: 1.5rem;
          font-size: 0.88rem;
          color: var(--text-secondary);
        }
        .post-full-content-box strong {
          color: var(--text-primary);
          display: block;
          margin-bottom: 0.5rem;
        }
        .post-full-content-box p {
          margin: 0;
          font-size: 0.88rem;
          line-height: 1.5;
        }
        .post-footer {
          margin-top: auto;
          width: 100%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-top: 1px solid var(--border-color);
          padding-top: 1rem;
          flex-wrap: wrap;
          gap: 1rem;
        }
        .keyword-tag {
          font-size: 0.78rem;
          color: var(--text-muted);
        }
        .keyword-tag code {
          background: rgba(255,255,255,0.02);
          color: var(--accent-teal);
        }
      `}</style>
    </div>
  );
}

