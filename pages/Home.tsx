import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { projects } from '../data/projects';
import ProjectCard from '../components/ProjectCard';
import MaskedText from '../components/MaskedText';

const Home: React.FC = () => {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const logos = [
    { name: "AgriLink USA", region: "AL, USA" },
    { name: "Nashik Hub", region: "MH, IN" },
    { name: "TechNova", region: "CA, USA" },
    { name: "Gourmet GZ", region: "UP, IN" },
    { name: "Global Agri", region: "USA" },
  ];

  const processSteps = [
    { step: "01", title: "Audit", desc: "Deep dive into existing technical debt and brand perception gaps." },
    { step: "02", title: "Blueprint", desc: "Architecting the scalable logic and visual narrative foundation." },
    { step: "03", title: "Execute", desc: "Rapid, iterative development and design sprints in 2-week cycles." },
    { step: "04", title: "Launch", desc: "Stress testing, global deployment, and performance monitoring." }
  ];

  const faqs = [
    { q: "What is your typical project timeline?", a: "Engineering projects usually range from 8-16 weeks. Branding-focused identity projects typically take 4-6 weeks for complete execution." },
    { q: "Do you offer full-stack support?", a: "Yes. Our dual-mastery approach ensures that your technical architecture and brand identity are designed to scale together seamlessly." },
    { q: "Can you modernize legacy systems?", a: "Absolutely. We specialize in performance optimization (FastAPI) and migrating legacy codebases into high-impact digital solutions." },
    { q: "How do you handle global operations?", a: "We operate as a strategic hub with teams in India and the USA, providing 24/7 engineering oversight and collaborative design sessions." }
  ];

  const testimonials = [
    { quote: "nerdtech didn't just build our app; they gave our farm a future. The synchronization in low-connectivity areas is a game changer.", author: "AgriTech Solutions, Alabama" },
  ];

  return (
    <div className="bg-[#000000] text-[#FFFFFF] selection:bg-[#2196F3] selection:text-white">
      {/* 1. HERO */}
      <section className="min-h-screen flex flex-col justify-center items-center px-6 md:px-8 text-center pt-22 overflow-hidden relative">
        <div className="relative z-10 flex flex-col items-center w-full">
          <MaskedText priority as="h1" duration={1.4} delay={0.2} className="text-[14vw] md:text-[8vw] font-black uppercase tracking-tighter leading-tight md:leading-[0.8]">
            Engineering
          </MaskedText>
          <MaskedText priority as="h1" duration={1.4} delay={0.4} className="text-[14vw] md:text-[8vw] font-black uppercase tracking-tighter leading-tight md:leading-[0.8]">
            Logic.
          </MaskedText>
          <MaskedText priority as="h1" duration={1.4} delay={0.6} className="text-[14vw] md:text-[8vw] font-black uppercase tracking-tighter leading-tight md:leading-[0.8]">
            Designing
          </MaskedText>
          <MaskedText priority as="h1" duration={1.4} delay={0.8} className="text-[14vw] md:text-[8vw] font-black uppercase tracking-tighter leading-tight md:leading-[0.8] text-[#2196F3]">
            Identity.
          </MaskedText>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.2, duration: 1.2 }}
            className="mt-8 text-[8px] md:text-xs font-bold uppercase tracking-[0.3em] md:tracking-[0.8em] text-white/40 max-w-lg px-4"
          >
            Digital Architecture • Global Execution • Human Narrative
          </motion.p>
        </div>


        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.6, duration: 1.2 }}
          className="mt-16 md:mt-24 flex flex-col items-center z-10"
        >
          <div
            className="w-[2px] md:w-[3px] h-20 md:h-32 rounded-full animate-pulse"
            style={{
              background: 'linear-gradient(to bottom, #2196F3, rgba(33,150,243,0.35), transparent)',
              boxShadow: '0 4px 20px rgba(33,150,243,0.12)',
            }}
          />
        </motion.div>

      </section>

      {/* 2. LOGO BAR */}
      <section className="py-16 md:py-24 border-y border-white/5 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto px-6 md:px-8 text-center">
          <MaskedText as="p" className="text-white/20 text-[8px] md:text-[10px] font-bold uppercase tracking-[0.3em] md:tracking-[0.5em] mb-12 md:mb-16">
            Trusted by Global Innovation Partners
          </MaskedText>
          <div className="flex flex-wrap justify-center gap-8 md:gap-32 items-center grayscale hover:grayscale-0 transition-all duration-700">
            {logos.map((logo, i) => (
              <div key={i} className="text-center group min-w-[120px]">
                <MaskedText delay={i * 0.1} as="span" className="text-xl md:text-3xl font-black uppercase tracking-tighter font-heading block group-hover:text-[#2196F3] transition-colors">
                  {logo.name}
                </MaskedText>
                <MaskedText delay={i * 0.1 + 0.05} as="span" className="block text-[7px] md:text-[8px] tracking-[0.2em] md:tracking-[0.3em] text-white/30 mt-1 md:mt-2 font-bold uppercase group-hover:text-[#2196F3]/60 transition-colors">
                  {logo.region}
                </MaskedText>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. WORK GALLERY */}
      <section className="py-24 md:py-48 px-6 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-baseline mb-16 md:mb-32 border-b border-white/5 pb-8 md:pb-12">
            <div className="mb-8 md:mb-0">
              <MaskedText as="h2" className="text-5xl md:text-8xl font-black uppercase tracking-tighter leading-[0.9]">
                Impact
              </MaskedText>
              <MaskedText as="h2" delay={0.1} className="text-5xl md:text-8xl font-black uppercase tracking-tighter leading-[0.9]">
                Showcase
              </MaskedText>
            </div>
            <Link to="/projects" className="group">
              <MaskedText as="span" className="text-[10px] font-black uppercase tracking-[0.4em] text-[#2196F3] group-hover:underline">
                All Missions →
              </MaskedText>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 md:gap-12">
            {projects.map((project) => (
              <div key={project.id} className="flex flex-col">
                <ProjectCard project={project} />
                <div className="mt-6 md:mt-8">
                  <Link to={`/projects/${project.slug}`} className="group flex items-center gap-4">
                    <MaskedText className="text-[10px] font-black uppercase tracking-[0.3em] text-[#2196F3]">
                      Explore Case Study
                    </MaskedText>
                    <div className="w-6 h-[1px] bg-[#2196F3] group-hover:w-12 transition-all" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. OUR PROCESS */}
      <section className="py-24 md:py-48 px-6 md:px-8 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto">
          <MaskedText as="h2" className="text-center text-4xl md:text-7xl font-black uppercase tracking-tighter mb-20 md:mb-40">
            The <span className="text-[#2196F3]">Protocol</span>
          </MaskedText>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12 relative">
            <div className="hidden md:block absolute top-10 left-0 w-full h-[1px] bg-white/10 z-0" />

            {processSteps.map((p, i) => (
              <div key={i} className="relative z-10 group flex flex-col items-center text-center">
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.6 }}
                  className="w-16 h-16 md:w-20 md:h-20 bg-[#000000] border border-white/10 rounded-full flex items-center justify-center font-black text-lg md:text-xl text-[#2196F3] mb-8 md:mb-12 group-hover:border-[#2196F3] group-hover:scale-110 transition-all duration-500 shadow-xl md:shadow-2xl shadow-[#2196F3]/5"
                >
                  {p.step}
                </motion.div>
                <MaskedText as="h3" delay={i * 0.1} className="text-lg md:text-xl font-black uppercase mb-4 md:mb-6 tracking-widest">{p.title}</MaskedText>
                <MaskedText as="p" delay={i * 0.1 + 0.1} className="text-white/40 text-xs md:text-sm leading-relaxed max-w-[240px] px-4 md:px-0">{p.desc}</MaskedText>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. EXPERTISE */}
      <section className="py-24 md:py-48 px-6 md:px-8">
        <div className="max-w-7xl mx-auto">
          <MaskedText as="h2" className="text-4xl md:text-7xl font-black uppercase tracking-tighter mb-20 md:mb-32">
            Dual <span className="text-[#2196F3]">Expertise</span>
          </MaskedText>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <div className="md:col-span-2 bg-white/5 border border-white/10 p-8 md:p-16 rounded-[1.5rem] md:rounded-[2.5rem] flex flex-col justify-between group hover:border-[#2196F3]/30 transition-all">
              <MaskedText as="h4" className="text-3xl md:text-4xl font-black uppercase mb-8 md:mb-12 tracking-tighter">The Logic Hub</MaskedText>
              <div className="flex flex-wrap gap-3 md:gap-4">
                {["React.js", "FastAPI", "Python Django", "PostgreSQL", "React Native", "AWS"].map((tech, i) => (
                  <MaskedText delay={i * 0.05} key={tech} className="px-4 md:px-8 py-2 md:py-4 border border-white/10 rounded-xl md:rounded-2xl text-[8px] md:text-[10px] font-black uppercase tracking-widest text-white/50 hover:text-[#2196F3] hover:border-[#2196F3] transition-all">
                    {tech}
                  </MaskedText>
                ))}
              </div>
              <MaskedText as="p" delay={0.2} className="mt-12 md:mt-16 text-white/40 max-w-sm text-xs md:text-sm leading-relaxed italic">
                High-performance backends and engagement-led frontends for global scale.
              </MaskedText>
            </div>

            <div className="bg-[#2196F3] text-black p-8 md:p-16 rounded-[1.5rem] md:rounded-[2.5rem] flex flex-col justify-between group hover:scale-[1.02] transition-all duration-500">
              <MaskedText as="h4" className="text-3xl md:text-4xl font-black uppercase tracking-tighter leading-none mb-6">Global <br />Resilience</MaskedText>
              <MaskedText as="p" delay={0.2} className="font-black text-[8px] md:text-[10px] uppercase tracking-[0.2em] md:tracking-[0.3em] opacity-60">Nashik • Alabama • Beyond</MaskedText>
            </div>

            <div className="bg-white/[0.03] border border-white/10 p-8 md:p-16 rounded-[1.5rem] md:rounded-[2.5rem] flex flex-col justify-between group hover:border-[#2196F3]/30 transition-all">
              <MaskedText as="h4" className="text-xl md:text-2xl font-black uppercase mb-4 md:mb-6 tracking-widest">Brand <br className="hidden md:block" /> Identity</MaskedText>
              <MaskedText as="p" delay={0.2} className="text-white/40 text-xs md:text-sm leading-relaxed">Visual systems that bridge the technical and the emotional.</MaskedText>
            </div>

            <div className="md:col-span-2 bg-white/[0.03] border border-white/10 p-8 md:p-16 rounded-[1.5rem] md:rounded-[2.5rem] group hover:border-[#2196F3]/30 transition-all">
              <MaskedText as="h4" className="text-3xl md:text-4xl font-black uppercase mb-8 md:mb-12 tracking-tighter">Brand Storytelling</MaskedText>
              <MaskedText as="p" delay={0.2} className="text-white/70 text-xl md:text-2xl leading-relaxed max-w-2xl font-light italic">
                "Swad se bhara, pyaar se bana..." — We don't just engineer tools; we cultivate emotional resonance.
              </MaskedText>
            </div>
          </div>
        </div>
      </section>

      {/* 6. TESTIMONIALS */}
      <section className="py-24 md:py-48 px-6 md:px-8 bg-[#2196F3] text-black">
        <div className="max-w-5xl mx-auto text-center">
          <MaskedText as="span" className="text-[10px] font-black uppercase tracking-[0.4em] md:tracking-[0.5em] mb-12 md:mb-16 block opacity-60">
            Direct Impact
          </MaskedText>
          <div className="space-y-8 md:space-y-12">
            <MaskedText as="p" className="text-2xl md:text-5xl font-black uppercase tracking-tighter leading-tight italic px-4 md:px-0">
              "{testimonials[0].quote}"
            </MaskedText>
            <MaskedText as="cite" delay={0.1} className="block not-italic font-black uppercase tracking-[0.3em] md:tracking-[0.4em] text-[10px] opacity-60">
              — {testimonials[0].author}
            </MaskedText>
          </div>
        </div>
      </section>

      {/* 7. FAQ */}
      <section className="py-24 md:py-48 px-6 md:px-8">
        <div className="max-w-3xl mx-auto">
          <MaskedText
            as="h2"
            className="text-4xl md:text-7xl font-black uppercase tracking-tighter mb-20 md:mb-32 text-center"
          >
            Common <span className="text-[#2196F3]">Queries</span>
          </MaskedText>

          <div className="space-y-4 md:space-y-6">
            {faqs.map((f, i) => {
              const isOpen = activeFaq === i

              return (
                <div
                  key={i}
                  className="border border-white/10 rounded-2xl md:rounded-3xl bg-white/[0.01]"
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : i)}
                    className="w-full p-6 md:p-10 text-left flex justify-between items-center group"
                  >
                    <MaskedText
                      as="span"
                      className="font-black uppercase tracking-widest text-[10px] md:text-sm group-hover:text-[#2196F3] transition-colors"
                    >
                      {f.q}
                    </MaskedText>

                    <span
                      className={`text-[#2196F3] text-2xl md:text-3xl font-light transition-transform duration-300 ${isOpen ? "rotate-45" : ""
                        }`}
                    >
                      +
                    </span>
                  </button>

                  {/* CONTENT */}
                  <div
                    className={`grid transition-all duration-300 ease-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-6 md:px-10 pb-6 md:pb-10 text-white/40 text-xs md:text-sm leading-relaxed max-w-2xl">
                        {f.a}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>


      {/* FOOTER */}
      <section className="py-24 md:py-48 px-6 md:px-8 border-t border-white/5 text-center">
        <div className="max-w-4xl mx-auto">
          <MaskedText as="h2" className="text-5xl md:text-[12vw] font-black uppercase tracking-tighter leading-none mb-12 md:mb-20">
            Let's <span className="text-[#2196F3]">Push.</span>
          </MaskedText>

          <div className="flex flex-col items-center gap-12">
            <Link
              to="/contact"
              className="px-12 md:px-24 py-6 md:py-10 bg-[#2196F3] text-black font-black uppercase tracking-[0.3em] md:tracking-[0.4em] text-sm md:text-xl hover:scale-105 active:scale-95 transition-all shadow-[0_0_60px_-15px_#2196F3]"
            >
              Contact
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
