"use client";

import { motion } from "framer-motion";

export default function ImpactStats() {
  return (
    <section className="py-32 px-8 flex flex-col items-center justify-center text-center max-w-6xl mx-auto">
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="text-3xl md:text-5xl font-serif italic text-gradient mb-16 max-w-4xl leading-tight"
      >
        Change this text to something else later + fix the cards to expand on hover
      </motion.p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
        {[
          { title: "Personalised strategy,", highlight: "not One-size-fits-all" },
          { title: "Guidance Backed by", highlight: "Data and Experience" },
          { title: "Mentorship From", highlight: "Top-University Alumni" },
        ].map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.2 }}
            className="p-8 rounded-3xl bg-white shadow-xl shadow-orange-100/30 border border-orange-50 flex flex-col items-center justify-center text-center gap-2"
          >
            <h3 className="text-xl font-medium text-orange-900">{item.title}</h3>
            <p className="text-lg font-serif italic text-orange-500">{item.highlight}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
