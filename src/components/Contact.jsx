import React, { useState } from 'react';
import { Mail, Phone, Clock, MessageSquare, Send, CheckCircle2 } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: 'software',
    message: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, service, message } = formData;

    // Simple validation
    if (!name.trim()) return setError('Please enter your name.');
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) return setError('Please enter a valid email address.');
    if (!message.trim()) return setError('Please write a brief message explaining your requirement.');

    setError('');
    setSuccess(true);

    // Format WhatsApp message
    const serviceLabels = {
      software: 'Custom Software Development',
      cloud: 'Cloud & Infrastructure Services',
      security: 'Cyber Security Audits',
      ai: 'AI & Data Engineering',
      design: 'UI/UX Design',
      devops: 'Managed DevOps & SLA'
    };

    const text = `Hello KeraNova! ✉️ I sent a query from your website contact form.

👤 *Sender Details*
• *Name:* ${name}
• *Email:* ${email}
• *Interest:* ${serviceLabels[service] || service}

💬 *Message:*
${message}

Please let me know when we can jump on a brief discovery call!`;

    // Open WhatsApp redirect in new window after 1.5 seconds
    setTimeout(() => {
      window.open(`https://wa.me/918943379345?text=${encodeURIComponent(text)}`, '_blank');
      setSuccess(false);
      setFormData({ name: '', email: '', service: 'software', message: '' });
    }, 1500);
  };

  return (
    <section id="contact" className="section-padding" style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--bg-tertiary)', position: 'relative', zIndex: 1 }}>
      <div className="container">
        
        <div className="badge">
          <MessageSquare size={14} />
          <span>Connect With Us</span>
        </div>
        <h2 className="section-title">Let's Discuss Your Project</h2>
        <p className="section-desc">
          Have an idea or a specific technical problem to solve? Write to us here, and we will translate your criteria into an executable strategy.
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: '48px',
          alignItems: 'start',
          textAlign: 'left'
        }} className="contact-grid">
          
          {/* Left Column: Direct Info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
            <h3 style={{ fontSize: '1.75rem', fontWeight: '700', marginBottom: '8px' }}>Get in Touch Instantly</h3>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, fontSize: '0.95rem', marginBottom: '16px' }}>
              Want to skip the form? Reach out directly using our official contacts. We typically respond within 2-4 hours during business days.
            </p>

            {/* Contacts Cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              
              <a 
                href="https://wa.me/918943379345" 
                target="_blank" 
                rel="noreferrer"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  padding: '20px',
                  backgroundColor: 'var(--bg-primary)',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--bg-tertiary)',
                }}
                className="contact-card-hover"
              >
                <div style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--accent-light)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--accent-primary)',
                  flexShrink: 0,
                }}>
                  <Phone size={20} />
                </div>
                <div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px' }}>WhatsApp Call & Chat</div>
                  <div style={{ fontSize: '1.1rem', fontWeight: '700', color: 'var(--text-primary)' }}>+91 89433 79345</div>
                </div>
              </a>

              <a 
                href="mailto:keranova.site@gmail.com" 
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  padding: '20px',
                  backgroundColor: 'var(--bg-primary)',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--bg-tertiary)',
                }}
                className="contact-card-hover"
              >
                <div style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--accent-light)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--accent-primary)',
                  flexShrink: 0,
                }}>
                  <Mail size={20} />
                </div>
                <div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Email Address</div>
                  <div style={{ fontSize: '1.1rem', fontWeight: '700', color: 'var(--text-primary)' }}>keranova.site@gmail.com</div>
                </div>
              </a>

              <div 
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  padding: '20px',
                  backgroundColor: 'var(--bg-primary)',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--bg-tertiary)',
                }}
              >
                <div style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--accent-light)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--accent-primary)',
                  flexShrink: 0,
                }}>
                  <Clock size={20} />
                </div>
                <div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Support Availability</div>
                  <div style={{ fontSize: '1.1rem', fontWeight: '700', color: 'var(--text-primary)' }}>24 Hours, 7 Days a Week</div>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Form Panel */}
          <div style={{
            backgroundColor: 'var(--bg-primary)',
            padding: '40px',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--bg-tertiary)',
            boxShadow: 'var(--shadow-sm)'
          }}>
            <h3 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '24px' }}>Send a Message</h3>
            
            {success ? (
              <div style={{
                textAlign: 'center',
                padding: '40px 20px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <CheckCircle2 size={56} color="var(--accent-primary)" style={{ marginBottom: '16px', animation: 'float 4s infinite' }} />
                <h4 style={{ fontSize: '1.4rem', marginBottom: '8px' }}>Validating Query!</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                  Redirecting to WhatsApp to send your message...
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                {error && (
                  <div style={{
                    backgroundColor: 'rgba(255, 95, 86, 0.1)',
                    border: '1px solid #ff5f56',
                    color: '#d32f2f',
                    padding: '12px 16px',
                    borderRadius: 'var(--radius-sm)',
                    marginBottom: '20px',
                    fontSize: '0.9rem',
                    fontWeight: '500',
                  }}>
                    {error}
                  </div>
                )}

                {/* Name Input */}
                <div className="form-group">
                  <label htmlFor="name" className="form-label">Full Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    value={formData.name}
                    onChange={handleChange}
                    className="form-control" 
                    placeholder="Enter your name" 
                  />
                </div>

                {/* Email Input */}
                <div className="form-group">
                  <label htmlFor="email" className="form-label">Email Address</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    value={formData.email}
                    onChange={handleChange}
                    className="form-control" 
                    placeholder="you@example.com" 
                  />
                </div>

                {/* Service Choice */}
                <div className="form-group">
                  <label htmlFor="service" className="form-label">Service Required</label>
                  <select 
                    id="service" 
                    name="service" 
                    value={formData.service}
                    onChange={handleChange}
                    className="form-control"
                    style={{ appearance: 'none', cursor: 'pointer' }}
                  >
                    <option value="software">Custom Software Development</option>
                    <option value="cloud">Cloud & Infrastructure Services</option>
                    <option value="security">Cyber Security Audits</option>
                    <option value="ai">AI & Data Engineering</option>
                    <option value="design">UI/UX Design</option>
                    <option value="devops">Managed DevOps & SLA</option>
                  </select>
                </div>

                {/* Message TextArea */}
                <div className="form-group">
                  <label htmlFor="message" className="form-label">Project Details</label>
                  <textarea 
                    id="message" 
                    name="message" 
                    value={formData.message}
                    onChange={handleChange}
                    rows="4" 
                    className="form-control" 
                    placeholder="Explain your project goals or specific parameters..."
                    style={{ resize: 'vertical' }}
                  />
                </div>

                {/* Submit Button */}
                <button 
                  type="submit" 
                  className="btn btn-primary"
                  style={{ width: '100%', padding: '14px', borderRadius: 'var(--radius-sm)' }}
                >
                  <Send size={16} />
                  <span>Send via WhatsApp</span>
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
      <style>{`
        .contact-grid {
          grid-template-columns: 1fr;
        }
        .contact-card-hover:hover {
          transform: translateY(-2px);
          border-color: var(--accent-primary) !important;
          box-shadow: var(--shadow-sm);
        }
        @media (min-width: 992px) {
          .contact-grid {
            grid-template-columns: 0.9fr 1.1fr;
          }
        }
      `}</style>
    </section>
  );
}
