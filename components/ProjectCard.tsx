
import React from 'react';
import { Link } from 'react-router-dom';
import { Project } from '../types';

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <Link 
      to={`/projects/${project.slug}`}
      className="group relative block aspect-[4/5] overflow-hidden bg-white/5 rounded-2xl md:rounded-none"
    >
      <img 
        src={project.heroImage} 
        alt={project.title}
        className="w-full h-full object-cover grayscale transition-all duration-700 md:group-hover:grayscale-0 md:group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-90 md:opacity-80" />
      
      <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8 md:translate-y-4 md:group-hover:translate-y-0 transition-transform duration-500">
        <span className="text-blue-500 text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase mb-1 md:mb-2">
          {project.category}
        </span>
        <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tighter mb-2 md:mb-4 font-heading group-hover:text-blue-500 transition-colors">
          {project.title}
        </h3>
        <p className="text-white/60 text-[12px] md:text-sm md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-500 line-clamp-2 max-w-xs">
          {project.tagline}
        </p>
        
        <div className="mt-4 md:mb-6 flex items-center gap-3 md:gap-4 text-white text-[10px] md:text-xs font-bold tracking-widest uppercase md:group-hover:text-blue-500 transition-colors">
          <span>View Project</span>
          <div className="w-6 md:w-8 h-[1px] bg-blue-500 group-hover:w-12 transition-all" />
        </div>
      </div>
    </Link>
  );
};

export default ProjectCard;
