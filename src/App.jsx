import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import About from "./components/About";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import FeaturedProject from "./components/FeaturedProject";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import Skills from "./components/Skills";

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 1400);

    const updateCursorGlow = (event) => {
      document.documentElement.style.setProperty("--cursor-x", `${event.clientX}px`);
      document.documentElement.style.setProperty("--cursor-y", `${event.clientY}px`);
    };

    window.addEventListener("pointermove", updateCursorGlow);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("pointermove", updateCursorGlow);
    };
  }, []);

  useEffect(() => {
    if (loading || !window.location.hash) return;

    const target = document.querySelector(window.location.hash);
    target?.scrollIntoView({ block: "start" });
  }, [loading]);

  return (
    <>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-[100] grid place-items-center bg-ink"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-center"
          >
            <div className="mx-auto mb-6 grid h-20 w-20 place-items-center rounded-full border border-champagne/40 bg-champagne text-2xl font-black text-ink shadow-glow">
              BG
            </div>
            <p className="eyebrow">Bingi Gouri Shanker</p>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto mt-5 h-px w-56 origin-left bg-gold-line"
            />
          </motion.div>
        </motion.div>
      )}

      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <FeaturedProject />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
