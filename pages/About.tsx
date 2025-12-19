
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="pt-32 pb-24 px-8 md:px-16 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <header className="mb-24">
          <span className="text-blue-500 text-xs font-bold tracking-[0.4em] uppercase mb-4 block">Our Story</span>
          <h1 className="text-6xl md:text-9xl font-black uppercase tracking-tighter font-heading leading-none">
            Digital <br />Architects.
          </h1>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-24 items-start mb-32">
            <div className="md:col-span-2 text-3xl md:text-5xl font-light leading-tight text-white/90 font-heading">
                We are <span className="text-blue-500 font-black">nerdtech</span>—a focused, expert team dedicated to engineering high-performance digital solutions and crafting compelling brand narratives.
            </div>
            <div className="space-y-8">
                <p className="text-white/50 leading-relaxed">
                    Born from a passion for precision and a love for aesthetic brilliance, nerdtech bridge the gap between technical complexity and human connection.
                </p>
                <p className="text-white/50 leading-relaxed">
                    We don't just build apps or design logos; we architect experiences that drive measurable success for our partners.
                </p>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 py-24 border-t border-white/10">
            <div>
                <h3 className="text-blue-500 font-bold uppercase tracking-[0.3em] mb-6">Our Mission</h3>
                <p className="text-white/70 leading-relaxed">To be the strategic partners for impactful innovation, transforming ambitious ideas into digital reality.</p>
            </div>
            <div>
                <h3 className="text-blue-500 font-bold uppercase tracking-[0.3em] mb-6">Our Values</h3>
                <p className="text-white/70 leading-relaxed">We value transparency, technical rigor, and bold creativity. We believe the best solutions come from the intersection of logic and imagination.</p>
            </div>
            <div>
                <h3 className="text-blue-500 font-bold uppercase tracking-[0.3em] mb-6">Our Culture</h3>
                <p className="text-white/70 leading-relaxed">Emphasizing collaboration, continuous learning, and client success. We operate as an extension of your team, not just a vendor.</p>
            </div>
        </div>

        <div className="relative h-[60vh] overflow-hidden grayscale hover:grayscale-0 transition-all duration-1000 mt-24">
            <img 
                src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=1600" 
                alt="Workspace" 
                className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
        </div>
      </div>
    </div>
  );
};

export default About;
