import React from 'react';
import { Search, Compass, Cpu, ShieldCheck, Rocket } from 'lucide-react';

export default function Process() {
  const steps = [
    {
      num: '01',
      icon: <Search size={22} color="var(--accent-primary)" />,
      title: 'Discovery & Strategic Roadmap',
      desc: 'We conduct collaborative alignment workshops to map out your software specifications, target user flows, and target key deliverables.'
    },
    {
      num: '02',
      icon: <Compass size={22} color="var(--accent-primary)" />,
      title: 'System Design & Wireframing',
      desc: 'Our design experts draft aesthetic UI layouts, while architects detail relational database schemas and compute cloud network maps.'
    },
    {
      num: '03',
      icon: <Cpu size={22} color="var(--accent-primary)" />,
      title: 'Agile Sprints & Development',
      desc: 'Our development team builds the features in iterative sprints, ensuring clean documentation, unit testing, and continuous feedback.'
    },
    {
      num: '04',
      icon: <ShieldCheck size={22} color="var(--accent-primary)" />,
      title: 'Vulnerability Scans & Penetration Tests',
      desc: 'We perform quality verification checks, load testing, and comprehensive code security tests to secure platforms against cyber threats.'
    },
    {
      num: '05',
      icon: <Rocket size={22} color="var(--accent-primary)" />,
      title: 'Cloud Launch & Technical Handover',
      desc: 'We configure final domains, set up automated server telemetry logs, launch to production, and hand over source assets.'
    }
  ];

  return (
    <section id="process" className="section-padding" style={{ position: 'relative', zIndex: 1 }}>
      <div className="container">
        
        <div className="badge">
          <span>Our Methodology</span>
        </div>
        <h2 className="section-title">How We Deliver Results</h2>
        <p className="section-desc">
          We use structured agile frameworks to deliver high-quality web applications on time, keeping you updated at every milestone.
        </p>

        {/* Timeline container */}
        <div style={{
          position: 'relative',
          maxWidth: '850px',
          margin: '0 auto',
          padding: '20px 0'
        }}>
          {/* Vertical Center Line */}
          <div className="timeline-line"></div>

          {/* Timeline Cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}>
            {steps.map((step, idx) => (
              <div 
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  position: 'relative',
                  width: '100%',
                }}
                className={`timeline-item ${idx % 2 === 0 ? 'left-align' : 'right-align'}`}
              >
                
                {/* Timeline Center Bullet Pin */}
                <div 
                  className="timeline-pin"
                  style={{
                    position: 'absolute',
                    top: '12px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--bg-secondary)',
                    border: '3px solid var(--accent-primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 5,
                    boxShadow: 'var(--shadow-sm)',
                  }}
                >
                  {step.icon}
                </div>

                {/* Left/Right Card Wrapper */}
                <div 
                  className="timeline-card-wrapper"
                  style={{
                    width: '45%',
                    marginLeft: idx % 2 === 0 ? '0' : 'auto',
                    marginRight: idx % 2 === 0 ? 'auto' : '0',
                  }}
                >
                  <div 
                    className="card"
                    style={{
                      padding: '28px',
                      textAlign: 'left',
                      position: 'relative',
                    }}
                  >
                    {/* Number Badge */}
                    <div style={{
                      position: 'absolute',
                      top: '20px',
                      right: '20px',
                      fontSize: '2.5rem',
                      fontWeight: '800',
                      color: 'rgba(33, 174, 192, 0.08)',
                      fontFamily: 'var(--font-heading)',
                      lineHeight: 1,
                    }}>
                      {step.num}
                    </div>

                    <h3 style={{ fontSize: '1.25rem', marginBottom: '10px', paddingRight: '40px', fontWeight: '700' }}>
                      {step.title}
                    </h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                      {step.desc}
                    </p>
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>
      </div>

      <style>{`
        .timeline-line {
          position: absolute;
          top: 0;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 3px;
          background-color: var(--bg-tertiary);
          z-index: 1;
        }

        @media (max-width: 768px) {
          .timeline-line {
            left: 20px;
            transform: none;
          }
          .timeline-item {
            flex-direction: column;
            padding-left: 56px;
            width: 100% !important;
          }
          .timeline-pin {
            left: 0 !important;
            transform: none !important;
            width: 36px !important;
            height: 36px !important;
          }
          .timeline-card-wrapper {
            width: 100% !important;
            margin-left: 0 !important;
            margin-right: 0 !important;
          }
        }
      `}</style>
    </section>
  );
}
