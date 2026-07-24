import React, { useEffect } from 'react';
import Link from 'next/link';

export default function CloudDevOpsService() {
  useEffect(() => {
    document.title = "Cloud & DevOps Services — LikeOn Tech";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", "LikeOn Tech delivers cloud migration, automated CI/CD pipelines, and secure Kubernetes deployments for high-availability enterprise environments.");
    }
  }, []);

  return (
    <div className="cloud-devops-page fade-in-up">
      {/* Hero */}
      <section className="section quantum-grid-bg devops-hero">
        <div className="container text-center">
          <span className="badge">Operations</span>
          <h1>Cloud &amp; <span className="shimmer-text">DevOps Engineering</span></h1>
          <p className="hero-subtext">
            Accelerate release cycles, automate scaling, and harden multi-cloud infrastructure with zero downtime.
          </p>
        </div>
      </section>

      {/* Overview */}
      <section className="section section-alt devops-overview-section">
        <div className="container grid-2">
          <div className="devops-content text-left">
            <span className="badge badge-green">Capabilities</span>
            <h2>Secure &amp; Scalable Infrastructure</h2>
            <p className="lead-p">
              We design and orchestrate automated environments that minimize deployment risks and optimize cloud budgets.
            </p>
            <p>
              Our Cloud &amp; DevOps practice builds on Google Cloud Platform, AWS, and Microsoft Azure. We specialize in container orchestrations (Kubernetes, GKE, EKS), Infrastructure as Code (Terraform), and robust CI/CD integration channels (GitHub Actions, GitLab, Jenkins).
            </p>
            <p>
              By aligning pipeline deployments with security best practices, we secure software delivery from code commit to container image scan.
            </p>
          </div>

          <div className="devops-visual flex-center">
            {/* CSS Pipe loop graphic */}
            <div className="pipe-graphic card">
              <div className="pipe-ring outer pulse-glow-box"></div>
              <div className="pipe-ring inner"></div>
              <span className="center-lbl">CI / CD</span>
            </div>
          </div>
        </div>
      </section>

      {/* Target Focus areas */}
      <section className="section devops-areas-section">
        <div className="container">
          <div className="section-header text-center">
            <span className="badge">Focus</span>
            <h2>Our DevOps Services</h2>
          </div>

          <div className="grid-3 areas-grid">
            {/* Card 1 */}
            <div className="card area-card">
              <h4>Kubernetes Orchestration</h4>
              <p>Setup, config, and management of Google Kubernetes Engine (GKE) or AWS EKS. We implement automated scaling and secure cluster configurations.</p>
            </div>
            
            {/* Card 2 */}
            <div className="card area-card">
              <h4>Infrastructure as Code (IaC)</h4>
              <p>Declare and manage your servers, DNS tables, and load balancers using Terraform, enabling repeatable dev/staging/prod environments.</p>
            </div>

            {/* Card 3 */}
            <div className="card area-card">
              <h4>Secure CI/CD Tunnels</h4>
              <p>Configure automated pipelines that test code health, scan container layers for vulnerabilities, and deploy commits automatically to staging.</p>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .devops-hero {
          padding: 6rem 0 4rem;
        }
        .hero-subtext {
          font-size: 1.2rem;
          max-width: 600px;
          margin: 0 auto;
        }

        .devops-content {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        /* Pipe loop CSS */
        .pipe-graphic {
          width: 100%;
          max-width: 320px;
          height: 320px;
          border-radius: 50% !important;
          border-color: rgba(6, 182, 212, 0.25) !important;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .pipe-ring {
          position: absolute;
          border-radius: 50%;
          border: 4px solid transparent;
        }
        .pipe-ring.outer {
          width: 200px;
          height: 200px;
          border-top-color: var(--accent-cyan);
          border-bottom-color: var(--accent-teal);
          animation: spinRight 8s infinite linear;
        }
        .pipe-ring.inner {
          width: 150px;
          height: 150px;
          border-left-color: var(--accent-blue);
          border-right-color: var(--accent-indigo);
          animation: spinLeft 6s infinite linear;
        }
        .center-lbl {
          font-family: var(--font-heading);
          font-weight: 800;
          font-size: 1.25rem;
          color: var(--text-primary);
          z-index: 2;
        }

        @keyframes spinRight {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes spinLeft {
          from { transform: rotate(0deg); }
          to { transform: rotate(-360deg); }
        }

        .area-card {
          text-align: left;
        }
        .area-card h4 {
          color: var(--accent-cyan);
          margin-bottom: 0.5rem;
        }
        .area-card p {
          font-size: 0.9rem;
          margin-bottom: 0;
          line-height: 1.5;
        }
      `}</style>
    </div>
  );
}
