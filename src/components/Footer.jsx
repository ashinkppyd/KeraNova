import React from 'react';
import { Terminal, MessageCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer 
      style={{
        backgroundColor: 'var(--text-primary)',
        color: '#ffffff',
        padding: '60px 0 30px',
        borderTop: '1px solid rgba(255, 255, 255, 0.05)',
        position: 'relative',
        zIndex: 1,
        textAlign: 'left'
      }}
    >
      <div className="container">
        
        {/* Main Columns Grid */}
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '40px',
            marginBottom: '48px',
          }}
          className="footer-grid"
        >
          {/* Col 1: Bio */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <a href="#home" style={{ display: 'flex', alignItems: 'center', gap: '10px', fontWeight: '800', fontSize: '1.35rem', color: '#ffffff', fontFamily: 'var(--font-heading)' }}>
              <img src="/logo.png" alt="KeraNova Logo" style={{ height: '30px', width: '30px', objectFit: 'contain' }} />
              <span>Kera<span style={{ color: 'var(--accent-primary)' }}>Nova</span></span>
            </a>
            <p style={{ color: 'rgba(255, 255, 255, 0.6)', fontSize: '0.875rem', lineHeight: 1.6, maxWidth: '240px' }}>
              We build custom software, cloud infrastructures, and security posture controls designed to help modern enterprises scale.
            </p>
          </div>

          {/* Col 2: Services */}
          <div>
            <h4 style={{ color: '#ffffff', fontSize: '1.05rem', fontWeight: '700', marginBottom: '20px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Services</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.875rem' }}>
              <li><a href="#services" style={{ color: 'rgba(255, 255, 255, 0.6)' }} className="footer-link-hover">Custom Development</a></li>
              <li><a href="#services" style={{ color: 'rgba(255, 255, 255, 0.6)' }} className="footer-link-hover">Cloud migration</a></li>
              <li><a href="#services" style={{ color: 'rgba(255, 255, 255, 0.6)' }} className="footer-link-hover">Cyber Security Audit</a></li>
              <li><a href="#services" style={{ color: 'rgba(255, 255, 255, 0.6)' }} className="footer-link-hover">AI Integrations</a></li>
            </ul>
          </div>

          {/* Col 3: Navigation */}
          <div>
            <h4 style={{ color: '#ffffff', fontSize: '1.05rem', fontWeight: '700', marginBottom: '20px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Quick Links</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.875rem' }}>
              <li><a href="#home" style={{ color: 'rgba(255, 255, 255, 0.6)' }} className="footer-link-hover">Home Dashboard</a></li>
              <li><a href="#estimator" style={{ color: 'rgba(255, 255, 255, 0.6)' }} className="footer-link-hover">Cost Calculator</a></li>
              <li><a href="#process" style={{ color: 'rgba(255, 255, 255, 0.6)' }} className="footer-link-hover">Our Delivery Process</a></li>
              <li><a href="#faq" style={{ color: 'rgba(255, 255, 255, 0.6)' }} className="footer-link-hover">Client FAQ</a></li>
            </ul>
          </div>

          {/* Col 4: Connect */}
          <div>
            <h4 style={{ color: '#ffffff', fontSize: '1.05rem', fontWeight: '700', marginBottom: '20px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Follow Us</h4>
            <div style={{ display: 'flex', gap: '12px' }}>
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noreferrer"
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(255, 255, 255, 0.05)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'rgba(255, 255, 255, 0.7)',
                }}
                className="social-btn-hover"
                aria-label="GitHub"
              >
                <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noreferrer"
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(255, 255, 255, 0.05)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'rgba(255, 255, 255, 0.7)',
                }}
                className="social-btn-hover"
                aria-label="LinkedIn"
              >
                <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
              </a>
              <a 
                href="https://wa.me/918943379345" 
                target="_blank" 
                rel="noreferrer"
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(255, 255, 255, 0.05)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'rgba(255, 255, 255, 0.7)',
                }}
                className="social-btn-hover"
              >
                <MessageCircle size={18} />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Copyright line */}
        <div 
          style={{
            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
            paddingTop: '24px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '16px',
            fontSize: '0.8rem',
            color: 'rgba(255, 255, 255, 0.4)'
          }}
          className="footer-bottom"
        >
          <span>© {new Date().getFullYear()} KeraNova IT Solutions. All rights reserved.</span>
          <div style={{ display: 'flex', gap: '20px' }}>
            <span>Security Policy</span>
            <span>Terms of Service</span>
          </div>
        </div>

      </div>
      <style>{`
        .footer-link-hover:hover {
          color: var(--accent-primary) !important;
          padding-left: 2px;
        }
        .social-btn-hover:hover {
          background-color: var(--accent-primary) !important;
          color: #ffffff !important;
          transform: translateY(-2px);
        }
        @media (max-width: 576px) {
          .footer-bottom {
            flex-direction: column;
            align-items: flex-start;
          }
          .footer-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  );
}
