import CursorGlow from "@/components/CursorGlow";
import Navbar from "@/components/Navbar";
import ScrollCanvas from "@/components/ScrollCanvas";
import SmoothScroll from "@/components/SmoothScroll";
import OverlayText from "@/components/OverlayText";
import AboutSection from "@/components/AboutSection";
import ExperienceSection from "@/components/ExperienceSection";
import ProjectsSection from "@/components/ProjectsSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <SmoothScroll>
      <CursorGlow />
      <Navbar />
      <ScrollCanvas />

      <main className="relative z-10 w-full flex flex-col items-center">
        {/* HERO SECTION */}
        <section className="h-screen w-full flex flex-col items-center justify-center relative px-6 text-center">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0)_0%,rgba(5,5,16,0.8)_100%)] pointer-events-none" />
          
          <h1 className="text-5xl md:text-8xl font-black tracking-tighter mb-6 relative z-10 text-white drop-shadow-2xl">
            Hi, I&apos;m <span className="text-gradient-primary">Md Asjad</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-300 font-medium max-w-2xl mb-12 relative z-10">
            I build <span className="text-white">intelligent systems</span>, AI-powered platforms, and scalable cloud solutions.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 relative z-10">
            <a
              href="#projects"
              className="px-8 py-4 rounded-full bg-white text-black font-bold text-lg hover:scale-105 transition-transform duration-300 glow-primary"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="px-8 py-4 rounded-full border border-white/20 text-white font-bold text-lg hover:bg-white/10 hover:border-white/40 transition-all duration-300 glass"
            >
              Contact Me
            </a>
          </div>
          
          {/* Scroll Down Indicator */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce flex flex-col items-center gap-2 text-gray-400">
            <span className="text-sm uppercase tracking-widest font-semibold">Scroll to Explore</span>
            <div className="w-[1px] h-12 bg-gradient-to-b from-gray-400 to-transparent" />
          </div>
        </section>

        {/* OVERLAY TEXT SCROLL SECTION */}
        <OverlayText />

        <section id="about" className="min-h-screen w-full bg-[#050510]/95 backdrop-blur-3xl pt-24 px-6 md:px-12 relative z-20 shadow-[0_-20px_50px_rgba(5,5,16,1)]">
          <div className="max-w-7xl mx-auto mb-16">
            <h2 className="text-4xl md:text-6xl font-bold mb-4 text-white">
              <span className="text-gradient">About</span> & Skills
            </h2>
          </div>
          <AboutSection />
        </section>
        
        <section id="experience" className="min-h-screen w-full bg-[#050510] pt-24 px-6 md:px-12 relative z-20">
          <ExperienceSection />
        </section>

        <section id="projects" className="min-h-screen w-full bg-[#050510] pt-24 pb-32 px-6 md:px-12 relative z-20">
          <ProjectsSection />
        </section>

      </main>
      
      <Footer />
    </SmoothScroll>
  );
}
