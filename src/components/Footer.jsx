import { FaLinkedin, FaGithub, FaTwitter, FaHeart } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', href: '#' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Team', href: '#team' },
    { name: 'Contact', href: '#contact' }
  ];

  const socials = [
    { icon: FaLinkedin, link: '#', name: 'LinkedIn' },
    { icon: FaGithub, link: '#', name: 'GitHub' },
    { icon: FaTwitter, link: '#', name: 'Twitter' }
  ];

  const scrollToSection = (href) => {
    if (href === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative overflow-hidden bg-dark-900 border-t border-white/5">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl" />
      
      <div className="container-custom relative z-10">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 py-16 px-6">
          {/* Brand Column */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center">
                <span className="text-2xl font-display font-bold text-white">L</span>
              </div>
              <span className="text-2xl font-display font-bold gradient-text">
                LUTECIA LABS
              </span>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Innovating the future through AI-powered solutions for healthcare and education.
            </p>
            <div className="flex gap-4">
              {socials.map((social, index) => (
                <a
                  key={index}
                  href={social.link}
                  className="w-10 h-10 rounded-lg glass glass-hover flex items-center justify-center text-gray-400 hover:text-primary-500 transition-all duration-300 hover:scale-110"
                  title={social.name}
                >
                  <social.icon className="text-lg" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-display font-bold text-white mb-6">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-gray-400 hover:text-primary-500 transition-colors group flex items-center gap-2"
                  >
                    <span className="w-0 h-px bg-primary-500 group-hover:w-4 transition-all duration-300" />
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-display font-bold text-white mb-6">
              Get in Touch
            </h3>
            <div className="space-y-3 text-gray-400">
              <p className="flex items-start gap-2">
                <span className="text-primary-500 mt-1">📧</span>
                <span>contact@lutecialabs.com</span>
              </p>
              <p className="flex items-start gap-2">
                <span className="text-primary-500 mt-1">📍</span>
                <span>Hyderabad, India</span>
              </p>
              <p className="flex items-start gap-2">
                <span className="text-primary-500 mt-1">🕒</span>
                <span>Mon - Fri: 9:00 AM - 6:00 PM</span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 py-6 px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
            <p className="flex items-center gap-2">
              © {currentYear} Lutecia Labs. Made with
              <FaHeart className="text-primary-500 animate-pulse" />
              by CSE-AIML Students
            </p>
            <div className="flex gap-6">
              <button className="hover:text-primary-500 transition-colors">
                Privacy Policy
              </button>
              <button className="hover:text-primary-500 transition-colors">
                Terms of Service
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="border-t border-white/5 py-4 px-6 bg-dark-900/50">
        <div className="container-custom">
          <p className="text-xs text-gray-500 text-center italic">
            Team roles are flexible and evolve as we grow. We believe in collaborative leadership where everyone contributes across multiple areas.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
