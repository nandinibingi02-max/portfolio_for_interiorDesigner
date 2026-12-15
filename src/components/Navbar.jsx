import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    <motion.header
      initial={{ y: -90, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-ink/55 backdrop-blur-2xl"
    >
      <nav className="mx-auto flex h-16 w-[min(100%-28px,1500px)] items-center justify-between lg:h-20">
        <a href="#home" className="group flex min-w-0 items-center gap-2 sm:gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-champagne/50 bg-champagne text-sm font-black text-ink shadow-glow sm:h-11 sm:w-11">
            BG
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block whitespace-nowrap font-display text-lg font-bold text-ivory sm:text-xl">Bingi Gouri Shanker</span>
            <span className="block text-[9px] font-bold uppercase tracking-[0.2em] text-smoke sm:text-[11px] sm:tracking-[0.22em]">Interior Designer</span>
          </span>
        </a>

        <div className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.055] p-1 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-5 py-3 text-sm font-bold text-smoke transition hover:bg-white/10 hover:text-ivory"
            >
              {item.label}
            </a>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/10 bg-white/10 text-ivory lg:hidden"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          id="mobile-navigation"
          className="mx-auto mb-4 grid max-h-[calc(100dvh-5rem)] w-[min(100%-28px,1500px)] gap-1 overflow-y-auto rounded-3xl border border-white/10 bg-night/95 p-3 lg:hidden"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="rounded-2xl px-4 py-3 font-bold text-smoke hover:bg-white/10 hover:text-ivory"
            >
              {item.label}
            </a>
          ))}
        </motion.div>
      )}
    </motion.header>
  );
}
