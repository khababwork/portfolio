import { ArrowRight, Clock, Layers, Sparkles } from "lucide-react";

const Hero = () => {
  const highlights = [
    { icon: Clock, text: "Fast 48–72h Turnaround" },
    { icon: Layers, text: "Retention-Driven Storytelling" },
    { icon: Sparkles, text: "Custom Motion & Sound Design" },
  ];

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center pt-28 pb-16 overflow-hidden bg-zinc-950"
    >
      {/* Background soft primary glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="container relative z-10 mx-auto px-6 text-center">
        <div className="animate-fade-in-up">
          {/* Availability Badge */}
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/5 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.25em] text-primary mb-8 select-none">
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
            Available for New Projects
          </span>

          {/* Headline */}
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 text-balance max-w-5xl mx-auto leading-[1.12]">
            Crafting Engaging <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              Video Content
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mx-auto max-w-2xl text-base md:text-lg font-light text-zinc-400 mb-10 text-balance leading-relaxed">
            I turn raw footage into clear, high-retention stories designed to
            capture, hold, and scale audience attention across Shorts, YouTube,
            and brand campaigns.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14 select-none">
            <a
              href="#work"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-xs font-bold uppercase tracking-widest text-white shadow-lg shadow-primary/20 transition-all duration-300 hover:bg-primary/90 hover:-translate-y-0.5 active:scale-95"
            >
              <span>View Portfolio</span>
              <ArrowRight size={14} />
            </a>
            <a
              href="#contact"
              className="w-full sm:w-auto rounded-full border border-white/10 bg-white/[0.02] px-8 py-4 text-xs font-bold uppercase tracking-widest text-white transition-all duration-300 hover:bg-white/5 hover:border-white/20 hover:-translate-y-0.5 active:scale-95"
            >
              Start a Project
            </a>
          </div>

          {/* Value Pillars Strip */}
          <div className="mx-auto max-w-3xl grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-white/[0.06] pt-8">
            {highlights.map(({ icon: Icon, text }) => (
              <div
                key={text}
                className="flex items-center justify-center gap-2.5 text-xs font-medium text-zinc-400"
              >
                <Icon size={15} className="text-primary shrink-0" />
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
