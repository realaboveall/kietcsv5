'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence, animate } from 'framer-motion';

export default function Preloader() {
  const [progress, setProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // We use framer-motion's animate function which runs on requestAnimationFrame
    // for silky smooth 60fps counter animation.
    const controls = animate(0, 100, {
      duration: 2.2, // slightly longer for premium feel
      ease: [0.22, 1, 0.36, 1], // Custom snappy but smooth easing (like easeOutQuint)
      onUpdate(value) {
        setProgress(Math.round(value));
      },
      onComplete() {
        // Wait a slight moment before hiding everything
        setTimeout(() => {
          setIsLoading(false);
        }, 500); 
      }
    });

    return () => controls.stop();
  }, []);

  // Prevent scrolling while preloader is active by turning off body overflow
  useEffect(() => {
    if (isLoading) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [isLoading]);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ 
            y: "-100%", 
            transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] } 
          }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#f6f7f8] text-slate-900 overflow-hidden pointer-events-auto"
        >
          <div className="flex flex-col items-center justify-center w-full max-w-3xl px-8">
            <div className="flex w-full justify-between items-baseline mb-4 overflow-hidden">
              <motion.div 
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="text-[18vw] xl:text-[10vw] font-bold tracking-tighter leading-none text-slate-900"
              >
                {progress}%
              </motion.div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="text-2xl md:text-3xl text-orange-500 font-bold tracking-[0.2em] uppercase"
              >
                Loading
              </motion.div>
            </div>
            
            {/* The bold, large loading bar segment */}
            <div className="w-full h-3 md:h-4 bg-slate-200 rounded-full overflow-hidden relative shadow-inner">
              <motion.div 
                className="absolute top-0 left-0 h-full bg-gradient-to-r from-orange-500 to-orange-400 rounded-full shadow-[0_0_15px_rgba(249,115,22,0.4)]"
                initial={{ width: "0%" }}
                animate={{ width: `${progress}%` }}
                // Quick transition to match the onUpdate ticking
                transition={{ ease: "linear", duration: 0.05 }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
