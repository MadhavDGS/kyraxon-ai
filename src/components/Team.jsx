import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FaLinkedin, FaGithub, FaEnvelope } from 'react-icons/fa';
import MagicBento from './MagicBento';

const Team = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const team = [
    {
      name: "Pelli Sree Madhav",
      role: "CEO & CTO",
      title: "Chief Executive Officer & Chief Technology Officer",
      expertise: "AI/ML, Computer Vision, Embedded Systems (ESP32/Arduino), LLM Integration",
      description: "Leading technical architecture and innovation with expertise in hardware-software integration, YOLO, OpenCV, and FastAPI development",
      gradient: "from-blue-500 to-cyan-500",
      linkedin: "https://www.linkedin.com/in/sree-madhav-pelli-b2a015329/",
      email: "sreemadhav.reply@gmail.com",
      image: "https://media.licdn.com/dms/image/v2/D4D03AQEE3ANk3AqfJA/profile-displayphoto-shrink_800_800/profile-displayphoto-shrink_800_800/0/1726166252124?e=1762992000&v=beta&t=IwndV7LyqRQC2o3A8H-_TT-xWuajKMn6m0Rt9zOj3Lk"
    },
    {
      name: "Nandikonda Shivani Reddy",
      role: "CPO & CIO",
      title: "Chief Product Officer & Chief Innovation Officer",
      expertise: "Front-end Development (React.js, Next.js), UI/UX Design, API Integration",
      description: "Crafting user-centered products with responsive design and exceptional user experiences using modern web technologies",
      gradient: "from-primary-500 to-yellow-500",
      linkedin: "https://www.linkedin.com/in/nandikonda-shivani-reddy/",
      email: "shivanireddynandikonda@gmail.com",
      image: "https://media.licdn.com/dms/image/v2/D5635AQFqt24c8ILvyA/profile-framedphoto-shrink_800_800/B56Zcgpz_MHEAg-/0/1748599521600?e=1761994800&v=beta&t=m6OzW2S-pGtiwbSvOuhScawABCDR5mXH0BZj6JhN6_w"
    },
    {
      name: "Puli Shravya",
      role: "COO & CFO",
      title: "Chief Operating Officer & Chief Financial Officer",
      expertise: "Business Operations, Financial Planning, UI/UX Design, React.js Development",
      description: "Managing business operations and financial strategy while contributing to front-end development and design",
      gradient: "from-purple-500 to-pink-500",
      linkedin: "https://www.linkedin.com/in/shravya-puli/",
      email: "shravyapuli4@gmail.com",
      image: "https://media.licdn.com/dms/image/v2/D5622AQHw_XGxJ1OcSA/feedshare-shrink_2048_1536/B56Zku9VT4I0A0-/0/1757429480204?e=1762992000&v=beta&t=ECp9WZ3OptRQSP8_AlZRTHsmaBGYzjKxjl0dTlJ8olw"
    },
    {
      name: "Poonam Mahunta",
      role: "CMO & CSO",
      title: "Chief Marketing & Chief Security Officer",
      expertise: "Machine Learning, Cybersecurity, Marketing Strategy, YOLO & Google Gemini APIs",
      description: "Driving marketing initiatives and security implementations with deep ML expertise and technical documentation",
      gradient: "from-green-500 to-emerald-500",
      linkedin: "https://www.linkedin.com/in/poonam-mahunta-539735373/",
      email: "poonammahunta450@gmail.com",
      image: "https://media.licdn.com/dms/image/v2/D4E03AQFBq2uIcHTdaw/profile-displayphoto-scale_400_400/B4EZgOMimZGcAg-/0/1752584828219?e=1762992000&v=beta&t=g0ntSFsjrVfHYAjMWgqMDxa_QcT8CkjLnF6bOTJsKHc"
    }
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 50 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <section id="team" className="section-padding bg-dark-900/50 relative overflow-hidden" ref={ref}>
      <div className="absolute top-1/4 right-0 w-64 sm:w-96 h-64 sm:h-96 bg-primary-500/5 rounded-full blur-3xl" />
      
      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold gradient-text mb-4 sm:mb-6">
            Our Team
          </h2>
          <div className="h-1 w-20 sm:w-24 mx-auto bg-gradient-to-r from-transparent via-primary-500 to-transparent rounded-full mb-6 sm:mb-8" />
          <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto px-4">
            A passionate team of <span className="text-primary-500 font-semibold">CSE-AIML students</span> united by innovation
          </p>
        </motion.div>

        {/* Team Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          animate={isInView ? "show" : "hidden"}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mb-12 sm:mb-16"
        >
          {team.map((member, index) => (
            <motion.div
              key={index}
              variants={item}
            >
              <MagicBento
                textAutoHide={true}
                enableStars={true}
                enableSpotlight={true}
                enableBorderGlow={true}
                enableTilt={true}
                enableMagnetism={true}
                clickEffect={true}
                spotlightRadius={300}
                particleCount={12}
                glowColor="212, 145, 77"
              >
                <div className="p-6 sm:p-8">
                  <div className={`h-1.5 sm:h-2 bg-gradient-to-r ${member.gradient} rounded-t-3xl -mx-6 sm:-mx-8 -mt-6 sm:-mt-8 mb-6`} />
                  
                  {/* Avatar */}
                  <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6 mb-6">
                    <div className={`w-24 h-24 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-2xl overflow-hidden flex-shrink-0 transition-transform duration-300 ring-4 ring-transparent hover:ring-primary-500/50 shadow-xl hover:scale-110`}>
                      <img 
                        src={member.image} 
                        alt={member.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 text-center sm:text-left">
                      <h3 className="text-xl sm:text-2xl font-display font-bold text-white mb-1 sm:mb-2">
                        {member.name}
                      </h3>
                      <p className={`text-base sm:text-lg font-semibold bg-gradient-to-r ${member.gradient} bg-clip-text text-transparent mb-2`}>
                        {member.role}
                      </p>
                      <p className="text-xs sm:text-sm text-gray-400">
                        {member.title}
                      </p>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-sm sm:text-base text-gray-300 mb-4 leading-relaxed text-center sm:text-left">
                    {member.description}
                  </p>

                  {/* Expertise */}
                  <div className="glass rounded-xl p-3 sm:p-4 mb-6 border border-white/5">
                    <p className="text-xs sm:text-sm text-gray-400 mb-2 font-semibold">Expertise:</p>
                    <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                      {member.expertise}
                    </p>
                  </div>

                  {/* Social Links */}
                  <div className="flex gap-3">
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 glass glass-hover rounded-lg py-2.5 sm:py-3 px-4 flex items-center justify-center gap-2 group/btn border border-white/5"
                    >
                      <FaLinkedin className="text-primary-500 group-hover/btn:scale-110 transition-transform text-base sm:text-lg" />
                      <span className="text-xs sm:text-sm text-gray-300 font-medium">LinkedIn</span>
                    </a>
                    <a
                      href={`mailto:${member.email}`}
                      className="flex-1 glass glass-hover rounded-lg py-2.5 sm:py-3 px-4 flex items-center justify-center gap-2 group/btn border border-white/5"
                    >
                      <FaEnvelope className="text-primary-500 group-hover/btn:scale-110 transition-transform text-base sm:text-lg" />
                      <span className="text-xs sm:text-sm text-gray-300 font-medium">Email</span>
                    </a>
                  </div>
                </div>
              </MagicBento>
            </motion.div>
          ))}
        </motion.div>

        {/* Team Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="glass rounded-xl sm:rounded-2xl p-6 sm:p-8 text-center border border-white/5 shadow-xl"
        >
          <p className="text-gray-300 text-sm sm:text-base leading-relaxed italic">
            <span className="text-primary-500 font-semibold">Note:</span> Our team roles are flexible and evolve as we grow. 
            We believe in collaborative leadership where everyone contributes across multiple areas to drive our shared vision forward.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Team;
