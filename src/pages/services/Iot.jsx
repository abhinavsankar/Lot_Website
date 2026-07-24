import React, { useEffect } from 'react';
import Link from 'next/link';

export default function Iot() {
  useEffect(() => {
    document.title = "IoT Services & Smart Automation — LikeOn Tech";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", "LikeOn Tech delivers comprehensive IoT and smart automation services. From microcontroller firmware (ESP32, STM32) and PCB prototyping to quantum-safe edge security.");
    }
  }, []);

  return (
    <div className="iot-services-page fade-in-up">
      {/* Hero */}
      <section className="section quantum-grid-bg iot-hero">
        <div className="container text-center">
          <span className="badge">Embedded &amp; Automation</span>
          <h1>IoT, Microcontrollers &amp; <br /><span className="shimmer-text">Smart Automation</span></h1>
          <p className="hero-subtext">
            Bridging the physical and digital worlds. We build custom microcontroller devices, design robust edge firmware, automate industrial operations, and secure IoT endpoints.
          </p>
        </div>
      </section>

      {/* Overview */}
      <section className="section section-alt iot-overview-section">
        <div className="container grid-2">
          <div className="iot-content text-left">
            <span className="badge badge-green">Capabilities</span>
            <h2>Custom Hardware &amp; Connected Systems</h2>
            <p className="lead-p">
              From smart office automation to specialized microcontroller-driven telemetry devices, we provide end-to-end IoT engineering.
            </p>
            <p>
              Our embedded engineering team designs custom PCB layouts, programs low-level microcontrollers, and integrates real-time sensors with secure cloud dashboards. We treat hardware as a core part of your enterprise IT stack, ensuring reliability and low-power operations.
            </p>
            <p>
              By combining sensor intelligence with our <strong>QNimAlpha Gateway</strong>, we secure field telemetry streams from interception or tampering.
            </p>
          </div>

          <div className="iot-visual flex-center">
            {/* CSS IoT Microcontroller Circuit Board Visual */}
            <div className="pcb-graphic card">
              <div className="pcb-chip pulse-glow-box">ESP32-PQC</div>
              <div className="pcb-traces">
                <span className="trace t1"></span>
                <span className="trace t2"></span>
                <span className="trace t3"></span>
                <span className="trace t4"></span>
              </div>
              <div className="pcb-pins">
                <span className="pin">GPIO</span>
                <span className="pin">I2C</span>
                <span className="pin">SPI</span>
                <span className="pin">WiFi</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Target Focus areas */}
      <section className="section iot-areas-section">
        <div className="container">
          <div className="section-header text-center">
            <span className="badge">Our Specialties</span>
            <h2>IoT Product &amp; Development Ecosystem</h2>
          </div>

          <div className="grid-3 areas-grid">
            {/* Card 1: Microcontroller Prototyping */}
            <div className="card area-card">
              <div className="area-icon">🔌</div>
              <h4>Microcontroller Prototyping</h4>
              <p>Custom circuit prototyping using ESP32, STM32, Arduino, and ARM platforms. We design multi-sensor setups for real-time telemetry.</p>
            </div>
            
            {/* Card 2: Custom Firmware & RTOS */}
            <div className="card area-card">
              <div className="area-icon">⚙️</div>
              <h4>Custom Firmware &amp; RTOS</h4>
              <p>Highly optimized, low-power embedded software written in C/C++ or Rust. Low-level driver writing and reliable OTA update setups.</p>
            </div>

            {/* Card 3: Smart Automation */}
            <div className="card area-card">
              <div className="area-icon">🏠</div>
              <h4>Smart Office &amp; Automation</h4>
              <p>Intelligent facility automations, environment tracking switches, automated machinery controls, and Modbus/CAN bus communications.</p>
            </div>

            {/* Card 4: PCB Design & Sourcing */}
            <div className="card area-card">
              <div className="area-icon">📟</div>
              <h4>PCB Design &amp; Layout</h4>
              <p>Multilayer PCB schematics, manufacturing file preparation, component selection, and prototype validation.</p>
            </div>

            {/* Card 5: Cloud Dashboards */}
            <div className="card area-card">
              <div className="area-icon">🖥️</div>
              <h4>Edge-to-Cloud Integration</h4>
              <p>Connecting hardware directly to databases or real-time MQTT switchboards, presenting analytics on live React-based consoles.</p>
            </div>

            {/* Card 6: Quantum-Secured Edge */}
            <div className="card area-card quantum-card-accent">
              <div className="area-icon" style={{color: 'var(--accent-teal)'}}>🛡️</div>
              <h4 style={{color: 'var(--accent-teal)'}}>Quantum-Safe IoT Security</h4>
              <p>Applying lightweight post-quantum signatures and secure tunnels to encrypt field sensor data before transmitting to servers.</p>
            </div>
          </div>
        </div>
      </section>

      {/* The IoT Pipeline */}
      <section className="section section-alt framework-section">
        <div className="container text-center">
          <span className="badge badge-green">Workflow</span>
          <h2>Our 4-Step IoT Development Cycle</h2>
          <p className="section-subtitle">How we transition your physical device idea into a deployed enterprise-connected solution.</p>
          
          <div className="grid-4 pipeline-grid" style={{ marginTop: '3rem' }}>
            <div className="step-card">
              <div className="step-badge">1</div>
              <h5>Hardware Spec</h5>
              <p>We analyze sensor needs, power footprints, and casing limits to select the optimal microcontrollers and parts.</p>
            </div>
            <div className="step-card">
              <div className="step-badge">2</div>
              <h5>PCB &amp; Prototyping</h5>
              <p>We lay out schematic tracks, route boards, build test breadboards, and run initial sensor tests in our lab.</p>
            </div>
            <div className="step-card">
              <div className="step-badge">3</div>
              <h5>Firmware &amp; RTOS</h5>
              <p>We write firmware to manage sensor collection, battery efficiency, WiFi/cellular sleep modes, and encryption.</p>
            </div>
            <div className="step-card">
              <div className="step-badge">4</div>
              <h5>Deployment &amp; PQC</h5>
              <p>We connect the units to cloud telemetry, set up secure OTA updates, and encrypt routes with quantum-safe protocols.</p>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .iot-hero {
          padding: 6rem 0 4rem;
        }
        .hero-subtext {
          font-size: 1.2rem;
          max-width: 600px;
          margin: 0 auto;
        }

        .iot-content {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        /* PCB Circuit Board CSS Graphic */
        .pcb-graphic {
          width: 100%;
          max-width: 320px;
          height: 320px;
          background: #0f172a !important; /* Slate 900 */
          border: 3px solid #334155 !important;
          border-radius: var(--radius-md) !important;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }
        .pcb-chip {
          width: 120px;
          height: 120px;
          background: linear-gradient(135deg, #1e293b, #0f172a);
          border: 2px solid var(--accent-cyan);
          border-radius: 6px;
          color: white;
          font-family: monospace;
          font-weight: 700;
          font-size: 0.85rem;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          z-index: 5;
          box-shadow: 0 0 20px rgba(6, 182, 212, 0.4);
        }
        .pcb-traces {
          position: absolute;
          width: 100%;
          height: 100%;
          top: 0;
          left: 0;
          z-index: 2;
        }
        .trace {
          position: absolute;
          background: rgba(6, 182, 212, 0.2);
        }
        .trace.t1 {
          top: 40px;
          left: 40px;
          width: 100px;
          height: 2px;
          background: linear-gradient(90deg, var(--accent-cyan), transparent);
        }
        .trace.t2 {
          bottom: 50px;
          right: 30px;
          width: 2px;
          height: 120px;
          background: linear-gradient(180deg, transparent, var(--accent-teal));
        }
        .trace.t3 {
          top: 80px;
          right: 40px;
          width: 110px;
          height: 2px;
          background: linear-gradient(-90deg, var(--accent-blue), transparent);
        }
        .trace.t4 {
          bottom: 40px;
          left: 60px;
          width: 80px;
          height: 2px;
          background: linear-gradient(90deg, var(--accent-teal), transparent);
        }
        .pcb-pins {
          position: absolute;
          display: flex;
          justify-content: space-around;
          width: 100%;
          bottom: 12px;
          z-index: 4;
        }
        .pin {
          font-size: 0.7rem;
          font-family: monospace;
          color: var(--text-muted);
          background: #1e293b;
          padding: 2px 6px;
          border-radius: 4px;
          border: 1px solid #334155;
        }

        .area-card {
          text-align: left;
          padding: 2rem !important;
        }
        .area-icon {
          font-size: 2.2rem;
          margin-bottom: 1rem;
        }
        .area-card h4 {
          color: var(--accent-cyan);
          margin-bottom: 0.75rem;
        }
        .area-card p {
          font-size: 0.9rem;
          margin-bottom: 0;
          line-height: 1.5;
        }
        .quantum-card-accent {
          border-color: rgba(20, 184, 166, 0.3) !important;
          background: rgba(20, 184, 166, 0.02) !important;
        }

        /* Pipeline Workflow Section */
        .pipeline-grid {
          gap: 1.5rem;
        }
        .step-card {
          background: var(--bg-secondary);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          padding: 2rem 1.5rem;
          position: relative;
          text-align: center;
          transition: all var(--transition-normal);
        }
        .step-card:hover {
          transform: translateY(-4px);
          border-color: var(--accent-cyan);
          box-shadow: var(--shadow-md);
        }
        .step-badge {
          width: 36px;
          height: 36px;
          background: var(--gradient-primary);
          color: white;
          font-weight: 700;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 1.25rem;
          font-size: 1.1rem;
        }
        .step-card h5 {
          font-size: 1.05rem;
          margin-bottom: 0.75rem;
          color: var(--text-primary);
        }
        .step-card p {
          font-size: 0.88rem;
          color: var(--text-secondary);
          line-height: 1.5;
          margin-bottom: 0;
        }
      `}</style>
    </div>
  );
}
