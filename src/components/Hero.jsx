import { motion, animate, useInView } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { useEffect, useRef, useState } from 'react';
import Dither from './Dither';

function AnimatedCounter({ from = 0, to, suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [val, setVal] = useState(from);
  
  useEffect(() => {
    if (inView) {
      const controls = animate(from, to, {
        duration: 2,
        ease: "easeOut",
        onUpdate: (v) => setVal(Math.floor(v))
      });
      return () => controls.stop();
    }
  }, [inView, from, to]);
  
  return <span ref={ref}>{val}{suffix}</span>;
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  show:   { opacity: 1, y:  0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  return (
    <section
      style={{
        minHeight: '100svh',
        background: 'var(--bg)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        paddingTop: 100,
        paddingBottom: 72,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background Dither Effect */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0, opacity: 0.12, pointerEvents: 'auto' }}>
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

      {/* Gold ambient glow — top left */}
      <div style={{
        position: 'absolute', top: 0, left: 0,
        width: '55%', height: '55%',
        background: 'radial-gradient(ellipse at top left, rgba(201,168,76,0.08) 0%, transparent 68%)',
        pointerEvents: 'none',
        zIndex: 1,
      }} />

      {/* Gold top accent line */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 2,
        background: 'linear-gradient(90deg, #c9a84c 0%, rgba(201,168,76,0.3) 40%, transparent 70%)',
        zIndex: 1,
      }} />

      <div className="site-container" style={{ width: '100%', zIndex: 1, position: 'relative', pointerEvents: 'none' }}>
        <motion.div variants={container} initial="hidden" animate="show" style={{ pointerEvents: 'auto' }}>



          {/* Main headline */}
          <motion.h1
            variants={item}
            className="display"
            style={{
              fontSize: 'clamp(2.6rem, 5.8vw, 6rem)',
              lineHeight: 1.0,
              letterSpacing: '-0.03em',
              marginBottom: 32,
              color: 'var(--text)',
              maxWidth: '100%',
            }}
          >
            THE AI COMPANY
            <br />
            <span className="gold-gradient">BUILT FOR WHAT&apos;S NEXT.</span>
          </motion.h1>

          {/* Formal description */}
          <motion.p
            variants={item}
            style={{
              fontSize: 'clamp(0.95rem, 1.6vw, 1.15rem)',
              color: 'var(--text-secondary)',
              lineHeight: 1.8,
              maxWidth: 560,
              marginBottom: 20,
              fontFamily: 'Plus Jakarta Sans, sans-serif',
              fontWeight: 400,
            }}
          >
            Kyraxon AI LLP designs and deploys scalable technology systems — from AI models 
            and computer vision pipelines to full-stack web and mobile applications. 
            We combine deep technical expertise with execution discipline to build 
            custom software for enterprises and startups.
          </motion.p>

          {/* Typewriter — formal */}
          <motion.div
            variants={item}
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 'clamp(0.75rem, 1.1vw, 0.85rem)',
              color: 'var(--text-muted)',
              marginBottom: 52,
              minHeight: '1.5em',
              letterSpacing: '0.04em',
            }}
          >
            <TypeAnimation
              sequence={[
                'Specialising in Web, Mobile & Edge AI',
                2500,
                'Custom Software & LLM Integration',
                2500,
                '10+ National Wins · 2 Patents · Live Products',
                2500,
              ]}
              wrapper="span"
              speed={65}
              repeat={Infinity}
            />
          </motion.div>

          {/* CTA row */}
          <motion.div
            variants={item}
            style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginBottom: 72 }}
          >
            <button
              className="btn-primary"
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            >
              View Our Work →
            </button>
            <button
              className="btn-outline"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Get in Touch
            </button>
          </motion.div>

          {/* Stats row */}
          <motion.div
            variants={item}
            className="hero-stats"
            style={{
              borderTop: '1px solid var(--border)',
              paddingTop: 36,
              display: 'grid',
              gridTemplateColumns: 'repeat(4, auto)',
              gap: 0,
              justifyContent: 'start',
            }}
          >
            {[
              { to: 3,  suf: '',  l: 'Client Deliveries' },
              { to: 15, suf: '+', l: 'Combined Projects' },
              { to: 10, suf: '+', l: 'National Wins'     },
              { to: 2,  suf: '',  l: 'Patents Filed'     },
            ].map((s, i) => (
              <div
                key={i}
                style={{
                  paddingRight: 48,
                  paddingLeft: i === 0 ? 0 : 48,
                  borderLeft: i === 0 ? 'none' : '1px solid var(--border)',
                }}
              >
                <div style={{
                  fontFamily: 'Syne, sans-serif',
                  fontWeight: 800,
                  fontSize: 'clamp(1.8rem, 2.8vw, 2.8rem)',
                  letterSpacing: '-0.025em',
                  lineHeight: 1,
                  color: 'var(--gold)',
                  marginBottom: 6,
                }}>
                  <AnimatedCounter from={0} to={s.to} suffix={s.suf} />
                </div>
                <div style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: '0.6rem',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: 'var(--text-muted)',
                }}>
                  {s.l}
                </div>
              </div>
            ))}
          </motion.div>

        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        style={{
          position: 'absolute',
          bottom: 24,
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 8,
          pointerEvents: 'none'
        }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          style={{ width: 1, height: 24, background: 'linear-gradient(to bottom, var(--gold), transparent)' }}
        />
      </motion.div>

      {/* Bottom border */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 1, background: 'var(--border)' }} />

      {/* Responsive */}
      <style>{`
        @media (max-width: 640px) {
          .hero-stats {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 24px 0 !important;
          }
        }
        @media (max-width: 480px) {
          .hero-stats > div {
            padding-right: 24px !important;
            padding-left: 24px !important;
          }
        }
      `}</style>
    </section>
  );
}
