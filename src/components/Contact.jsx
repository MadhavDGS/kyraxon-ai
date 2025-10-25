import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaLinkedin, FaGithub, FaTwitter } from 'react-icons/fa';

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactInfo = [
    {
      icon: FaEnvelope,
      title: "Email",
      value: "lutecialabs@gmail.com",
      link: "mailto:lutecialabs@gmail.com"
    },
    {
      icon: FaPhone,
      title: "Phone",
      value: "+91 93912 28193",
      link: "tel:+919391228193"
    },
    {
      icon: FaMapMarkerAlt,
      title: "Location",
      value: "Hyderabad, India",
      link: "#"
    }
  ];

  const socials = [
    { icon: FaLinkedin, name: "LinkedIn", link: "#", color: "hover:text-blue-500" },
    { icon: FaGithub, name: "GitHub", link: "#", color: "hover:text-gray-400" },
    { icon: FaTwitter, name: "Twitter", link: "#", color: "hover:text-sky-500" }
  ];

  return (
    <section id="contact" className="section-padding relative overflow-hidden" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-800 to-dark-900" />
      <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl" />
      
      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold gradient-text mb-6">
            Get in Touch
          </h2>
          <div className="h-1 w-24 mx-auto bg-gradient-to-r from-transparent via-primary-500 to-transparent rounded-full mb-8" />
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Have a question or want to collaborate? We'd love to hear from you!
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Quick Connect */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            <div className="glass rounded-3xl p-8">
              <h3 className="text-2xl font-display font-bold text-white mb-6">
                Let's Build Something Amazing
              </h3>
              <p className="text-gray-300 mb-8">
                Ready to transform your ideas into reality? Our team is here to help you leverage AI and innovation.
              </p>
              
              <div className="space-y-4">
                <a
                  href="mailto:lutecialabs@gmail.com"
                  className="block w-full px-8 py-4 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl hover:shadow-primary-500/50 transition-all duration-300 hover:scale-[1.02] group text-center"
                >
                  <FaEnvelope className="inline-block mr-2" />
                  Email Us Now
                  <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform">→</span>
                </a>
                
                <a
                  href="tel:+919391228193"
                  className="block w-full px-8 py-4 glass glass-hover text-white rounded-xl font-semibold transition-all duration-300 hover:scale-[1.02] group text-center border border-primary-500/30"
                >
                  <FaPhone className="inline-block mr-2 text-primary-500" />
                  Call Us
                  <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform">→</span>
                </a>
              </div>
            </div>

            <div className="glass rounded-3xl p-8">
              <h3 className="text-xl font-display font-bold text-white mb-6">
                Why Partner With Us?
              </h3>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text mb-2">5+</div>
                  <div className="text-sm text-gray-400">Hackathon Wins</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text mb-2">2</div>
                  <div className="text-sm text-gray-400">Active Projects</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text mb-2">24/7</div>
                  <div className="text-sm text-gray-400">Innovation</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text mb-2">100%</div>
                  <div className="text-sm text-gray-400">Dedication</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-8"
          >
            <div className="glass rounded-3xl p-8">
              <h3 className="text-2xl font-display font-bold text-white mb-6">
                Contact Information
              </h3>
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <a
                    key={index}
                    href={info.link}
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-primary-500/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary-500/20 transition-colors">
                      <info.icon className="text-xl text-primary-500" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-400 mb-1">{info.title}</p>
                      <p className="text-white group-hover:text-primary-500 transition-colors">
                        {info.value}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div className="glass rounded-3xl p-8">
              <h3 className="text-2xl font-display font-bold text-white mb-6">
                Follow Us
              </h3>
              <div className="flex gap-4">
                {socials.map((social, index) => (
                  <a
                    key={index}
                    href={social.link}
                    className={`w-12 h-12 rounded-xl glass glass-hover flex items-center justify-center text-xl text-gray-400 ${social.color} transition-all duration-300 hover:scale-110`}
                    title={social.name}
                  >
                    <social.icon />
                  </a>
                ))}
              </div>
            </div>

            <div className="glass rounded-3xl p-8 bg-gradient-to-br from-primary-500/10 to-primary-600/5 border border-primary-500/20">
              <h3 className="text-xl font-display font-bold text-white mb-4">
                🚀 Ready to Innovate?
              </h3>
              <p className="text-gray-300 mb-4">
                Join us in building the future with AI-powered solutions that make a difference.
              </p>
              <div className="flex items-center gap-2 text-primary-500 font-medium">
                <span>Let's connect</span>
                <span className="animate-pulse">→</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
