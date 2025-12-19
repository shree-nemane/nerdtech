import React from 'react';
import { motion, Variants } from 'framer-motion';

interface MaskedTextProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'div' | 'cite';
  priority?: boolean;
}

const MaskedText: React.FC<MaskedTextProps> = ({ 
  children, 
  delay = 0, 
  duration = 0.8, 
  className = "",
  as: Tag = 'div',
  priority = false
}) => {
  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
        delayChildren: delay
      }
    }
  };

  const childVariants: Variants = {
    hidden: { 
      y: "110%", 
      opacity: 0 
    },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { 
        duration, 
        delay,
        ease: [0.16, 1, 0.3, 1] 
      }
    }
  };

  return (
    <motion.div
      initial="hidden"
      animate={priority ? "visible" : undefined}
      whileInView={!priority ? "visible" : undefined}
      viewport={{ once: true, amount: 0.01 }}
      variants={containerVariants}
      className={`relative overflow-hidden block ${className}`}
      style={{ willChange: 'transform' }}
    >
      <motion.div
        variants={childVariants}
        className="block pb-1"
      >
        <Tag className="m-0 p-0 leading-[1.2]">{children}</Tag>
      </motion.div>
    </motion.div>
  );
};

export default MaskedText;
