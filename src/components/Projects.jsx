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

const projects = [
  {
    index: '01',
    type: 'Client Delivery',
    name: 'Ekthaa Product Suite',
    tagline: 'Business & AI Discovery Platform',
    desc: 'End-to-end delivery of a local business discovery suite. Includes a React Native mobile app for business management, a full-stack React/Flask web portal, and a custom RAG-powered AI chatbot. Live on iOS and Android.',
    stack: ['React Native', 'React.js', 'Flask', 'RAG', 'GCP'],
    award: 'Live on App Store & Play Store',
    patent: null,
  },
  {
    index: '02',
    type: 'Internal Product',
    name: 'Synapse AR',
    tagline: 'Smart AI Glasses for Elderly Care',
    desc: 'Real-time object & medicine recognition on wearable hardware. Fall detection with automatic Telegram alerts. Custom 3D-printed frame with Raspberry Pi and ESP32-CAM.',
    stack: ['YOLOv11', 'Raspberry Pi', 'ESP32', 'Flask', 'OpenCV'],
    award: '2nd Place · Microsoft IDC Hackcelerate (500+ teams)',
    patent: null,
  },
  {
    index: '03',
    type: 'Internal Product',
    name: 'Sarathi',
    tagline: 'AI Educational Platform',
    desc: 'Accessibility-first learning platform with eye-tracking navigation for motor-impaired users, Gemini API quiz generation, Redis caching (40% query reduction), and deployed on GCP.',
    stack: ['Flask', 'MediaPipe', 'Redis', 'GCP', 'Docker', 'Gemini API'],
    award: '1st Place · Vyoma National Hackathon (230+ teams)',
    patent: null,
  },
  {
    index: '04',
    type: 'Internal Product',
    name: 'Sign Language System',
    tagline: 'Bidirectional Edge Wearable',
    desc: "India's first offline two-way sign language wearable for 70M+ deaf/mute individuals. Raspberry Pi 4, IR sensors, 9-axis IMU, Vosk speech recognition, spaCy NLP. Patent filed.",
    stack: ['Vosk', 'spaCy', 'ONNX', 'Raspberry Pi', 'Flask'],
    award: '1st Place · CBIT SUDHEE · AICTE APF Finalist',
    patent: 'Patent No. 202541069008',
  },
  {
    index: '05',
    type: 'Internal Product',
    name: 'Aarohan',
    tagline: 'AI Mental Wellness Platform',
    desc: 'Full-stack mental health platform powered by Google Gemini LLM. NLP-based crisis pattern detection, multilingual support, content filtering, and real-time WebSocket therapy chat.',
    stack: ['Gemini API', 'Flask', 'NLP', 'WebSocket', 'Python'],
    award: 'Live & deployed',
    patent: null,
  },
];

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="projects" className="section" style={{ borderTop: '1px solid var(--border)' }} ref={ref}>
      <div className="site-container">
        <motion.div variants={stagger} initial="hidden" animate={inView ? 'show' : 'hidden'}>

          {/* Header */}
          <motion.div variants={fadeUp} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 24, marginBottom: 64 }}>
            <div>
              <span className="label" style={{ display: 'block', marginBottom: 16 }}>Selected Work</span>
              <h2 className="display" style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', color: 'var(--text)' }}>
                Shipped.<br />
                <span className="gold-gradient">Not conceptual.</span>
              </h2>
            </div>
            <p style={{ maxWidth: 360, color: 'var(--text-muted)', lineHeight: 1.7, fontSize: '0.875rem', paddingBottom: 8 }}>
              A mix of enterprise client deliveries and our own internal IP — addressing real gaps in business operations, healthcare, and accessibility.
            </p>
          </motion.div>

          <motion.div variants={fadeUp} className="rule" style={{ marginBottom: 0 }} />

          {/* Projects list */}
          <motion.div variants={stagger}>
            {projects.map((p, i) => (
              <motion.div
                key={p.index}
                variants={fadeUp}
                style={{
                  borderBottom: '1px solid var(--border)',
                  transition: 'background 0.2s',
                  cursor: 'default',
                }}
                className="project-row"
              >
                {/* Index & Type */}
                <div className="project-index-col">
                  <div className="label" style={{ color: 'var(--text-secondary)', marginBottom: 8 }}>{p.index}</div>
                  <div className="project-type-tag" style={{ 
                    fontFamily: 'JetBrains Mono, monospace', 
                    fontSize: '0.55rem', 
                    letterSpacing: '0.1em', 
                    textTransform: 'uppercase', 
                    color: p.type === 'Client Delivery' ? 'var(--gold)' : 'var(--text-muted)',
                  }}>
                    {p.type}
                  </div>
                </div>

                {/* Left col */}
                <div>
                  <h3
                    className="heading"
                    style={{ fontSize: 'clamp(1.3rem, 2.5vw, 1.9rem)', color: 'var(--text)', marginBottom: 6 }}
                  >
                    {p.name}
                  </h3>
                  <p style={{ color: 'var(--gold)', fontFamily: 'JetBrains Mono, monospace', fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 16 }}>
                    {p.tagline}
                  </p>
                  <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, fontSize: '0.875rem', marginBottom: 20 }}>{p.desc}</p>
                  {p.patent && (
                    <div style={{ marginBottom: 16 }}>
                      <span className="tag" style={{ background: 'rgba(201,168,76,0.12)', borderColor: 'rgba(201,168,76,0.35)', color: 'var(--gold)', display: 'inline-flex', alignItems: 'center' }}>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: 6 }}>
                          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                          <polyline points="14 2 14 8 20 8"></polyline>
                          <line x1="16" y1="13" x2="8" y2="13"></line>
                          <line x1="16" y1="17" x2="8" y2="17"></line>
                          <polyline points="10 9 9 9 8 9"></polyline>
                        </svg>
                        {p.patent}
                      </span>
                    </div>
                  )}
                </div>

                {/* Right col */}
                <div>
                  <div style={{ marginBottom: 20 }}>
                    <div className="label" style={{ marginBottom: 10, color: 'var(--text-muted)' }}>Tech stack</div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                      {p.stack.map((t) => (
                        <span key={t} className="tag">{t}</span>
                      ))}
                    </div>
                  </div>
                  <div
                    style={{
                      padding: '12px 16px',
                      background: 'rgba(201,168,76,0.05)',
                      borderLeft: '2px solid var(--gold)',
                      display: 'flex',
                      alignItems: 'center',
                    }}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: 10 }}>
                      <circle cx="12" cy="8" r="6"></circle>
                      <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"></path>
                    </svg>
                    <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.7rem', color: 'var(--gold)', letterSpacing: '0.05em' }}>
                      {p.award}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

        </motion.div>
      </div>
      
      <style>{`
        .project-row {
          display: grid;
          grid-template-columns: 64px 1fr 1fr;
          gap: 0 48px;
          align-items: start;
          padding: 40px 0;
          transition: background 0.3s, padding-left 0.3s;
        }
        .project-row:hover {
          --gold: #c9a84c;
          --gold-light: #e8c96e;
          --gold-dark: #a8862a;
          --bg: #000000;
          --surface: #0a0a0a;
          --surface2: #111111;
          --surface3: #1a1a1a;
          --border: #222222;
          --border-gold: rgba(201, 168, 76, 0.25);
          --text: #ffffff;
          --text-muted: #6b6b6b;
          --text-secondary: #999999;
          
          background: var(--surface);
          padding-left: 16px;
        }
        .project-index-col { padding-top: 4px; }
        .project-type-tag {
          writing-mode: vertical-rl;
          transform: rotate(180deg);
        }
        
        @media (max-width: 900px) {
          .project-row {
            grid-template-columns: 48px 1fr;
            gap: 24px 32px;
          }
          .project-row > div:nth-child(3) {
            grid-column: 2 / 3;
          }
        }
        @media (max-width: 600px) {
          .project-row {
            display: flex;
            flex-direction: column;
            gap: 20px;
            padding: 40px 0;
          }
          .project-index-col {
            display: flex;
            align-items: center;
            gap: 12px;
            padding-top: 0;
          }
          .project-index-col > .label {
            margin-bottom: 0 !important;
            font-size: 1.1rem;
          }
          .project-type-tag {
            writing-mode: horizontal-tb !important;
            transform: none !important;
            margin-top: 0 !important;
            padding: 4px 8px;
            background: var(--surface);
            border-radius: 2px;
          }
        }
      `}</style>
    </section>
  );
}
