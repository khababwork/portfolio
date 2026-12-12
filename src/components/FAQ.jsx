import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "What is your typical turnaround time?",
    a: "Short-form videos (Shorts, Reels, TikTok) are typically delivered within 24–48 hours. Long-form talking-head or documentary edits take 3–5 business days depending on length and motion complexity.",
  },
  {
    q: "How many revisions are included?",
    a: "Every project includes clear revision rounds to fine-tune pacing, captions, graphics, or audio until you are 100% happy with the final video.",
  },
  {
    q: "Do you work on single videos or monthly retainers?",
    a: "Both. You can book a one-off project or trial edit first, and once we align on style, we can move into a dedicated monthly package for consistent uploads.",
  },
  {
    q: "How do we share raw footage and review drafts?",
    a: "You can upload raw files via Google Drive, Dropbox, or Frame.io. Drafts are shared with timecoded review links so you can leave exact feedback easily.",
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="py-24 bg-zinc-950 border-t border-white/[0.02]">
      <div className="container mx-auto px-6 max-w-3xl">
        <div className="text-center mb-14">
          <span className="text-xs font-bold tracking-[0.2em] text-zinc-500 uppercase">
            Questions
          </span>
          <h2 className="text-3xl md:text-4xl font-light text-white mt-3 mb-4 tracking-tight">
            Frequently Asked <span className="font-semibold">Questions</span>
          </h2>
          <div className="h-[1px] w-12 bg-white/20 mx-auto" />
        </div>

        <div className="space-y-3">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className="rounded-2xl border border-white/10 bg-zinc-900/30 overflow-hidden transition-colors hover:border-white/20"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                >
                  <span className="text-sm md:text-base font-medium text-white">
                    {item.q}
                  </span>
                  <ChevronDown
                    size={18}
                    className={`text-zinc-400 shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-primary" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm text-zinc-400 leading-relaxed border-t border-white/[0.04] pt-4">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
