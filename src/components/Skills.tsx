"use client";

import { motion } from "framer-motion";
import { Code, LineChart, Brain, BarChart, Terminal } from "lucide-react";

const SKILL_CATEGORIES = [
  {
    title: "Programming",
    icon: Code,
    color: "text-accent-sage",
    skills: ["Python", "SQL"],
  },
  {
    title: "Data Analysis",
    icon: LineChart,
    color: "text-accent-blue",
    skills: ["Pandas", "NumPy", "Data Cleaning", "Exploratory Data Analysis (EDA)", "Feature Engineering"],
  },
  {
    title: "Machine Learning",
    icon: Brain,
    color: "text-accent-sage",
    skills: ["Scikit-learn", "Regression", "Classification", "NLP", "Model Evaluation"],
  },
  {
    title: "Data Visualization",
    icon: BarChart,
    color: "text-accent-blue",
    skills: ["Power BI", "Matplotlib", "Microsoft Excel"],
  },
  {
    title: "Tools",
    icon: Terminal,
    color: "text-accent-sage",
    skills: ["Git", "GitHub", "Jupyter Notebook", "Streamlit"],
  },
];

export default function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  } as const;

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" as const },
    },
  };

  return (
    <section id="skills" className="py-24 bg-highlight-beige/15 border-y border-primary-navy/5">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <span className="text-xs font-semibold text-accent-sage uppercase tracking-widest mb-2">
            02 / Skills
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-primary-navy">
            Core Expertise
          </h2>
          <div className="h-1 w-12 bg-accent-sage mt-4 rounded-full" />
        </div>

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {SKILL_CATEGORIES.map((category) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.title}
                variants={itemVariants}
                className="p-6 rounded-custom-lg bg-warm-bg border border-slate-200/60 card-shadow hover:card-shadow-hover hover:border-accent-sage/30 transition-all duration-300 group"
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className={`p-2.5 rounded-custom-md bg-highlight-beige/50 group-hover:bg-highlight-beige transition-colors duration-300`}>
                    <Icon className={`w-5 h-5 ${category.color}`} />
                  </div>
                  <h3 className="font-bold text-primary-navy tracking-tight">{category.title}</h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 text-xs font-medium text-text-dark bg-highlight-beige/30 border border-primary-navy/5 rounded-custom-md hover:bg-highlight-beige/80 transition-colors duration-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
