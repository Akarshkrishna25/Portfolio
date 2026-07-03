"use client";

import { Mail, FileDown, ArrowUpRight } from "lucide-react";

// Custom Github SVG Icon matching Lucide style
const GithubIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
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

// Custom Linkedin SVG Icon matching Lucide style
const LinkedinIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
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
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

// Custom Kaggle SVG Icon matching Lucide style
const KaggleIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M18.825 2.25c-.19 0-.38.075-.525.225l-7.79 7.79-2.31-2.31V3c0-.41-.34-.75-.75-.75H5.25c-.41 0-.75.34-.75.75v18c0 .41.34.75.75.75H7.45c.41 0 .75-.34.75-.75v-6.31l1.89-1.89 5.86 8.52c.15.22.4.36.67.36h3.44c.66 0 1.03-.77.62-1.29l-6.59-9.15 6.07-6.07c.29-.29.29-.77 0-1.06l-1.92-1.92c-.14-.15-.33-.22-.52-.22z" />
  </svg>
);

export default function Contact() {
  const contactLinks = [
    {
      name: "Email",
      value: "akarshkrishna.kc@gmail.com",
      href: "mailto:akarshkrishna.kc@gmail.com",
      icon: Mail,
      color: "hover:border-accent-blue/30 hover:text-accent-blue",
    },
    {
      name: "LinkedIn",
      value: "linkedin.com/in/akarsh-krishna-56a598395",
      href: "https://www.linkedin.com/in/akarsh-krishna-56a598395/",
      icon: LinkedinIcon,
      color: "hover:border-accent-sage/30 hover:text-accent-sage",
    },
    {
      name: "GitHub",
      value: "github.com/Akarshkrishna25",
      href: "https://github.com/Akarshkrishna25",
      icon: GithubIcon,
      color: "hover:border-primary-navy/20 hover:text-primary-navy",
    },
    {
      name: "Kaggle",
      value: "kaggle.com/akarshkrishna7",
      href: "https://www.kaggle.com/akarshkrishna7",
      icon: KaggleIcon,
      color: "hover:border-accent-blue/30 hover:text-accent-blue",
    },
  ];

  return (
    <section id="contact" className="py-24 bg-warm-bg relative">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <span className="text-xs font-semibold text-accent-sage uppercase tracking-widest mb-2">
            04 / Contact
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-primary-navy">
            Let&apos;s Connect
          </h2>
          <div className="h-1 w-12 bg-accent-sage mt-4 rounded-full" />
        </div>

        {/* Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Brief and Channels */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-primary-navy tracking-tight">
                Interested in working together or hiring me?
              </h3>
              <p className="text-text-muted leading-relaxed max-w-xl">
                I am actively seeking full-time positions or research collaborations in Data Analysis, Machine Learning, and AI Engineering. 
                Whether you have a specific project in mind or want to say hello, feel free to reach out. I will get back to you within 24 hours.
              </p>
            </div>

            {/* Core Channels */}
            <div className="grid grid-cols-2 gap-4">
              {contactLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    target={link.name !== "Email" ? "_blank" : undefined}
                    rel={link.name !== "Email" ? "noopener noreferrer" : undefined}
                    className={`p-5 rounded-custom-lg bg-warm-bg border border-slate-200/60 card-shadow flex flex-col items-start justify-between min-h-[140px] transition-all duration-300 group ${link.color}`}
                  >
                    <div className="p-2 bg-highlight-beige/40 rounded-custom-md group-hover:bg-highlight-beige transition-colors duration-300">
                      <Icon className="w-5 h-5 transition-transform duration-300 group-hover:scale-105" />
                    </div>
                    <div className="mt-4">
                      <p className="text-xs text-text-muted font-semibold uppercase tracking-wider mb-1">{link.name}</p>
                      <p className="text-sm font-bold truncate max-w-[160px]">{link.value}</p>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right Column: Kaggle & Resume Download */}
          <div className="lg:col-span-5 flex flex-col gap-4 justify-between">
            {/* Dedicated Kaggle Profile Card */}
            <div className="p-6 rounded-custom-lg bg-warm-bg border border-slate-200/60 card-shadow flex flex-col justify-between hover:border-accent-blue/30 transition-all duration-300 min-h-[165px] group">
              <div>
                <div className="flex items-center gap-2.5 mb-3">
                  <div className="p-1.5 bg-highlight-beige/40 rounded-custom-md group-hover:bg-highlight-beige transition-colors duration-300">
                    <KaggleIcon className="w-5 h-5 text-accent-blue" />
                  </div>
                  <h4 className="font-bold text-primary-navy text-sm uppercase tracking-wider">Kaggle Profile</h4>
                </div>
                <p className="text-xs text-text-muted leading-relaxed">
                  Explore my data analysis, machine learning projects, notebooks, and datasets on Kaggle.
                </p>
              </div>
              <a
                href="https://www.kaggle.com/akarshkrishna7"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-bold uppercase tracking-wider bg-primary-navy text-warm-bg hover:bg-primary-navy/90 rounded-custom-md active:scale-98 transition-all duration-200"
              >
                View Kaggle Profile
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Resume Download Card */}
            <div className="p-6 rounded-custom-lg bg-primary-navy text-warm-bg card-shadow flex flex-col justify-between flex-grow min-h-[160px]">
              <div>
                <h4 className="font-bold text-accent-blue text-sm mb-1.5 uppercase tracking-wider">Curriculum Vitae</h4>
                <p className="text-xs text-warm-bg/85 leading-relaxed">
                  Download the complete resume containing full academic transcript records, research internships details, and technical certifications.
                </p>
              </div>
              <a
                href="/resume.pdf"
                download
                className="mt-6 inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-bold uppercase tracking-wider bg-warm-bg text-primary-navy hover:bg-highlight-beige rounded-custom-md active:scale-98 transition-all duration-200"
              >
                <FileDown className="w-4 h-4" />
                Download PDF Resume
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
