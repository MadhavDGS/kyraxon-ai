import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show:   { opacity: 1, y:  0, transition: { duration: 0.55, ease: [0.22,1,0.36,1] } },
};

const stagger = {
  hidden: {},
  show:   { transition: { staggerChildren: 0.1 } },
};

const services = [
  {
    title: 'AI & Machine Learning',
    items: ['Computer Vision Solutions', 'Predictive Modeling', 'LLM Integration'],
    colSpan: 'col-span-1 md:col-span-2 lg:col-span-2',
    bg: 'var(--surface)',
  },
  {
    title: 'Digital Platforms',
    items: ['Web Application Development', 'Mobile App Development', 'Custom Software'],
    colSpan: 'col-span-1 md:col-span-2 lg:col-span-2',
    bg: 'var(--surface2)',
  },
  {
    title: 'Edge & IoT',
    items: ['IoT & Smart Devices', 'Hardware Integration'],
    colSpan: 'col-span-1 md:col-span-1 lg:col-span-1',
    bg: 'var(--surface3)',
  },
  {
    title: 'Execution',
    items: ['MVP & Prototypes', 'Automation Tools'],
    colSpan: 'col-span-1 md:col-span-1 lg:col-span-1',
    bg: 'var(--surface)',
  },
];

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="services" className="section" style={{ borderTop: '1px solid var(--border)' }} ref={ref}>
      <div className="site-container">
        <motion.div variants={stagger} initial="hidden" animate={inView ? 'show' : 'hidden'}>

          {/* Header */}
          <motion.div variants={fadeUp} style={{ marginBottom: 64 }}>
            <span className="label" style={{ display: 'block', marginBottom: 16 }}>Capabilities</span>
            <h2 className="display" style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', color: 'var(--text)', marginBottom: 20 }}>
              What we <span className="gold-gradient">engineer.</span>
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: 1.7, maxWidth: 500 }}>
              From edge devices to cloud infrastructure, we build scalable solutions across the entire technology stack.
            </p>
          </motion.div>

          <motion.div variants={fadeUp} className="rule" style={{ marginBottom: 48 }} />

          {/* Bento Grid */}
          <motion.div 
            variants={stagger} 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {services.map((svc, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className={`card ${svc.colSpan}`}
                style={{ 
                  padding: '40px', 
                  background: svc.bg,
                  border: '1px solid var(--border)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  minHeight: '280px',
                  position: 'relative',
                  overflow: 'hidden'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border-gold)';
                  const overlay = e.currentTarget.querySelector('.hover-glow');
                  if (overlay) overlay.style.opacity = '1';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border)';
                  const overlay = e.currentTarget.querySelector('.hover-glow');
                  if (overlay) overlay.style.opacity = '0';
                }}
              >
                {/* Subtle gold glow on hover */}
                <div 
                  className="hover-glow transition-opacity duration-500" 
                  style={{
                    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                    background: 'radial-gradient(circle at top right, rgba(201,168,76,0.05), transparent 70%)',
                    opacity: 0,
                    pointerEvents: 'none'
                  }}
                />

                <div>
                  <span className="label" style={{ display: 'block', marginBottom: 24, color: 'var(--gold)' }}>0{i+1}</span>
                  <h3 className="heading" style={{ fontSize: '1.5rem', color: 'var(--text)', marginBottom: 24 }}>{svc.title}</h3>
                </div>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {svc.items.map((item, j) => (
                    <div key={j} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <div style={{ width: 4, height: 4, background: 'var(--text-muted)', borderRadius: '50%' }} />
                      <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
            
            {/* Full width custom banner */}
            <motion.div
              variants={fadeUp}
              className="col-span-1 md:col-span-2 lg:col-span-4 card"
              style={{
                padding: '32px 40px',
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                borderLeft: '2px solid var(--gold)',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 24
              }}
              onMouseEnter={(e) => e.currentTarget.style.borderColor = 'rgba(201,168,76,0.3)'}
              onMouseLeave={(e) => e.currentTarget.style.borderColor = 'var(--border)'}
            >
              <div>
                <h4 className="heading" style={{ color: 'var(--text)', fontSize: '1.2rem', marginBottom: 8 }}>Need something specific?</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>We take up custom technology projects tailored precisely to your requirements.</p>
              </div>
              <button 
                className="btn-outline" 
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                style={{ padding: '10px 24px', fontSize: '0.75rem', borderColor: 'var(--gold)', color: 'var(--gold)' }}
              >
                Discuss your project →
              </button>
            </motion.div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}
