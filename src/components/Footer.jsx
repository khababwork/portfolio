import { Mail } from "lucide-react";
import { FaDiscord, FaInstagram, FaYoutube } from "react-icons/fa";

const Footer = () => (
  <footer className="border-t border-white/[0.04] bg-zinc-950 py-8 select-none">
    <div className="container mx-auto px-6 max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-4">
      <a href="#home" className="text-base font-bold tracking-tight text-white">
        249<span className="text-primary">EDIT</span>
      </a>

      <p className="text-zinc-600 text-[11px] font-semibold tracking-widest uppercase">
        © 2026 Khabab. All rights reserved.
      </p>

      <div className="flex items-center gap-4 text-zinc-500">
        <a
          href="mailto:khababwork@gmail.com"
          aria-label="Email"
          className="hover:text-white transition-colors"
        >
          <Mail size={15} />
        </a>
        <a
          href="https://www.youtube.com/@249edit"
          target="_blank"
          rel="noreferrer"
          aria-label="YouTube"
          className="hover:text-white transition-colors"
        >
          <FaYoutube size={16} />
        </a>
        <a
          href="https://discord.com/users/1344494795338547201"
          target="_blank"
          rel="noreferrer"
          aria-label="Discord"
          className="hover:text-white transition-colors"
        >
          <FaDiscord size={16} />
        </a>
        <a
          href="https://www.instagram.com/249edit"
          target="_blank"
          rel="noreferrer"
          aria-label="Instagram"
          className="hover:text-white transition-colors"
        >
          <FaInstagram size={16} />
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
