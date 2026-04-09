"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-[100vh] flex flex-col items-center justify-center p-8 overflow-hidden pt-24">
      {/* Background hazy gradient matching the request */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#f6f7f8] via-[#ffdccc]/30 to-[#f6f7f8]" />

      <motion.div style={{ y, opacity }} className="relative z-10 flex flex-col items-center text-center max-w-5xl mx-auto space-y-8">
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm shadow-orange-100/50 border border-orange-100/30"
        >
          <div className="flex -space-x-2">
            <div className="w-6 h-6 rounded-full bg-orange-300 border-2 border-white"></div>
            <div className="w-6 h-6 rounded-full bg-orange-400 border-2 border-white"></div>
            <div className="w-6 h-6 rounded-full bg-orange-500 border-2 border-white"></div>
          </div>
          <span className="text-sm font-medium text-orange-800">7733+ students guided</span>
        </motion.div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-medium tracking-tight leading-[1.1]">
          KIET UNIVERSITY{" "}
          <br className="hidden md:block" />
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-serif italic text-gradient pr-4"
          >
            Computer Science
          </motion.span>
        </h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-lg md:text-xl text-orange-600/80 max-w-3xl"
        >
          A CS degree from KIET ensures strong technical skills, enhanced employability, and the ability to work independently in the tech ecosystem.
        </motion.p>

        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-8 px-8 py-4 bg-white hover:bg-orange-50 text-orange-600 rounded-full font-semibold shadow-xl shadow-orange-200/40 border border-orange-100 transition-all text-lg"
        >
          Placements
        </motion.button>
      </motion.div>
    </section>
  );
}
