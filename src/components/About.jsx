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

const values = [
  { n: '01', title: 'The Name',      body: 'Kyra (Vision/Leadership) + Axon (Neural Connectivity). We engineer the central nervous systems of modern enterprises.' },
  { n: '02', title: 'Innovation',    body: 'We operate at the frontier — computer vision, edge AI, LLMs, and hardware-software co-design.' },
  { n: '03', title: 'Impact',        body: 'Every product we build addresses a real gap in healthcare, education, or accessibility.' },
  { n: '04', title: 'Execution',     body: '10+ national wins, 2 patents, and deployed products — not just pitch decks.' },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="about" className="section" style={{ background: '#000', borderTop: '1px solid #1a1a1a' }} ref={ref}>
      <div className="site-container">
        <motion.div variants={stagger} initial="hidden" animate={inView ? 'show' : 'hidden'}>

          {/* Label + Heading row */}
          <motion.div variants={fadeUp} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 32, marginBottom: 72 }}>
            <div>
              <span className="label" style={{ display: 'block', marginBottom: 20 }}>Who we are</span>
              <h2 className="display" style={{ fontSize: 'clamp(2.2rem, 5vw, 5rem)', color: '#fff', maxWidth: '18ch' }}>
                Built by builders.<br />
                <span className="gold-gradient">Registered. Real.</span>
              </h2>
            </div>
            <div style={{ maxWidth: 440, paddingTop: 16 }}>
              <p style={{ color: '#777', lineHeight: 1.75, fontSize: '1rem', marginBottom: 20 }}>
                Kyraxon AI LLP is an enterprise technology company based in Hyderabad, India. Operating under LLPIN ACY-7324.
              </p>
              <p style={{ color: '#555', lineHeight: 1.75, fontSize: '0.9rem' }}>
                We design and deploy scalable technology systems — from AI models and custom software to full-stack applications — backed by patents, national wins, and real deployed products.
              </p>
            </div>
          </motion.div>

          {/* Divider */}
          <motion.div variants={fadeUp} className="rule" style={{ marginBottom: 72 }} />

          {/* Mission */}
          <motion.div variants={fadeUp} style={{ marginBottom: 80 }}>
            <div
              className="card"
              style={{
                padding: '48px',
                borderLeft: '3px solid var(--gold)',
                borderRadius: 0,
                background: 'var(--surface)',
              }}
            >
              <span className="label" style={{ display: 'block', marginBottom: 20 }}>Mission</span>
              <p style={{ fontSize: 'clamp(1.1rem, 2vw, 1.5rem)', color: '#ccc', lineHeight: 1.65, fontFamily: 'Syne, sans-serif', fontWeight: 500, maxWidth: '60ch' }}>
                To architect and deploy robust technology solutions — transforming complex requirements into scalable web applications, intelligent systems, and enterprise-grade software.
              </p>
              <div style={{ marginTop: 24, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {['Web & Mobile', 'Custom Software', 'AI / ML', 'Computer Vision', 'Edge AI', 'IoT', 'MVP Development'].map((t) => (
                  <span key={t} className="tag">{t}</span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Values grid */}
          <motion.div
            variants={stagger}
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 1, background: '#1a1a1a' }}
          >
            {values.map((v) => (
              <motion.div
                key={v.n}
                variants={fadeUp}
                className="card"
                style={{ padding: '36px 32px', borderRadius: 0, border: 'none', background: '#000' }}
                onMouseEnter={(e) => (e.currentTarget.style.background = '#0a0a0a')}
                onMouseLeave={(e) => (e.currentTarget.style.background = '#000')}
              >
                <span className="label" style={{ display: 'block', marginBottom: 16, color: '#333' }}>{v.n}</span>
                <h3 className="heading" style={{ fontSize: '1.25rem', color: '#fff', marginBottom: 12 }}>{v.title}</h3>
                <p style={{ color: '#666', lineHeight: 1.7, fontSize: '0.875rem' }}>{v.body}</p>
              </motion.div>
            ))}
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}
