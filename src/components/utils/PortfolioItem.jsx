import { useState } from "react";
import { Play } from "lucide-react";

function PortfolioItem({ videoId, title, tags = [], aspectRatio = "9/16" }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [thumbSrc, setThumbSrc] = useState(
    `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`
  );

  const aspectClass =
    aspectRatio === "video" ? "aspect-video" : "aspect-[9/16]";

  const handleFallbackThumbnail = () => {
    if (!thumbSrc.includes("hqdefault.jpg")) {
      setThumbSrc(`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`);
    }
  };

  return (
    <div className="group flex flex-col">
      <div
        className={`relative w-full ${aspectClass} overflow-hidden rounded-xl bg-zinc-900 border border-white/10 group-hover:border-primary/40 transition-all duration-300 shadow-xl`}
      >
        {isPlaying ? (
          <iframe
            className="w-full h-full"
            src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setIsPlaying(true)}
            aria-label={`Play ${title}`}
            className="relative w-full h-full cursor-pointer text-left focus:outline-none"
          >
            <img
              src={thumbSrc}
              alt={title}
              loading="lazy"
              onError={handleFallbackThumbnail}
              onLoad={(e) => {
                if (e.currentTarget.naturalWidth <= 120) {
                  handleFallbackThumbnail();
                }
              }}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />

            {/* Subtle Dark Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent transition-opacity duration-300 group-hover:opacity-80" />

            {/* Play Button */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/90 text-white shadow-lg shadow-primary/30 backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
                <Play size={22} className="fill-white ml-0.5" />
              </div>
            </div>
          </button>
        )}
      </div>

      {/* Video Title & Editing Tags */}
      <div className="mt-3.5 px-1">
        <h4 className="text-sm font-semibold text-white tracking-tight">
          {title}
        </h4>
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="text-[10px] font-medium uppercase tracking-wider text-zinc-400 bg-white/[0.04] border border-white/[0.06] px-2.5 py-0.5 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default PortfolioItem;
