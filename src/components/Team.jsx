import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show:   { opacity: 1, y:  0, transition: { duration: 0.55, ease: [0.22,1,0.36,1] } },
};

const stagger = {
  hidden: {},
  show:   { transition: { staggerChildren: 0.08 } },
};

const team = [
  {
    index: '01',
    name: 'Pelli Sree Madhav',
    role: 'CEO & CTO',
    stack: 'YOLOv9 · PyTorch · FastAPI · Docker · GCP · ESP32',
    highlights: ['Chief Executive Officer & Founder', 'Lead Architect of Ekthaa Product Suite', '2nd Place Microsoft Hackcelerate (500+ teams)', '1st Place BVRIT Vyoma (230+ teams)'],
    linkedin: 'https://www.linkedin.com/in/sree-madhav-pelli-b2a015329/',
    github:   'https://github.com/MadhavDGS',
    email:    'sreemadhavpelli@gmail.com',
    image: '/madhav.jpeg',
  },
  {
    index: '02',
    name: 'Nandikonda Shivani Reddy',
    role: 'CPO & CIO',
    stack: 'LLMs · RAG · Gemini API · spaCy · Flask · FastAPI',
    highlights: ['Patent: AI Sign Language (No. 202541069008)', 'Best Paper Award ETICT 2K25', 'AI Developer Intern @ RealPage', 'GDG Core Team Member'],
    linkedin: 'https://www.linkedin.com/in/nandikonda-shivani-reddy/',
    github:   'https://github.com/Nandikonda-Shivani-Reddy',
    email:    'shivanireddynandikonda@gmail.com',
    image: '/shivani.jpeg',
  },
  {
    index: '03',
    name: 'Poonam Mahunta',
    role: 'CMO & CSO',
    stack: 'YOLO · Flask · Google Cloud · MediaPipe · OpenCV · Python',
    highlights: ['1st Place Vyoma National Hackathon', '2nd Place Hackcelerate @ Microsoft IDC', 'Patent: Sign Language (No. 202541069008)', '1st Place CBIT SUDHEE'],
    linkedin: 'https://www.linkedin.com/in/poonam-mahunta-539735373/',
    github:   'https://github.com/mahuntapoonam',
    email:    'poonammahunta.reply@gmail.com',
    image: '/poonam.jpg',
  },
  {
    index: '04',
    name: 'Puli Shravya',
    role: 'COO & CFO',
    stack: 'React.js · Next.js · UI/UX · Flask · Python · spaCy',
    highlights: ['1st Place CBIT SUDHEE Hackathon', '2nd Place MJCET Hackathon', 'AI Nutritionist System', 'Sign Language Translator'],
    linkedin: 'https://www.linkedin.com/in/shravya-puli/',
    github:   null,
    email:    'shravyapuli4@gmail.com',
    image: '/shravya.jpeg',
  },
  {
    index: '05',
    name: 'Dr. M Gokilavani',
    role: 'Chief Strategy Officer',
    stack: 'Business Strategy · AI Research · Operations',
    highlights: ['Designated Founding Partner', 'Business Strategy Lead', 'AI Research', 'Operations'],
    linkedin: null,
    github:   null,
    email:    null,
    image:    null,
  },
];

export default function Team() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="team" className="section force-dark" style={{ background: 'var(--bg)', borderTop: '1px solid var(--border)' }} ref={ref}>
      <div className="site-container">
        <motion.div variants={stagger} initial="hidden" animate={inView ? 'show' : 'hidden'}>

          {/* Header */}
          <motion.div variants={fadeUp} style={{ marginBottom: 64 }}>
            <span className="label" style={{ display: 'block', marginBottom: 16 }}>The founders</span>
            <h2 className="display" style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', color: 'var(--text)', marginBottom: 20 }}>
              Five designated<br />
              <span className="gold-gradient">partners.</span>
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.7, maxWidth: 480 }}>
            A multidisciplinary team of AI engineers, product builders, and strategists. Registered LLP — LLPIN ACY-7324.
          </p>
          </motion.div>

          <motion.div variants={fadeUp} className="rule" style={{ marginBottom: 0 }} />

          {/* Team rows */}
          <motion.div variants={stagger}>
            {team.map((m) => (
              <motion.div
                key={m.index}
                variants={fadeUp}
                className="team-row"
                style={{
                  borderBottom: '1px solid var(--border)',
                  transition: 'background 0.2s, padding-left 0.2s',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--surface)'; e.currentTarget.style.paddingLeft = '12px'; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.paddingLeft = '0'; }}
              >
                {/* Index */}
                <span className="label" style={{ color: 'var(--text-secondary)', paddingTop: 6 }}>{m.index}</span>

                {/* Avatar */}
                <div style={{ flexShrink: 0, width: 52, height: 52, borderRadius: 2, border: '1px solid var(--border)', overflow: 'hidden', background: 'var(--surface)' }}>
                  {m.image ? (
                    <img
                      src={m.image}
                      alt={m.name}
                      style={{
                        width: '100%', height: '100%',
                        objectFit: 'cover',
                        filter: 'grayscale(100%)',
                        transition: 'filter 0.3s ease, transform 0.4s ease',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.filter = 'grayscale(0%)';
                        e.currentTarget.style.transform = 'scale(1.15)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.filter = 'grayscale(100%)';
                        e.currentTarget.style.transform = 'scale(1)';
                      }}
                      onError={(e) => {
                        e.target.style.display = 'none';
                        const el = document.createElement('div');
                        el.innerText = m.name[0];
                        el.style.cssText = 'width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-family:Syne;font-size:1.2rem;color:var(--gold);';
                        e.target.parentNode.appendChild(el);
                      }}
                    />
                  ) : (
                    <div style={{
                      width: '100%', height: '100%',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontFamily: 'Syne',
                      fontSize: '1.2rem',
                      color: 'var(--gold)',
                    }}>
                      {m.name[0]}
                    </div>
                  )}
                </div>

                {/* Name + role + stack */}
                <div>
                  <h3 className="heading" style={{ fontSize: '1.1rem', color: 'var(--text)', marginBottom: 4 }}>{m.name}</h3>
                  <p className="label" style={{ color: 'var(--gold)', marginBottom: 12 }}>{m.role}</p>
                  <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.65rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>{m.stack}</p>
                </div>

                {/* Highlights + links */}
                <div>
                  <ul style={{ listStyle: 'none', margin: 0, padding: 0, marginBottom: 16 }}>
                    {m.highlights.map((h, i) => (
                      <li
                        key={i}
                        style={{
                          color: 'var(--text-muted)',
                          fontSize: '0.78rem',
                          paddingLeft: 12,
                          borderLeft: '1px solid var(--border)',
                          marginBottom: 6,
                          lineHeight: 1.5,
                        }}
                      >
                        {h}
                      </li>
                    ))}
                  </ul>
                  <div style={{ display: 'flex', gap: 12 }}>
                    {m.linkedin && (
                      <a href={m.linkedin} target="_blank" rel="noopener noreferrer" className="label"
                        style={{ color: 'var(--text-secondary)', textDecoration: 'none', transition: 'color 0.2s' }}
                        onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--gold)')}
                        onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-secondary)')}
                      >
                        LinkedIn ↗
                      </a>
                    )}
                    {m.github && (
                      <a href={m.github} target="_blank" rel="noopener noreferrer" className="label"
                        style={{ color: 'var(--text-secondary)', textDecoration: 'none', transition: 'color 0.2s' }}
                        onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--text)')}
                        onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-secondary)')}
                      >
                        GitHub ↗
                      </a>
                    )}
                    {m.email && (
                      <a href={`mailto:${m.email}`} className="label"
                        style={{ color: 'var(--text-secondary)', textDecoration: 'none', transition: 'color 0.2s' }}
                        onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--gold)')}
                        onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-secondary)')}
                      >
                        Email ↗
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

        </motion.div>
      </div>

      <style>{`
        .team-row {
          display: grid;
          grid-template-columns: 48px auto 1fr 1fr;
          gap: 0 40px;
          align-items: start;
          padding: 36px 0;
        }
        @media (max-width: 900px) {
          .team-row {
            grid-template-columns: 48px 1fr;
            gap: 24px 24px;
            padding: 32px 0;
          }
          .team-row > div:nth-child(3),
          .team-row > div:nth-child(4) {
            grid-column: 2 / 3;
          }
        }
        @media (max-width: 600px) {
          .team-row {
            display: flex;
            flex-direction: column;
            gap: 20px;
            padding: 40px 0;
          }
          .team-row > span {
            display: none; /* Hide index number on very small screens to save space */
          }
        }
      `}</style>
    </section>
  );
}
