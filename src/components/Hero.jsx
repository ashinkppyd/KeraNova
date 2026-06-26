import React from 'react';
import { ArrowRight, Code, Terminal, Cpu, ShieldCheck } from 'lucide-react';

export default function Hero() {
  return (
    <section 
      id="home" 
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        paddingTop: '120px',
        overflow: 'hidden',
        background: 'radial-gradient(100% 100% at 0% 0%, rgba(33, 174, 192, 0.07) 0%, rgba(255, 247, 236, 0) 100%)',
      }}
    >
      {/* Background glow blobs */}
      <div className="glow-bg" style={{ top: '10%', left: '-10%' }}></div>
      <div className="glow-bg" style={{ bottom: '10%', right: '-10%', animationDelay: '-4s' }}></div>

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: '48px',
          alignItems: 'center',
        }} className="hero-grid">
          
          {/* Left Text Column */}
          <div style={{ textAlign: 'left' }}>
            <div className="badge">
              <Code size={16} />
              <span>Innovating Digital Spaces</span>
            </div>
            
            <h1 style={{
              fontSize: 'clamp(2.5rem, 5vw, 4.2rem)',
              lineHeight: 1.1,
              fontWeight: 800,
              letterSpacing: '-1.5px',
              marginBottom: '24px',
            }}>
              Architecting Next-Gen <br />
              <span style={{ 
                background: 'linear-gradient(90deg, var(--accent-primary) 0%, var(--accent-hover) 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}>Digital Solutions</span>
            </h1>
            
            <p style={{
              fontSize: '1.2rem',
              color: 'var(--text-secondary)',
              marginBottom: '40px',
              maxWidth: '560px',
              lineHeight: 1.6,
            }}>
              KeraNova designs, builds, and scales cutting-edge technology products. From cloud integrations and custom enterprise systems to cyber security audits, we empower companies to thrive.
            </p>
            
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
              <a href="#services" className="btn btn-primary">
                <span>Our Services</span>
                <ArrowRight size={18} />
              </a>
              <a href="#estimator" className="btn btn-secondary">
                <span>Estimate Project Cost</span>
              </a>
            </div>

            {/* Micro tags */}
            <div style={{ 
              marginTop: '48px', 
              display: 'flex', 
              alignItems: 'center', 
              gap: '24px', 
              flexWrap: 'wrap',
              borderTop: '1px solid var(--bg-tertiary)',
              paddingTop: '24px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                <Cpu size={18} color="var(--accent-primary)" />
                <span>Modern Architectures</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                <ShieldCheck size={18} color="var(--accent-primary)" />
                <span>Cyber Secure Audited</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                <Terminal size={18} color="var(--accent-primary)" />
                <span>Scalable Execution</span>
              </div>
            </div>
          </div>

          {/* Right Visual Column */}
          <div style={{ display: 'flex', justifyContent: 'center' }} className="animate-float">
            <div 
              style={{
                position: 'relative',
                width: '100%',
                maxWidth: '520px',
                aspectRatio: '4/3',
                backgroundColor: 'rgba(13, 39, 45, 0.95)',
                borderRadius: 'var(--radius-md)',
                padding: '16px',
                boxShadow: 'var(--shadow-lg), 0 20px 40px rgba(33, 174, 192, 0.2)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                color: '#ffffff',
                fontFamily: 'monospace',
                fontSize: '0.85rem',
                textAlign: 'left',
              }}
            >
              {/* Window Controls */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', borderBottom: '1px solid rgba(255, 255, 255, 0.1)', paddingBottom: '12px' }}>
                <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#ff5f56' }}></div>
                <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#ffbd2e' }}></div>
                <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#27c93f' }}></div>
                <span style={{ marginLeft: '12px', fontSize: '0.75rem', color: 'rgba(255, 255, 255, 0.5)' }}>keranova-engine v2.6.4 - bash</span>
              </div>

              {/* Code Mockup */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', overflowY: 'auto', height: '80%' }}>
                <div style={{ color: 'rgba(255, 255, 255, 0.4)' }}>$ npx keranova-core deploy --production</div>
                <div style={{ color: '#27c93f' }}>✓ Compiling modules (Webpack & Rust Compiler)</div>
                <div style={{ color: '#21aec0' }}>ℹ Initializing cloud architecture optimization on AWS...</div>
                <div style={{ display: 'flex', gap: '8px', margin: '8px 0' }}>
                  <span style={{ color: '#ffbd2e' }}>[SYSTEM MONITOR]</span>
                  <span style={{ color: '#ffffff' }}>Active Nodes: 12/12</span>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <span style={{ color: 'rgba(255, 255, 255, 0.4)' }}>Latency:</span>
                  <span style={{ color: '#27c93f' }}>14ms</span>
                  <span style={{ color: 'rgba(255, 255, 255, 0.4)' }}>| Uptime:</span>
                  <span style={{ color: '#27c93f' }}>99.999%</span>
                </div>
                <div style={{ margin: '8px 0', border: '1px dashed rgba(33, 174, 192, 0.4)', padding: '12px', borderRadius: '8px', background: 'rgba(33, 174, 192, 0.05)' }}>
                  <div style={{ color: '#21aec0', fontWeight: 'bold', marginBottom: '4px' }}>⚡ DEV INTEGRATION LIVE</div>
                  <div style={{ color: 'rgba(255, 255, 255, 0.7)' }}>Services listening at port 443</div>
                  <div style={{ color: 'rgba(255, 255, 255, 0.7)' }}>Endpoints secure with TLS 1.3 encryption</div>
                </div>
                <div style={{ color: '#27c93f' }}>⚡ DEPLOYMENT COMPLETE! KeraNova is live.</div>
              </div>
            </div>
          </div>

        </div>
      </div>

      <style>{`
        .hero-grid {
          grid-template-columns: 1fr;
        }
        @media (min-width: 992px) {
          .hero-grid {
            grid-template-columns: 1.2fr 0.8fr;
          }
        }
      `}</style>
    </section>
  );
}
