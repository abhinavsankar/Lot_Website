import React, { useEffect } from 'react';

export default function Careers() {
  useEffect(() => {
    document.title = "Careers — LikeOn Tech";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", "Join the engineering team at LikeOn Tech. View open roles in post-quantum cryptography, AI agent training, and enterprise web development.");
    }
  }, []);

  const jobs = [
    {
      title: "Cryptographic Systems Engineer",
      team: "Quantum Security (QNimAlpha Gateway)",
      location: "Chennai (On-site / Hybrid)",
      type: "Full-Time",
      requirements: "Experience with C/C++, Rust, network protocol dissection, and OpenSSL or similar cryptographic libraries. Knowledge of lattice-based cryptography is a plus."
    },
    {
      title: "Generative AI / ML Engineer",
      team: "Artificial Intelligence Practice",
      location: "Chennai (On-site)",
      type: "Full-Time",
      requirements: "Strong Python skills, experience with PyTorch/TensorFlow, LLM APIs, LangChain or semantic routing frameworks, and fine-tuning datasets."
    },
    {
      title: "Data Pipeline Engineer",
      team: "Advanced Analytics",
      location: "Chennai (On-site / Hybrid)",
      type: "Full-Time",
      requirements: "Proficiency in SQL, Python, Apache Spark, and cloud warehousing systems (BigQuery, Databricks). Experience building streaming ETL pipelines."
    }
  ];

  return (
    <div className="careers-page fade-in-up">
      {/* Hero */}
      <section className="section quantum-grid-bg careers-hero">
        <div className="container text-center">
          <span className="badge">Careers</span>
          <h1>Join Our <span className="shimmer-text">Engineering Team</span></h1>
          <p className="hero-subtext">
            Build the next generation of post-quantum network protocols and enterprise AI agent architectures in Chennai.
          </p>
        </div>
      </section>

      {/* Values & Culture */}
      <section className="section section-alt culture-section">
        <div className="container grid-3 text-center">
          <div className="card culture-card">
            <h4>Research Driven</h4>
            <p>We actively contribute to open-source libraries and support engineers who publish research papers on secure networks and ML.</p>
          </div>
          <div className="card culture-card">
            <h4>Modern Tooling</h4>
            <p>Write clean code in Rust, C++, Python, and React. We leverage automated CI/CD pipelines to ensure we build stable, scalable products.</p>
          </div>
          <div className="card culture-card">
            <h4>Professional Growth</h4>
            <p>Work directly with seasoned academic advisors like Dr. M. V. Srinath on bleeding-edge tech.</p>
          </div>
        </div>
      </section>

      {/* Open Roles list */}
      <section className="section roles-section">
        <div className="container max-roles-container">
          <div className="section-header text-center">
            <span className="badge">Openings</span>
            <h2>Active Open Positions</h2>
            <p className="section-subtitle">We are looking for passionate technologists to join our Chennai hub.</p>
          </div>

          <div className="jobs-list">
            {jobs.map((job, idx) => (
              <div key={idx} className="card job-card text-left">
                <div className="job-header">
                  <div>
                    <h3>{job.title}</h3>
                    <span className="job-sub">{job.team} | {job.location} | {job.type}</span>
                  </div>
                  <span className="job-badge">Apply</span>
                </div>
                <div className="job-body">
                  <strong>Technical Requirements:</strong>
                  <p>{job.requirements}</p>
                </div>
              </div>
            ))}
          </div>

          {/* CV Submission CTA */}
          <div className="cv-submission-box card text-center">
            <h3>Don't see a matching role?</h3>
            <p>
              We are always on the lookout for talented system architects, network experts, and AI enthusiasts. Send your resume and a description of your past projects directly to our recruitment team.
            </p>
            <a href="mailto:info@likeontech.com" className="btn btn-primary">
              Send CV to info@likeontech.com
            </a>
          </div>
        </div>
      </section>

      <style>{`
        .careers-hero {
          padding: 6rem 0 4rem;
        }
        .hero-subtext {
          font-size: 1.2rem;
          max-width: 600px;
          margin: 0 auto;
        }

        .max-roles-container {
          max-width: 800px;
          margin: 0 auto;
        }
        .jobs-list {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          margin-top: 3rem;
        }
        .job-card {
          padding: 2rem !important;
        }
        .job-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 1.25rem;
          margin-bottom: 1.25rem;
          flex-wrap: wrap;
          gap: 1rem;
        }
        .job-header h3 {
          margin-bottom: 0.25rem;
          font-size: 1.25rem;
          color: var(--accent-cyan);
        }
        .job-sub {
          font-size: 0.85rem;
          color: var(--text-muted);
          font-weight: 500;
        }
        .job-badge {
          background: rgba(6, 182, 212, 0.15);
          color: var(--accent-cyan);
          border: 1px solid rgba(6, 182, 212, 0.25);
          font-size: 0.8rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          padding: 0.35rem 0.85rem;
          border-radius: 4px;
        }
        .job-body strong {
          color: var(--text-primary);
          font-size: 0.9rem;
          display: block;
          margin-bottom: 0.5rem;
        }
        .job-body p {
          font-size: 0.9rem;
          margin-bottom: 0;
          line-height: 1.5;
        }

        .cv-submission-box {
          margin-top: 4rem;
          padding: 3rem !important;
          border-color: rgba(6, 182, 212, 0.25) !important;
          background: rgba(6, 182, 212, 0.02) !important;
        }
        .cv-submission-box h3 {
          margin-bottom: 0.5rem;
        }
        .cv-submission-box p {
          font-size: 0.95rem;
          margin-bottom: 2rem;
          max-width: 600px;
          margin-left: auto;
          margin-right: auto;
        }
      `}</style>
    </div>
  );
}

