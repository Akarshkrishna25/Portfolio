"use client";

import { motion } from "framer-motion";
import { GraduationCap, Code2, Cpu, LineChart } from "lucide-react";

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  } as const;

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" as const },
    },
  };

  return (
    <section id="about" className="py-24 bg-warm-bg relative">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Title */}
        <div className="flex flex-col items-start mb-16">
          <span className="text-xs font-semibold text-accent-sage uppercase tracking-widest mb-2">
            01 / Background
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-primary-navy">
            About Me
          </h2>
          <div className="h-1 w-12 bg-accent-sage mt-4 rounded-full" />
        </div>

        {/* Two Column Layout */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
        >
          {/* Column 1: Intro & Education */}
          <div className="lg:col-span-6 space-y-8">
            <motion.div variants={itemVariants} className="space-y-4">
              <h3 className="text-xl font-bold text-primary-navy">
                Bridging algorithms and real-world impact
              </h3>
              <p className="text-text-muted leading-relaxed">
                As a Computer Science graduate, I have dedicated my studies and projects to understanding the power of data. My interest lies at the intersection of mathematics, engineering, and product design. I enjoy digging deep into large datasets, identifying underlying patterns, and translating those insights into intelligent algorithms.
              </p>
              <p className="text-text-muted leading-relaxed">
                My approach focuses on clean code, reproducibility, and rigorous scientific testing. I believe AI should be understandable, reliable, and serve a clear, practical purpose.
              </p>
            </motion.div>

            {/* Education Cards */}
            <motion.div variants={itemVariants} className="space-y-4">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-primary-navy/80 flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-accent-sage" />
                Education
              </h4>
              
              {/* B.Tech */}
              <div className="p-5 rounded-custom-md bg-highlight-beige/40 border border-primary-navy/5 card-shadow flex gap-4 hover:border-accent-sage/20 transition-colors duration-200">
                <div className="w-1.5 bg-accent-sage rounded-full shrink-0" />
                <div className="space-y-1.5">
                  <span className="text-[10px] font-bold text-accent-sage uppercase tracking-wider">2022 &ndash; 2025</span>
                  <h5 className="font-bold text-primary-navy leading-snug">Bachelor of Technology (B.Tech) in Computer Science and Engineering</h5>
                  <p className="text-xs font-semibold text-text-muted">College of Engineering, Attingal</p>
                  <p className="text-xs text-text-muted leading-relaxed pt-2 border-t border-primary-navy/5 mt-1">
                    Completed a Bachelor&apos;s degree in Computer Science and Engineering with a focus on programming, data analytics, machine learning, databases, and software development.
                  </p>
                </div>
              </div>

              {/* Diploma */}
              <div className="p-5 rounded-custom-md bg-highlight-beige/40 border border-primary-navy/5 card-shadow flex gap-4 hover:border-accent-sage/20 transition-colors duration-200">
                <div className="w-1.5 bg-accent-sage rounded-full shrink-0" />
                <div className="space-y-1.5">
                  <span className="text-[10px] font-bold text-accent-sage uppercase tracking-wider">2020 &ndash; 2022</span>
                  <h5 className="font-bold text-primary-navy leading-snug">Diploma in Computer Engineering</h5>
                  <p className="text-xs font-semibold text-text-muted">Government Polytechnic College, Meppadi</p>
                  <p className="text-xs text-text-muted leading-relaxed pt-2 border-t border-primary-navy/5 mt-1">
                    Built a strong foundation in computer engineering, programming fundamentals, networking, database systems, and software development.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Column 2: Interests, Goals & Methodology */}
          <div className="lg:col-span-6 space-y-8">
            <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Focus Area 1 */}
              <div className="p-5 rounded-custom-md bg-warm-bg border border-slate-200/60 card-shadow hover:border-accent-blue/40 hover:-translate-y-0.5 transition-all duration-300">
                <LineChart className="w-5 h-5 text-accent-blue mb-3" />
                <h4 className="font-bold text-primary-navy text-sm mb-1.5">Data Analysis</h4>
                <p className="text-xs text-text-muted leading-relaxed">
                  Extracting signal from noise. Expert in wrangling tabular databases, cleaning complex pipelines, and creating intuitive dashboards.
                </p>
              </div>

              {/* Focus Area 2 */}
              <div className="p-5 rounded-custom-md bg-warm-bg border border-slate-200/60 card-shadow hover:border-accent-sage/40 hover:-translate-y-0.5 transition-all duration-300">
                <Cpu className="w-5 h-5 text-accent-sage mb-3" />
                <h4 className="font-bold text-primary-navy text-sm mb-1.5">Machine Learning</h4>
                <p className="text-xs text-text-muted leading-relaxed">
                  Building stable, predictive systems. Focused on model generalization, hyperparameter tuning, and cross-validation integrity.
                </p>
              </div>

              {/* Focus Area 3 */}
              <div className="p-5 rounded-custom-md bg-warm-bg border border-slate-200/60 card-shadow hover:border-accent-blue/40 hover:-translate-y-0.5 transition-all duration-300">
                <Code2 className="w-5 h-5 text-accent-blue mb-3" />
                <h4 className="font-bold text-primary-navy text-sm mb-1.5">AI Engineering</h4>
                <p className="text-xs text-text-muted leading-relaxed">
                  Deploying LLMs, building custom RAG architectures, and fine-tuning neural networks for context-specific application needs.
                </p>
              </div>

              {/* Focus Area 4 */}
              <div className="p-5 rounded-custom-md bg-highlight-beige/30 border border-primary-navy/5 card-shadow flex flex-col justify-center">
                <h4 className="font-bold text-primary-navy text-sm mb-1">Career Goal</h4>
                <p className="text-xs text-text-muted leading-relaxed">
                  Deploying end-to-end intelligent architectures in scaling startups or research teams to solve real-world problems.
                </p>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="p-6 rounded-custom-lg bg-primary-navy text-warm-bg card-shadow">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-accent-blue mb-3">
                Philosophy
              </h4>
              <p className="text-sm leading-relaxed opacity-90">
                &ldquo;Simplicity is the ultimate sophistication. In data science, a simpler model that explains the variance with high interpretability is almost always superior to a complex black-box model that is prone to over-fitting.&rdquo;
              </p>
              <div className="flex gap-2 items-center mt-4">
                <div className="w-6 h-[1px] bg-accent-sage" />
                <span className="text-xs text-accent-sage font-medium tracking-wide uppercase">Methodology First</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
