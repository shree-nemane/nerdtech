import React, { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

const CustomCursor: React.FC = () => {
  const [isHovering, setIsHovering] = useState(false);

  const cursorX = useSpring(0, { damping: 20, stiffness: 250 });
  const cursorY = useSpring(0, { damping: 20, stiffness: 250 });

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);

      const target = e.target as HTMLElement;
      setIsHovering(!!target.closest('a, button, [data-cursor="hover"]'));
    };

    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, [cursorX, cursorY]);

  return (
    <>
      {/* NORMAL CURSOR */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 pointer-events-none z-[10000] rounded-full border border-blue-500"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
          opacity: isHovering ? 0 : 1,
        }}
      />

      {/* HOVER CURSOR (BLENDED) */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 pointer-events-none z-[10001] rounded-full flex items-center justify-center"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
          mixBlendMode: 'difference',
          backgroundColor: '#F5F5F5',
          opacity: isHovering ? 1 : 0,
        }}
        animate={{
          scale: isHovering ? 3 : 1,
        }}
        transition={{ type: 'spring', damping: 15, stiffness: 200 }}
      >
        <div className="w-1 h-1 bg-black rounded-full" />
      </motion.div>
    </>
  );
};

export default CustomCursor;
