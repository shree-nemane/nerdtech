import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="pt-24 sm:pt-32 pb-16 sm:pb-24 px-6 sm:px-8 md:px-12 lg:px-16 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <header className="mb-16 sm:mb-24">
          <span className="text-blue-500 text-xs font-bold tracking-[0.4em] uppercase mb-4 block">
            Inquiries
          </span>
          <h1 className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-black uppercase tracking-tighter font-heading leading-none">
            Let's <br />Build.
          </h1>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 sm:gap-16 md:gap-20 lg:gap-24">
          {/* Form */}
          <div className="bg-white/5 p-6 sm:p-8 md:p-10 lg:p-12">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center animate-pulse">
                <h2 className="text-2xl sm:text-3xl font-black uppercase text-blue-500 mb-4">
                  Transmission Received
                </h2>
                <p className="text-white/60">
                  Our team will be in touch shortly.
                </p>
              </div>
            ) : (
              <form
                action="https://formspree.io/f/YOUR_FORM_ID"
                method="POST"
                onSubmit={handleSubmit}
                className="space-y-6 sm:space-y-8"
              >
                {/* Optional subject */}
                <input
                  type="hidden"
                  name="_subject"
                  value="New Contact Form Submission"
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40">
                      Full Name
                    </label>
                    <input
                      required
                      type="text"
                      name="name"
                      className="w-full bg-white/5 border-b border-white/10 p-3 sm:p-4 focus:outline-none focus:border-blue-500 transition-colors text-white"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40">
                      Email Address
                    </label>
                    <input
                      required
                      type="email"
                      name="email"
                      className="w-full bg-white/5 border-b border-white/10 p-3 sm:p-4 focus:outline-none focus:border-blue-500 transition-colors text-white"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/40">
                    Project Type
                  </label>
                  <select
                    name="project_type"
                    className="w-full bg-white/5 border-b border-white/10 p-3 sm:p-4 focus:outline-none focus:border-blue-500 transition-colors text-white uppercase text-xs tracking-widest"
                  >
                    <option className="bg-black">Digital Engineering</option>
                    <option className="bg-black">Brand Creation</option>
                    <option className="bg-black">The Full Suite</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/40">
                    Message
                  </label>
                  <textarea
                    required
                    name="message"
                    rows={4}
                    className="w-full bg-white/5 border-b border-white/10 p-3 sm:p-4 focus:outline-none focus:border-blue-500 transition-colors text-white resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 sm:py-6 bg-blue-500 text-black font-black uppercase tracking-widest hover:scale-[1.02] active:scale-[0.98] transition-all"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>

          {/* Details */}
          <div className="flex flex-col justify-between">
            <div className="space-y-8 sm:space-y-10 md:space-y-12">
              <div>
                <h3 className="text-blue-500 font-bold uppercase tracking-widest text-sm mb-3 sm:mb-4">
                  Email
                </h3>
                <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold font-heading hover:text-blue-500 transition-colors cursor-none">
                  hello@nerdtech.io
                </p>
              </div>

              <div>
                <h3 className="text-blue-500 font-bold uppercase tracking-widest text-sm mb-3 sm:mb-4">
                  Social
                </h3>
                <div className="flex flex-wrap gap-x-6 sm:gap-x-8 gap-y-3 sm:gap-y-4">
                  {['Instagram', 'Facebook', 'LinkedIn', 'YouTube'].map(
                    (social) => (
                      <a
                        key={social}
                        href="#"
                        className="text-base sm:text-lg font-bold uppercase tracking-widest text-white/40 hover:text-white transition-colors"
                      >
                        {social}
                      </a>
                    )
                  )}
                </div>
              </div>
            </div>

            <div className="mt-16 sm:mt-20 md:mt-24 pt-8 sm:pt-10 md:pt-12 border-t border-white/10">
              <p className="text-white/30 text-xs uppercase tracking-[0.4em] mb-3 sm:mb-4">
                Headquarters
              </p>
              <p className="text-white/60 leading-relaxed max-w-xs text-sm sm:text-base">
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
