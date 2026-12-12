import { Check, Film, Upload } from "lucide-react";

const steps = [
  {
    step: "01",
    icon: Upload,
    title: "Footage & Creative Brief",
    desc: "Share your raw clips via Google Drive or Frame.io along with your target style, references, and channel goals.",
  },
  {
    step: "02",
    icon: Film,
    title: "Edit, Motion & Sound",
    desc: "I craft the narrative cut, layer custom motion graphics, sound effects, and color to maximize viewer retention.",
  },
  {
    step: "03",
    icon: Check,
    title: "Review & Final Delivery",
    desc: "You receive the draft within 48–72 hours for frame-accurate feedback, followed by polished 4K/1080p final exports.",
  },
];

const Process = () => {
  return (
    <section id="process" className="py-24 bg-zinc-950 border-t border-white/[0.02]">
      <div className="container mx-auto px-6">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <span className="text-xs font-bold tracking-[0.2em] text-zinc-500 uppercase">
            Workflow
          </span>
          <h2 className="text-3xl md:text-4xl font-light text-white mt-3 mb-4 tracking-tight">
            Simple, Reliable <span className="font-semibold">Process</span>
          </h2>
          <div className="h-[1px] w-12 bg-white/20 mx-auto mb-4" />
          <p className="text-zinc-400 text-sm font-light leading-relaxed">
            Built to save you time and keep your content pipeline consistent.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {steps.map(({ step, icon: Icon, title, desc }) => (
            <div
              key={step}
              className="relative rounded-2xl border border-white/10 bg-zinc-900/30 p-8 hover:border-primary/40 hover:bg-zinc-900/50 transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon size={20} />
                </div>
                <span className="text-xs font-bold tracking-widest text-zinc-600">
                  STEP {step}
                </span>
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
