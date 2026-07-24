import React, { useEffect, useState } from 'react';

export default function Contact() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'general',
    message: ''
  });

  useEffect(() => {
    document.title = "Contact LikeOn Tech — Chennai | info@likeontech.com";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", "Get in touch with LikeOn Tech's team in Chennai. QNimAlpha Gateway demos, quantum security consulting, AI projects. Call +91 8148372405 or email us.");
    }
  }, []);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Contact Form Submitted:", formData);
    setFormSubmitted(true);
  };

  return (
    <div className="contact-page fade-in-up">
      {/* Hero Section */}
      <section className="section quantum-grid-bg contact-hero">
        <div className="container text-left">
          <span className="badge">Connect</span>
          <h1>Get in <span className="shimmer-text">Touch</span></h1>
          <p className="hero-subtext">
            Connect with our engineering and business solutions teams in Chennai.
          </p>
        </div>
      </section>

      {/* Main Info + Form Grid */}
      <section className="section contact-main-section">
        <div className="container contact-grid">
          {/* Info Card Column */}
          <div className="contact-info-col text-left">
            <span className="badge badge-green">Contact Info</span>
            <h2>Office HQ details</h2>
            <p>
              Whether you are looking to book a QNimAlpha Gateway integration assessment, inquire about Generative AI deployments, or explore careers, our team is ready to respond.
            </p>
            
            <div className="info-cards-list">
              {/* Phone */}
              <div className="info-detail-card card">
                <span className="detail-icon">📞</span>
                <div>
                  <h4>Phone Number</h4>
                  <a href="tel:+918148372405" className="hover-cyan">+91 8148372405</a>
                  <p className="detail-hours">Mon - Fri, 9:00 AM - 6:00 PM IST</p>
                </div>
              </div>

              {/* Email */}
              <div className="info-detail-card card">
                <span className="detail-icon">✉️</span>
                <div>
                  <h4>Email Address</h4>
                  <a href="mailto:info@likeontech.com" className="hover-cyan">info@likeontech.com</a>
                  <p className="detail-hours">General &amp; Product Support</p>
                </div>
              </div>

              {/* Address */}
              <div className="info-detail-card card">
                <span className="detail-icon">📍</span>
                <div>
                  <h4>Chennai Headquarters</h4>
                  <p className="detail-text">
                    Office 09-L, Third Floor, Akshaya HQ,<br />
                    Old Mahabalipuram Road, Kazhipattur Village,<br />
                    Kancheepuram District, Tamil Nadu — 603103
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Card Column */}
          <div className="contact-form-col">
            <div className="card form-card-box">
              {formSubmitted ? (
                <div className="form-success text-center">
                  <span className="success-icon">✉️</span>
                  <h3>Message Dispatched</h3>
                  <p>Thank you for reaching out, <strong>{formData.name}</strong>. A representative from LikeOn Tech will email you back at <strong>{formData.email}</strong> shortly.</p>
                  <button onClick={() => setFormSubmitted(false)} className="btn btn-secondary">Submit Another Message</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="contact-form">
                  <div className="form-group">
                    <label className="form-label" htmlFor="name">Full Name</label>
                    <input required className="form-control" type="text" id="name" name="name" value={formData.name} onChange={handleInputChange} placeholder="Anand Kumar" />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="email">Work Email</label>
                    <input required className="form-control" type="email" id="email" name="email" value={formData.email} onChange={handleInputChange} placeholder="anand@company.com" />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="phone">Phone Number</label>
                    <input required className="form-control" type="tel" id="phone" name="phone" value={formData.phone} onChange={handleInputChange} placeholder="+91 81483-72405" />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="subject">Subject of Inquiry</label>
                    <select className="form-control" id="subject" name="subject" value={formData.subject} onChange={handleInputChange}>
                      <option value="general">General Corporate Query</option>
                      <option value="quantum">Quantum Security (QNimAlpha Gateway)</option>
                      <option value="ai">AI / Data Science Projects</option>
                      <option value="web">Web Dev / Marketing Services</option>
                      <option value="careers">Careers &amp; Internships</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="message">Message</label>
                    <textarea required rows="4" className="form-control" id="message" name="message" value={formData.message} onChange={handleInputChange} placeholder="How can our engineering team help you?"></textarea>
                  </div>
                  <button type="submit" className="btn btn-primary w-100">Send Message</button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Styled Location Display - Replaces Google Map Placeholder */}
      <section className="section section-alt maps-section">
        <div className="container">
          <div className="section-header text-center">
            <span className="badge">Location</span>
            <h2>Our Tech Hub Coordinates</h2>
            <p className="section-subtitle">Located in Chennai's prominent OMR IT corridor, Akshaya HQ.</p>
          </div>
          
          <div className="card location-map-card">
            <div className="map-grid">
              <div className="map-coordinates flex-center">
                <div className="coord-rings pulse-glow-box">
                  <div className="ring r1"></div>
                  <div className="ring r2"></div>
                  <div className="hq-marker">📍</div>
                </div>
              </div>
              <div className="map-directions text-left">
                <h3>Chennai OMR Corridor</h3>
                <p>
                  Our office is situated on the <strong>Third Floor (Office 09-L) of Akshaya HQ</strong>, right along the Old Mahabalipuram Road (OMR) in Kazhipattur.
                </p>
                <p className="landmark">
                  <strong>Landmark:</strong> Near Kazhipattur bus stop, Kancheepuram District. Easily accessible from central Chennai via the OMR express tollway.
                </p>
                <a 
                  href="https://maps.google.com/?q=Akshaya+HQ+OMR+Kazhipattur" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="btn btn-accent"
                  style={{ marginTop: '1rem' }}
                >
                  Open in Google Maps &rarr;
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .contact-hero {
          padding: 6rem 0 4rem;
          text-align: left;
        }
        .hero-subtext {
          font-size: 1.2rem;
          max-width: 600px;
          margin: 1rem 0 0;
        }

        /* Contact Grid */
        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: start;
        }
        @media (max-width: 1024px) {
          .contact-grid {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
        }
        .info-cards-list {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          margin-top: 2rem;
        }
        .info-detail-card {
          display: flex;
          gap: 1.25rem;
          align-items: flex-start;
          text-align: left;
        }
        .detail-icon {
          font-size: 2rem;
          background: rgba(6, 182, 212, 0.1);
          padding: 0.5rem;
          border-radius: var(--radius-sm);
        }
        .info-detail-card h4 {
          font-size: 1.05rem;
          margin-bottom: 0.25rem;
          color: var(--text-primary);
        }
        .info-detail-card a, .info-detail-card p {
          font-size: 0.95rem;
          color: var(--text-secondary);
        }
        .detail-hours {
          font-size: 0.8rem !important;
          color: var(--text-muted) !important;
          margin-top: 4px;
        }
        .detail-text {
          line-height: 1.4;
        }

        .form-card-box {
          padding: 2.5rem !important;
        }

        /* CSS map graphic */
        .location-map-card {
          padding: 3rem !important;
          border-color: rgba(6, 182, 212, 0.2) !important;
        }
        .map-grid {
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          gap: 3rem;
          align-items: center;
        }
        @media (max-width: 768px) {
          .map-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
        }
        .map-coordinates {
          width: 100%;
          height: 240px;
          background: #020617;
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          position: relative;
          background-image: 
            radial-gradient(var(--accent-cyan) 1px, transparent 1px),
            radial-gradient(var(--accent-teal) 1px, transparent 1px);
          background-size: 20px 20px;
          overflow: hidden;
        }
        .coord-rings {
          position: relative;
          width: 80px;
          height: 80px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .ring {
          position: absolute;
          border: 1px solid var(--accent-cyan);
          border-radius: 50%;
          animation: ringWave 3s infinite linear;
        }
        .ring.r1 { width: 100%; height: 100%; animation-delay: 0s; }
        .ring.r2 { width: 100%; height: 100%; transform: scale(1.5); animation-delay: 1.5s; }
        .hq-marker {
          font-size: 2rem;
          z-index: 2;
          filter: drop-shadow(0 0 10px var(--accent-cyan));
        }
        @keyframes ringWave {
          0% { transform: scale(0.4); opacity: 0; }
          50% { opacity: 0.5; }
          100% { transform: scale(1.8); opacity: 0; }
        }
        .landmark {
          border-left: 3px solid var(--accent-teal);
          padding-left: 1rem;
          margin-top: 1rem;
          font-size: 0.9rem;
        }
      `}</style>
    </div>
  );
}

