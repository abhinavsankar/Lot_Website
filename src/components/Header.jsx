import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [logoError, setLogoError] = useState(false);
  const router = useRouter();

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [router.asPath]);

  const toggleDropdown = (name) => {
    if (activeDropdown === name) {
      setActiveDropdown(null);
    } else {
      setActiveDropdown(name);
    }
  };

  const isLinkActive = (path) => router.asPath === path;

  return (
    <header className="header-nav">
      <div className="container header-container">
        <Link href="/" className="logo-container">
          {!logoError ? (
            <img
              src="/LOT-Logo.png"
              alt="LikeOn Tech logo"
              className="logo-img"
              height="36"
              onError={() => setLogoError(true)}
            />
          ) : (
            <svg className="logo-svg" viewBox="0 0 100 100" width="36" height="36">
              <defs>
                <linearGradient id="nav-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#06b6d4" />
                  <stop offset="100%" stopColor="#3b82f6" />
                </linearGradient>
              </defs>
              <path d="M50,15 L78,28 L78,55 C78,72 65,83 50,88 C35,83 22,72 22,55 L22,28 Z" fill="none" stroke="url(#nav-grad)" strokeWidth="8" />
              <circle cx="50" cy="50" r="12" fill="url(#nav-grad)" />
            </svg>
          )}
        </Link>

        {/* Desktop Navigation */}
        <nav className="desktop-nav">
          <div className="nav-item">
            <Link href="/" className={`nav-link ${isLinkActive('/') ? 'active' : ''}`}>Home</Link>
          </div>

          <div className="nav-item">
            <Link href="/about" className={`nav-link ${isLinkActive('/about') ? 'active' : ''}`}>About Us</Link>
          </div>

          {/* Services Dropdown */}
          <div 
            className="nav-item dropdown"
            onMouseEnter={() => setActiveDropdown('services')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button className="nav-link dropdown-toggle">
              Services <span className="arrow">▼</span>
            </button>
            <div className={`dropdown-menu ${activeDropdown === 'services' ? 'show' : ''}`}>
              <Link href="/website-development-digital-marketing" className="dropdown-item">Web Dev & Digital Marketing</Link>
              <Link href="/services/generative-ai" className="dropdown-item">Generative AI Solutions</Link>
              <Link href="/advanced-data-analytics" className="dropdown-item">Advanced Data Analytics</Link>
              <Link href="/data-analytics" className="dropdown-item">Business Intelligence & BI</Link>
              <Link href="/blockchain" className="dropdown-item">Blockchain Development</Link>
              <Link href="/services/cloud-devops" className="dropdown-item">Cloud & DevOps Services</Link>
              <Link href="/services/iot" className="dropdown-item">IoT &amp; Smart Automation</Link>
            </div>
          </div>

          {/* Products Dropdown */}
          <div 
            className="nav-item dropdown"
            onMouseEnter={() => setActiveDropdown('products')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button className="nav-link dropdown-toggle">
              Products <span className="arrow">▼</span>
            </button>
            <div className={`dropdown-menu ${activeDropdown === 'products' ? 'show' : ''}`}>
              <Link href="/products" className="dropdown-item highlighted-item">QNimAlpha Suite</Link>
              <Link href="/products" className="dropdown-item">All Products & Platforms</Link>
              <hr className="dropdown-divider" />
              <Link href="/products#quan-ml" className="dropdown-item sub-item">QNimAlpha (Quan ML)</Link>
              <Link href="/products#finance" className="dropdown-item sub-item">QNimAlpha Finance Suite</Link>
              <Link href="/products#crypto" className="dropdown-item sub-item">QNimAlpha Crypto</Link>
              <Link href="/products#sense" className="dropdown-item sub-item">QNimAlpha Sense</Link>
              <Link href="/products#agentic" className="dropdown-item sub-item">QNimAlpha Agentic AI</Link>
            </div>
          </div>

          {/* Quantum Dropdown */}
          <div 
            className="nav-item dropdown"
            onMouseEnter={() => setActiveDropdown('quantum')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button className="nav-link dropdown-toggle font-quantum">
              Quantum <span className="arrow">▼</span>
            </button>
            <div className={`dropdown-menu ${activeDropdown === 'quantum' ? 'show' : ''}`}>
              <Link href="/quantum-security" className="dropdown-item">Quantum Security Hub</Link>
              <Link href="/products/qnimalpha-gateway" className="dropdown-item">QNimAlpha Gateway Platform</Link>
              <Link href="/quantum-assessment" className="dropdown-item">Quantum Risk Assessment</Link>
            </div>
          </div>

          {/* Industries Dropdown */}
          <div 
            className="nav-item dropdown"
            onMouseEnter={() => setActiveDropdown('industries')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button className="nav-link dropdown-toggle">
              Industries <span className="arrow">▼</span>
            </button>
            <div className={`dropdown-menu ${activeDropdown === 'industries' ? 'show' : ''}`}>
              <Link href="/industries/bfsi" className="dropdown-item">Banking, Finance &amp; Insurance (BFSI)</Link>
              <Link href="/industries/communications-media-technology" className="dropdown-item">Communications, Media &amp; Tech</Link>
              <Link href="/industries/transportation-logistics" className="dropdown-item">Transportation &amp; Logistics</Link>
              <Link href="/industries/retail" className="dropdown-item">Retail &amp; E-Commerce</Link>
            </div>
          </div>

          <div className="nav-item">
            <Link href="/blog" className={`nav-link ${isLinkActive('/blog') ? 'active' : ''}`}>Blog</Link>
          </div>

          <div className="nav-item">
            <Link href="/contact" className={`nav-link ${isLinkActive('/contact') ? 'active' : ''}`}>Contact</Link>
          </div>
        </nav>

        <div className="header-actions">
          <Link href="/quantum-assessment" className="btn btn-primary btn-sm-nav">
            Free Assessment
          </Link>

          {/* Mobile Menu Button */}
          <button 
            className={`mobile-menu-btn ${mobileMenuOpen ? 'open' : ''}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div className={`mobile-nav-drawer ${mobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-nav-links">
          <Link href="/" className="mobile-nav-link">Home</Link>
          <Link href="/about" className="mobile-nav-link">About Us</Link>

          {/* Services Group */}
          <div className="mobile-dropdown">
            <button className="mobile-dropdown-toggle" onClick={() => toggleDropdown('services')}>
              Services {activeDropdown === 'services' ? '▲' : '▼'}
            </button>
            <div className={`mobile-dropdown-menu ${activeDropdown === 'services' ? 'show' : ''}`}>
              <Link href="/website-development-digital-marketing">Web Dev & Digital Marketing</Link>
              <Link href="/services/generative-ai">Generative AI Solutions</Link>
              <Link href="/advanced-data-analytics">Advanced Data Analytics</Link>
              <Link href="/data-analytics">Business Intelligence & BI</Link>
              <Link href="/blockchain">Blockchain Development</Link>
              <Link href="/services/cloud-devops">Cloud & DevOps Services</Link>
              <Link href="/services/iot">IoT &amp; Smart Automation</Link>
            </div>
          </div>

          {/* Products Group */}
          <div className="mobile-dropdown">
            <button className="mobile-dropdown-toggle" onClick={() => toggleDropdown('products')}>
              Products {activeDropdown === 'products' ? '▲' : '▼'}
            </button>
              <div className={`mobile-dropdown-menu ${activeDropdown === 'products' ? 'show' : ''}`}>
              <Link href="/products" className="highlighted-text">QNimAlpha Suite</Link>
              <Link href="/products">All Products & Platforms</Link>
            </div>
          </div>

          {/* Quantum Group */}
          <div className="mobile-dropdown">
            <button className="mobile-dropdown-toggle" onClick={() => toggleDropdown('quantum')}>
              Quantum {activeDropdown === 'quantum' ? '▲' : '▼'}
            </button>
            <div className={`mobile-dropdown-menu ${activeDropdown === 'quantum' ? 'show' : ''}`}>
              <Link href="/quantum-security">Quantum Security Hub</Link>
              <Link href="/products/qnimalpha-gateway">QNimAlpha Gateway</Link>
              <Link href="/quantum-assessment">Quantum Risk Assessment</Link>
            </div>
          </div>

          {/* Industries Group */}
          <div className="mobile-dropdown">
            <button className="mobile-dropdown-toggle" onClick={() => toggleDropdown('industries')}>
              Industries {activeDropdown === 'industries' ? '▲' : '▼'}
            </button>
            <div className={`mobile-dropdown-menu ${activeDropdown === 'industries' ? 'show' : ''}`}>
              <Link href="/industries/bfsi">Banking, Finance &amp; Insurance (BFSI)</Link>
              <Link href="/industries/communications-media-technology">Communications, Media &amp; Tech</Link>
              <Link href="/industries/transportation-logistics">Transportation &amp; Logistics</Link>
              <Link href="/industries/retail">Retail &amp; E-Commerce</Link>
            </div>
          </div>

          <Link href="/blog" className="mobile-nav-link">Blog</Link>
          <Link href="/contact" className="mobile-nav-link">Contact</Link>
          <Link href="/quantum-assessment" className="btn btn-primary mobile-cta">
            Free Assessment
          </Link>
        </div>
      </div>

      {/* Header specific style rules to inject locally if not defined in index.css */}
      <style>{`
        .header-nav {
          position: sticky;
          top: 0;
          z-index: 1000;
          background: rgba(248, 250, 252, 0.8);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border-bottom: 1px solid var(--border-color);
          height: 80px;
          display: flex;
          align-items: center;
        }
        .header-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
          width: 100%;
        }
        .logo-container {
          display: flex;
          align-items: center;
          gap: 0;
          font-family: var(--font-heading);
          font-weight: 800;
          font-size: 1.4rem;
        }
        .logo-img {
          display: block;
          height: 36px;
          width: auto;
          object-fit: contain;
          filter: drop-shadow(0 0 8px rgba(6, 182, 212, 0.15));
        }
        .logo-svg {
          display: block;
          width: 36px;
          height: 36px;
          object-fit: contain;
        }
        .logo-text {
          letter-spacing: -0.03em;
        }
        .desktop-nav {
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }
        @media (max-width: 1024px) {
          .desktop-nav {
            display: none;
          }
        }
        .nav-item {
          position: relative;
        }
        .nav-link {
          font-size: 0.95rem;
          font-weight: 500;
          color: var(--text-secondary);
          padding: 0.5rem 0.25rem;
          display: flex;
          align-items: center;
          gap: 0.25rem;
          cursor: pointer;
        }
        .nav-link:hover, .nav-link.active {
          color: var(--accent-cyan);
        }
        .dropdown-toggle {
          background: none;
          border: none;
          color: var(--text-secondary);
          cursor: pointer;
        }
        .dropdown-toggle .arrow {
          font-size: 0.65rem;
          margin-left: 2px;
          transition: transform 0.2s;
        }
        .dropdown:hover .dropdown-toggle .arrow {
          transform: rotate(180deg);
          color: var(--accent-cyan);
        }
        .dropdown-menu {
          position: absolute;
          top: 100%;
          left: 50%;
          transform: translateX(-50%) translateY(10px);
          background: var(--bg-secondary);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          padding: 0.75rem;
          min-width: 240px;
          box-shadow: var(--shadow-lg);
          opacity: 0;
          visibility: hidden;
          transition: all 0.2s ease;
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
          backdrop-filter: blur(16px);
        }
        .dropdown-menu.show, .dropdown:hover .dropdown-menu {
          opacity: 1;
          visibility: visible;
          transform: translateX(-50%) translateY(0);
        }
        .dropdown-item {
          font-size: 0.9rem;
          padding: 0.6rem 0.9rem;
          border-radius: var(--radius-sm);
          color: var(--text-secondary);
          white-space: nowrap;
        }
        .dropdown-item:hover {
          background: rgba(15, 23, 42, 0.04);
          color: var(--accent-cyan);
          padding-left: 1.1rem;
        }
        .dropdown-item.highlighted-item {
          color: var(--accent-cyan);
          font-weight: 600;
          background: rgba(6, 182, 212, 0.05);
        }
        .dropdown-item.highlighted-item:hover {
          background: rgba(6, 182, 212, 0.1);
        }
        .dropdown-item.sub-item {
          padding-left: 1.5rem;
          font-size: 0.82rem;
          color: var(--text-muted);
        }
        .dropdown-item.sub-item:hover {
          padding-left: 1.7rem;
          color: var(--text-primary);
        }
        .dropdown-divider {
          border: 0;
          border-top: 1px solid var(--border-color);
          margin: 0.4rem 0;
        }
        .btn-sm-nav {
          padding: 0.5rem 1.2rem;
          font-size: 0.9rem;
        }
        .font-quantum {
          color: var(--accent-teal);
        }
        .font-quantum.active, .font-quantum:hover {
          color: var(--accent-cyan);
        }
        /* Mobile Menu */
        .mobile-menu-btn {
          display: none;
          flex-direction: column;
          gap: 6px;
          cursor: pointer;
          width: 30px;
        }
        @media (max-width: 1024px) {
          .mobile-menu-btn {
            display: flex;
          }
        }
        .mobile-menu-btn span {
          width: 100%;
          height: 2px;
          background-color: var(--text-primary);
          transition: 0.3s;
        }
        .mobile-menu-btn.open span:nth-child(1) {
          transform: rotate(45deg) translate(6px, 6px);
        }
        .mobile-menu-btn.open span:nth-child(2) {
          opacity: 0;
        }
        .mobile-menu-btn.open span:nth-child(3) {
          transform: rotate(-45deg) translate(5px, -5px);
        }
        .mobile-nav-drawer {
          position: fixed;
          top: 80px;
          left: 0;
          width: 100%;
          height: calc(100vh - 80px);
          background: var(--bg-primary);
          z-index: 999;
          transform: translateX(100%);
          transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          overflow-y: auto;
          border-top: 1px solid var(--border-color);
        }
        .mobile-nav-drawer.open {
          transform: translateX(0);
        }
        .mobile-nav-links {
          display: flex;
          flex-direction: column;
          padding: 2rem;
          gap: 1.5rem;
        }
        .mobile-nav-link {
          font-size: 1.2rem;
          font-weight: 600;
          color: var(--text-primary);
          padding-bottom: 0.5rem;
          border-bottom: 1px solid var(--border-color);
        }
        .mobile-dropdown-toggle {
          font-size: 1.2rem;
          font-weight: 600;
          color: var(--text-primary);
          display: flex;
          justify-content: space-between;
          align-items: center;
          width: 100%;
          text-align: left;
          padding-bottom: 0.5rem;
          border-bottom: 1px solid var(--border-color);
        }
        .mobile-dropdown-menu {
          display: none;
          flex-direction: column;
          gap: 1rem;
          padding: 1rem 0 0 1.5rem;
        }
        .mobile-dropdown-menu.show {
          display: flex;
        }
        .mobile-dropdown-menu a {
          font-size: 1rem;
          color: var(--text-secondary);
        }
        .mobile-dropdown-menu a.highlighted-text {
          color: var(--accent-cyan);
          font-weight: 600;
        }
        .mobile-cta {
          margin-top: 1rem;
          width: 100%;
        }
      `}</style>
    </header>
  );
}

