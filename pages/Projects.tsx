
import React, { useState } from 'react';
import { projects } from '../data/projects';
import { ProjectCategory } from '../types';
import ProjectCard from '../components/ProjectCard';

const Projects: React.FC = () => {
  const [filter, setFilter] = useState<'All' | ProjectCategory>('All');

  const filteredProjects = projects.filter((p) => 
    filter === 'All' ? true : p.category === filter
  );

  return (
    <div className="pt-24 md:pt-40 pb-16 md:pb-24 px-6 md:px-16 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <header className="mb-16 md:mb-24">
          <span className="text-blue-500 text-[8px] md:text-xs font-bold tracking-[0.4em] uppercase mb-4 md:mb-6 block">Case Studies</span>
          <h1 className="text-4xl md:text-8xl font-black uppercase tracking-tighter font-heading mb-8 md:mb-12 leading-[0.9]">
            Proven <br />Solutions
          </h1>
          
          <div className="flex overflow-x-auto no-scrollbar gap-6 md:gap-12 items-center border-b border-white/10 pb-6 md:pb-8">
            <button 
              onClick={() => setFilter('All')}
              className={`text-[10px] md:text-sm font-bold uppercase tracking-widest transition-colors whitespace-nowrap ${filter === 'All' ? 'text-blue-500' : 'text-white/40 hover:text-white'}`}
            >
              All Work
            </button>
            <button 
              onClick={() => setFilter(ProjectCategory.Engineering)}
              className={`text-[10px] md:text-sm font-bold uppercase tracking-widest transition-colors whitespace-nowrap ${filter === ProjectCategory.Engineering ? 'text-blue-500' : 'text-white/40 hover:text-white'}`}
            >
              Software Engineering
            </button>
            <button 
              onClick={() => setFilter(ProjectCategory.Branding)}
              className={`text-[10px] md:text-sm font-bold uppercase tracking-widest transition-colors whitespace-nowrap ${filter === ProjectCategory.Branding ? 'text-blue-500' : 'text-white/40 hover:text-white'}`}
            >
              Brand Creation
            </button>
          </div>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-12">
          {filteredProjects.map((p) => (
            <div key={p.id} className="animate-[fadeInUp_0.8s_ease-out]">
              <ProjectCard project={p} />
            </div>
          ))}
        </div>
      </div>
      <style>{`
        @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(40px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
};

export default Projects;
