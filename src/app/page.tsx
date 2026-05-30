import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import CertificationsEducation from "@/components/sections/CertificationsEducation";
import Leadership from "@/components/sections/Leadership";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 selection:bg-emerald-500/30 selection:text-emerald-300">
      {/* Navigation Header */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* About Me Section */}
      <About />

      {/* Interactive Experience Timeline */}
      <Experience />

      {/* Featured Projects with Dashboard CSS Mockups */}
      <Projects />

      {/* Technical Skills Categorized Grid */}
      <Skills />

      {/* Education & Certifications Layout */}
      <CertificationsEducation />

      {/* Extracurricular Leadership & Activities */}
      <Leadership />

      {/* Recruiter-friendly Contact Form */}
      <Contact />

      {/* Bottom Footer Section */}
      <Footer />
    </main>
  );
}
