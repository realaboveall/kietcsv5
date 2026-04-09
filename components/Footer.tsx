"use client";

import React from "react";

export default function Footer() {
  return (
    <footer className="relative bg-white pt-20 flex flex-col items-center overflow-hidden w-full border-t border-gray-100">
      {/* Title */}
      <h3 className="font-serif text-[#a62b2b] text-[20px] md:text-[26px] mb-6 tracking-wide">
        Connect with us on our social media
      </h3>

      {/* Social Icons */}
      <div className="flex items-center gap-3 md:gap-4 mb-8">
        {/* X (Twitter) */}
        <a href="#" className="flex items-center justify-center w-[35px] h-[35px] md:w-[40px] md:h-[40px] bg-black text-white rounded-md hover:opacity-80 transition-opacity">
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] fill-current">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 24.95H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.09 4.126H5.117z"/>
          </svg>
        </a>

        <div className="w-[1px] h-6 bg-gray-300"></div>

        {/* LinkedIn */}
        <a href="#" className="flex items-center justify-center w-[35px] h-[35px] md:w-[40px] md:h-[40px] bg-[#0a66c2] text-white rounded-md hover:opacity-80 transition-opacity">
          <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
          </svg>
        </a>

        <div className="w-[1px] h-6 bg-gray-300"></div>

        {/* Facebook */}
        <a href="#" className="flex items-center justify-center w-[35px] h-[35px] md:w-[40px] md:h-[40px] bg-[#1877f2] text-white rounded-md hover:opacity-80 transition-opacity">
          <svg viewBox="0 0 24 24" className="w-[22px] h-[22px] fill-current">
            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.249h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
          </svg>
        </a>

        <div className="w-[1px] h-6 bg-gray-300"></div>

        {/* Instagram */}
        <a href="#" className="flex items-center justify-center w-[35px] h-[35px] md:w-[40px] md:h-[40px] bg-gradient-to-tr from-[#feda75] via-[#fa7e1e] to-[#d62976] p-[2px] rounded-md hover:opacity-80 transition-opacity">
           <div className="w-full h-full rounded-[4px] flex items-center justify-center text-white">
             <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-current stroke-2" strokeLinecap="round" strokeLinejoin="round">
               <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
               <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
               <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
             </svg>
           </div>
        </a>
      </div>

      {/* Links */}
      <div className="flex flex-wrap justify-center items-center gap-2 md:gap-4 text-[13px] md:text-[15px] font-medium text-gray-800 mb-12 md:mb-16 z-10 px-4">
        <a href="#" className="hover:text-[#a62b2b] transition-colors">Privacy Policy</a>
        <span className="text-gray-400 font-black mx-1 md:mx-0">•</span>
        <a href="#" className="hover:text-[#a62b2b] transition-colors">Terms & Conditions</a>
        <span className="text-gray-400 font-black mx-1 md:mx-0">•</span>
        <a href="#" className="hover:text-[#a62b2b] transition-colors">Refund Policy</a>
        <span className="text-gray-400 font-black mx-1 md:mx-0">•</span>
        <a href="#" className="hover:text-[#a62b2b] transition-colors">Contact Us</a>
      </div>

      {/* Massive Background Text & Blobs */}
      <div className="relative w-full flex justify-center items-end select-none pointer-events-none opacity-80 mt-10 md:mt-0">
         <div className="text-[25vw] md:text-[22vw] w-full text-center font-black text-[#FF7900] tracking-tighter leading-[0.75] mb-[-4vw] font-serif">
           KIET
         </div>
      </div>
    </footer>
  );
}
