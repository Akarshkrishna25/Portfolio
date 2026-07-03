"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

// Custom Github SVG Icon matching Lucide style
const GithubIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

interface Project {
  title: string;
  description: string;
  image: string;
  tags: string[];
  github: string;
  demo?: string;
  demoLabel?: string;
}

const PROJECTS_DATA: Project[] = [
  {
    title: "Customer Behavior Analysis",
    description: "Analyzed retail transaction data to segment customers using RFM (Recency, Frequency, Monetary) analysis and K-Means clustering. Performed data cleaning, exploratory data analysis, feature engineering, and created interactive Power BI dashboards to identify purchasing patterns and support data-driven business decisions.",
    image: "/images/customer_behavior.png",
    tags: ["Python", "Pandas", "NumPy", "Scikit-Learn", "K-Means Clustering", "RFM Analysis", "Power BI", "Matplotlib"],
    github: "https://github.com/Akarshkrishna25/customer-behavior-analysis",
    demo: "https://behavior-dashboard.demo.akarsh.dev",
    demoLabel: "Live Dashboard",
  },
  {
    title: "Cricket Data Analysis",
    description: "Performed end-to-end analysis of cricket match data to evaluate player performance, team statistics, venue trends, and match outcomes. Conducted exploratory data analysis, created insightful visualizations, and built interactive dashboards to present meaningful cricket analytics.",
    image: "/images/cricket_data.png",
    tags: ["Python", "Pandas", "NumPy", "SQL", "Matplotlib", "Power BI"],
    github: "https://github.com/Akarshkrishna25/cricket-data-analysis",
  },
  {
    title: "Flight Price Prediction",
    description: "Developed an end-to-end machine learning application that predicts airline ticket prices using feature engineering and Random Forest Regression. Built an interactive Streamlit web application for real-time fare prediction based on user inputs.",
    image: "/images/flight_price.png",
    tags: ["Python", "Pandas", "Scikit-Learn", "Streamlit", "Random Forest Regression"],
    github: "https://github.com/Akarshkrishna25/flight-price-prediction",
    demo: "https://flight-predict.demo.akarsh.dev",
  },
  {
    title: "Study Forge AI",
    description: "Study Forge AI is an AI-powered educational assistant that helps students with learning, research, coding, and career preparation. It integrates LangChain with Groq LLM to provide intelligent conversations, document-based question answering, automated note generation, coding assistance, and ATS resume analysis through an intuitive Streamlit interface.",
    image: "/images/study_forge.png",
    tags: ["Python", "Streamlit", "LangChain", "Groq API", "DuckDuckGo Search", "PyPDF", "Sentence Transformers"],
    github: "https://github.com/Akarshkrishna25/study-forge-ai",
    demo: "https://study-forge.demo.akarsh.dev",
  },
];

export default function Projects() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  } as const;

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" as const },
    },
  };

  return (
    <section id="projects" className="py-24 bg-warm-bg relative">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <span className="text-xs font-semibold text-accent-sage uppercase tracking-widest mb-2">
            03 / Work
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-primary-navy">
            Featured Projects
          </h2>
          <div className="h-1 w-12 bg-accent-sage mt-4 rounded-full" />
        </div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10"
        >
          {PROJECTS_DATA.map((project) => {
            return (
              <motion.div
                key={project.title}
                variants={itemVariants}
                className="rounded-custom-lg bg-warm-bg border border-slate-200/60 card-shadow hover:card-shadow-hover hover:border-primary-navy/5 transition-all duration-300 overflow-hidden flex flex-col group"
              >
                {/* Project Image */}
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-highlight-beige border-b border-slate-200/40">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 540px"
                  />
                  <div className="absolute inset-0 bg-primary-navy/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Project Body */}
                <div className="p-6 flex-grow flex flex-col">
                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 text-[10px] font-semibold tracking-wider text-text-muted bg-primary-navy/5 uppercase rounded-custom-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-primary-navy mb-2.5 tracking-tight group-hover:text-accent-sage transition-colors duration-200">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-text-muted leading-relaxed mb-6 flex-grow">
                    {project.description}
                  </p>

                  {/* Actions */}
                  <div className="flex items-center gap-4 pt-4 border-t border-slate-200/50">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary-navy hover:text-accent-sage transition-colors duration-200"
                    >
                      <GithubIcon className="w-4 h-4" />
                      Codebase
                    </a>
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary-navy hover:text-accent-blue transition-colors duration-200"
                      >
                        <ExternalLink className="w-4 h-4" />
                        {project.demoLabel || "Live Demo"}
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
