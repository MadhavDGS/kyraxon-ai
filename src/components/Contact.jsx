import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import Dither from './Dither';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show:   { opacity: 1, y:  0, transition: { duration: 0.55, ease: [0.22,1,0.36,1] } },
};

const stagger = {
  hidden: {},
  show:   { transition: { staggerChildren: 0.1 } },
};

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="contact" className="section force-dark" style={{ background: 'var(--surface)', borderTop: '1px solid var(--border)', position: 'relative', overflow: 'hidden' }} ref={ref}>
      {/* Background Dither Effect */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0, opacity: 0.1, pointerEvents: 'auto' }}>
        <Dither
          waveColor={[0.8, 0.66, 0.3]}
          disableAnimation={false}
          enableMouseInteraction={true}
          mouseRadius={0.4}
          colorNum={4}
          waveAmplitude={0.3}
          waveFrequency={2.5}
          waveSpeed={0.08}
        />
      </div>

      <div className="site-container" style={{ position: 'relative', zIndex: 1, pointerEvents: 'none' }}>
        <motion.div variants={stagger} initial="hidden" animate={inView ? 'show' : 'hidden'} style={{ pointerEvents: 'auto' }}>

          {/* Header */}
          <motion.div variants={fadeUp} style={{ marginBottom: 72 }}>
            <span className="label" style={{ display: 'block', marginBottom: 16 }}>Contact</span>
            <h2 className="display" style={{ fontSize: 'clamp(2.5rem, 6vw, 5.5rem)', color: 'var(--text)', maxWidth: '16ch', lineHeight: 0.95 }}>
              Let&apos;s build<br />
              <span className="gold-gradient">something real.</span>
            </h2>
          </motion.div>

          <motion.div variants={fadeUp} className="rule" style={{ marginBottom: 64 }} />

          {/* Two-column */}
          <motion.div
            variants={stagger}
            style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64 }}
            className="contact-grid"
          >
            {/* Left — info */}
            <motion.div variants={fadeUp}>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, fontSize: '1rem', marginBottom: 48 }}>
                We&apos;re open to enterprise contracts, custom software development, freelance AI projects, and partnerships.
                Reach us directly — no forms, no delays.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
                {[
                  { label: 'Email',    value: 'lutecialabs@gmail.com',   href: 'mailto:lutecialabs@gmail.com' },
                  { label: 'Phone',    value: '+91 93912 28193',          href: 'tel:+919391228193' },
                  { label: 'Location', value: 'Hyderabad, Telangana 508207', href: null },
                  { label: 'LLPIN',    value: 'ACY-7324',                 href: null },
                ].map((item) => (
                  <div
                    key={item.label}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '20px 0',
                      borderBottom: '1px solid var(--border)',
                    }}
                  >
                    <span className="label" style={{ color: 'var(--text-secondary)' }}>{item.label}</span>
                    {item.href ? (
                      <a
                        href={item.href}
                        style={{ color: 'var(--text-muted)', fontFamily: 'JetBrains Mono, monospace', fontSize: '0.8rem', textDecoration: 'none', transition: 'color 0.2s' }}
                        onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--gold)')}
                        onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
                      >
                        {item.value} ↗
                      </a>
                    ) : (
                      <span style={{ color: 'var(--text-muted)', fontFamily: 'JetBrains Mono, monospace', fontSize: '0.8rem' }}>{item.value}</span>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right — CTA block */}
            <motion.div variants={fadeUp}>
              <div
                style={{
                  background: 'var(--surface2)',
                  border: '1px solid var(--border)',
                  padding: '48px',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div
                    style={{
                      width: 56, height: 56,
                      background: '#fff',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      marginBottom: 32,
                      borderRadius: 4,
                      padding: 4,
                    }}
                  >
                    <img 
                      src="/IMG_1641.JPG" 
                      alt="Kyraxon AI Logo" 
                      style={{ width: '100%', height: '100%', objectFit: 'contain' }} 
                    />
                  </div>
                  <h3 className="heading" style={{ fontSize: '1.4rem', color: 'var(--text)', marginBottom: 16 }}>
                    Partner with Kyraxon AI
                  </h3>
                  <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, fontSize: '0.875rem', marginBottom: 32 }}>
                    Whether you&apos;re an enterprise, startup, investor, or academic institution —
                    we build technology systems that scale.
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 40 }}>
                    {['Web & Mobile', 'Custom Software', 'AI Consulting', 'MVP Build', 'Investment'].map((t) => (
                      <span key={t} className="tag">{t}</span>
                    ))}
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <a href="mailto:lutecialabs@gmail.com" className="btn-primary" style={{ textAlign: 'center', textDecoration: 'none' }}>
                    Send us an email →
                  </a>
                  <a href="tel:+919391228193" className="btn-outline" style={{ textAlign: 'center', textDecoration: 'none' }}>
                    Call us
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>

        </motion.div>
      </div>

      {/* Responsive style */}
      <style>{`
        @media (max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
        @media (max-width: 480px) {
          .contact-grid > div:nth-child(2) > div { padding: 32px 24px !important; }
        }
      `}</style>
    </section>
  );
}
