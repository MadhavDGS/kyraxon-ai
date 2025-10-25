import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FaLightbulb, FaRocket, FaUsers } from 'react-icons/fa';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const values = [
    {
      icon: FaLightbulb,
      title: "Innovation",
      description: "Pushing boundaries with cutting-edge AI and AR technologies"
    },
    {
      icon: FaRocket,
      title: "Impact",
      description: "Creating meaningful solutions for healthcare and education"
    },
    {
      icon: FaUsers,
      title: "Collaboration",
      description: "Building together as a passionate student-driven team"
    }
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 50 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <section id="about" className="section-padding bg-dark-900/50" ref={ref}>
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold gradient-text mb-6">
            About Lutecia Labs
          </h2>
          <div className="h-1 w-24 mx-auto bg-gradient-to-r from-transparent via-primary-500 to-transparent rounded-full mb-8" />
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            We are a dynamic student startup of four passionate <span className="text-primary-500 font-semibold">3rd-year CSE-AIML students</span> from 
            Guru Nanak Institutions Technical Campus, driven by innovation and a vision to transform healthcare and education through technology.
          </p>
        </motion.div>

        {/* Mission Statement */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass rounded-3xl p-8 md:p-12 mb-16 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/5 rounded-full blur-3xl" />
          <div className="relative z-10">
            <h3 className="text-2xl md:text-3xl font-display font-bold text-white mb-6">
              Our Mission
            </h3>
            <p className="text-lg text-gray-300 leading-relaxed mb-4">
              At Lutecia Labs, we're on a mission to bridge the gap between cutting-edge technology and real-world challenges. 
              Our focus lies in developing AI-powered solutions that enhance the quality of life for elderly individuals and 
              revolutionize the educational experience for students.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              Through our flagship products—<span className="text-primary-500 font-semibold">Synapse AR</span> (smart glasses for elderly care) 
              and <span className="text-primary-500 font-semibold">Sarathi</span> (AI educational assistant)—we're committed to making 
              technology accessible, intuitive, and impactful.
            </p>
          </div>
        </motion.div>

        {/* Core Values */}
        <motion.div
          variants={container}
          initial="hidden"
          animate={isInView ? "show" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {values.map((value, index) => (
            <motion.div
              key={index}
              variants={item}
              className="glass glass-hover rounded-2xl p-8 text-center group"
            >
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary-500/10 mb-6 group-hover:bg-primary-500/20 transition-colors duration-300">
                <value.icon className="text-4xl text-primary-500" />
              </div>
              <h4 className="text-2xl font-display font-bold text-white mb-4">
                {value.title}
              </h4>
              <p className="text-gray-400">
                {value.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16"
        >
          {[
            { number: "2", label: "Core Projects" },
            { number: "4", label: "Team Members" },
            { number: "5+", label: "Hackathon Wins" },
            { number: "2025", label: "Founded" }
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl md:text-5xl font-display font-bold gradient-text mb-2">
                {stat.number}
              </div>
              <div className="text-gray-400 text-sm md:text-base">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default About;
