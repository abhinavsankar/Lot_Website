import React, { useEffect, useState } from 'react';
import Link from 'next/link';

export default function AdvancedDataAnalytics() {
  const [openFAQ, setOpenFAQ] = useState(null);

  useEffect(() => {
    document.title = "Advanced Data Analytics & Data Science — LikeOn Tech";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", "LikeOn Tech's analytics team delivers predictive models, real-time dashboards, and streaming data pipelines. From data strategy to D2I implementation.");
    }
  }, []);

  const toggleFAQ = (index) => {
    if (openFAQ === index) {
      setOpenFAQ(null);
    } else {
      setOpenFAQ(index);
    }
  };

  const faqs = [
    {
      q: "What analytics stack do you support?",
      a: "We integrate with modern, industry-standard stacks including Python, Apache Spark, Databricks, Snowflake, Google BigQuery, and AWS Redshift, alongside visualization systems like Tableau, Power BI, and custom React-based dashboards."
    },
    {
      q: "How long does a typical data science project take?",
      a: "A standard project timeline spans 8 to 12 weeks. This includes 2–3 weeks of data audit and ingestion, 4 weeks of model training and pipeline design, and 3 weeks of testing, dashboard building, and production handover."
    },
    {
      q: "Do you support real-time streaming data pipelines?",
      a: "Yes. We build high-throughput, low-latency streaming ETL pipelines using Apache Kafka, Apache Flink, and GCP Dataflow to enable live decisioning dashboards for operational and financial monitoring."
    },
    {
      q: "Is our business data secure during processing?",
      a: "Security is our highest priority. We implement end-to-end data encryption, field-level masking, strict role-based access controls (RBAC), and encrypt all data in transit using quantum-safe cryptographic protocols."
    },
    {
      q: "What is the LikeOn Tech 5D framework?",
      a: "Our 5D framework stands for: Design (scoping requirements and schemas), Develop (engineering data pipelines and ML models), Deploy (productionizing in cloud environments), Discover (surfacing key business insights), and Deliver (transitioning tools to your internal teams)."
    }
  ];

  return (
    <div className="analytics-page fade-in-up">
      {/* Hero */}
      <section className="section quantum-grid-bg analytics-hero">
        <div className="container text-center">
          <span className="badge">Data Intelligence</span>
          <h1>Advanced Data Analytics &amp; <span className="shimmer-text">Data Science</span></h1>
          <p className="hero-subtext">
            We help enterprises turn raw data into real business decisions — through predictive modeling, real-time dashboards, customer analytics, and streaming pipelines powered by AI.
          </p>
        </div>
      </section>

      {/* 5D Framework Section */}
      <section className="section section-alt framework-section">
        <div className="container grid-2">
          <div className="framework-info text-left">
            <span className="badge badge-green">Methodology</span>
            <h2>The 5D Analytics Framework</h2>
            <p>
              LikeOn Tech's proprietary 5D analytics framework helps enterprises reduce time-to-insight from weeks to hours. Instead of treating data as static reports, we create interactive, automated pipelines that feed predictive models directly into your business operations.
            </p>
            <div className="framework-steps">
              <div className="step-item"><span className="step-num">1</span> <strong>Design:</strong> Map schemas, identify data sources, and scope business outcomes.</div>
              <div className="step-item"><span className="step-num">2</span> <strong>Develop:</strong> Engineer ETL pipelines, train machine learning models, and clean datasets.</div>
              <div className="step-item"><span className="step-num">3</span> <strong>Deploy:</strong> Orchestrate production-grade pipelines in secure cloud environments.</div>
              <div className="step-item"><span className="step-num">4</span> <strong>Discover:</strong> Surface anomalies, customer trends, and operational bottlenecks.</div>
              <div className="step-item"><span className="step-num">5</span> <strong>Deliver:</strong> Transition interactive dashboards, API models, and docs to your team.</div>
            </div>
          </div>
          
          <div className="framework-visual flex-center">
            <div className="radar-mesh-visual card">
              <div className="radar-sweep"></div>
              <div className="data-points">
                <span className="dp p1" style={{top: '30%', left: '20%'}}></span>
                <span className="dp p2" style={{top: '60%', left: '40%'}}></span>
                <span className="dp p3" style={{top: '20%', left: '70%'}}></span>
                <span className="dp p4" style={{top: '75%', left: '80%'}}></span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sub services */}
      <section className="section sub-services-section">
        <div className="container">
          <div className="section-header text-center">
            <span className="badge">Specialties</span>
            <h2>Our Analytics Focus Areas</h2>
          </div>

          <div className="grid-3 sub-services-grid">
            {/* 1. Sales Analytics */}
            <div className="card sub-service-card">
              <h4>Sales Analytics</h4>
              <p>Predict customer buying behavior, optimize pricing structures, and forecast demand to maximize sales conversions and revenue generation.</p>
            </div>
            
            {/* 2. Financial Risk */}
            <div className="card sub-service-card">
              <h4>Financial Risk Modeling</h4>
              <p>Model transaction anomalies, conduct portfolio stress testing, and automate compliance audits for banks and lending institutions.</p>
            </div>

            {/* 3. Customer Analytics */}
            <div className="card sub-service-card">
              <h4>Customer Analytics &amp; LTV</h4>
              <p>Segment customer cohorts, analyze churn indicators, and implement personalized recommender systems to improve retention rates.</p>
            </div>

            {/* 4. Operational Analytics */}
            <div className="card sub-service-card">
              <h4>Operational Intelligence</h4>
              <p>Monitor system health, automate server capacity scaling, and identify logistics bottlenecks in supply chains.</p>
            </div>

            {/* 5. HR Analytics */}
            <div className="card sub-service-card">
              <h4>Talent Analytics</h4>
              <p>Optimize hiring funnels, identify employee satisfaction metrics, and conduct predictive modeling on talent attrition.</p>
            </div>

            {/* 6. Quantum-Enhanced */}
            <div className="card sub-service-card quantum-card-accent">
              <h4 style={{color: 'var(--accent-teal)'}}>Quantum-Enhanced Analytics</h4>
              <p>Run advanced simulations, heavy machine learning optimizations, and cryptographic data analytics secured by post-quantum layers.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="section section-alt faq-section">
        <div className="container FAQ-container-max">
          <div className="section-header text-center">
            <span className="badge">FAQs</span>
            <h2>Frequently Asked Questions</h2>
            <p className="section-subtitle">Common questions about our data analytics and science engagement model.</p>
          </div>

          <div className="accordion-list">
            {faqs.map((faq, index) => (
              <div key={index} className={`accordion ${openFAQ === index ? 'open' : ''}`} onClick={() => toggleFAQ(index)}>
                <div className="accordion-header">
                  <span>{faq.q}</span>
                  <span className="accordion-icon">▼</span>
                </div>
                <div className="accordion-content">
                  <p style={{margin: 0, paddingTop: '1rem'}}>{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        .analytics-hero {
          padding: 6rem 0 4rem;
        }
        .hero-subtext {
          font-size: 1.2rem;
          max-width: 600px;
          margin: 0 auto;
        }

        .framework-steps {
          margin-top: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        .step-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          font-size: 0.95rem;
          color: var(--text-secondary);
        }
        .step-item strong {
          color: var(--text-primary);
          min-width: 70px;
        }
        .step-num {
          background: var(--gradient-primary);
          color: var(--bg-primary);
          width: 28px;
          height: 28px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 0.85rem;
          flex-shrink: 0;
        }

        /* Radar Mesh CSS Graphic */
        .radar-mesh-visual {
          width: 100%;
          max-width: 320px;
          height: 320px;
          border-radius: 50% !important;
          border-color: rgba(6, 182, 212, 0.2) !important;
          position: relative;
          background: rgba(3, 7, 18, 0.8) !important;
          overflow: hidden;
        }
        .radar-sweep {
          position: absolute;
          width: 100%;
          height: 100%;
          background: conic-gradient(from 0deg, rgba(6, 182, 212, 0.15) 0deg, transparent 90deg);
          border-radius: 50%;
          animation: sweepRadar 4s infinite linear;
          transform-origin: 50% 50%;
        }
        .dp {
          position: absolute;
          width: 8px;
          height: 8px;
          background: var(--accent-cyan);
          border-radius: 50%;
          box-shadow: 0 0 10px var(--accent-cyan);
          animation: blinkPoint 2s infinite ease-in-out;
        }
        .dp.p1 { animation-delay: 0s; }
        .dp.p2 { animation-delay: 0.5s; background-color: var(--accent-teal); }
        .dp.p3 { animation-delay: 1s; }
        .dp.p4 { animation-delay: 1.5s; background-color: var(--accent-blue); }

        @keyframes sweepRadar {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes blinkPoint {
          0%, 100% { opacity: 0.2; transform: scale(0.8); }
          50% { opacity: 1; transform: scale(1.2); }
        }

        /* Sub services */
        .sub-service-card {
          text-align: left;
        }
        .sub-service-card h4 {
          color: var(--accent-cyan);
          margin-bottom: 0.75rem;
        }
        .sub-service-card p {
          font-size: 0.9rem;
          margin-bottom: 0;
          line-height: 1.5;
        }
        .quantum-card-accent {
          border-color: rgba(20, 184, 166, 0.3) !important;
          background: rgba(20, 184, 166, 0.02) !important;
        }

        .FAQ-container-max {
          max-width: 800px;
          margin: 0 auto;
        }
        .accordion-list {
          margin-top: 2rem;
        }
      `}</style>
    </div>
  );
}
