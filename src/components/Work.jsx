import { useState } from "react";
import PortfolioItem from "./utils/PortfolioItem";

const categories = [
  { id: "all", label: "All Work" },
  { id: "shorts", label: "01 // Short-Form" },
  { id: "motion", label: "02 // Motion & Talking-Head" },
  { id: "documentary", label: "03 // Documentary" },
];

const shortFormVideos = [
  {
    videoId: "L8EPqXjf7hM",
    title: "Storytelling Reels & Shorts",
    tags: ["Sound Design", "Clean Cuts", "Flow"],
  },
  {
    videoId: "6Z6fTLfek-Q",
    title: "Minimalist Informative & News Edit",
    tags: ["Clean Pacing", "Image B-Roll", "Simple Captions"],
  },
  {
    videoId: "nQx1rrC1yMI",
    title: "Full Motion Graphics Short",
    tags: ["Motion Graphics", "Visual Design", "Pacing"],
  },
];

const motionVideos = [
  {
    videoId: "e2lex2ymVWw",
    title: "Motion Graphics Explainer",
    tags: ["Motion Design", "Visual Storytelling", "After Effects"],
  },
  {
    videoId: "d3WDkRPVzFI",
    title: "Talking-Head Video Edit",
    tags: ["Talking-Head", "B-Roll Integration", "Pacing"],
  },
];

const documentaryVideos = [
  {
    videoId: "chjIRbrT3BI",
    title: "Documentary & Narrative Edit I",
    tags: ["Cinematic Structure", "Sound Mix", "Storytelling"],
  },
  {
    videoId: "BFzmUGg9BnU",
    title: "Documentary & Narrative Edit II",
    tags: ["Narrative Pacing", "Color & Audio", "Visual Flow"],
  },
];

const Work = () => {
  const [activeTab, setActiveTab] = useState("all");

  const showShorts = activeTab === "all" || activeTab === "shorts";
  const showMotion = activeTab === "all" || activeTab === "motion";
  const showDocumentary = activeTab === "all" || activeTab === "documentary";

  return (
    <section id="work" className="py-24 bg-zinc-950 border-t border-white/[0.02]">
      <div className="container mx-auto px-6">
        {/* Main Header */}
        <div className="mb-12 text-center">
          <span className="text-xs font-bold tracking-[0.2em] text-primary uppercase bg-primary/10 px-3 py-1 rounded-full">
            Portfolio
          </span>

          <h2 className="text-4xl md:text-5xl font-light text-white mt-4 mb-3 tracking-tight">
            Selected <span className="font-semibold">Work</span>
          </h2>

          <p className="text-zinc-400 max-w-lg mx-auto text-sm md:text-base font-light leading-relaxed">
            Short-form content, motion design, and story-driven video crafted
            to make brands and creators stand out.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-20 select-none">
          {categories.map((cat) => {
            const isActive = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveTab(cat.id)}
                className={`rounded-full px-5 py-2 text-xs font-semibold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "bg-primary text-white shadow-lg shadow-primary/25"
                    : "bg-white/[0.03] text-zinc-400 border border-white/10 hover:text-white hover:bg-white/[0.07]"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* 01. SHORT-FORM CONTENT */}
        {showShorts && (
          <div className="mb-28 last:mb-0">
            <div className="text-center mb-12">
              <h3 className="text-xs font-semibold tracking-[0.3em] text-zinc-400 uppercase">
                01 // Short-Form Content
              </h3>

              <p className="text-zinc-500 text-sm mt-3 max-w-md mx-auto leading-relaxed">
                Engaging edits for TikTok, Reels, and Shorts with clean pacing,
                strong visual rhythm, and audience-focused storytelling.
              </p>

              <div className="h-[1px] w-12 bg-primary/50 mx-auto mt-4" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto w-full">
              {shortFormVideos.map((video) => (
                <PortfolioItem
                  key={video.videoId}
                  videoId={video.videoId}
                  title={video.title}
                  tags={video.tags}
                  aspectRatio="9/16"
                />
              ))}
            </div>
          </div>
        )}

        {/* 02. MOTION & TALKING HEAD */}
        {showMotion && (
          <div className="mb-28 last:mb-0">
            <div className="text-center mb-12">
              <h3 className="text-xs font-semibold tracking-[0.3em] text-zinc-400 uppercase">
                02 // Motion & Talking-Head Video
              </h3>

              <p className="text-zinc-500 text-sm mt-3 max-w-md mx-auto leading-relaxed">
                Clean, polished video built with motion graphics, visual
                storytelling, and precise editing to keep ideas clear and
                engaging.
              </p>

              <div className="h-[1px] w-12 bg-primary/50 mx-auto mt-4" />
            </div>

            <div className="grid gap-8 grid-cols-1 md:grid-cols-2 max-w-6xl mx-auto w-full">
              {motionVideos.map((video) => (
                <PortfolioItem
                  key={video.videoId}
                  videoId={video.videoId}
                  title={video.title}
                  tags={video.tags}
                  aspectRatio="video"
                />
              ))}
            </div>
          </div>
        )}

        {/* 03. DOCUMENTARY & STORY-DRIVEN VIDEO */}
        {showDocumentary && (
          <div className="mb-8 last:mb-0">
            <div className="text-center mb-12">
              <h3 className="text-xs font-semibold tracking-[0.3em] text-zinc-400 uppercase">
                03 // Documentary & Story-Driven Video
              </h3>

              <p className="text-zinc-500 text-sm mt-3 max-w-md mx-auto leading-relaxed">
                Narrative-focused edits combining pacing, sound, visuals, and
                cinematic structure to turn raw footage into compelling stories.
              </p>

              <div className="h-[1px] w-12 bg-primary/50 mx-auto mt-4" />
            </div>

            <div className="grid gap-8 grid-cols-1 md:grid-cols-2 max-w-6xl mx-auto w-full">
              {documentaryVideos.map((video) => (
                <PortfolioItem
                  key={video.videoId}
                  videoId={video.videoId}
                  title={video.title}
                  tags={video.tags}
                  aspectRatio="video"
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Work;
