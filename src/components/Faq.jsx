import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqItems = [
    {
      question: "What technical stacks does KeraNova specialize in?",
      answer: "We specialize in modern, high-performance tech stacks. On the frontend, we build with React, Next.js, and TypeScript. For backend architectures, we utilize Node.js (NestJS/Express), Python (FastAPI/Django), and Go. Our cloud infrastructures are hosted primarily on AWS using Docker, Kubernetes, and Terraform."
    },
    {
      question: "How long does a typical software project take to deliver?",
      answer: "Timeline depends on scope. A startup Minimum Viable Product (MVP) typically takes 3 to 5 weeks. Medium-sized enterprise software platforms with complex databases and integrations take between 6 to 10 weeks. We design detailed milestones so you see progress at every sprint iteration."
    },
    {
      question: "Does KeraNova sign NDAs prior to detailing our specifications?",
      answer: "Absolutely. Intellectual property protection and data integrity are fundamental. We execute standard Non-Disclosure Agreements (NDAs) with all prospective clients prior to starting discovery, ensuring your business model and code logic remain fully confidential."
    },
    {
      question: "What support SLA coverage packages do you offer post-launch?",
      answer: "We provide dedicated post-launch support programs ranging from minor updates to full 24/7 DevOps telemetry monitoring. This includes automatic database backups, threat detection patching, regular package security audits, and guaranteed response SLAs for production incidents."
    },
    {
      question: "Can we modify our requirements midway through development?",
      answer: "Yes. We work in an agile development structure. We hold bi-weekly sprint reviews where we demonstrate completed modules, allowing you to iterate features, adjust database parameters, or refine UI modules based on actual testing feedback."
    }
  ];

  const toggleFaq = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="section-padding" style={{ position: 'relative', zIndex: 1 }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        
        <div className="badge">
          <HelpCircle size={14} />
          <span>Common Queries</span>
        </div>
        <h2 className="section-title">Frequently Asked Questions</h2>
        <p className="section-desc">
          Have questions about working with KeraNova? Here are answers to our most common operational and technical questions.
        </p>

        {/* Accordion List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', textAlign: 'left' }}>
          {faqItems.map((item, idx) => (
            <div 
              key={idx}
              style={{
                backgroundColor: 'var(--bg-secondary)',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid',
                borderColor: openIndex === idx ? 'var(--accent-primary)' : 'var(--bg-tertiary)',
                boxShadow: openIndex === idx ? 'var(--shadow-md)' : 'var(--shadow-sm)',
                transition: 'var(--transition-smooth)',
                overflow: 'hidden'
              }}
            >
              {/* Question Header */}
              <button
                onClick={() => toggleFaq(idx)}
                style={{
                  width: '100%',
                  padding: '20px 24px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '16px',
                  textAlign: 'left',
                  color: 'var(--text-primary)',
                  fontWeight: '700',
                  fontSize: '1.05rem',
                }}
              >
                <span>{item.question}</span>
                <div style={{ 
                  color: openIndex === idx ? 'var(--accent-primary)' : 'var(--text-light)',
                  display: 'flex',
                  alignItems: 'center',
                }}>
                  {openIndex === idx ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </div>
              </button>

              {/* Answer Body */}
              <div 
                style={{
                  maxHeight: openIndex === idx ? '200px' : '0',
                  opacity: openIndex === idx ? 1 : 0,
                  transition: 'max-height 0.3s ease-out, opacity 0.3s ease-out',
                  borderTop: openIndex === idx ? '1px solid var(--bg-tertiary)' : 'none',
                  backgroundColor: 'rgba(33, 174, 192, 0.01)',
                }}
              >
                <div style={{ padding: '20px 24px', fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  {item.answer}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
