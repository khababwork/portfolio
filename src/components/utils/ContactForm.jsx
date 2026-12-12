import { useState } from "react";
import { Send } from "lucide-react";

export default function ContactForm() {
  const [status, setStatus] = useState({ type: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: "", message: "" });

    const formData = new FormData(event.target);
    formData.append("access_key", "17732eb4-4aca-4106-b5c0-6706375eeb26");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setStatus({
          type: "success",
          message: "Thanks for reaching out! I'll get back to you within 24 hours.",
        });
        event.target.reset();

        setTimeout(() => setStatus({ type: "", message: "" }), 5000);
      } else {
        setStatus({
          type: "error",
          message:
            "Something went wrong. Please try again or contact me directly via email/Discord.",
        });
      }
    } catch {
      setStatus({
        type: "error",
        message:
          "Network error. Please try again or contact me directly via email/Discord.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      className="space-y-4 rounded-3xl bg-zinc-900/40 p-6 sm:p-8 border border-white/10 backdrop-blur-sm shadow-2xl"
      onSubmit={onSubmit}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label htmlFor="name" className="text-xs font-medium text-zinc-400">
            Your Name
          </label>
          <input
            type="text"
            name="name"
            id="name"
            required
            className="w-full rounded-xl bg-black/30 border border-white/10 px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-primary/60 transition-colors"
            placeholder="Alex Morgan"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="email" className="text-xs font-medium text-zinc-400">
            Your Email
          </label>
          <input
            type="email"
            name="email"
            id="email"
            required
            className="w-full rounded-xl bg-black/30 border border-white/10 px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-primary/60 transition-colors"
            placeholder="alex@channel.com"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label htmlFor="type" className="text-xs font-medium text-zinc-400">
            Project Type
          </label>
          <select
            id="type"
            name="type"
            required
            className="w-full rounded-xl bg-black/30 border border-white/10 px-4 py-3 text-sm text-white focus:outline-none focus:border-primary/60 transition-colors [&>option]:text-black"
          >
            <option>Short-Form Editing</option>
            <option>Motion & Talking-Head</option>
            <option>Documentary / Long-Form</option>
            <option>Monthly Retainer</option>
            <option>Other</option>
          </select>
        </div>

        <div className="space-y-2">
          <label
            htmlFor="reference"
            className="text-xs font-medium text-zinc-400"
          >
            Channel / Reference Link <span className="text-zinc-600">(Optional)</span>
          </label>
          <input
            type="url"
            name="reference"
            id="reference"
            className="w-full rounded-xl bg-black/30 border border-white/10 px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-primary/60 transition-colors"
            placeholder="https://youtube.com/@..."
          />
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="message" className="text-xs font-medium text-zinc-400">
          Project Details
        </label>
        <textarea
          id="message"
          name="message"
          rows="4"
          required
          className="w-full rounded-xl bg-black/30 border border-white/10 px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-primary/60 transition-colors"
          placeholder="Tell me about your video style, frequency, and timeline..."
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-white text-black font-bold text-sm py-4 hover:bg-zinc-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
      >
        <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
        {!isSubmitting && <Send size={15} />}
      </button>

      {status.message && (
        <p
          className={`text-sm text-center rounded-xl py-2.5 px-4 border ${
            status.type === "success"
              ? "text-emerald-400 bg-emerald-500/10 border-emerald-500/20"
              : "text-red-400 bg-red-500/10 border-red-500/20"
          }`}
        >
          {status.message}
        </p>
      )}
    </form>
  );
}
