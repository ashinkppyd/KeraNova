import React, { useState, useEffect } from 'react';
import { Calculator, MessageSquare, Shield, Check, Clock, DollarSign } from 'lucide-react';

export default function Estimator() {
  const [projectType, setProjectType] = useState('web');
  const [features, setFeatures] = useState({
    auth: false,
    database: false,
    payments: false,
    multilang: false,
    cms: false,
    security: false,
  });
  const [size, setSize] = useState('medium');
  const [estimate, setEstimate] = useState({ minPrice: 0, maxPrice: 0, duration: '' });

  const projectTypes = [
    { id: 'web', name: 'Web Application', baseMin: 90000, baseMax: 200000, baseDuration: '3-4 weeks' },
    { id: 'mobile', name: 'Mobile App (iOS/Android)', baseMin: 150000, baseMax: 350000, baseDuration: '6-8 weeks' },
    { id: 'cloud', name: 'Cloud Migration / Setup', baseMin: 120000, baseMax: 250000, baseDuration: '4-5 weeks' },
    { id: 'security', name: 'Cyber Security Audit', baseMin: 80000, baseMax: 160000, baseDuration: '2-3 weeks' },
    { id: 'devops', name: 'DevOps & CI/CD Pipelines', baseMin: 60000, baseMax: 140000, baseDuration: '2-3 weeks' },
  ];

  const featureOptions = [
    { id: 'auth', name: 'User Authentication', price: 30000 },
    { id: 'database', name: 'Database Architecture', price: 45000 },
    { id: 'payments', name: 'Payment Integrations', price: 40000 },
    { id: 'multilang', name: 'Multi-Language Support', price: 25000 },
    { id: 'cms', name: 'Admin Control Panel / CMS', price: 55000 },
    { id: 'security', name: 'Enhanced Security Suite', price: 45000 },
  ];

  const sizes = [
    { id: 'small', name: 'Startup (MVP)', multiplier: 0.8, durationMod: 'Slightly faster' },
    { id: 'medium', name: 'Growth Business', multiplier: 1.0, durationMod: 'Standard' },
    { id: 'enterprise', name: 'Enterprise Scale', multiplier: 1.5, durationMod: 'Complex (+2-4 weeks)' },
  ];

  useEffect(() => {
    const selectedProj = projectTypes.find(p => p.id === projectType);
    let minPrice = selectedProj.baseMin;
    let maxPrice = selectedProj.baseMax;

    // Add features
    featureOptions.forEach(f => {
      if (features[f.id]) {
        minPrice += f.price * 0.85;
        maxPrice += f.price;
      }
    });

    // Apply size multiplier
    const sizeObj = sizes.find(s => s.id === size);
    minPrice = Math.round(minPrice * sizeObj.multiplier);
    maxPrice = Math.round(maxPrice * sizeObj.multiplier);

    // Calculate duration
    let duration = selectedProj.baseDuration;
    if (size === 'small') {
      duration = duration.replace(/\d+-\d+/g, (m) => {
        const parts = m.split('-');
        return `${Math.max(1, parseInt(parts[0]) - 1)}-${Math.max(2, parseInt(parts[1]) - 1)}`;
      });
    } else if (size === 'enterprise') {
      duration = duration.replace(/\d+-\d+/g, (m) => {
        const parts = m.split('-');
        return `${parseInt(parts[0]) + 2}-${parseInt(parts[1]) + 4}`;
      });
    }

    setEstimate({ minPrice, maxPrice, duration });
  }, [projectType, features, size]);

  const toggleFeature = (id) => {
    setFeatures(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const getWhatsAppMessage = () => {
    const selectedProj = projectTypes.find(p => p.id === projectType).name;
    const selectedSize = sizes.find(s => s.id === size).name;
    const activeFeatures = Object.keys(features)
      .filter(k => features[k])
      .map(k => featureOptions.find(f => f.id === k).name)
      .join(', ');

    const text = `Hello KeraNova! 🚀 I calculated an estimate on your website and would like a custom quote.

📋 *Project Configuration*
• *Type:* ${selectedProj}
• *Scope:* ${selectedSize}
• *Add-on Features:* ${activeFeatures || 'None selected'}

💰 *Calculated Estimate*
• *Expected Budget:* ₹${estimate.minPrice.toLocaleString('en-IN')} - ₹${estimate.maxPrice.toLocaleString('en-IN')}
• *Expected Timeline:* ${estimate.duration}

Please let me know your availability for a free discovery meeting!`;

    return `https://wa.me/918943379345?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="estimator" className="section-padding" style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--bg-tertiary)', borderBottom: '1px solid var(--bg-tertiary)', position: 'relative', zIndex: 1 }}>
      <div className="container">
        
        <div className="badge">
          <Calculator size={14} />
          <span>Interactive Estimator</span>
        </div>
        <h2 className="section-title">Calculate Your Project Cost</h2>
        <p className="section-desc">
          Tell us about your requirements. Toggle service options below to configure a custom budget range and project duration estimate.
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: '40px',
          alignItems: 'stretch',
        }} className="estimator-grid">
          
          {/* Left Form Panel */}
          <div style={{
            backgroundColor: 'var(--bg-primary)',
            padding: '32px',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--bg-tertiary)',
            textAlign: 'left'
          }}>
            {/* Project Type */}
            <div style={{ marginBottom: '28px' }}>
              <h3 style={{ fontSize: '1.15rem', marginBottom: '14px', fontWeight: '700' }}>1. Select Project Service</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '10px' }}>
                {projectTypes.map(p => (
                  <button
                    key={p.id}
                    onClick={() => setProjectType(p.id)}
                    style={{
                      padding: '12px',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid',
                      borderColor: projectType === p.id ? 'var(--accent-primary)' : 'var(--bg-tertiary)',
                      backgroundColor: projectType === p.id ? 'var(--accent-light)' : 'var(--bg-secondary)',
                      color: 'var(--text-primary)',
                      fontWeight: '600',
                      fontSize: '0.9rem',
                      textAlign: 'center',
                    }}
                  >
                    {p.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Features checkboxes */}
            <div style={{ marginBottom: '28px' }}>
              <h3 style={{ fontSize: '1.15rem', marginBottom: '14px', fontWeight: '700' }}>2. Select Project Features</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
                {featureOptions.map(f => (
                  <button
                    key={f.id}
                    onClick={() => toggleFeature(f.id)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '14px',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid',
                      borderColor: features[f.id] ? 'var(--accent-primary)' : 'var(--bg-tertiary)',
                      backgroundColor: features[f.id] ? 'var(--accent-light)' : 'var(--bg-secondary)',
                      color: 'var(--text-primary)',
                      textAlign: 'left',
                    }}
                  >
                    <div style={{
                      width: '20px',
                      height: '20px',
                      borderRadius: '4px',
                      border: '2px solid',
                      borderColor: features[f.id] ? 'var(--accent-primary)' : 'var(--text-light)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: features[f.id] ? 'var(--accent-primary)' : 'transparent',
                      color: '#ffffff',
                      flexShrink: 0,
                    }}>
                      {features[f.id] && <Check size={14} style={{ strokeWidth: 3 }} />}
                    </div>
                    <span style={{ fontSize: '0.9rem', fontWeight: '500' }}>{f.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Complexity Scope */}
            <div>
              <h3 style={{ fontSize: '1.15rem', marginBottom: '14px', fontWeight: '700' }}>3. Project Scale</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '10px' }}>
                {sizes.map(s => (
                  <button
                    key={s.id}
                    onClick={() => setSize(s.id)}
                    style={{
                      padding: '12px',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid',
                      borderColor: size === s.id ? 'var(--accent-primary)' : 'var(--bg-tertiary)',
                      backgroundColor: size === s.id ? 'var(--accent-light)' : 'var(--bg-secondary)',
                      color: 'var(--text-primary)',
                      fontWeight: '600',
                      fontSize: '0.9rem',
                      textAlign: 'center',
                    }}
                  >
                    {s.name}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Right Calculations Panel */}
          <div style={{
            backgroundColor: 'var(--text-primary)',
            color: '#ffffff',
            padding: '40px 32px',
            borderRadius: 'var(--radius-md)',
            boxShadow: 'var(--shadow-lg)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
          }}>
            <h3 style={{ color: '#ffffff', fontSize: '1.5rem', marginBottom: '16px', fontWeight: '700' }}>
              Your Custom Estimate
            </h3>
            
            <p style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '0.95rem', marginBottom: '40px', maxWidth: '300px' }}>
              This provides a general budget framework based on development resources.
            </p>

            {/* Price block */}
            <div style={{ marginBottom: '32px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', color: 'var(--accent-primary)' }}>
                <span style={{ fontSize: '2.25rem', fontWeight: '800', fontFamily: 'var(--font-heading)' }}>₹</span>
                <span style={{ fontSize: '3rem', fontWeight: '800', lineHeight: 1 }}>
                  {estimate.minPrice.toLocaleString('en-IN')} - {estimate.maxPrice.toLocaleString('en-IN')}
                </span>
              </div>
              <span style={{ fontSize: '0.85rem', color: 'rgba(255, 255, 255, 0.4)', textTransform: 'uppercase', letterSpacing: '1px' }}>
                Est. Cost (INR)
              </span>
            </div>

            {/* Timeline block */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', backgroundColor: 'rgba(255, 255, 255, 0.05)', padding: '12px 24px', borderRadius: '100px', marginBottom: '48px' }}>
              <Clock size={18} color="var(--accent-primary)" />
              <span style={{ fontSize: '1rem', fontWeight: '600' }}>Duration: {estimate.duration}</span>
            </div>

            {/* Launch WhatsApp CTA */}
            <a 
              href={getWhatsAppMessage()} 
              target="_blank" 
              rel="noreferrer"
              className="btn btn-primary"
              style={{
                width: '100%',
                padding: '16px',
                borderRadius: 'var(--radius-sm)',
                boxShadow: '0 8px 24px rgba(33, 174, 192, 0.4)'
              }}
            >
              <MessageSquare size={18} />
              <span>Send to WhatsApp</span>
            </a>
            
            <p style={{ fontSize: '0.75rem', color: 'rgba(255, 255, 255, 0.4)', marginTop: '16px' }}>
              *This estimate represents an initial draft. Final quotes require consulting project specs.
            </p>
          </div>

        </div>
      </div>
      <style>{`
        .estimator-grid {
          grid-template-columns: 1fr;
        }
        @media (min-width: 992px) {
          .estimator-grid {
            grid-template-columns: 1.2fr 0.8fr;
          }
        }
      `}</style>
    </section>
  );
}
