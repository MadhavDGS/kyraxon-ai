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

const steps = [
  {
    n: '01',
    title: 'Architecture & Scope',
    desc: 'System design, feasibility analysis, and strict technical scoping before writing any code.',
  },
  {
    n: '02',
    title: 'AI & Core Engineering',
    desc: 'Training custom models, integrating LLMs, and building robust backend infrastructure.',
  },
  {
    n: '03',
    title: 'Full-Stack Integration',
    desc: 'Developing lightning-fast web and mobile frontends to interface with the core systems.',
  },
  {
    n: '04',
    title: 'Deployment & Scale',
    desc: 'Cloud deployment on scalable architecture, with full monitoring and documentation.',
  },
];

export default function Process() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="process" className="section" style={{ borderTop: '1px solid var(--border)' }} ref={ref}>
      <div className="site-container">
        <motion.div variants={stagger} initial="hidden" animate={inView ? 'show' : 'hidden'}>
          
          {/* Header */}
          <motion.div variants={fadeUp} style={{ marginBottom: 72 }}>
            <span className="label" style={{ display: 'block', marginBottom: 16 }}>Our Process</span>
            <h2 className="display" style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', color: 'var(--text)', maxWidth: '18ch' }}>
              Execution.<br />
              <span className="gold-gradient">End-to-end.</span>
            </h2>
          </motion.div>

          {/* Process Grid */}
          <motion.div 
            variants={stagger}
            style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', 
              gap: 24 
            }}
          >
            {steps.map((s, i) => (
              <motion.div 
                key={s.n} 
                variants={fadeUp}
                style={{
                  padding: '32px 0',
                  borderTop: '2px solid',
                  borderColor: i === 0 ? 'var(--gold)' : 'var(--border)',
                  position: 'relative',
                }}
              >
                <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.75rem', color: i === 0 ? 'var(--gold)' : 'var(--text-muted)', marginBottom: 24, letterSpacing: '0.05em' }}>
                  STEP {s.n}
                </div>
                <h3 className="heading" style={{ fontSize: '1.25rem', color: 'var(--text)', marginBottom: 16 }}>
                  {s.title}
                </h3>
                <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, fontSize: '0.9rem' }}>
                  {s.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}
