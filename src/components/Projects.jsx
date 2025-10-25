import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FaGlasses, FaBrain, FaHeart, FaGraduationCap, FaRobot, FaChartLine } from 'react-icons/fa';

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const projects = [
    {
      name: "Synapse AR",
      tagline: "Smart Glasses for Elderly Care",
      description: "Revolutionary augmented reality glasses designed to enhance the daily lives of elderly individuals through AI-powered assistance.",
      features: [
        "Real-time object recognition and medication reminders",
        "Emergency fall detection and automatic alerts",
        "Voice-activated assistance and navigation",
        "Health monitoring and vitals tracking",
        "Seamless caregiver connectivity"
      ],
      icon: FaGlasses,
      gradient: "from-blue-500 to-cyan-500",
      bgGradient: "from-blue-500/10 to-cyan-500/10"
    },
    {
      name: "Sarathi",
      tagline: "AI Educational Companion",
      description: "An intelligent educational assistant that personalizes the learning experience and provides 24/7 academic support to students.",
      features: [
        "Personalized learning paths and recommendations",
        "Real-time doubt resolution and tutoring",
        "Interactive study materials and quizzes",
        "Progress tracking and performance analytics",
        "Multi-subject expertise with adaptive learning"
      ],
      icon: FaBrain,
      gradient: "from-primary-500 to-yellow-500",
      bgGradient: "from-primary-500/10 to-yellow-500/10"
    }
  ];

  const impactAreas = [
    {
      icon: FaHeart,
      title: "Healthcare",
      description: "Empowering elderly independence and safety",
      project: "Synapse AR"
    },
    {
      icon: FaGraduationCap,
      title: "Education",
      description: "Democratizing quality education for all",
      project: "Sarathi"
    },
    {
      icon: FaRobot,
      title: "AI Innovation",
      description: "Leveraging cutting-edge machine learning",
      project: "Both"
    },
    {
      icon: FaChartLine,
      title: "Social Impact",
      description: "Creating meaningful change in communities",
      project: "Both"
    }
  ];

  return (
    <section id="projects" className="section-padding relative overflow-hidden" ref={ref}>
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-800 to-dark-900" />
      <div className="absolute top-0 left-1/4 w-64 sm:w-96 h-64 sm:h-96 bg-primary-500/5 rounded-full blur-3xl" />
      
      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold gradient-text mb-4 sm:mb-6">
            Our Projects
          </h2>
          <div className="h-1 w-20 sm:w-24 mx-auto bg-gradient-to-r from-transparent via-primary-500 to-transparent rounded-full mb-6 sm:mb-8" />
          <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto px-4">
            Two groundbreaking projects addressing critical needs in healthcare and education
          </p>
        </motion.div>

        {/* Projects */}
        <div className="space-y-8 sm:space-y-12 mb-16 sm:mb-20">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="glass rounded-2xl sm:rounded-3xl overflow-hidden hover:shadow-2xl hover:shadow-primary-500/10 transition-all duration-500 border border-white/5"
            >
              <div className={`grid md:grid-cols-2 gap-6 sm:gap-8 p-6 sm:p-8 md:p-12 ${index % 2 === 0 ? '' : 'md:grid-flow-dense'}`}>
                {/* Content */}
                <div className={index % 2 === 0 ? '' : 'md:col-start-2'}>
                  <div className={`inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl bg-gradient-to-br ${project.bgGradient} mb-4 sm:mb-6 shadow-lg`}>
                    <project.icon className={`text-2xl sm:text-3xl bg-gradient-to-r ${project.gradient} bg-clip-text text-transparent`} />
                  </div>
                  <h3 className={`text-2xl sm:text-3xl md:text-4xl font-display font-bold bg-gradient-to-r ${project.gradient} bg-clip-text text-transparent mb-2 sm:mb-3`}>
                    {project.name}
                  </h3>
                  <p className="text-lg sm:text-xl text-gray-300 mb-4 sm:mb-6 font-medium">
                    {project.tagline}
                  </p>
                  <p className="text-sm sm:text-base text-gray-400 mb-6 sm:mb-8 leading-relaxed">
                    {project.description}
                  </p>
                  <button className={`px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-gradient-to-r ${project.gradient} text-white font-semibold hover:shadow-lg hover:shadow-primary-500/30 transition-all duration-300 hover:scale-105 text-sm sm:text-base`}>
                    Learn More →
                  </button>
                </div>

                {/* Features */}
                <div className={index % 2 === 0 ? '' : 'md:col-start-1 md:row-start-1'}>
                  <div className="glass rounded-xl sm:rounded-2xl p-5 sm:p-6 border border-white/5 shadow-xl">
                    <h4 className="text-lg sm:text-xl font-display font-bold text-white mb-4">
                      Key Features
                    </h4>
                    <ul className="space-y-3">
                      {project.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-gray-300 text-sm sm:text-base">
                          <span className={`inline-block w-1.5 h-1.5 rounded-full bg-gradient-to-r ${project.gradient} mt-2 flex-shrink-0`} />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Impact Areas */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-center text-white mb-8 sm:mb-12 px-4">
            Impact Areas
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {impactAreas.map((area, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                className="glass glass-hover rounded-xl sm:rounded-2xl p-5 sm:p-6 text-center group border border-white/5 shadow-xl hover:shadow-primary-500/20"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-primary-500/10 mb-3 sm:mb-4 group-hover:bg-primary-500/20 transition-colors shadow-lg">
                  <area.icon className="text-xl sm:text-2xl text-primary-500" />
                </div>
                <h4 className="text-base sm:text-lg font-display font-bold text-white mb-2">
                  {area.title}
                </h4>
                <p className="text-xs sm:text-sm text-gray-400 mb-2 sm:mb-3">
                  {area.description}
                </p>
                <span className="text-xs text-primary-500 font-medium">
                  {area.project}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
