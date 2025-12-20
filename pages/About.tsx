import React from 'react';

const About: React.FC = () => {
  return (
    <div className="pt-24 sm:pt-32 pb-16 sm:pb-24 px-6 sm:px-8 md:px-12 lg:px-16 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <header className="mb-16 sm:mb-24">
          <span className="text-blue-500 text-xs font-bold tracking-[0.4em] uppercase mb-4 block">Our Story</span>
          <h1 className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-black uppercase tracking-tighter font-heading leading-none">
            Digital <br />Architects.
          </h1>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 sm:gap-12 md:gap-24 items-start mb-24 sm:mb-32">
            <div className="sm:col-span-2 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light leading-tight text-white/90 font-heading">
                We are <span className="text-blue-500 font-black">nerdtech</span>—a focused, expert team dedicated to engineering high-performance digital solutions and crafting compelling brand narratives.
            </div>
            <div className="space-y-6 sm:space-y-8">
                <p className="text-white/50 leading-relaxed">
                    Born from a passion for precision and a love for aesthetic brilliance, nerdtech bridge the gap between technical complexity and human connection.
                </p>
                <p className="text-white/50 leading-relaxed">
                    We don't just build apps or design logos; we architect experiences that drive measurable success for our partners.
                </p>
            </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 md:gap-12 py-16 sm:py-24 border-t border-white/10">
            <div>
                <h3 className="text-blue-500 font-bold uppercase tracking-[0.3em] mb-4 sm:mb-6">Our Mission</h3>
                <p className="text-white/70 leading-relaxed">To be the strategic partners for impactful innovation, transforming ambitious ideas into digital reality.</p>
            </div>
            <div>
                <h3 className="text-blue-500 font-bold uppercase tracking-[0.3em] mb-4 sm:mb-6">Our Values</h3>
                <p className="text-white/70 leading-relaxed">We value transparency, technical rigor, and bold creativity. We believe the best solutions come from the intersection of logic and imagination.</p>
            </div>
            <div>
                <h3 className="text-blue-500 font-bold uppercase tracking-[0.3em] mb-4 sm:mb-6">Our Culture</h3>
                <p className="text-white/70 leading-relaxed">Emphasizing collaboration, continuous learning, and client success. We operate as an extension of your team, not just a vendor.</p>
            </div>
        </div>

        <div className="relative h-[40vh] sm:h-[50vh] md:h-[60vh] overflow-hidden grayscale hover:grayscale-0 transition-all duration-1000 mt-16 sm:mt-24">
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
