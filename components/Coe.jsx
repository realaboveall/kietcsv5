'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import ArrowUp from '@/components/svg/arrow';

export default function Coe() {
   const containerRef = useRef(null);

   const { scrollYProgress } = useScroll({
      target: containerRef,
      offset: ["start end", "start 10%"],
   });

   // Framer Motion transforms
   // Using ease out like mappings: as scrollYProgress goes 0 -> 1, the elements move from their offset into place (0).
   const titleX = useTransform(scrollYProgress, [0, 1], ["20vw", "0vw"]);
   const textY = useTransform(scrollYProgress, [0, 1], ["5vw", "0vw"]);
   const descY = useTransform(scrollYProgress, [0, 1], ["10vw", "0vw"]);
   
   // Left Image transforms
   const leftImgRotate = useTransform(scrollYProgress, [0, 1], ["-15deg", "0deg"]);
   const leftImgScale = useTransform(scrollYProgress, [0, 1], [0.6, 1]);
   const leftImgY = useTransform(scrollYProgress, [0, 1], ["10vw", "0vw"]);
   
   // Right Image transforms
   const rightImgRotate = useTransform(scrollYProgress, [0, 1], ["15deg", "0deg"]);
   const rightImgScale = useTransform(scrollYProgress, [0, 1], [0.6, 1]);
   const rightImgY = useTransform(scrollYProgress, [0, 1], ["-15vw", "0vw"]);

   return (
      <div
         className="flex flex-col gap-[2vw] overflow-hidden rounded-t-[2vw] bg-[#f6f7f8] p-[4vw] md:p-[2vw] pt-[8vw] md:pt-[4vw] min-h-screen"
         ref={containerRef}
      >
         <div className="flex flex-col md:flex-row mb-6">
            <motion.div style={{ x: titleX }} className="flex items-start text-black min-w-max pr-[4vw]">
               <motion.p
                  style={{ y: textY }}
                  className="mt-[-1vw] text-[10vw] md:text-[6vw] font-medium leading-[0.9]"
               >
                  <span className="font-light italic text-orange-600/80">CENTER OF</span> <br />
                  <span className="tracking-tight">EXCELLENCE</span>
               </motion.p>
            </motion.div>
            
            <motion.div 
               style={{ y: descY }}
               className="flex flex-1 justify-start md:justify-end text-left md:text-right text-[4.5vw] md:text-[1.8vw] font-light text-slate-700 mt-6 md:mt-0"
            >
               <p className="md:max-w-[40vw]">
                  Say goodbye to <span className="font-medium text-orange-600">theoretical limits</span> and <span className="font-medium text-orange-600">outdated tech</span>—kiet shows you the best pathways for your career.
               </p>
            </motion.div>
         </div>

         <div className="flex flex-1 gap-[4vw] md:gap-[2vw] flex-col md:flex-row mt-8 md:mt-0">
            <div className="flex flex-1">
               <motion.div
                  style={{
                     rotate: leftImgRotate,
                     scale: leftImgScale,
                     y: leftImgY,
                     transformOrigin: 'top left',
                  }}
                  className="flex-1 relative aspect-[4/5] md:aspect-auto"
               >
                  <Image
                     src={'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80'}
                     fill
                     alt="Coding screen"
                     className="rounded-[2vw] md:rounded-[1vw] object-cover shadow-2xl shadow-orange-900/10"
                     unoptimized
                  />
                  <div className="absolute flex w-full justify-end p-[2vw] md:p-[1vw]">
                     <div className="flex min-h-[10vw] min-w-[10vw] md:min-h-[3vw] md:min-w-[3vw] items-center justify-center rounded-full border border-solid border-white/40 bg-white/10 backdrop-blur-md p-2 text-white">
                        <ArrowUp />
                     </div>
                  </div>
               </motion.div>
            </div>

            <div className="flex flex-1 gap-[2vw] flex-col">
               <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-10%" }}
                  className="flex flex-[1] flex-col rounded-[2vw] md:rounded-[1vw] bg-orange-100 p-[6vw] md:p-[2vw] justify-center shadow-lg shadow-orange-100 pb-8 md:pb-4"
               >
                  <p className="mb-[2vw] text-[6vw] md:text-[2.5vw] font-medium text-orange-900 tracking-tight">INNOVATE. BUILD.</p>
                  <p className="text-[4vw] md:text-[1.2vw] text-orange-800/80 font-medium">
                     kiet helps you track your academic achievements and plan your
                     next big career move. The labs are equipped with the latest tech.
                  </p>
               </motion.div>
               
               <motion.div
                  style={{
                     rotate: rightImgRotate,
                     scale: rightImgScale,
                     y: rightImgY,
                     transformOrigin: 'top right',
                  }}
                  className="flex flex-[2] relative aspect-[4/3] md:aspect-auto mt-4 md:mt-0"
               >
                  <Image
                     src={'https://images.unsplash.com/photo-1531482615713-2afd69097998?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80'}
                     alt="Students working"
                     fill
                     unoptimized
                     className="rounded-[2vw] md:rounded-[1vw] object-cover shadow-2xl shadow-orange-900/10"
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
