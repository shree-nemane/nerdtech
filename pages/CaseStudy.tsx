import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, Variants } from 'framer-motion';
import { projects } from '../data/projects';
import MaskedText from '../components/MaskedText';
import { ProjectCategory } from '../types';

const CaseStudy: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const projectIndex = projects.findIndex((p) => p.slug === slug);
  const project = projects[projectIndex];

  if (!project) return null;

  const revealVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] }
    },
  };

  const isBranding = project.category === ProjectCategory.Branding;

  return (
    <div className="bg-[#000000] min-h-screen text-[#FFFFFF] selection:bg-[#2196F3] selection:text-white">

      {/* SECTION A: HERO */}
      <section className="relative h-[80vh] md:h-[90vh] flex flex-col items-center justify-center px-6 md:px-8 text-center overflow-hidden">
        <motion.div
          initial={{ scale: 1.2, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.3 }}
          transition={{ duration: 2.5, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
        >
          <img src={project.heroImage} className="w-full h-full object-cover grayscale" alt="" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/80 to-black" />

        <div className="relative z-10 max-w-7xl w-full">
          <MaskedText
            priority
            as="h1"
            duration={1.5}
            className="text-[10vw] md:text-[8vw] font-black uppercase tracking-tighter leading-tight md:leading-[0.85] mb-8 md:mb-12"
          >
            {project.title}
          </MaskedText>
          <div className="flex flex-col items-center gap-4 md:gap-6">
            <MaskedText
              priority
              delay={0.5}
              as="p"
              className="text-[10px] md:text-sm font-black text-[#2196F3] uppercase tracking-[0.1em] md:tracking-[0.8em] max-w-[90vw] md:max-w-3xl mx-auto leading-relaxed"
            >
              {project.resultHeadline}
            </MaskedText>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: 60 }}
              transition={{ delay: 1, duration: 1 }}
              className="h-[1px] bg-white/20"
            />
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/4 flex flex-col items-center gap-3 md:gap-4"
        >
          <span className="text-[7px] md:text-[8px] font-black uppercase tracking-[0.4em] md:tracking-[0.5em] text-white/20">Case Overview</span>
          <div
            className="w-[2px] md:w-[3px] h-12 md:h-20 rounded-full animate-pulse"
            style={{
              background: 'linear-gradient(to bottom, #2196F3, rgba(33,150,243,0.35), transparent)',
              boxShadow: '0 4px 20px rgba(33,150,243,0.12)',
            }}
          />
        </motion.div>
      </section>

      <div className="max-w-7xl mx-auto px-6 md:px-16 pb-24 md:pb-48">

        {/* SECTION B: PROJECT INTRO & SPECS */}
        <section className="py-24 md:py-40 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 border-b border-white/5">
          <div className="lg:col-span-8">
            <MaskedText as="span" className="text-[#2196F3] font-black uppercase tracking-[0.4em] md:tracking-[0.5em] text-[8px] md:text-[10px] mb-8 md:mb-12 block font-mono-industrial">
              [ 01 / THE CHALLENGE ]
            </MaskedText>
            <MaskedText as="h2" className="text-4xl md:text-7xl font-black uppercase tracking-tighter mb-8 md:mb-16 leading-[0.9]">
              Strategic <br />Context.
            </MaskedText>
            <MaskedText as="p" className="text-white/60 text-lg md:text-2xl leading-relaxed max-w-3xl font-light italic">
              {project.challenge}
            </MaskedText>
          </div>
          <motion.div
            variants={revealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="lg:col-span-4 bg-white/[0.02] border border-white/10 p-8 md:p-12 rounded-[1.5rem] md:rounded-[2rem] lg:self-start backdrop-blur-sm"
          >
            <h4 className="text-white font-black uppercase tracking-[0.2em] md:tracking-[0.3em] text-[8px] md:text-[9px] mb-8 md:mb-12 border-b border-white/10 pb-4 md:pb-6 opacity-30 font-mono-industrial">MISSION_PARAMETERS</h4>
            <div className="space-y-8 md:space-y-12">
              {[
                { label: 'DOMAIN', value: project.industry },
                { label: 'REGION', value: project.location },
                { label: 'CORE_STACK', value: project.techStack.join(' • ') }
              ].map((spec, i) => (
                <div key={i} className="flex flex-col gap-2">
                  <span className="text-[#2196F3] text-[7px] md:text-[8px] uppercase font-black tracking-[0.3em] md:tracking-[0.4em] font-mono-industrial">{spec.label}</span>
                  <span className="text-white text-[12px] md:text-sm font-black uppercase tracking-widest leading-snug">{spec.value}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* SECTION C: THE EXECUTION (Tailored for Branding or Engineering) */}
        <section className="py-24 md:py-40 border-b border-white/5">
          <MaskedText as="span" className="text-[#2196F3] font-black uppercase tracking-[0.4em] md:tracking-[0.5em] text-[8px] md:text-[10px] mb-12 md:mb-24 block font-mono-industrial">
            [ 02 / {isBranding ? 'VISUAL STRATEGY' : 'THE ARCHITECTURE'} ]
          </MaskedText>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-32">
            {/* Left Column: Logic/Foundations */}
            <div className="space-y-12 md:space-y-20">
              <div className="flex items-center gap-6 md:gap-8">
                <div className="w-12 md:w-16 h-[1px] bg-[#2196F3]" />
                <MaskedText as="h3" className="text-3xl md:text-4xl font-black uppercase tracking-tighter">
                  {isBranding ? 'Foundations' : 'The Logic'}
                </MaskedText>
              </div>
              <MaskedText as="p" className="text-white/50 text-base md:text-lg leading-relaxed max-w-xl">
                {isBranding ? project.brandingApproach : project.engineeringApproach}
              </MaskedText>
              <ul className="space-y-8 md:space-y-12">
                {(isBranding ? project.brandingDetails : project.engineeringDetails)?.map((detail, i) => (
                  <motion.li
                    key={i}
                    variants={revealVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.15 }}
                    className="flex gap-6 md:gap-10 group"
                  >
                    <span className="text-[#2196F3] font-black text-2xl md:text-3xl leading-none opacity-40 group-hover:opacity-100 transition-opacity">//</span>
                    <span className="text-white/80 text-sm md:text-base leading-relaxed group-hover:text-white transition-colors">{detail}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Right Column: Execution/Artistry */}
            <div className="space-y-12 md:space-y-20">
              <div className="flex items-center gap-6 md:gap-8">
                <div className="w-12 md:w-16 h-[1px] bg-white" />
                <MaskedText as="h3" className="text-3xl md:text-4xl font-black uppercase tracking-tighter">
                  {isBranding ? 'Refinement' : 'The Soul'}
                </MaskedText>
              </div>
              <MaskedText as="p" className="text-white/50 text-base md:text-lg leading-relaxed max-w-xl">
                {isBranding ? "Our brand-led engineering process focuses on performance and high-fidelity output." : "Designing with human narrative in mind to ensure technical tools have emotional resonance."}
              </MaskedText>
              <ul className="space-y-8 md:space-y-12">
                {(isBranding ? [
                  "High-resolution asset export protocols",
                  "Consistency across all touchpoints",
                  "Emotional connection through color"
                ] : [
                  "Consistent visual language",
                  "Engagement-led UI patterns",
                  "Impact-focused storytelling"
                ]).map((detail, i) => (
                  <motion.li
                    key={i}
                    variants={revealVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.15 }}
                    className="flex gap-6 md:gap-10 group"
                  >
                    <span className="text-white font-black text-2xl md:text-3xl leading-none opacity-40 group-hover:opacity-100 transition-opacity">//</span>
                    <span className="text-white/80 text-sm md:text-base leading-relaxed group-hover:text-white transition-colors">{detail}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* SECTION D: BRAND IDENTITY VISUALS (Dedicated Branding Presentation) */}
        {isBranding && (
          <section className="py-24 md:py-40 border-b border-white/5">
            <div className="mb-16 md:mb-24">
              <MaskedText as="span" className="text-[#2196F3] font-black uppercase tracking-[0.4em] md:tracking-[0.5em] text-[8px] md:text-[10px] mb-8 md:mb-12 block font-mono-industrial">
                [ 03 / IDENTITY SYSTEM ]
              </MaskedText>
              <MaskedText as="h2" className="text-4xl md:text-7xl font-black uppercase tracking-tighter mb-12 md:mb-16 leading-[0.9]">
                Brand Language <br />Systems.
              </MaskedText>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Color Palette Display */}
              <motion.div
                variants={revealVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="bg-white/5 p-8 md:p-12 rounded-[1.5rem] md:rounded-[2rem] border border-white/10 flex flex-col justify-between"
              >
                <div>
                  <h4 className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-white/30 mb-6 md:mb-8 font-mono-industrial">01_COLOR_PALETTE</h4>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-full bg-[#2196F3] shadow-[0_0_20px_rgba(33,150,243,0.4)]" />
                    <div className="w-12 h-12 rounded-full bg-white/90" />
                    <div className="w-12 h-12 rounded-full bg-[#111111] border border-white/10" />
                  </div>
                </div>
                <p className="mt-8 text-[11px] md:text-xs text-white/40 leading-relaxed italic">A palette curated for deep contrast and premium digital presence.</p>
              </motion.div>

              {/* Logo Archetype Display */}
              <motion.div
                variants={revealVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="lg:col-span-2 bg-white/5 p-8 md:p-12 rounded-[1.5rem] md:rounded-[2rem] border border-white/10"
              >
                <h4 className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-white/30 mb-8 md:mb-12 font-mono-industrial">02_LOGO_ARCHETYPE</h4>
                <div className="flex flex-col md:flex-row items-center justify-around gap-8 md:gap-12">
                  <div className="text-center opacity-20 scale-75 grayscale">
                    <div className="w-24 h-24 md:w-32 md:h-32 flex items-center justify-center border border-white/10 rounded-full">
                      <span className="font-black text-xl italic tracking-tighter">Old</span>
                    </div>
                  </div>
                  <div className="w-12 h-[1px] bg-white/10 hidden md:block" />
                  <div className="text-center">
                    <div className="w-40 h-40 md:w-56 md:h-56 flex items-center justify-center border border-[#2196F3]/30 rounded-[2.5rem] md:rounded-[3.5rem] bg-white/[0.02] shadow-[0_0_50px_rgba(33,150,243,0.1)]">
                      <span className="font-black text-4xl md:text-5xl uppercase tracking-tighter text-[#2196F3]">{project.title.substring(0, 2)}</span>
                    </div>
                    <span className="block mt-6 text-[8px] uppercase tracking-widest text-[#2196F3]/60 font-black">Final Signature</span>
                  </div>
                </div>
              </motion.div>

              {/* Typography / Assets */}
              <motion.div
                variants={revealVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="md:col-span-2 lg:col-span-3 bg-white/5 p-8 md:p-12 rounded-[2rem] md:rounded-[2.5rem] border border-white/10"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div>
                    <h4 className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-white/30 mb-8 font-mono-industrial">03_TYPOGRAPHY_SPECIMEN</h4>
                    <p className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-4">{project.title}</p>
                    <p className="font-mono-industrial text-[#2196F3] tracking-widest leading-relaxed
                      text-[9px] sm:text-[10px] md:text-xs
                      break-all sm:break-normal
                    ">
                      ABCDEFGHIJKLMNOPQRSTUVWXYZ <br />
                      <span className="hidden sm:inline"> </span>
                      abcdefghijklmnopqrstuvwxyz <br />
                      <span className="hidden sm:inline"> </span>
                      0123456789 / @#$%^&*
                    </p>

                  </div>
                  <div className="flex flex-col justify-center">
                    <p className="text-white/40 text-[12px] md:text-sm leading-relaxed max-w-md">
                      The typographic choice emphasizes {isBranding ? 'architectural structure and clarity' : 'technical precision and modernism'}, providing a timeless foundation for the brand.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>
        )}

        {/* SECTION E: EVIDENCE (GALLERY) */}
        <section className="py-24 md:py-40">
          <div className="mb-16 md:mb-32 text-center">
            <MaskedText as="span" className="text-[#2196F3] font-black uppercase tracking-[0.4em] md:tracking-[0.5em] text-[8px] md:text-[10px] mb-8 md:mb-12 block font-mono-industrial">
              [ 04 / {isBranding ? 'BRAND EVIDENCE' : 'TECHNICAL EVIDENCE'} ]
            </MaskedText>
            <MaskedText as="h2" className="text-4xl md:text-9xl font-black uppercase tracking-tighter leading-[0.9] md:leading-none">
              High-Fidelity <br />Execution.
            </MaskedText>
          </div>

          <div className="space-y-24 md:space-y-48">
            {project.gallery.map((img, i) => (
              <motion.div
                key={i}
                variants={revealVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="group relative"
              >
                <div className="aspect-[16/9] md:aspect-[21/9] overflow-hidden rounded-[2rem] md:rounded-[4rem] bg-white/[0.02] border border-white/10 mb-8 md:mb-16 shadow-[0_0_100px_-30px_rgba(33,150,243,0.1)]">
                  <img
                    src={img}
                    className="w-full h-full object-cover grayscale md:group-hover:grayscale-0 transition-all duration-[2s] md:group-hover:scale-105"
                    alt={project.galleryCaptions[i]}
                  />
                </div>
                <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12 px-4 md:px-12">
                  <div className="hidden md:block w-32 h-[1px] bg-white/10" />
                  <MaskedText as="p" className="text-white/40 text-[8px] md:text-[10px] font-black uppercase tracking-[0.4em] md:tracking-[0.6em] text-center max-w-xl font-mono-industrial">
                    {project.galleryCaptions[i]}
                  </MaskedText>
                  <div className="hidden md:block w-32 h-[1px] bg-white/10" />
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* SECTION F: IMPACT */}
        <section className="py-24 md:py-40 border-t border-white/5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8 mb-32 md:mb-56">
            {project.stats.map((stat, i) => (
              <motion.div
                key={i}
                variants={revealVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="text-center p-10 md:p-16 bg-white/[0.01] border border-white/5 rounded-[2rem] md:rounded-[3rem] group hover:border-[#2196F3]/40 transition-all duration-1000 overflow-hidden"
              >
                <span className="block text-4xl md:text-7xl font-black uppercase tracking-tighter text-[#2196F3] mb-4 md:mb-6 group-hover:scale-105 transition-transform duration-1000">
                  {stat.value}
                </span>
                <span className="block text-[8px] md:text-[10px] font-black uppercase tracking-[0.3em] md:tracking-[0.4em] text-white/20 group-hover:text-white/50 transition-colors font-mono-industrial">
                  // {stat.label}
                </span>
              </motion.div>
            ))}
          </div>

          <motion.div
            variants={revealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="max-w-6xl mx-auto text-center py-16 md:py-24 relative"
          >
            <div className="text-[#2196F3] text-[120px] md:text-[200px] font-black mb-8 md:mb-16 opacity-5 font-serif leading-none absolute -top-10 md:-top-20 left-1/2 -translate-x-1/2 select-none">“</div>
            <p className="text-2xl md:text-7xl font-black uppercase tracking-tighter leading-[1] md:leading-[0.9] mb-16 md:mb-24 text-white/90 italic px-4 md:px-0">
              "{project.testimonial.quote}"
            </p>
            <div className="flex flex-col items-center gap-6 md:gap-8">
              <cite className="not-italic text-[10px] md:text-xs font-black uppercase tracking-[0.6em] md:tracking-[0.8em] text-[#2196F3] font-mono-industrial">
                — {project.testimonial.author}
              </cite>
              <div className="w-16 md:w-24 h-[1px] bg-white/10" />
            </div>
          </motion.div>
        </section>

        {/* SECTION G: NAVIGATION */}
        <section className="pt-24 md:pt-40 flex flex-col items-center gap-16 md:gap-24 border-t border-white/5">
          <div className="text-center space-y-6 md:space-y-8">
            <span className="text-white/20 text-[8px] md:text-[10px] uppercase font-black tracking-[0.6em] md:tracking-[0.8em] block font-mono-industrial">NEXT_OBJECTIVE</span>
            <Link
              to={`/projects/${projects[(projectIndex + 1) % projects.length].slug}`}
              className="text-4xl md:text-[10vw] font-black uppercase tracking-tighter hover:text-[#2196F3] transition-all duration-700 hover:scale-105 inline-block leading-none"
            >
              {projects[(projectIndex + 1) % projects.length].title} →
            </Link>
          </div>

          <Link
            to="/projects"
            className="group flex items-center gap-4 md:gap-6 text-white/30 hover:text-[#2196F3] uppercase tracking-[0.4em] md:tracking-[0.6em] font-black text-[8px] md:text-[10px] transition-colors font-mono-industrial"
          >
            <div className="w-8 md:w-12 h-[1px] bg-white/10 group-hover:w-16 md:group-hover:w-20 group-hover:bg-[#2196F3] transition-all" />
            TERMINATE_SESSION / RETURN_TO_CONTROL
          </Link>
        </section>
      </div>
    </div>
  );
};

export default CaseStudy;
