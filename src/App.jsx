import { Mail, MapPin, Phone, Code, Shield, Award, Terminal, GraduationCap, Briefcase, ChevronRight } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { motion } from 'framer-motion';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

function App() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      
      {/* Animated Background Blobs - Switched to Teal/Emerald/Cyan */}
      <div className="bg-blob w-[300px] md:w-[400px] h-[300px] md:h-[400px] bg-teal-600/30 rounded-full top-[-5%] left-[-10%]"></div>
      <div className="bg-blob w-[400px] md:w-[500px] h-[400px] md:h-[500px] bg-emerald-600/30 rounded-full bottom-[-10%] right-[-10%]" style={{ animationDelay: '2s' }}></div>
      <div className="bg-blob w-[250px] md:w-[300px] h-[250px] md:h-[300px] bg-cyan-600/20 rounded-full top-[40%] left-[20%]" style={{ animationDelay: '4s' }}></div>

      {/* Navbar */}
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="fixed w-full z-50 glass-card !border-t-0 !border-l-0 !border-r-0 border-b border-slate-800/50 py-3 md:py-4"
      >
        <div className="max-w-5xl mx-auto px-4 md:px-6 flex justify-between items-center">
          <div className="text-xl font-bold tracking-tighter text-slate-100">
            VTK<span className="text-teal-500">.</span>
          </div>
          <div className="hidden md:flex gap-6 text-sm font-medium text-slate-300">
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#experience" className="hover:text-white transition-colors">Experience</a>
            <a href="#projects" className="hover:text-white transition-colors">Projects</a>
            <a href="#skills" className="hover:text-white transition-colors">Skills</a>
            <a href="#education" className="hover:text-white transition-colors">Education</a>
          </div>
        </div>
      </motion.nav>

      <main className="max-w-5xl mx-auto px-4 md:px-6 pt-24 pb-20 md:pb-32 space-y-20 md:space-y-28">
        
        {/* Hero Section */}
        <section id="hero" className="min-h-[75vh] flex flex-col justify-center items-center text-center space-y-6 relative z-10">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-card border border-teal-500/30 text-teal-400 text-xs font-semibold tracking-wide"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500"></span>
            </span>
            Available for Opportunities
          </motion.div>
          
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="space-y-3 px-2"
          >
            <motion.h1 variants={fadeInUp} className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-100 leading-tight">
              Vemula <br className="md:hidden" />
              <span className="text-gradient">Tharun Kumar</span>
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-base md:text-xl text-slate-400 font-medium max-w-2xl mx-auto leading-relaxed">
              Full Stack Developer <span className="mx-2 opacity-50 hidden sm:inline">|</span><br className="sm:hidden"/> Cybersecurity Enthusiast
            </motion.p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-3 md:gap-5 text-slate-400 pt-2 text-sm"
          >
            <a href="mailto:tharunkumar9435@gmail.com" className="flex items-center gap-2 hover:text-white transition-colors">
              <Mail className="text-teal-500" size={16}/> tharunkumar9435@gmail.com
            </a>
            <a href="tel:+918309299435" className="flex items-center gap-2 hover:text-white transition-colors">
              <Phone className="text-teal-500" size={16}/> +91 8309299435
            </a>
            <span className="flex items-center gap-2"><MapPin className="text-teal-500" size={16}/> Koyyalagudem, AP</span>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.5 }}
            className="flex gap-4 pt-4"
          >
            <a href="https://github.com/VemulaTharunkumar" target="_blank" rel="noreferrer" className="p-3 md:p-4 rounded-full glass-card glass-card-hover text-slate-300 hover:text-teal-400">
              <FaGithub size={20} />
            </a>
            <a href="https://linkedin.com/in/tharun-kumar-vemula-834299299" target="_blank" rel="noreferrer" className="p-3 md:p-4 rounded-full glass-card glass-card-hover text-slate-300 hover:text-teal-400">
              <FaLinkedin size={20} />
            </a>
          </motion.div>
        </section>

        {/* About Section */}
        <section id="about" className="scroll-mt-24">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={fadeInUp}
            className="glass-card p-6 md:p-12 rounded-2xl md:rounded-3xl relative overflow-hidden group mx-auto max-w-4xl text-center border-t border-l border-white/5"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-teal-500 via-emerald-500 to-cyan-500 opacity-80"></div>
            <h2 className="text-2xl md:text-3xl font-bold mb-4 md:mb-6 flex items-center justify-center gap-3 text-slate-100">
              <Terminal className="text-teal-500" size={24} /> Professional Summary
            </h2>
            <p className="text-sm md:text-lg text-slate-300 leading-relaxed font-light">
              Results-driven CS undergraduate skilled in full-stack development and cybersecurity. 
              Builds end-to-end solutions — from AI multi-agent systems to computer-vision apps. 
              Eager to contribute to innovative teams and tackle complex technical challenges with elegant code.
            </p>
          </motion.div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="scroll-mt-24">
          <motion.h2 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
            className="text-2xl md:text-3xl font-bold mb-6 md:mb-10 flex items-center gap-3 text-slate-100"
          >
            <Briefcase className="text-teal-500" size={28} /> Internship Experience
          </motion.h2>
          
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={staggerContainer}
            className="grid md:grid-cols-2 gap-4 md:gap-6"
          >
            <motion.div variants={fadeInUp} className="glass-card glass-card-hover p-5 md:p-6 rounded-2xl relative border-t border-l border-white/5">
              <div className="mb-4 relative z-10">
                <span className="inline-block px-3 py-1 bg-teal-500/10 text-teal-400 rounded-full text-[10px] md:text-xs font-bold mb-2 md:mb-3">2021 — 2023</span>
                <h3 className="text-lg md:text-xl font-bold text-slate-100 mb-1">Java Full Stack Virtual Intern</h3>
                <p className="text-xs md:text-sm text-emerald-400 font-medium">EduSkills (AICTE)</p>
              </div>
              <ul className="space-y-2 relative z-10 text-xs md:text-sm">
                <li className="flex items-start gap-2 text-slate-400">
                  <ChevronRight className="text-teal-500 shrink-0 mt-0.5" size={14} />
                  <span>Built Java web apps covering front-end UI and back-end API design.</span>
                </li>
                <li className="flex items-start gap-2 text-slate-400">
                  <ChevronRight className="text-teal-500 shrink-0 mt-0.5" size={14} />
                  <span>Gained hands-on experience in OOP, Spring framework, and database integration.</span>
                </li>
              </ul>
            </motion.div>

            <motion.div variants={fadeInUp} className="glass-card glass-card-hover p-5 md:p-6 rounded-2xl relative border-t border-l border-white/5">
              <div className="mb-4 relative z-10">
                <span className="inline-block px-3 py-1 bg-teal-500/10 text-teal-400 rounded-full text-[10px] md:text-xs font-bold mb-2 md:mb-3">2023</span>
                <h3 className="text-lg md:text-xl font-bold text-slate-100 mb-1">Cybersecurity Virtual Intern</h3>
                <p className="text-xs md:text-sm text-emerald-400 font-medium">EduSkills (AICTE)</p>
              </div>
              <ul className="space-y-2 relative z-10 text-xs md:text-sm">
                <li className="flex items-start gap-2 text-slate-400">
                  <ChevronRight className="text-teal-500 shrink-0 mt-0.5" size={14} />
                  <span>Explored network security, threat analysis, and ethical hacking fundamentals.</span>
                </li>
                <li className="flex items-start gap-2 text-slate-400">
                  <ChevronRight className="text-teal-500 shrink-0 mt-0.5" size={14} />
                  <span>Applied vulnerability assessment techniques in simulated environments.</span>
                </li>
              </ul>
            </motion.div>
          </motion.div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="scroll-mt-24">
          <motion.h2 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
            className="text-2xl md:text-3xl font-bold mb-6 md:mb-10 flex items-center gap-3 text-slate-100"
          >
            <Code className="text-teal-500" size={28} /> Featured Projects
          </motion.h2>
          
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={staggerContainer}
            className="grid md:grid-cols-2 gap-4 md:gap-6"
          >
            <motion.div variants={fadeInUp} className="glass-card glass-card-hover p-5 md:p-6 rounded-2xl flex flex-col h-full border-t border-l border-white/5">
              <h3 className="text-lg md:text-xl font-bold text-slate-100 mb-1">Agentic AI System</h3>
              <p className="text-xs md:text-sm text-teal-400 font-medium mb-4 md:mb-5">Multi-Agent Intelligent Assistant</p>
              
              <ul className="space-y-2 md:space-y-3 mb-5 md:mb-6 text-xs md:text-sm text-slate-300 flex-grow">
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-teal-500 mt-1.5 shrink-0"></div>
                  <span>Built a full-stack multi-agent pipeline: Planner, Research, Coder, and Critic agents.</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-teal-500 mt-1.5 shrink-0"></div>
                  <span>Implemented dynamic prompt routing for autonomous task planning and code generation.</span>
                </li>
              </ul>

              <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-slate-800/50">
                {['React (Vite)', 'FastAPI', 'MongoDB Atlas'].map(tech => (
                  <span key={tech} className="px-2 md:px-3 py-1 bg-slate-800/40 border border-slate-700/50 rounded-full text-[10px] md:text-xs text-slate-300">
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>

            <motion.div variants={fadeInUp} className="glass-card glass-card-hover p-5 md:p-6 rounded-2xl flex flex-col h-full border-t border-l border-white/5">
              <h3 className="text-lg md:text-xl font-bold text-slate-100 mb-1">Gestures Glide</h3>
              <p className="text-xs md:text-sm text-teal-400 font-medium mb-4 md:mb-5">Computer Vision Controller</p>
              
              <ul className="space-y-2 md:space-y-3 mb-5 md:mb-6 text-xs md:text-sm text-slate-300 flex-grow">
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-teal-500 mt-1.5 shrink-0"></div>
                  <span>Real-time hand-gesture recognition system to control YouTube playback touchlessly.</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-teal-500 mt-1.5 shrink-0"></div>
                  <span>Translated hand movements into media commands, eliminating traditional input devices.</span>
                </li>
              </ul>

              <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-slate-800/50">
                {['OpenCV', 'MediaPipe', 'Python'].map(tech => (
                  <span key={tech} className="px-2 md:px-3 py-1 bg-slate-800/40 border border-slate-700/50 rounded-full text-[10px] md:text-xs text-slate-300">
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="scroll-mt-24">
          <motion.h2 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
            className="text-2xl md:text-3xl font-bold mb-6 md:mb-10 flex items-center gap-3 text-slate-100"
          >
            <Shield className="text-teal-500" size={28} /> Technical Arsenal
          </motion.h2>
          
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={staggerContainer}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6"
          >
            <motion.div variants={fadeInUp} className="glass-card p-5 md:p-6 rounded-2xl border-t border-l border-white/5 hover:-translate-y-1 transition-transform">
              <h3 className="text-base md:text-lg font-bold text-slate-100 mb-3 md:mb-4 flex items-center gap-2">
                <Code className="text-teal-400" size={16}/> Languages
              </h3>
              <div className="flex flex-wrap gap-2">
                {['C', 'Python', 'Java', 'HTML / CSS', 'JavaScript'].map((skill) => (
                  <span key={skill} className="px-2 md:px-3 py-1 bg-slate-800/30 border border-slate-700/50 text-slate-200 rounded text-[10px] md:text-xs transition-colors hover:bg-teal-500/20 hover:border-teal-500/50">{skill}</span>
                ))}
              </div>
            </motion.div>
            
            <motion.div variants={fadeInUp} className="glass-card p-5 md:p-6 rounded-2xl border-t border-l border-white/5 hover:-translate-y-1 transition-transform">
              <h3 className="text-base md:text-lg font-bold text-slate-100 mb-3 md:mb-4 flex items-center gap-2">
                <Terminal className="text-teal-400" size={16}/> Frameworks & Tools
              </h3>
              <div className="flex flex-wrap gap-2">
                {['React.js', 'FastAPI', 'Node.js', 'MongoDB', 'Spring', 'OpenCV', 'MediaPipe'].map((skill) => (
                  <span key={skill} className="px-2 md:px-3 py-1 bg-slate-800/30 border border-slate-700/50 text-slate-200 rounded text-[10px] md:text-xs transition-colors hover:bg-teal-500/20 hover:border-teal-500/50">{skill}</span>
                ))}
              </div>
            </motion.div>

            <motion.div variants={fadeInUp} className="glass-card p-5 md:p-6 rounded-2xl border-t border-l border-white/5 hover:-translate-y-1 transition-transform sm:col-span-2 lg:col-span-1">
              <h3 className="text-base md:text-lg font-bold text-slate-100 mb-3 md:mb-4 flex items-center gap-2">
                <Award className="text-teal-400" size={16}/> Core Competencies
              </h3>
              <div className="flex flex-wrap gap-2">
                {['Communication', 'Teamwork', 'Adaptability', 'Time Management', 'Problem-Solving'].map((skill) => (
                  <span key={skill} className="px-2 md:px-3 py-1 bg-slate-800/30 border border-slate-700/50 text-slate-200 rounded text-[10px] md:text-xs transition-colors hover:bg-teal-500/20 hover:border-teal-500/50">{skill}</span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </section>

        {/* Certifications & Education Section */}
        <section id="education" className="scroll-mt-24 pb-4 md:pb-8">
          <div className="grid lg:grid-cols-2 gap-10 md:gap-12">
            
            {/* Certifications */}
            <div>
              <motion.h2 
                initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
                className="text-2xl md:text-3xl font-bold mb-6 md:mb-8 flex items-center gap-3 text-slate-100"
              >
                <Award className="text-teal-500" size={28} /> Certifications
              </motion.h2>
              <motion.div 
                initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={staggerContainer}
                className="space-y-6 relative before:absolute before:inset-0 before:ml-4 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-px before:bg-gradient-to-b before:from-transparent before:via-teal-500/50 before:to-transparent"
              >
                
                <motion.div variants={fadeInUp} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-8 h-8 rounded-full border-[3px] border-slate-900 bg-teal-500 text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                    <Award size={14} />
                  </div>
                  <div className="w-[calc(100%-3rem)] md:w-[calc(50%-2rem)] glass-card glass-card-hover p-4 md:p-5 rounded-xl border-t border-l border-white/5">
                    <div className="flex flex-col mb-1">
                      <span className="text-teal-400 font-bold text-[10px] md:text-xs mb-1">Jul 21, 2025</span>
                      <h3 className="text-sm md:text-base font-bold text-slate-100 leading-tight">Oracle AI Vector Search</h3>
                    </div>
                    <p className="text-[10px] md:text-xs text-slate-400 mb-2">Oracle University</p>
                    <p className="text-[10px] md:text-xs text-slate-500">Expertise in AI-powered vector search and LLM integration.</p>
                  </div>
                </motion.div>

                <motion.div variants={fadeInUp} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-8 h-8 rounded-full border-[3px] border-slate-900 bg-teal-500 text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                    <Award size={14} />
                  </div>
                  <div className="w-[calc(100%-3rem)] md:w-[calc(50%-2rem)] glass-card glass-card-hover p-4 md:p-5 rounded-xl border-t border-l border-white/5">
                    <div className="flex flex-col mb-1">
                      <span className="text-teal-400 font-bold text-[10px] md:text-xs mb-1">Dec 15, 2025</span>
                      <h3 className="text-sm md:text-base font-bold text-slate-100 leading-tight">Salesforce Agentforce</h3>
                    </div>
                    <p className="text-[10px] md:text-xs text-slate-400 mb-2">Salesforce | Trailhead</p>
                    <p className="text-[10px] md:text-xs text-slate-500">Deploying autonomous AI agents on Einstein platform.</p>
                  </div>
                </motion.div>

                <motion.div variants={fadeInUp} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-8 h-8 rounded-full border-[3px] border-slate-900 bg-teal-500 text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                    <Award size={14} />
                  </div>
                  <div className="w-[calc(100%-3rem)] md:w-[calc(50%-2rem)] glass-card glass-card-hover p-4 md:p-5 rounded-xl border-t border-l border-white/5">
                    <div className="flex flex-col mb-1">
                      <span className="text-teal-400 font-bold text-[10px] md:text-xs mb-1">Mar 9, 2026</span>
                      <h3 className="text-sm md:text-base font-bold text-slate-100 leading-tight">Generative AI Program</h3>
                    </div>
                    <p className="text-[10px] md:text-xs text-slate-400 mb-2">NASSCOM</p>
                    <p className="text-[10px] md:text-xs text-slate-500">Gen AI fundamentals, prompt engineering & usage.</p>
                  </div>
                </motion.div>

              </motion.div>
            </div>

            {/* Education */}
            <div>
              <motion.h2 
                initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
                className="text-2xl md:text-3xl font-bold mb-6 md:mb-8 flex items-center gap-3 text-slate-100"
              >
                <GraduationCap className="text-teal-500" size={28} /> Education
              </motion.h2>
              <motion.div 
                initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={staggerContainer}
                className="space-y-4"
              >
                <motion.div variants={fadeInUp} className="glass-card glass-card-hover p-4 md:p-6 rounded-2xl border-l-4 border-l-teal-500">
                  <div className="flex justify-between items-start mb-1 md:mb-2">
                    <div>
                      <h3 className="text-base md:text-lg font-bold text-slate-100">B.Tech – CSE</h3>
                      <p className="text-xs md:text-sm text-slate-400">JNTU-Kakinada</p>
                    </div>
                    <div className="text-right shrink-0 ml-2">
                      <span className="inline-block bg-teal-500/10 text-teal-400 font-bold px-2 py-0.5 rounded text-[10px] md:text-xs">CGPA: 8.57</span>
                      <p className="text-[10px] md:text-xs text-slate-500 mt-1">2023 — 2027</p>
                    </div>
                  </div>
                </motion.div>

                <motion.div variants={fadeInUp} className="glass-card glass-card-hover p-4 md:p-6 rounded-2xl border-l-4 border-l-emerald-500">
                  <div className="flex justify-between items-start mb-1 md:mb-2">
                    <div>
                      <h3 className="text-base md:text-lg font-bold text-slate-100">Intermediate – MPC</h3>
                      <p className="text-xs md:text-sm text-slate-400">Board of Intermediate Education</p>
                    </div>
                    <div className="text-right shrink-0 ml-2">
                      <span className="inline-block bg-emerald-500/10 text-emerald-400 font-bold px-2 py-0.5 rounded text-[10px] md:text-xs">9.54 GPA</span>
                      <p className="text-[10px] md:text-xs text-slate-500 mt-1">2021 — 2023</p>
                    </div>
                  </div>
                </motion.div>

                <motion.div variants={fadeInUp} className="glass-card glass-card-hover p-4 md:p-6 rounded-2xl border-l-4 border-l-cyan-500">
                  <div className="flex justify-between items-start mb-1 md:mb-2">
                    <div>
                      <h3 className="text-base md:text-lg font-bold text-slate-100">SSC</h3>
                      <p className="text-xs md:text-sm text-slate-400">VidyaVikas High School</p>
                    </div>
                    <div className="text-right shrink-0 ml-2">
                      <span className="inline-block bg-cyan-500/10 text-cyan-400 font-bold px-2 py-0.5 rounded text-[10px] md:text-xs">594 / 600</span>
                      <p className="text-[10px] md:text-xs text-slate-500 mt-1">2020 — 2021</p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
            
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/50 bg-slate-900/50 backdrop-blur-md py-6 text-center text-slate-500 text-xs mt-8 relative z-10">
        <p className="font-medium text-slate-400">© {new Date().getFullYear()} Vemula Tharun Kumar.</p>
        <p className="mt-1 text-slate-600">Built with React, Tailwind CSS & Framer Motion.</p>
      </footer>
    </div>
  );
}

export default App;
