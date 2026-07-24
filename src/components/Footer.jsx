import React from 'react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="footer-section">
      <div className="container footer-grid">
        {/* Info Column */}
        <div className="footer-col col-brand">
          <Link href="/" className="footer-logo">
            <svg className="logo-svg" viewBox="0 0 100 100" width="30" height="30">
              <path d="M50,15 L78,28 L78,55 C78,72 65,83 50,88 C35,83 22,72 22,55 L22,28 Z" fill="none" stroke="url(#nav-grad)" strokeWidth="8" />
              <circle cx="50" cy="50" r="12" fill="#06b6d4" />
            </svg>
            <span className="logo-text">LikeOn <span className="shimmer-text">Tech</span></span>
          </Link>
          <p className="footer-desc">
            LikeOn Tech is an enterprise leader in quantum-safe ICT solutions, AI engineering, and comprehensive digital transformation services.
          </p>
          <div className="social-links">
            <a href="https://www.linkedin.com/company/likeon-tech/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="social-icon">
              LN
            </a>
            <a href="https://x.com/likeontech" target="_blank" rel="noopener noreferrer" aria-label="Twitter/X" className="social-icon">
              X
            </a>
            <a href="https://www.youtube.com/@likeontech" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="social-icon">
              YT
            </a>
            <a href="https://github.com/likeontech/qbitel-bridge" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="social-icon">
              GH
            </a>
          </div>
        </div>

        {/* Services Column */}
        <div className="footer-col">
          <h3 className="footer-title">Our Services</h3>
          <ul className="footer-links">
            <li><Link href="/website-development-digital-marketing">Web Dev & Marketing</Link></li>
            <li><Link href="/services/generative-ai">Generative AI Solutions</Link></li>
            <li><Link href="/advanced-data-analytics">Advanced Data Analytics</Link></li>
            <li><Link href="/data-analytics">Business Intelligence (BI)</Link></li>
            <li><Link href="/blockchain">Blockchain Development</Link></li>
            <li><Link href="/services/cloud-devops">Cloud & DevOps Services</Link></li>
            <li><Link href="/services/iot">IoT &amp; Smart Automation</Link></li>
          </ul>
        </div>

        {/* Products & Quantum Column */}
        <div className="footer-col">
          <h3 className="footer-title">Products & Trust</h3>
          <ul className="footer-links">
            <li><Link href="/products" className="quantum-footer-link">QNimAlpha Suite</Link></li>
            <li><Link href="/quantum-security">Quantum Security Hub</Link></li>
            <li><Link href="/quantum-assessment">Quantum Risk Assessment</Link></li>
            <li><Link href="/products">All Products Portfolio</Link></li>
            <li><Link href="/case-studies">Anonymized Case Studies</Link></li>
            <li><Link href="/careers">Careers & Hiring</Link></li>
          </ul>
        </div>

        {/* Contact Column */}
        <div className="footer-col">
          <h3 className="footer-title">Contact Us</h3>
          <ul className="footer-contact-info">
            <li className="contact-item">
              <span className="icon">📍</span>
              <span className="text">Office 09-L, Third Floor, Akshaya HQ, Old Mahabalipuram Road, Kazhipattur Village, Kancheepuram District, Tamil Nadu — 603103</span>
            </li>
            <li className="contact-item">
              <span className="icon">✉️</span>
              <a href="mailto:info@likeontech.com" className="text hover-cyan">info@likeontech.com</a>
            </li>
            <li className="contact-item">
              <span className="icon">📞</span>
              <a href="tel:+918148372405" className="text hover-cyan">+91 8148372405</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container bottom-container">
          <p className="copyright-text">
            © 2026 LikeOn Tech Private Limited. All rights reserved.
          </p>
          <div className="bottom-links">
            <Link href="/press">Press & Media</Link>
            <span className="divider">|</span>
            <Link href="/about">Our Team</Link>
          </div>
        </div>
      </div>

    </footer>
  );
}

