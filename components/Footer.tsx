
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Footer: React.FC = () => {
  const location = useLocation();
  
  // On the home page, we have a custom integrated footer.
  // This global footer serves as a simple signature for subpages.
  if (location.pathname === '/') return null;

  return (
    <footer className="bg-black border-t border-white/10 py-16 px-8 md:px-16 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 bg-[#2196F3] flex items-center justify-center font-black text-black text-[10px]">NT</div>
          <span className="text-sm font-black tracking-tighter uppercase text-[#2196F3] font-heading">nerdtech</span>
        </div>
        
        <div className="flex gap-8 text-[10px] font-bold uppercase tracking-[0.4em] text-white/30">
            <Link to="/contact" className="hover:text-white transition-colors">Start Project</Link>
            <Link to="/about" className="hover:text-white transition-colors">About</Link>
            <Link to="/expertise" className="hover:text-white transition-colors">Stack</Link>
        </div>

        <p className="text-[8px] uppercase tracking-[0.4em] text-white/20">
          &copy; {new Date().getFullYear()} nerdtech
        </p>
      </div>
    </footer>
  );
};

export default Footer;
