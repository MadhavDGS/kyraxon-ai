import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Projects from './components/Projects';
import Team from './components/Team';
import Process from './components/Process';
import TechStack from './components/TechStack';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AnimatedCursor from './components/AnimatedCursor';

function App() {
  useEffect(() => {
    document.body.classList.add('light-theme');
  }, []);

  return (
    <div style={{ minHeight: '100vh', transition: 'background-color 0.6s, color 0.6s' }}>
      <AnimatedCursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <TechStack />
        <Projects />
        <Team />
        <Process />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
