import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      text: "The engineering team at KeraNova delivered our custom enterprise CRM system two weeks ahead of schedule. Their selection of a serverless cloud infrastructure on AWS has cut our monthly operational hosting overhead by 40% while doubling our API response speeds.",
      author: "Sarah Jenkins",
      role: "Chief Technology Officer",
      company: "VeloRetail Global",
      rating: 5
    },
    {
      text: "We hired KeraNova to audit our user databases and secure our financial platform. They executed complete penetration testing scans, implemented rigid OAuth security protocols, and patched three critical endpoints with zero downtime.",
      author: "Marcus Thorne",
      role: "VP of Engineering",
      company: "AuraPay Finance",
      rating: 5
    },
    {
      text: "KeraNova's interactive project planner helped us visualize our budget beforehand. Their communication is top-notch; their sprints are transparent, and the resulting React web application is incredibly fast and highly responsive.",
      author: "Elena Rostova",
      role: "Founder & CEO",
      company: "Novus Logistics",
      rating: 5
    }
  ];

  const handleNext = () => {
    setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  return (
    <section 
      style={{
        padding: '100px 0',
        backgroundColor: 'var(--bg-secondary)',
        borderBottom: '1px solid var(--bg-tertiary)',
        position: 'relative',
        zIndex: 1,
        overflow: 'hidden',
      }}
    >
      {/* Background elements */}
      <div style={{
        position: 'absolute',
        top: '10%',
        right: '5%',
        opacity: 0.05,
        color: 'var(--accent-primary)',
        pointerEvents: 'none',
      }}>
        <Quote size={200} />
      </div>

      <div className="container">
        <div className="badge">
          <span>Client Reviews</span>
        </div>
        <h2 className="section-title">What Our Partners Say</h2>
        <p className="section-desc">
          We pride ourselves on technical transparency and engineering rigor, resulting in long-term partnerships.
        </p>

        {/* Carousel Slider Card */}
        <div 
          style={{
            maxWidth: '800px',
            margin: '0 auto',
            position: 'relative',
            padding: '0 40px',
          }}
        >
          {/* Testimonial Active Body */}
          <div 
            style={{
              backgroundColor: 'var(--bg-primary)',
              borderRadius: 'var(--radius-md)',
              padding: '48px',
              border: '1px solid var(--bg-tertiary)',
              textAlign: 'left',
              boxShadow: 'var(--shadow-md)',
              minHeight: '260px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
            }}
          >
            {/* Rating Stars */}
            <div style={{ display: 'flex', gap: '4px', marginBottom: '24px' }}>
              {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                <Star key={i} size={18} fill="var(--accent-primary)" color="var(--accent-primary)" />
              ))}
            </div>

            {/* Review text */}
            <p style={{
              fontSize: '1.15rem',
              lineHeight: 1.7,
              color: 'var(--text-primary)',
              fontStyle: 'italic',
              marginBottom: '28px',
              position: 'relative',
            }}>
              "{testimonials[activeIndex].text}"
            </p>

            {/* Author details */}
            <div>
              <div style={{ fontWeight: '700', fontSize: '1.1rem', color: 'var(--text-primary)' }}>
                {testimonials[activeIndex].author}
              </div>
              <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                {testimonials[activeIndex].role} — <span style={{ color: 'var(--accent-primary)', fontWeight: '600' }}>{testimonials[activeIndex].company}</span>
              </div>
            </div>

          </div>

          {/* Navigation Controls */}
          <button 
            onClick={handlePrev}
            style={{
              position: 'absolute',
              top: '50%',
              left: 0,
              transform: 'translateY(-50%)',
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              backgroundColor: 'var(--bg-secondary)',
              border: '1px solid var(--bg-tertiary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: 'var(--shadow-sm)',
              color: 'var(--text-primary)',
            }}
            className="carousel-nav-btn"
          >
            <ChevronLeft size={22} />
          </button>
          
          <button 
            onClick={handleNext}
            style={{
              position: 'absolute',
              top: '50%',
              right: 0,
              transform: 'translateY(-50%)',
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              backgroundColor: 'var(--bg-secondary)',
              border: '1px solid var(--bg-tertiary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: 'var(--shadow-sm)',
              color: 'var(--text-primary)',
            }}
            className="carousel-nav-btn"
          >
            <ChevronRight size={22} />
          </button>

          {/* Bullet Indicators */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '24px' }}>
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIndex(idx)}
                style={{
                  width: '10px',
                  height: '10px',
                  borderRadius: '50%',
                  backgroundColor: activeIndex === idx ? 'var(--accent-primary)' : 'var(--bg-tertiary)',
                  padding: 0,
                }}
              ></button>
            ))}
          </div>

        </div>

      </div>
      <style>{`
        .carousel-nav-btn:hover {
          background-color: var(--accent-primary) !important;
          color: #ffffff !important;
          border-color: var(--accent-primary) !important;
        }
        @media (max-width: 576px) {
          .carousel-nav-btn {
            display: none !important;
          }
          .container > div {
            padding: 0 10px !important;
          }
        }
      `}</style>
    </section>
  );
}
