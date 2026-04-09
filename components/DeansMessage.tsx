'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import ArrowUp from '@/components/svg/arrow';

export default function DeansMessage() {
   const containerRef = useRef<HTMLDivElement>(null);

   const { scrollYProgress } = useScroll({
      target: containerRef,
      offset: ["start end", "start 10%"],
   });

   // Header animations
   const titleX = useTransform(scrollYProgress, [0, 1], ["-20vw", "0vw"]); 
   const textY = useTransform(scrollYProgress, [0, 1], ["5vw", "0vw"]);
   const descY = useTransform(scrollYProgress, [0, 1], ["10vw", "0vw"]);
   
   // Left cards transforms (using the right image transforms from Coe as a base)
   const leftCardRotate = useTransform(scrollYProgress, [0, 1], ["-5deg", "0deg"]);
   const leftCardScale = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
   const leftCardY = useTransform(scrollYProgress, [0, 1], ["10vw", "0vw"]);
   
   // Right Image transforms (using the left image transforms from Coe as a base)
   const rightImgRotate = useTransform(scrollYProgress, [0, 1], ["15deg", "0deg"]);
   const rightImgScale = useTransform(scrollYProgress, [0, 1], [0.6, 1]);
   const rightImgY = useTransform(scrollYProgress, [0, 1], ["10vw", "0vw"]);

   return (
      <div
         className="flex flex-col gap-[2vw] overflow-hidden rounded-t-[2vw] bg-white p-[4vw] md:p-[2vw] pt-[8vw] md:pt-[4vw] min-h-screen"
         ref={containerRef}
      >
         <div className="flex flex-col md:flex-row mb-6">
            <motion.div style={{ x: titleX }} className="flex items-start text-black min-w-max pr-[4vw]">
               <motion.p
                  style={{ y: textY }}
                  className="mt-[-1vw] text-[10vw] md:text-[6vw] font-medium leading-[0.9]"
               >
                  <span className="font-light italic text-orange-600/80">DEAN'S</span> <br />
                  <span className="tracking-tight">MESSAGE</span>
               </motion.p>
            </motion.div>
            
            <motion.div 
               style={{ y: descY }}
               className="flex flex-1 justify-start md:justify-end text-left md:text-right text-[4.5vw] md:text-[1.8vw] font-light text-slate-700 mt-6 md:mt-0"
            >
               <p className="md:max-w-[40vw]">
                  A vision for the future, embracing <span className="font-medium text-orange-600">innovation</span> and <span className="font-medium text-orange-600">excellence</span> in education at KIET.
               </p>
            </motion.div>
         </div>

         <div className="flex flex-1 gap-[4vw] md:gap-[2vw] flex-col-reverse md:flex-row mt-8 md:mt-0">
            {/* Left side: text cards */}
            <div className="flex flex-1 gap-[2vw] flex-col">
               <motion.div
                  style={{
                     rotate: leftCardRotate,
                     scale: leftCardScale,
                     y: leftCardY,
                     transformOrigin: 'top left',
                  }}
                  className="flex flex-[1] flex-col rounded-[2vw] md:rounded-[1vw] bg-orange-100 p-[6vw] md:p-[3vw] shadow-lg shadow-orange-100 justify-center"
               >
                  <p className="mb-[2vw] text-[5vw] md:text-[2vw] font-medium text-orange-900 tracking-tight">VISIONARY LEADERSHIP</p>
                  <p className="text-[4vw] md:text-[1.1vw] leading-relaxed text-orange-800/80 font-medium">
                     "Our mission is to foster an environment where technology meets creativity. We are committed to nurturing the brightest minds and preparing them for the challenges of tomorrow's global landscape."
                  </p>
               </motion.div>

               <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-10%" }}
                  className="flex flex-[1] flex-col rounded-[2vw] md:rounded-[1vw] bg-[#f6f7f8] border border-orange-100/50 p-[6vw] md:p-[3vw] shadow-lg shadow-orange-900/5 justify-center mt-4 md:mt-0"
               >
                  <p className="mb-[2vw] text-[5vw] md:text-[2vw] font-medium text-slate-800 tracking-tight">COMMITMENT TO EXCELLENCE</p>
                  <p className="text-[4vw] md:text-[1.1vw] leading-relaxed text-slate-600 font-medium">
                     "By maintaining state-of-the-art facilities and a curriculum that adapts to industry needs, we ensure our students are not just graduates, but pioneers."
                  </p>
               </motion.div>
            </div>

            {/* Right side: big picture */}
            <div className="flex flex-[1.2]">
               <motion.div
                  style={{
                     rotate: rightImgRotate,
                     scale: rightImgScale,
                     y: rightImgY,
                     transformOrigin: 'top right',
                  }}
                  className="flex-1 relative min-h-[60vw] md:min-h-[auto] aspect-[3/4] md:aspect-auto"
               >
                  <Image
                     src={'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80'}
                     fill
                     alt="Dean's portrait"
                     className="rounded-[2vw] md:rounded-[1vw] object-cover shadow-2xl shadow-orange-900/10 object-top"
                     unoptimized
                  />
                  <div className="absolute flex w-full justify-end p-[2vw] md:p-[1vw]">
                     <div className="flex min-h-[10vw] min-w-[10vw] md:min-h-[3vw] md:min-w-[3vw] items-center justify-center rounded-full border border-solid border-white/40 bg-white/10 backdrop-blur-md p-2 text-white">
                        <ArrowUp />
                     </div>
                  </div>
               </motion.div>
            </div>
         </div>
      </div>
   );
}
