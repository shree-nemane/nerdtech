
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { projects } from '../data/projects';

const ProjectStack: React.FC = () => {
  return (
    <div className="relative h-[80vh] w-full flex items-center justify-center mt-20">
      {projects.map((project, index) => (
        <motion.div
          key={project.id}
          initial={{ opacity: 0, y: 100, rotate: index * 2 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          whileHover={{ 
            y: -20, 
            scale: 1.05, 
            zIndex: 50,
            rotate: 0,
            transition: { duration: 0.3 } 
          }}
          className="absolute w-[80vw] md:w-[60vw] aspect-[16/9] overflow-hidden rounded-xl border border-white/10 shadow-2xl"
          style={{ 
            zIndex: index,
            top: `${index * 40}px`,
          }}
        >
          <Link to={`/projects/${project.slug}`} className="block w-full h-full relative group">
            <img 
              src={project.heroImage} 
              alt={project.title} 
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent p-12 flex flex-col justify-end">
              <span className="text-blue-500 font-bold uppercase tracking-[0.3em] text-xs mb-4">{project.category}</span>
              <h3 className="text-4xl md:text-6xl font-black uppercase tracking-tighter">{project.title}</h3>
              <p className="text-white/60 max-w-lg mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                {project.tagline}
              </p>
            </div>
          </Link>
        </motion.div>
      ))}
    </div>
  );
};

export default ProjectStack;
