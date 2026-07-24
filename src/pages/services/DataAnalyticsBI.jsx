import React, { useEffect } from 'react';
import Link from 'next/link';

export default function DataAnalyticsBI() {
  useEffect(() => {
    document.title = "Data Analytics & Business Intelligence — LikeOn Tech";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", "LikeOn Tech's data analytics services: big data consulting, BI dashboards, real-time analytics, and ML-driven forecasting for enterprise decision-making.");
    }
  }, []);

  return (
    <div className="bi-page fade-in-up">
      {/* Hero Section */}
      <section className="section quantum-grid-bg bi-hero">
        <div className="container text-center">
          <span className="badge">Business Intelligence</span>
          <h1>Big Data &amp; Business Intelligence: <br /><span className="shimmer-text">Turning Data into Decisions</span></h1>
          <p className="hero-subtext">
            Consolidating enterprise data streams into clean visual dashboards, providing real-time operational insights.
          </p>
        </div>
      </section>

      {/* Main Core Service Description */}
      <section className="section bi-info-section">
        <div className="container grid-2">
          <div className="content-col text-left">
            <span className="badge badge-green">Reporting &amp; Visuals</span>
            <h2>Enterprise Data Visualization</h2>
            <p className="lead-p">
              We help companies replace scattered spreadsheets with interactive, centralized business intelligence reporting.
            </p>
            <p>
              By leveraging advanced warehousing schemas, we build secure pipelines that extract, transform, and load (ETL) data from databases, CRM systems, and cloud APIs. Rather than relying on rigid, closed proprietary platforms, we deploy custom-developed business intelligence solutions and integrate seamlessly with industry standards.
            </p>
            <p>
              <strong>Our Visualization Stack:</strong> We engineer proprietary responsive BI dashboards in React and build native integrations for Tableau, Microsoft Power BI, and Qlik Sense.
            </p>
          </div>
          
          <div className="visual-col flex-center">
            {/* CSS Dashboard Panel Visual */}
            <div className="dashboard-visual card">
              <div className="dash-header">
                <span className="status-indicator">● LIVE</span>
                <strong>Enterprise Analytics</strong>
              </div>
              <div className="dash-charts">
                <div className="chart-bar-container">
                  <div className="bar b1" style={{height: '60%'}}></div>
                  <div className="bar b2" style={{height: '80%'}}></div>
                  <div className="bar b3" style={{height: '45%'}}></div>
                  <div className="bar b4" style={{height: '95%'}}></div>
                </div>
                <div className="chart-circle-container flex-center">
                  <div className="donut-chart">
                    <span className="percentage shimmer-text">78%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits / Features section with proper semantic symbols & icons */}
      <section className="section section-alt bi-benefits-section">
        <div className="container">
          <div className="section-header text-center">
            <span className="badge">Value</span>
            <h2>Business Intelligence Benefits</h2>
            <p className="section-subtitle">Why leading enterprises trust our BI consultants.</p>
          </div>

          <div className="grid-3 benefits-grid">
            {/* Benefit 1 */}
            <div className="card benefit-card">
              <div className="benefit-icon-box">🔍</div>
              <h4>Single Source of Truth</h4>
              <p>Consolidate records across marketing, sales, accounting, and logistics into a single, clean database repository for unified metrics.</p>
            </div>

            {/* Benefit 2 */}
            <div className="card benefit-card">
              <div className="benefit-icon-box">⚡</div>
              <h4>Real-Time Syncing</h4>
              <p>Skip the delay of weekly reports. Our streaming pipelines push database metrics to dashboards in real-time for instant oversight.</p>
            </div>

            {/* Benefit 3 */}
            <div className="card benefit-card">
              <div className="benefit-icon-box">📈</div>
              <h4>Actionable Forecasts</h4>
              <p>Integrate predictive ML models directly inside dashboards to surface cohort retention warnings and inventory demand dips.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section bi-cta-section">
        <div className="container text-center">
          <h2>Streamline Your Enterprise Reporting</h2>
          <p className="hero-subtext">Contact us to request a demo of our custom React dashboards or to optimize your current BI setup.</p>
          <div style={{ marginTop: '2rem' }}>
            <Link href="/contact" className="btn btn-primary">Connect with a BI Consultant</Link>
          </div>
        </div>
      </section>

      <style>{`
        .bi-hero {
          padding: 6rem 0 4rem;
        }
        .hero-subtext {
          font-size: 1.2rem;
          max-width: 600px;
          margin: 0 auto;
        }

        .bi-info-section .content-col {
          text-align: left;
        }

        /* Dashboard Visual Card */
        .dashboard-visual {
          width: 100%;
          max-width: 380px;
          padding: 1.25rem !important;
          background: var(--bg-secondary) !important;
          border-color: var(--border-color) !important;
          text-align: left;
        }
        .dash-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
          font-size: 0.85rem;
        }
        .status-indicator {
          color: var(--accent-green);
          font-weight: 700;
          font-size: 0.75rem;
          letter-spacing: 0.05em;
        }
        .dash-charts {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 1.5rem;
          height: 160px;
          align-items: flex-end;
        }
        .chart-bar-container {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          height: 100%;
          border-bottom: 2px solid var(--border-color);
          padding-bottom: 5px;
        }
        .bar {
          width: 20%;
          background: var(--gradient-primary);
          border-radius: 4px 4px 0 0;
          transition: height 0.5s;
        }
        .chart-circle-container {
          height: 100%;
        }
        .donut-chart {
          width: 90px;
          height: 90px;
          border-radius: 50%;
          background: conic-gradient(var(--accent-cyan) 78%, var(--bg-tertiary) 78%);
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .donut-chart::after {
          content: '';
          position: absolute;
          width: 66px;
          height: 66px;
          background: var(--bg-secondary);
          border-radius: 50%;
        }
        .percentage {
          position: relative;
          z-index: 1;
          font-family: var(--font-heading);
          font-weight: 800;
          font-size: 1.25rem;
        }

        /* Benefit Cards */
        .benefit-card {
          text-align: left;
        }
        .benefit-icon-box {
          font-size: 2rem;
          margin-bottom: 1rem;
        }
        .benefit-card h4 {
          margin-bottom: 0.5rem;
          color: var(--accent-cyan);
        }
        .benefit-card p {
          font-size: 0.9rem;
          margin-bottom: 0;
          line-height: 1.5;
        }
      `}</style>
    </div>
  );
}
