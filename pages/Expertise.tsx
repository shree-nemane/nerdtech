
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import MaskedText from '../components/MaskedText';

const Expertise: React.FC = () => {
  const [hoveredItem, setHoveredItem] = useState<{ id: string; type: 'code' | 'mood'; content: string } | null>(null);

  const engineeringItems = [
    {
      id: 'fastapi',
      title: 'Asynchronous API Design (FastAPI)',
      desc: 'Built for sub-second latency and high concurrency in real-time tracking.',
      code: 'from fastapi import FastAPI\n\napp = FastAPI()\n\n@app.get("/sync")\nasync def realtime():\n    return {"status": "optimized"}'
    },
    {
      id: 'django',
      title: 'Scalable Backend Systems (Django)',
      desc: 'Enterprise-grade security and robust data modeling for complex operations.',
      code: 'class Livestock(models.Model):\n    uuid = models.UUIDField(primary_key=True)\n    lineage = models.JSONField()\n    status = "Active"'
    },
    {
      id: 'react',
      title: 'Immersive Frontends (React)',
      desc: 'Performance-optimized UI for seamless user journeys and complex dashboards.',
      code: 'const MissionControl = () => {\n  const [data, dispatch] = \n    useReducer(reducer, init);\n  return <Dashboard />\n}'
    }
  ];

  const brandingItems = [
    {
      id: 'identity',
      title: 'Strategic Identity Design',
      desc: 'Crafting visual systems that define market leaders and evoke trust.',
      image: 'https://images.unsplash.com/photo-1586717791821-3f44a563eb4c?auto=format&fit=crop&q=80&w=400'
    },
    {
      id: 'storytelling',
      title: 'Narrative Storytelling',
      desc: 'Converting abstract technical features into human-centric brand stories.',
      image: 'https://images.unsplash.com/photo-1512486130939-2c4f79935e4f?auto=format&fit=crop&q=80&w=400'
    },
    {
      id: 'growth',
      title: 'Ecosystem Growth',
      desc: 'Social strategy and content architecture for immediate market dominance.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=400'
    }
  ];

  const techStack = [
    { category: 'Frontend', items: ['React.js', 'Next.js', 'Tailwind CSS', 'Framer Motion', 'Redux Toolkit'] },
    { category: 'Backend', items: ['FastAPI', 'Python Django', 'Node.js', 'GraphQL', 'WebSockets'] },
    { category: 'Database', items: ['PostgreSQL', 'Redis', 'PostGIS', 'MongoDB', 'Supabase'] },
    { category: 'Infrastructure', items: ['AWS', 'Docker', 'Nginx', 'GitHub Actions', 'Vercel'] }
  ];

  const securityPoints = [
    { title: 'Code Rigor', desc: 'Standardized linting and peer-review protocols for bulletproof logic.' },
    { title: 'Security Audits', desc: 'Penetration testing and regular vulnerability assessments.' },
    { title: 'Data Sovereignty', desc: 'Compliant architecture for international data residency standards.' },
    { title: 'CI/CD Excellence', desc: 'Automated testing and zero-downtime deployment pipelines.' }
  ];

  return (
    <div className="min-h-screen bg-black pt-24 md:pt-40 pb-16 md:pb-20 px-6 md:px-16 selection:bg-[#2196F3] relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/2 h-screen bg-[#2196F3]/[0.02] -skew-x-12 transform translate-x-1/2 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* HEADER SECTION */}
        <header className="mb-24 md:mb-40 border-b border-white/5 pb-16 md:pb-20">
          <MaskedText priority as="span" className="text-[#2196F3] font-black uppercase tracking-[0.4em] md:tracking-[0.6em] text-[8px] md:text-[10px] mb-6 md:mb-8 block font-mono-industrial">
            [ CAPABILITIES_MANIFEST ]
          </MaskedText>
          <MaskedText priority as="h1" className="text-4xl md:text-[8vw] font-black uppercase leading-[0.9] md:leading-[0.85] tracking-tighter mb-8 md:mb-12">
            Precision Architecture. <br /> Strategic <span className="text-[#2196F3]">Mastery.</span>
          </MaskedText >
          <MaskedText priority delay={0.4} as="p" className="text-base md:text-3xl font-light text-white/30 uppercase tracking-[0.15em] md:tracking-[0.2em] max-w-4xl leading-snug md:leading-tight">
            Deploying mission-critical digital infrastructure that bridges technical complexity and market dominance.
          </MaskedText>
        </header>

        {/* 1. THE DUALITY GRID */}
        <section className="mb-32 md:mb-60">
          <div className="grid grid-cols-1 lg:grid-cols-2 border border-white/5 rounded-[1.5rem] md:rounded-[3rem] overflow-hidden bg-white/[0.01] backdrop-blur-sm">
            {/* COLUMN 1: THE LOGIC */}
            <div className="p-8 md:p-16 lg:p-24 border-b lg:border-b-0 lg:border-r border-white/5">
              <div className="flex items-center gap-4 md:gap-6 mb-12 md:mb-20">
                <div className="w-8 md:w-12 h-[1px] bg-[#2196F3]" />
                <h2 className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.4em] md:tracking-[0.5em] text-[#2196F3] font-mono-industrial">THE_LOGIC</h2>
              </div>
              
              <div className="space-y-16 md:space-y-24">
                {engineeringItems.map((item) => (
                  <motion.div 
                    key={item.id} 
                    className="group cursor-none"
                    onMouseEnter={() => setHoveredItem({ id: item.id, type: 'code', content: item.code })}
                    onMouseLeave={() => setHoveredItem(null)}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    // Handle touch for mobile to show the previews
                    onClick={() => setHoveredItem(hoveredItem?.id === item.id ? null : { id: item.id, type: 'code', content: item.code })}
                  >
                    <h3 className="text-[8px] md:text-[9px] font-black uppercase tracking-[0.3em] md:tracking-[0.4em] text-white/20 mb-3 md:mb-6 group-hover:text-[#2196F3] transition-colors font-mono-industrial">
                      // {item.title}
                    </h3>
                    <p className="text-xl md:text-4xl font-black leading-tight md:leading-none tracking-tighter text-white/80 max-w-md group-hover:text-white transition-colors">
                      {item.desc}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* COLUMN 2: THE SOUL */}
            <div className="p-8 md:p-16 lg:p-24">
              <div className="flex items-center gap-4 md:gap-6 mb-12 md:mb-20">
                <div className="w-8 md:w-12 h-[1px] bg-white" />
                <h2 className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.4em] md:tracking-[0.5em] text-white font-mono-industrial">THE_SOUL</h2>
              </div>

              <div className="space-y-16 md:space-y-24">
                {brandingItems.map((item) => (
                  <motion.div 
                    key={item.id} 
                    className="group cursor-none"
                    onMouseEnter={() => setHoveredItem({ id: item.id, type: 'mood', content: item.image })}
                    onMouseLeave={() => setHoveredItem(null)}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    onClick={() => setHoveredItem(hoveredItem?.id === item.id ? null : { id: item.id, type: 'mood', content: item.image })}
                  >
                    <h3 className="text-[8px] md:text-[9px] font-black uppercase tracking-[0.3em] md:tracking-[0.4em] text-white/20 mb-3 md:mb-6 group-hover:text-[#2196F3] transition-colors font-mono-industrial">
                      // {item.title}
                    </h3>
                    <p className="text-xl md:text-4xl font-black leading-tight md:leading-none tracking-tighter text-white/80 max-w-md group-hover:text-white transition-colors">
                      {item.desc}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 2. CORE TECHNOLOGY ECOSYSTEM */}
        <section className="mb-32 md:mb-60">
          <MaskedText as="h2" className="text-3xl md:text-6xl font-black uppercase tracking-tighter mb-12 md:mb-24 px-2">
            Technical <span className="text-[#2196F3]">Ecosystem.</span>
          </MaskedText>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 px-2 md:px-0">
            {techStack.map((stack, idx) => (
              <motion.div 
                key={stack.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white/[0.02] border border-white/5 p-8 md:p-12 rounded-[1.5rem] md:rounded-[2rem] hover:border-[#2196F3]/30 transition-all duration-500 group"
              >
                <span className="text-[8px] md:text-[9px] font-black uppercase tracking-[0.4em] md:tracking-[0.5em] text-[#2196F3] mb-8 md:mb-12 block font-mono-industrial">{stack.category}</span>
                <ul className="space-y-4 md:space-y-6">
                  {stack.items.map((item, i) => (
                    <li key={item} className="flex items-center gap-3 md:gap-4">
                      <div className="w-1.5 h-1.5 rounded-full bg-white/10 group-hover:bg-[#2196F3] transition-colors" />
                      <span className="text-[11px] md:text-sm font-bold uppercase tracking-widest text-white/40 group-hover:text-white/80 transition-colors">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 3. VERTICAL INTELLIGENCE */}
        <section className="mb-32 md:mb-60 py-24 md:py-40 border-y border-white/5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 md:gap-20 items-center">
            <div className="lg:col-span-5 px-2">
              <MaskedText as="h2" className="text-3xl md:text-6xl font-black uppercase tracking-tighter mb-6 md:mb-10 leading-none">
                Vertical <br />Intelligence.
              </MaskedText>
              <MaskedText as="p" className="text-white/40 text-base md:text-xl leading-relaxed max-w-md">
                We don't just write code; we solve industry-specific operational nightmares with technical precision.
              </MaskedText>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8 px-2">
              {[
                { title: 'Manufacturing', desc: 'QR-based real-time tracking and automated facility throughput audits.' },
                { title: 'Agriculture', desc: 'Offline-first livestock management and geospatial geofencing solutions.' },
                { title: 'Food Tech', desc: 'Scalable culinary CMS and emotional identity systems for food delivery.' },
                { title: 'Logistics', desc: 'Low-latency route optimization and real-time inventory synchronization.' }
              ].map((industry, i) => (
                <motion.div 
                  key={industry.title}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="p-8 md:p-10 border border-white/5 rounded-[1.5rem] md:rounded-[2rem] bg-white/[0.01] group hover:bg-[#2196F3] transition-all duration-700"
                >
                  <h4 className="text-lg md:text-xl font-black uppercase tracking-widest mb-3 md:mb-4 group-hover:text-black transition-colors">{industry.title}</h4>
                  <p className="text-[12px] md:text-sm text-white/40 group-hover:text-black/70 transition-colors leading-relaxed">{industry.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. OPERATIONAL RIGOR */}
        <section className="mb-32 md:mb-60">
          <MaskedText as="h2" className="text-3xl md:text-6xl font-black uppercase tracking-tighter mb-16 md:mb-32 text-center">
            Operational <span className="text-[#2196F3]">Rigor.</span>
          </MaskedText>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 relative px-2">
            {securityPoints.map((item, i) => (
              <motion.div 
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="p-8 md:p-12 border border-white/5 rounded-[2rem] md:rounded-[3rem] bg-white/[0.01] group hover:border-[#2196F3]/40 transition-all duration-700"
              >
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-black border border-white/10 flex items-center justify-center font-black text-[10px] md:text-xs text-[#2196F3] mb-6 md:mb-8 group-hover:scale-110 group-hover:bg-[#2196F3] group-hover:text-black transition-all duration-500">
                  0{i + 1}
                </div>
                <h3 className="text-lg md:text-xl font-black uppercase tracking-[0.15em] md:tracking-[0.2em] mb-3 md:mb-4 group-hover:text-[#2196F3] transition-colors">{item.title}</h3>
                <p className="text-[12px] md:text-sm text-white/30 leading-relaxed group-hover:text-white/70 transition-colors">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* WHY NERDTECH FOOTER */}
        <section className="mb-24 md:mb-40 pt-24 md:pt-32 border-t border-white/10 px-2">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-20 items-center">
            <div>
               <MaskedText as="h2" className="text-3xl md:text-6xl font-black uppercase tracking-tighter text-[#2196F3] mb-6 md:mb-8 leading-[0.9]">
                 Special Ops <br />Development.
               </MaskedText>
               <MaskedText as="p" className="text-lg md:text-3xl font-light leading-snug text-white/40 italic">
                 We are a strike team of <span className="text-white font-black">25 senior architects</span> working across India and the USA. No fluff. Just high-impact digital delivery.
               </MaskedText>
            </div>
            <div className="flex flex-col gap-10 md:gap-12 lg:items-end">
               <div className="flex gap-12 md:gap-16">
                  <div className="text-center">
                    <span className="block text-4xl md:text-6xl font-black text-white mb-1 md:mb-2">25+</span>
                    <span className="text-[7px] md:text-[9px] font-black uppercase tracking-[0.4em] md:tracking-[0.5em] text-white/20 font-mono-industrial">RECRUITED_EXPERTS</span>
                  </div>
                  <div className="text-center">
                    <span className="block text-4xl md:text-6xl font-black text-white mb-1 md:mb-2">100%</span>
                    <span className="text-[7px] md:text-[9px] font-black uppercase tracking-[0.4em] md:tracking-[0.5em] text-white/20 font-mono-industrial">RETENTION_RATE</span>
                  </div>
               </div>
               <Link 
                to="/contact"
                className="group w-full md:w-auto flex items-center justify-center md:justify-start gap-4 md:gap-6 text-[10px] md:text-[11px] font-black uppercase tracking-[0.4em] md:tracking-[0.5em] text-[#2196F3] border border-[#2196F3]/30 px-8 md:px-12 py-5 md:py-6 hover:bg-[#2196F3] hover:text-black transition-all duration-500"
               >
                 Initiate Collaboration
                 <span className="group-hover:translate-x-2 transition-transform">→</span>
               </Link>
            </div>
          </div>
        </section>
      </div>

      {/* INTERACTIVE OVERLAY BOX - Adjusted for mobile position or hidden */}
      <AnimatePresence>
        {hoveredItem && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed bottom-6 right-6 left-6 md:left-auto md:bottom-12 md:right-12 z-[100] pointer-events-none"
          >
            <div className="w-full md:w-80 bg-[#111] border border-white/10 p-6 md:p-8 rounded-[1.5rem] md:rounded-[2rem] shadow-[0_0_80px_-20px_rgba(33,150,243,0.3)] overflow-hidden backdrop-blur-xl">
              <div className="flex items-center justify-between mb-4 md:mb-6">
                <span className="text-[7px] md:text-[9px] font-black uppercase tracking-[0.5em] md:tracking-[0.6em] text-white/20 font-mono-industrial">
                  {hoveredItem.type === 'code' ? 'SOURCE_CODE_FRAG' : 'BRAND_MOOD_ASSET'}
                </span>
                <div className={`w-1.5 h-1.5 md:w-2 md:h-2 rounded-full ${hoveredItem.type === 'code' ? 'bg-[#2196F3]' : 'bg-white'} animate-pulse`} />
              </div>
              
              {hoveredItem.type === 'code' ? (
                <div className="p-3 md:p-4 bg-black/40 rounded-lg md:rounded-xl">
                  <pre className="text-[8px] md:text-[10px] font-mono-industrial text-[#2196F3] leading-relaxed whitespace-pre-wrap">
                    {hoveredItem.content}
                  </pre>
                </div>
              ) : (
                <div className="aspect-square w-full rounded-xl md:rounded-2xl overflow-hidden grayscale">
                  <img 
                    src={hoveredItem.content} 
                    alt="Moodboard" 
                    className="w-full h-full object-cover opacity-80"
                  />
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Expertise;
