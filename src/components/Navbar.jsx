import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -90, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-ink/55 backdrop-blur-2xl"
    >
      <nav className="mx-auto flex h-20 w-[min(100%-28px,1500px)] items-center justify-between">
        <a href="#home" className="group flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-full border border-champagne/50 bg-champagne text-sm font-black text-ink shadow-glow">
            BG
          </span>
          <span className="leading-tight">
            <span className="block font-display text-xl font-bold text-ivory">Bingi Gouri Shanker</span>
            <span className="block text-[11px] font-bold uppercase tracking-[0.22em] text-smoke">Interior Designer</span>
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

        <a
          href="#contact"
          className="hidden rounded-full border border-champagne/35 px-5 py-3 text-sm font-extrabold text-champagne transition hover:bg-champagne hover:text-ink lg:inline-flex"
        >
          Contact Me
        </a>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/10 text-ivory lg:hidden"
          aria-label="Toggle navigation"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto mb-4 grid w-[min(100%-28px,1500px)] gap-2 rounded-3xl border border-white/10 bg-night/95 p-4 lg:hidden"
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
