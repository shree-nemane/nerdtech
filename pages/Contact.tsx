
import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="pt-32 pb-24 px-8 md:px-16 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <header className="mb-24">
          <span className="text-blue-500 text-xs font-bold tracking-[0.4em] uppercase mb-4 block">Inquiries</span>
          <h1 className="text-6xl md:text-9xl font-black uppercase tracking-tighter font-heading leading-none">
            Let's <br />Build.
          </h1>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
            {/* Form */}
            <div className="bg-white/5 p-8 md:p-12">
                {submitted ? (
                    <div className="h-full flex flex-col items-center justify-center text-center animate-pulse">
                        <h2 className="text-3xl font-black uppercase text-blue-500 mb-4">Transmission Received</h2>
                        <p className="text-white/60">Our team will be in touch shortly.</p>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="space-y-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-2">
                                <label className="text-[10px] font-bold uppercase tracking-widest text-white/40">Full Name</label>
                                <input required type="text" className="w-full bg-white/5 border-b border-white/10 p-4 focus:outline-none focus:border-blue-500 transition-colors text-white" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-bold uppercase tracking-widest text-white/40">Email Address</label>
                                <input required type="email" className="w-full bg-white/5 border-b border-white/10 p-4 focus:outline-none focus:border-blue-500 transition-colors text-white" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-white/40">Project Type</label>
                            <select className="w-full bg-white/5 border-b border-white/10 p-4 focus:outline-none focus:border-blue-500 transition-colors text-white uppercase text-xs tracking-widest">
                                <option className="bg-black">Digital Engineering</option>
                                <option className="bg-black">Brand Creation</option>
                                <option className="bg-black">The Full Suite</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-white/40">Message</label>
                            <textarea required rows={4} className="w-full bg-white/5 border-b border-white/10 p-4 focus:outline-none focus:border-blue-500 transition-colors text-white resize-none"></textarea>
                        </div>
                        <button type="submit" className="w-full py-6 bg-blue-500 text-black font-black uppercase tracking-widest hover:scale-[1.02] active:scale-[0.98] transition-all">
                            Send Message
                        </button>
                    </form>
                )}
            </div>

            {/* Details */}
            <div className="flex flex-col justify-between">
                <div className="space-y-12">
                    <div>
                        <h3 className="text-blue-500 font-bold uppercase tracking-widest text-sm mb-4">Email</h3>
                        <p className="text-2xl md:text-4xl font-bold font-heading hover:text-blue-500 transition-colors cursor-none">hello@nerdtech.io</p>
                    </div>
                    <div>
                        <h3 className="text-blue-500 font-bold uppercase tracking-widest text-sm mb-4">Social</h3>
                        <div className="flex flex-wrap gap-x-8 gap-y-4">
                            {['Instagram', 'Facebook', 'LinkedIn', 'YouTube'].map(social => (
                                <a key={social} href="#" className="text-lg font-bold uppercase tracking-widest text-white/40 hover:text-white transition-colors">
                                    {social}
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="mt-24 pt-12 border-t border-white/10">
                    <p className="text-white/30 text-xs uppercase tracking-[0.4em] mb-4">Headquarters</p>
                    <p className="text-white/60 leading-relaxed max-w-xs">
                        Nashik, MH, India <br />
                        Global Operations
                    </p>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
