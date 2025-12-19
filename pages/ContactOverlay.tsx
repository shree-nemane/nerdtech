
import React from 'react';
import { motion } from 'framer-motion';

interface ContactOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

const ContactOverlay: React.FC<ContactOverlayProps> = ({ isOpen, onClose }) => {
  return (
    <motion.div
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="fixed inset-y-0 right-0 w-full md:w-[40vw] bg-[#111] z-[200] border-l border-white/10 p-12 shadow-2xl flex flex-col justify-between"
    >
      <div>
        <div className="flex justify-between items-center mb-24">
          <span className="text-blue-500 font-black uppercase tracking-widest text-xl">nerdtech</span>
          <button onClick={onClose} className="text-white/40 hover:text-white uppercase font-bold tracking-widest text-xs">Close [X]</button>
        </div>

        <h2 className="text-5xl font-black uppercase tracking-tighter mb-12">Start the <br />Transmission.</h2>
        
        <form className="space-y-12">
          <div className="group border-b border-white/10 py-4 focus-within:border-blue-500 transition-colors">
            <label className="block text-[10px] font-bold uppercase tracking-widest text-white/30 mb-2">Identification</label>
            <input type="text" placeholder="Your Name" className="w-full bg-transparent focus:outline-none text-2xl font-bold" />
          </div>
          <div className="group border-b border-white/10 py-4 focus-within:border-blue-500 transition-colors">
            <label className="block text-[10px] font-bold uppercase tracking-widest text-white/30 mb-2">Protocol</label>
            <input type="email" placeholder="email@address.com" className="w-full bg-transparent focus:outline-none text-2xl font-bold" />
          </div>
          <div className="group border-b border-white/10 py-4 focus-within:border-blue-500 transition-colors">
            <label className="block text-[10px] font-bold uppercase tracking-widest text-white/30 mb-2">Mission Parameters</label>
            <textarea placeholder="Tell us about the challenge" rows={3} className="w-full bg-transparent focus:outline-none text-xl font-bold resize-none" />
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            className="w-full py-6 bg-white text-black font-black uppercase tracking-[0.3em] text-sm hover:bg-blue-500 transition-colors"
          >
            Launch Project
          </motion.button>
        </form>
      </div>

      <div className="pt-12 border-t border-white/10">
        <p className="text-white/20 text-[10px] uppercase tracking-widest">Global Ops: Nashik • Ghaziabad • Alabama</p>
      </div>
    </motion.div>
  );
};

export default ContactOverlay;
