import React, { useState } from 'react';
import { 
  Code, 
  Cloud, 
  ShieldAlert, 
  BrainCircuit, 
  Palette, 
  Settings, 
  X, 
  ArrowRight,
  CheckCircle2
} from 'lucide-react';

export default function Services() {
  const [activeModal, setActiveModal] = useState(null);

  const servicesList = [
    {
      id: 1,
      icon: <Code size={32} color="var(--accent-primary)" />,
      title: 'Custom Software Development',
      shortDesc: 'Build tailormade platforms, high-performance web systems, and native mobile apps built for scale.',
      longDesc: 'Our custom software engineering focuses on delivering resilient, high-speed applications tailored specifically to your organization\'s operational workflows and user requirements.',
      features: [
        'React & Next.js Single Page Applications',
        'Robust Backends (Node.js, Python, Go, Java)',
        'Native and Cross-Platform Mobile Apps (iOS/Android)',
        'Legacy System Migrations & Modernizations',
        'Third-party API integrations & database setups'
      ]
    },
    {
      id: 2,
      icon: <Cloud size={32} color="var(--accent-primary)" />,
      title: 'Cloud & Infrastructure Services',
      shortDesc: 'Architect secure, auto-scaling environments using modern AWS, Azure, and Google Cloud systems.',
      longDesc: 'Migrate to the cloud with minimal disruption. We design highly reliable cloud architectures, serverless integrations, and zero-downtime automation setups.',
      features: [
        'Cloud Migration & Cloud-Native Architectures',
        'Infrastructure as Code (Terraform, CloudFormation)',
        'Serverless Integrations (AWS Lambda, Azure Functions)',
        'Docker & Kubernetes Container Management',
        'Automated CI/CD Deployment Pipelines'
      ]
    },
    {
      id: 3,
      icon: <ShieldAlert size={32} color="var(--accent-primary)" />,
      title: 'Cyber Security & Compliance',
      shortDesc: 'Protect data assets and prevent intrusions with security audits, threat assessment, and pen tests.',
      longDesc: 'Keep your products and enterprise systems safe from hackers. We run vulnerability scans, penetration tests, and structure robust security compliance.',
      features: [
        'Penetration Testing & Security Risk Appraisals',
        'OWASP Top 10 Auditing & Threat Prevention',
        'Identity & Access Management (IAM / OAuth)',
        'Data Encryption (At Rest & In Transit)',
        'GDPR, HIPAA, & SOC2 Compliance Architecting'
      ]
    },
    {
      id: 4,
      icon: <BrainCircuit size={32} color="var(--accent-primary)" />,
      title: 'AI & Intelligence Engineering',
      shortDesc: 'Harness machine learning pipelines, LLM integrations, and custom database analytic tooling.',
      longDesc: 'Unlock your data\'s potential. We integrate AI capabilities directly into your software products, build clean ETL pipelines, and configure smart models.',
      features: [
        'LLM & OpenAI API Integrations',
        'Custom Fine-Tuning & Prompt Engineering',
        'Data Analytics & Interactive BI Dashboards',
        'Natural Language Processing (NLP)',
        'Predictive Maintenance & Scoring Algorithms'
      ]
    },
    {
      id: 5,
      icon: <Palette size={32} color="var(--accent-primary)" />,
      title: 'UI/UX Design & Prototyping',
      shortDesc: 'Stunning visual interfaces designed to engage users and streamline digital product usability.',
      longDesc: 'Create products users love. Our UI/UX team delivers aesthetic layouts, wireframes, and prototypes tested for maximum conversion and high user retention.',
      features: [
        'User Research & Information Architecture Mapping',
        'Interactive Figma Mockups & Wireframes',
        'Design System Development & Branding Guide',
        'Responsive Mobile-First Interfaces',
        'A/B Testing & Usability Optimization Audits'
      ]
    },
    {
      id: 6,
      icon: <Settings size={32} color="var(--accent-primary)" />,
      title: 'Managed IT & DevOps Services',
      shortDesc: 'Enjoy reliable 24/7 telemetry monitoring, updates, and maintenance support for absolute uptime.',
      longDesc: 'Focus on growth while we run the technology. We maintain server nodes, monitor system performance, and provide prompt incident recovery solutions.',
      features: [
        '24/7/365 Server Monitoring & Incident Alerting',
        'Database Optimization & Automated Backups',
        'Security Patching & Kernel Maintenance',
        'Cost Allocation & Cloud Resource Optimization',
        'Dedicated SLA Technical Support Teams'
      ]
    }
  ];

  const currentService = servicesList.find(s => s.id === activeModal);

  return (
    <section id="services" className="section-padding" style={{ position: 'relative', zIndex: 1 }}>
      <div className="container">
        
        <div className="badge">
          <span>What We Offer</span>
        </div>
        <h2 className="section-title">Our Expert IT Services</h2>
        <p className="section-desc">
          We combine cutting-edge technology stacks with industry-tested engineering standards to design and deliver premium solutions.
        </p>

        {/* Services Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '30px',
        }}>
          {servicesList.map((service) => (
            <div 
              key={service.id} 
              className="card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                textAlign: 'left',
              }}
            >
              <div style={{
                width: '64px',
                height: '64px',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: 'var(--accent-light)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '24px',
              }}>
                {service.icon}
              </div>
              <h3 style={{ fontSize: '1.4rem', marginBottom: '12px' }}>{service.title}</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '24px', flexGrow: 1, lineHeight: 1.6 }}>
                {service.shortDesc}
              </p>
              <button 
                onClick={() => setActiveModal(service.id)}
                style={{ 
                  color: 'var(--accent-primary)', 
                  fontWeight: '600', 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '6px',
                  fontSize: '0.95rem'
                }}
                className="learn-more-btn"
              >
                <span>Learn More</span>
                <ArrowRight size={16} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Expandable Modal Popup */}
      {activeModal && currentService && (
        <div 
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(13, 39, 45, 0.6)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '20px',
            backdropFilter: 'blur(4px)',
          }}
          onClick={() => setActiveModal(null)}
        >
          <div 
            style={{
              backgroundColor: 'var(--bg-secondary)',
              borderRadius: 'var(--radius-md)',
              padding: '40px',
              width: '100%',
              maxWidth: '600px',
              boxShadow: 'var(--shadow-lg)',
              position: 'relative',
              textAlign: 'left',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button 
              onClick={() => setActiveModal(null)}
              style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
                color: 'var(--text-secondary)',
              }}
            >
              <X size={24} />
            </button>

            {/* Modal Content */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
              <div style={{
                width: '56px',
                height: '56px',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: 'var(--accent-light)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                {currentService.icon}
              </div>
              <h3 style={{ fontSize: '1.75rem' }}>{currentService.title}</h3>
            </div>

            <p style={{ color: 'var(--text-secondary)', marginBottom: '24px', fontSize: '1.05rem', lineHeight: 1.6 }}>
              {currentService.longDesc}
            </p>

            <h4 style={{ fontSize: '1.1rem', marginBottom: '16px', color: 'var(--text-primary)', fontWeight: '700' }}>
              Core Capabilities:
            </h4>
            
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '32px' }}>
              {currentService.features.map((feature, idx) => (
                <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.95rem', color: 'var(--text-primary)' }}>
                  <CheckCircle2 size={18} color="var(--accent-primary)" style={{ flexShrink: 0 }} />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '16px' }}>
              <button 
                onClick={() => setActiveModal(null)}
                className="btn btn-secondary"
                style={{ padding: '10px 20px' }}
              >
                Close
              </button>
              <a 
                href={`https://wa.me/918943379345?text=Hello KeraNova! I would like to learn more about your services in *${encodeURIComponent(currentService.title)}*`}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
                style={{ padding: '10px 20px' }}
              >
                Inquire on WhatsApp
              </a>
            </div>

          </div>
        </div>
      )}

      <style>{`
        .learn-more-btn:hover {
          color: var(--accent-hover) !important;
        }
        .learn-more-btn:hover span {
          text-decoration: underline;
        }
      `}</style>
    </section>
  );
}
