import React from 'react';
import { Award, Layers, Users, Zap } from 'lucide-react';

export default function Stats() {
  const statsList = [
    {
      icon: <Layers size={28} color="var(--accent-primary)" />,
      value: '180+',
      label: 'Projects Completed',
      desc: 'High-quality software platforms delivered globally.'
    },
    {
      icon: <Users size={28} color="var(--accent-primary)" />,
      value: '45+',
      label: 'IT Specialists',
      desc: 'Engineers, cloud architects, and security experts.'
    },
    {
      icon: <Zap size={28} color="var(--accent-primary)" />,
      value: '99.99%',
      label: 'Service Uptime',
      desc: 'Guaranteed performance reliability in production.'
    },
    {
      icon: <Award size={28} color="var(--accent-primary)" />,
      value: '5 ★',
      label: 'Client Rating',
      desc: 'Exceptional reviews for quality and transparency.'
    }
  ];

  return (
    <section 
      style={{
        padding: '60px 0',
        backgroundColor: 'var(--bg-secondary)',
        borderTop: '1px solid var(--bg-tertiary)',
        borderBottom: '1px solid var(--bg-tertiary)',
        position: 'relative',
        zIndex: 2,
      }}
    >
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '32px',
        }}>
          {statsList.map((stat, idx) => (
            <div 
              key={idx}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                padding: '24px',
                borderRadius: 'var(--radius-md)',
                transition: 'var(--transition-fast)',
              }}
              className="stat-card"
            >
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '60px',
                height: '60px',
                borderRadius: '50%',
                backgroundColor: 'var(--accent-light)',
                marginBottom: '16px',
              }}>
                {stat.icon}
              </div>
              <h3 style={{ fontSize: '2.5rem', fontWeight: '800', color: 'var(--text-primary)', marginBottom: '8px' }}>
                {stat.value}
              </h3>
              <div style={{ fontWeight: '700', fontSize: '1.05rem', color: 'var(--text-primary)', marginBottom: '8px' }}>
                {stat.label}
              </div>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', maxWidth: '200px', lineHeight: 1.4 }}>
                {stat.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        .stat-card:hover {
          transform: translateY(-4px);
        }
      `}</style>
    </section>
  );
}
