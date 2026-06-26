import React, { useState, useEffect } from 'react';
import { Menu, X, Terminal, MessageSquare } from 'lucide-react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Cost Estimator', href: '#estimator' },
    { name: 'Our Process', href: '#process' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 999,
        transition: 'var(--transition-smooth)',
        padding: isScrolled ? '12px 0' : '20px 0',
        backgroundColor: isScrolled ? 'rgba(255, 247, 236, 0.85)' : 'transparent',
        backdropFilter: isScrolled ? 'blur(12px)' : 'none',
        WebkitBackdropFilter: isScrolled ? 'blur(12px)' : 'none',
        boxShadow: isScrolled ? 'var(--shadow-sm)' : 'none',
        borderBottom: isScrolled ? '1px solid var(--bg-tertiary)' : '1px solid transparent',
      }}
    >
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Logo */}
        <a href="#home" style={{ display: 'flex', alignItems: 'center', gap: '12px', fontWeight: '800', fontSize: '1.5rem', fontFamily: 'var(--font-heading)' }}>
          <img src="/logo.png" alt="KeraNova Logo" style={{ height: '36px', width: '36px', objectFit: 'contain' }} />
          <span>Kera<span style={{ color: 'var(--accent-primary)' }}>Nova</span></span>
        </a>

        {/* Desktop Nav */}
        <nav style={{ display: 'none', alignItems: 'center', gap: '32px' }} className="desktop-only-flex">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              style={{ 
                fontWeight: '500', 
                fontSize: '0.95rem',
                color: 'var(--text-primary)',
              }}
              className="nav-item-hover"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* CTA Button */}
        <div style={{ display: 'none', alignItems: 'center', gap: '16px' }} className="desktop-only-flex">
          <a href="#contact" className="btn btn-primary" style={{ padding: '8px 20px', fontSize: '0.9rem', borderRadius: '100px' }}>
            <MessageSquare size={16} />
            <span>Get in Touch</span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px' }} 
          className="mobile-only-flex"
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div 
          style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            backgroundColor: 'var(--bg-primary)',
            borderBottom: '1px solid var(--bg-tertiary)',
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
            boxShadow: 'var(--shadow-md)',
          }}
        >
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={() => setIsMobileMenuOpen(false)}
              style={{ fontWeight: '600', fontSize: '1.1rem', color: 'var(--text-primary)' }}
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#contact" 
            onClick={() => setIsMobileMenuOpen(false)}
            className="btn btn-primary" 
            style={{ width: '100%', gap: '8px' }}
          >
            <MessageSquare size={18} />
            <span>Get in Touch</span>
          </a>
        </div>
      )}

      {/* Add raw CSS for desktop/mobile query flags since we are inside standard React */}
      <style>{`
        .desktop-only-flex {
          display: none !important;
        }
        .mobile-only-flex {
          display: flex !important;
        }
        .nav-item-hover:hover {
          color: var(--accent-primary) !important;
        }
        @media (min-width: 992px) {
          .desktop-only-flex {
            display: flex !important;
          }
          .mobile-only-flex {
            display: none !important;
          }
        }
      `}</style>
    </header>
  );
}
