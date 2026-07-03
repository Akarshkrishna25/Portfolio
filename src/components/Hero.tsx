"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, FileText } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen pt-32 pb-16 flex items-center justify-center relative overflow-hidden"
    >
      {/* Decorative Warm Accent Circle */}
      <div className="absolute top-1/4 right-[-10%] w-[500px] h-[500px] bg-highlight-beige/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/8 left-[-5%] w-[400px] h-[400px] bg-accent-blue/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center z-10">
        {/* Hero Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="lg:col-span-7 flex flex-col items-start text-left"
        >
          {/* Tag */}
          <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold text-accent-sage uppercase tracking-wider bg-accent-sage/10 rounded-full mb-6">
            Computer Science Graduate
          </span>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.1] text-primary-navy mb-4">
            Hi, I&apos;m <span className="text-gradient">Akarsh Krishna</span>.
          </h1>

          {/* Subheading / One-liner */}
          <h2 className="text-xl sm:text-2xl font-semibold text-primary-navy/80 mb-6 leading-snug">
            I build data-driven solutions using Python, Machine Learning, and AI.
          </h2>

          {/* Paragraph */}
          <p className="text-base sm:text-lg text-text-muted leading-relaxed max-w-xl mb-10">
            A passionate engineer focused on bridging the gap between raw data and intelligent products. 
            I specialize in transforming complex datasets into clear predictions, training deep learning systems, 
            and designing scalable models that solve real-world challenges.
          </p>

          {/* Actions */}
          <div className="flex flex-wrap gap-4 items-center">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-warm-bg bg-primary-navy rounded-custom-md hover:bg-primary-navy/95 shadow-sm active:scale-98 transition-all duration-200"
            >
              View Projects
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-primary-navy bg-highlight-beige rounded-custom-md hover:bg-highlight-beige/80 border border-primary-navy/5 active:scale-98 transition-all duration-200"
            >
              Resume
              <FileText className="w-4 h-4" />
            </a>
          </div>
        </motion.div>

        {/* Hero Right Graphic */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="lg:col-span-5 flex justify-center items-center"
        >
          <div className="relative w-full max-w-[420px] aspect-square rounded-custom-lg bg-highlight-beige p-4 card-shadow border border-primary-navy/5 overflow-hidden group">
            {/* Visual decoration overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-accent-sage/10 to-accent-blue/10 opacity-60 pointer-events-none group-hover:scale-105 transition-transform duration-700 ease-out" />
            
            {/* Main Graphic */}
            <div className="w-full h-full relative rounded-custom-md overflow-hidden bg-warm-bg flex items-center justify-center border border-primary-navy/5">
              <Image
                src="/images/hero_illustration.png"
                alt="Akarsh Krishna - AI & Data Analyst Illustration"
                fill
                priority
                className="object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                sizes="(max-width: 768px) 100vw, 420px"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
