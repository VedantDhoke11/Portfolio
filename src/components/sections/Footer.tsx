"use client";

import { Terminal, Github, Linkedin, ArrowUp, FileText } from "lucide-react";

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNavClick = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-slate-950 border-t border-white/5 py-12 relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-6xl relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
        
        {/* Left Side: Logo & Copyright */}
        <div className="flex flex-col items-center md:items-start gap-2.5">
          <div 
            onClick={handleScrollToTop} 
            className="flex items-center gap-2 text-emerald-400 font-bold tracking-wider text-lg cursor-pointer"
          >
            <Terminal className="w-4.5 h-4.5 text-emerald-400" />
            <span className="text-white">VEDANT<span className="text-emerald-400">.D</span></span>
          </div>
          <p className="text-[11px] text-slate-500 font-light text-center md:text-left">
            &copy; {new Date().getFullYear()} Vedant Dhoke. All rights reserved.
          </p>
        </div>

        {/* Center: Navigation Shortcuts */}
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          <button 
            onClick={() => handleNavClick("home")} 
            className="text-xs text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            Home
          </button>
          <button 
            onClick={() => handleNavClick("about")} 
            className="text-xs text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            About
          </button>
          <button 
            onClick={() => handleNavClick("experience")} 
            className="text-xs text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            Experience
          </button>
          <button 
            onClick={() => handleNavClick("projects")} 
            className="text-xs text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            Projects
          </button>
          <a 
            href="https://drive.google.com/file/d/1AwCJMl_m9QpI1KaZqz-i5roIQ38o1Au3/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-slate-400 hover:text-white transition-colors flex items-center gap-1 cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" />
            Resume
          </a>
        </div>

        {/* Right Side: Social & Action Links */}
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/VedantDhoke11"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg bg-white/5 border border-white/10 hover:border-white/20 text-slate-400 hover:text-white transition-all cursor-pointer"
            aria-label="GitHub Profile"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href="https://linkedin.com/in/vedant-dhoke"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg bg-white/5 border border-white/10 hover:border-white/20 text-slate-400 hover:text-white transition-all cursor-pointer"
            aria-label="LinkedIn Profile"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <button
            onClick={handleScrollToTop}
            className="p-2 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 hover:border-emerald-500/40 transition-all cursor-pointer"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
