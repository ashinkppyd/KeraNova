import React, { useState } from 'react';
import { LayoutGrid, Cpu, Database, Cloud } from 'lucide-react';

export default function TechStack() {
  const [activeTab, setActiveTab] = useState('frontend');

  const tabs = [
    { id: 'frontend', name: 'Frontend Web', icon: <LayoutGrid size={18} /> },
    { id: 'backend', name: 'Backend API', icon: <Cpu size={18} /> },
    { id: 'database', name: 'Databases', icon: <Database size={18} /> },
    { id: 'devops', name: 'DevOps & Cloud', icon: <Cloud size={18} /> },
  ];

  const technologies = {
    frontend: [
      { name: 'React', desc: 'Component architecture UI building.', exp: 'Expert' },
      { name: 'Next.js', desc: 'Server-side rendering & static generation.', exp: 'Expert' },
      { name: 'TypeScript', desc: 'Robust static typing for javascript development.', exp: 'Advanced' },
      { name: 'TailwindCSS', desc: 'Utility-first CSS styling design.', exp: 'Expert' },
      { name: 'Redux Toolkit', desc: 'State architecture handling and logic.', exp: 'Advanced' },
      { name: 'Vite', desc: 'High-speed frontend code module bundling.', exp: 'Expert' },
    ],
    backend: [
      { name: 'Node.js', desc: 'Asynchronous server environments execution.', exp: 'Expert' },
      { name: 'Python (FastAPI)', desc: 'Rapid, type-safe API routing controllers.', exp: 'Expert' },
      { name: 'Go (Golang)', desc: 'High performance concurrent server logic.', exp: 'Advanced' },
      { name: 'NestJS', desc: 'Structured enterprise NodeJS frameworks.', exp: 'Advanced' },
      { name: 'Express', desc: 'Classic lightweight Node routing layers.', exp: 'Expert' },
      { name: 'Django', desc: 'All-inclusive python backend architectures.', exp: 'Advanced' },
    ],
    database: [
      { name: 'PostgreSQL', desc: 'Advanced relational tables databases.', exp: 'Expert' },
      { name: 'MongoDB', desc: 'NoSQL documents storage engines.', exp: 'Expert' },
      { name: 'Redis', desc: 'High-performance cache and session layer.', exp: 'Expert' },
      { name: 'MySQL', desc: 'Popular open-source relational tables.', exp: 'Advanced' },
      { name: 'DynamoDB', desc: 'Serverless AWS NoSQL key-value store.', exp: 'Advanced' },
      { name: 'Prisma', desc: 'Modern database ORM data modeling.', exp: 'Expert' },
    ],
    devops: [
      { name: 'Amazon Web Services', desc: 'Comprehensive cloud environments hosts.', exp: 'Expert' },
      { name: 'Docker', desc: 'Container isolation deploy setups.', exp: 'Expert' },
      { name: 'Kubernetes', desc: 'Scale automated cluster container controllers.', exp: 'Advanced' },
      { name: 'Terraform', desc: 'Infrastructure as Code deployment blueprints.', exp: 'Advanced' },
      { name: 'GitHub Actions', desc: 'Automatic CI/CD compilation and testing.', exp: 'Expert' },
      { name: 'Vercel / Netlify', desc: 'High speed global CDN web apps hosts.', exp: 'Expert' },
    ]
  };

  return (
    <section 
      style={{
        padding: '100px 0',
        backgroundColor: 'var(--bg-primary)',
        borderBottom: '1px solid var(--bg-tertiary)',
        position: 'relative',
        zIndex: 1,
      }}
    >
      <div className="container">
        
        <div className="badge">
          <span>Tech Stack</span>
        </div>
        <h2 className="section-title">Technologies We Leverage</h2>
        <p className="section-desc">
          We select production-proven frameworks and databases optimized for performance, security, and long-term maintainability.
        </p>

        {/* Tabs Selector Navigation */}
        <div 
          style={{
            display: 'inline-flex',
            backgroundColor: 'var(--bg-secondary)',
            padding: '6px',
            borderRadius: '100px',
            border: '1px solid var(--bg-tertiary)',
            marginBottom: '48px',
            maxWidth: '100%',
            overflowX: 'auto',
          }}
        >
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 24px',
                borderRadius: '100px',
                fontWeight: '600',
                fontSize: '0.9rem',
                backgroundColor: activeTab === tab.id ? 'var(--accent-primary)' : 'transparent',
                color: activeTab === tab.id ? '#ffffff' : 'var(--text-secondary)',
                whiteSpace: 'nowrap',
              }}
            >
              {tab.icon}
              <span>{tab.name}</span>
            </button>
          ))}
        </div>

        {/* Cards Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '24px',
        }}>
          {technologies[activeTab].map((tech, idx) => (
            <div 
              key={idx}
              className="card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                textAlign: 'left',
                padding: '24px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center', marginBottom: '12px' }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: '700' }}>{tech.name}</h3>
                <span style={{
                  fontSize: '0.75rem',
                  fontWeight: '700',
                  color: 'var(--accent-primary)',
                  backgroundColor: 'var(--accent-light)',
                  padding: '3px 10px',
                  borderRadius: '100px',
                  border: '1px solid var(--accent-border)'
                }}>
                  {tech.exp}
                </span>
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', lineHeight: 1.5 }}>
                {tech.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
