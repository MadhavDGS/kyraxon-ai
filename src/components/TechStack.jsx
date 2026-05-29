import { motion } from 'framer-motion';

// Real logos from Devicon CDN
const techIcons = [
  { name: 'React',      src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg' },
  { name: 'Next.js',    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg' },
  { name: 'TypeScript', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg' },
  { name: 'Tailwind',   src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg' },
  { name: 'Python',     src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg' },
  { name: 'FastAPI',    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg' },
  { name: 'Flask',      src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flask/flask-original.svg' },
  { name: 'Node.js',    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg' },
  { name: 'PyTorch',    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pytorch/pytorch-original.svg' },
  { name: 'OpenCV',     src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/opencv/opencv-original.svg' },
  { name: 'GCP',        src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/googlecloud/googlecloud-original.svg' },
  { name: 'AWS',        src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg' },
  { name: 'Docker',     src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg' },
  { name: 'Redis',      src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redis/redis-original.svg' },
  { name: 'GitHub',     src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg' }
];

export default function TechStack() {
  return (
    <section 
      style={{ 
        background: 'var(--surface)', 
        borderTop: '1px solid var(--border)',
        borderBottom: '1px solid var(--border)',
        padding: '48px 0',
      }}
    >
      <div className="site-container" style={{ marginBottom: 32, textAlign: 'center' }}>
        <span className="label" style={{ color: 'var(--text-muted)' }}>Technologies we build with</span>
      </div>

      <div className="marquee-container">
        {/* Render twice for seamless infinite scroll */}
        <div className="marquee-content" style={{ gap: '64px', paddingRight: '64px' }}>
          {techIcons.map((tech, i) => (
            <div 
              key={`tech-1-${i}`}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                width: 48,
                height: 48,
                transition: 'transform 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.1)';
                e.currentTarget.querySelector('img').style.filter = 'grayscale(0%) opacity(100%)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.querySelector('img').style.filter = 'grayscale(100%) opacity(40%)';
              }}
              title={tech.name}
            >
              <img 
                src={tech.src} 
                alt={tech.name} 
                style={{ 
                  width: '100%', height: '100%', objectFit: 'contain',
                  filter: 'grayscale(100%) opacity(40%)',
                  transition: 'filter 0.3s ease',
                }} 
              />
            </div>
          ))}
        </div>
        <div className="marquee-content" style={{ gap: '64px', paddingRight: '64px' }} aria-hidden="true">
          {techIcons.map((tech, i) => (
            <div 
              key={`tech-2-${i}`}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                width: 48,
                height: 48,
                transition: 'transform 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.1)';
                e.currentTarget.querySelector('img').style.filter = 'grayscale(0%) opacity(100%)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.querySelector('img').style.filter = 'grayscale(100%) opacity(40%)';
              }}
              title={tech.name}
            >
              <img 
                src={tech.src} 
                alt={tech.name} 
                style={{ 
                  width: '100%', height: '100%', objectFit: 'contain',
                  filter: 'grayscale(100%) opacity(40%)',
                  transition: 'filter 0.3s ease',
                }} 
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
