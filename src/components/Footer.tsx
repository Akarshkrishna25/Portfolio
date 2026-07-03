"use client";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 bg-warm-bg border-t border-slate-200/40">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Left Side */}
        <div className="text-center md:text-left">
          <p className="text-sm font-semibold text-primary-navy tracking-tight">
            AK<span className="text-accent-sage">.</span>
          </p>
          <p className="text-xs text-text-muted mt-1.5">
            &copy; {currentYear} Akarsh Krishna. All rights reserved.
          </p>
        </div>

        {/* Right Side */}
        <div className="text-center md:text-right">
          <p className="text-xs text-text-muted">
            Handcrafted with Next.js, Tailwind CSS &amp; Framer Motion.
          </p>
          <p className="text-[10px] text-text-muted/65 mt-1.5">
            Designed for clarity, performance, and simplicity.
          </p>
        </div>
      </div>
    </footer>
  );
}
