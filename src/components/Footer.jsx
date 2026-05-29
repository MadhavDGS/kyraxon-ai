export default function Footer() {
  const year = new Date().getFullYear();

  const scroll = (href) => {
    if (href === '#') window.scrollTo({ top: 0, behavior: 'smooth' });
    else document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer style={{ background: '#000', borderTop: '1px solid #1a1a1a' }}>

      {/* Main footer */}
      <div className="site-container" style={{ paddingTop: 64, paddingBottom: 48 }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr',
            gap: 48,
          }}
          className="footer-grid"
        >
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
              <img
                src="/IMG_1641.JPG"
                alt="Kyraxon AI"
                style={{ width: 28, height: 28, objectFit: 'contain', borderRadius: 3 }}
              />
              <span
                className="heading"
                style={{ fontSize: '1rem', letterSpacing: '0.06em', color: '#fff' }}
              >
                KYRAXON AI
              </span>
            </div>
            <p style={{ color: '#444', fontSize: '0.8rem', lineHeight: 1.7, maxWidth: 260 }}>
              Scalable AI models, custom software, and full-stack enterprise applications.
              LLPIN: ACY-7324.
            </p>
            <p style={{ color: '#333', fontSize: '0.7rem', fontFamily: 'JetBrains Mono, monospace', marginTop: 16, letterSpacing: '0.05em' }}>
              Hyderabad, Telangana 508207
            </p>
          </div>

          {/* Links */}
          <div>
            <p className="label" style={{ marginBottom: 24, color: '#333' }}>Navigation</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                ['Home',     '#'],
                ['About',    '#about'],
                ['Services', '#services'],
                ['Projects', '#projects'],
                ['Team',     '#team'],
                ['Contact',  '#contact'],
              ].map(([label, href]) => (
                <button
                  key={label}
                  onClick={() => scroll(href)}
                  style={{
                    background: 'none',
                    border: 'none',
                    padding: 0,
                    color: '#444',
                    fontSize: '0.85rem',
                    textAlign: 'left',
                    cursor: 'pointer',
                    transition: 'color 0.2s',
                    fontFamily: 'Plus Jakarta Sans, sans-serif',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--gold)')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = '#444')}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <p className="label" style={{ marginBottom: 24, color: '#333' }}>Get in touch</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <a
                href="mailto:lutecialabs@gmail.com"
                style={{ color: '#444', fontSize: '0.8rem', textDecoration: 'none', fontFamily: 'JetBrains Mono, monospace', transition: 'color 0.2s' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--gold)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#444')}
              >
                lutecialabs@gmail.com
              </a>
              <a
                href="tel:+919391228193"
                style={{ color: '#444', fontSize: '0.8rem', textDecoration: 'none', fontFamily: 'JetBrains Mono, monospace', transition: 'color 0.2s' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--gold)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#444')}
              >
                +91 93912 28193
              </a>
            </div>

            <div style={{ marginTop: 32 }}>
              <p className="label" style={{ marginBottom: 16, color: '#333' }}>Team LinkedIn</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {[
                  ['Sree Madhav', 'https://www.linkedin.com/in/sree-madhav-pelli-b2a015329/'],
                  ['Poonam Mahunta', 'https://www.linkedin.com/in/poonam-mahunta-539735373/'],
                  ['Shivani Reddy', 'https://www.linkedin.com/in/nandikonda-shivani-reddy/'],
                  ['Shravya Puli', 'https://www.linkedin.com/in/shravya-puli/'],
                ].map(([name, url]) => (
                  <a
                    key={name}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: '#333', fontSize: '0.75rem', textDecoration: 'none', transition: 'color 0.2s' }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = '#fff')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = '#333')}
                  >
                    {name} ↗
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: '1px solid #111' }}>
        <div
          className="site-container footer-bottom-bar"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingTop: 20,
            paddingBottom: 20,
            flexWrap: 'wrap',
            gap: 12,
          }}
        >
          <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.65rem', color: '#333', letterSpacing: '0.08em' }}>
            © {year} KYRAXON AI LLP · LLPIN ACY-7324 · ALL RIGHTS RESERVED
          </span>
          <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.65rem', color: '#222', letterSpacing: '0.08em' }}>
            BUILT IN HYDERABAD, INDIA
          </span>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .footer-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
          .footer-bottom-bar {
            padding-bottom: 80px !important; /* Extra padding so the fixed mobile menu doesn't block footer text */
            flex-direction: column;
            align-items: flex-start !important;
            gap: 16px !important;
          }
        }
      `}</style>
    </footer>
  );
}
