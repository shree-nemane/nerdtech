import React, { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

const CustomCursor: React.FC = () => {
  const [isHovering, setIsHovering] = useState(false);
  const [enabled, setEnabled] = useState(false);

  const cursorX = useSpring(0, { damping: 20, stiffness: 250 });
  const cursorY = useSpring(0, { damping: 20, stiffness: 250 });

  useEffect(() => {
    const evaluate = () => {
      const isFinePointer = window.matchMedia('(pointer: fine)').matches;
      const isDesktopWidth = window.innerWidth >= 1280;

      setEnabled(isFinePointer && isDesktopWidth);
    };

    // Run immediately
    evaluate();

    // Re-run on DevTools / orientation / resize changes
    window.addEventListener('resize', evaluate);

    return () => window.removeEventListener('resize', evaluate);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);

      const target = e.target as HTMLElement;
      setIsHovering(!!target.closest('a, button, [data-cursor="hover"]'));
    };

    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, [enabled, cursorX, cursorY]);

  // ⛔ HARD STOP
  if (!enabled) return null;

  return (
    <>
      {/* NORMAL CURSOR */}
      <motion.div
        className="custom-cursor fixed top-0 left-0 w-8 h-8 pointer-events-none z-[10000] rounded-full border border-blue-500"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
          opacity: isHovering ? 0 : 1,
        }}
      />

      {/* HOVER CURSOR */}
      <motion.div
        className="custom-cursor fixed top-0 left-0 w-8 h-8 pointer-events-none z-[10001] rounded-full flex items-center justify-center"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
          mixBlendMode: 'difference',
          backgroundColor: '#F5F5F5',
          opacity: isHovering ? 1 : 0,
        }}
        animate={{ scale: isHovering ? 3 : 1 }}
        transition={{ type: 'spring', damping: 15, stiffness: 200 }}
      >
        <div className="w-1 h-1 bg-black rounded-full" />
      </motion.div>
    </>
  );
};

export default CustomCursor;
