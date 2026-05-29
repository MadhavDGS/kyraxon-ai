import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const links = [
  { label: 'About',    href: '#about'    },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Team',     href: '#team'     },
  { label: 'Contact',  href: '#contact'  },
];

const scroll = (href) => {
  if (href === '#') window.scrollTo({ top: 0, behavior: 'smooth' });
  else document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
};

export default function Navbar() {
  const [scrolled,      setScrolled]      = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);

      // Track active section
      const sections = ['about', 'services', 'projects', 'team', 'contact'];
      let current = '';
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
            current = section;
            break;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1,  y:   0 }}
        transition={{ duration: 0.5 }}
        style={{
          position:   'fixed',
          top:        0,
          left:       0,
          right:      0,
          zIndex:     100,
          background: scrolled ? 'var(--nav-bg)' : 'transparent',
          borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
          backdropFilter: scrolled ? 'blur(16px)' : 'none',
          transition: 'background 0.3s, border-color 0.3s, backdrop-filter 0.3s',
        }}
      >
        <div className="site-container">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}>

            {/* Logo */}
            <button
              onClick={() => scroll('#')}
              style={{ display: 'flex', alignItems: 'center', gap: 12, background: 'none', border: 'none', cursor: 'pointer' }}
            >
              <img
                src="/IMG_1641.JPG"
                alt="Kyraxon AI"
                style={{ width: 32, height: 32, objectFit: 'contain', borderRadius: 4 }}
              />
              <span className="heading" style={{ fontSize: '1.05rem', letterSpacing: '0.06em', color: 'var(--text)' }}>
                KYRAXON AI
              </span>
            </button>

            {/* Navigation links (Desktop & Mobile) */}
            <nav 
              style={{ display: 'flex', alignItems: 'center', gap: 24, overflowX: 'auto', whiteSpace: 'nowrap', paddingBottom: 0 }} 
              className="nav-links hide-scrollbar"
            >
              {links.map((l) => (
                <button
                  key={l.label}
                  onClick={() => { scroll(l.href); }}
                  className={l.label === 'Contact' ? 'md:hidden' : ''}
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: activeSection === l.href.substring(1) ? 'var(--gold)' : 'var(--text-secondary)',
                    fontFamily: 'Plus Jakarta Sans, sans-serif',
                    fontSize: '0.85rem',
                    fontWeight: 500,
                    letterSpacing: '0.02em',
                    transition: 'color 0.2s',
                    padding: '8px 0',
                  }}
                  onMouseEnter={(e) => { if (activeSection !== l.href.substring(1)) e.currentTarget.style.color = 'var(--text)'; }}
                  onMouseLeave={(e) => { if (activeSection !== l.href.substring(1)) e.currentTarget.style.color = 'var(--text-secondary)'; }}
                >
                  {l.label}
                </button>
              ))}
              <button
                className="btn-primary"
                onClick={() => scroll('#contact')}
                style={{ padding: '8px 16px', fontSize: '0.75rem', marginLeft: 8 }}
              >
                Contact
              </button>
            </nav>
          </div>
        </div>

        <style>{`
          .hide-scrollbar::-webkit-scrollbar {
            display: none;
          }
          .hide-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
          @media (max-width: 768px) {
            .nav-links {
              position: fixed;
              bottom: 0;
              left: 0;
              right: 0;
              background: var(--nav-bg);
              backdrop-filter: blur(12px);
              -webkit-backdrop-filter: blur(12px);
              border-top: 1px solid var(--border);
              width: 100%;
              padding: 16px 20px !important;
              justify-content: space-between;
              gap: 8px !important;
              z-index: 101;
              box-shadow: 0 -4px 20px rgba(0,0,0,0.5);
            }
            .nav-links > button {
              font-size: 0.75rem !important;
              padding: 4px !important;
            }
            .nav-links > .btn-primary {
              display: none !important;
            }
          }
        `}</style>
      </motion.header>
    </>
  );
}
