import { Mail, MessageCircle, Phone } from "lucide-react";
import Reveal from "./Reveal";

export default function Contact() {
  const budgetPoints = [
    "Designs are thoughtfully planned according to the client’s preferred budget and lifestyle needs.",
    "Focus on creating stylish, functional, and visually appealing interiors without unnecessary overspending.",
    "Flexible design solutions available for both premium and budget-conscious projects.",
    "Material selection and space planning are customized to achieve the best balance between aesthetics, quality, and cost.",
    "Every project is designed with transparency, practicality, and client satisfaction in mind.",
    "Dedicated to delivering creative interiors that maximize value while maintaining modern design standards.",
    "Design expectations, materials, and finishes are carefully aligned with the project budget to ensure realistic and satisfying outcomes.",
  ];

  return (
    <section id="contact" className="section-shell scroll-mt-24">
      <div className="grid gap-8 rounded-[2.2rem] border border-white/10 bg-pearl p-5 text-ink shadow-luxe lg:grid-cols-[0.9fr_1.1fr] sm:p-8 xl:p-12">
        <Reveal className="flex flex-col justify-between rounded-[1.8rem] bg-ink p-8 text-pearl">
          <div>
            <p className="eyebrow">Contact</p>
            <h2 className="mt-5 font-display text-4xl font-bold leading-tight sm:text-6xl">
              Let's design a space that feels unforgettable.
            </h2>
            <p className="mt-7 text-lg leading-8 text-smoke">
              Share your project idea, room type, or reference style. I can help convert it into a clear interior concept and presentation-ready visualization.
            </p>
          </div>

          <div className="mt-10 grid gap-3">
            <a href="tel:+919704105571" className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/10 p-4 font-bold text-ivory transition hover:border-champagne/50">
              <Phone size={19} className="text-champagne" /> +91 97041 05572
            </a>
            <a href="mailto:hello@example.com" className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/10 p-4 font-bold text-ivory transition hover:border-champagne/50">
              <Mail size={19} className="text-champagne" /> gs0409gd132@gmail.com
            </a>
            <div className="flex gap-3">
              <a href="https://wa.me/919704105571" className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-champagne p-4 font-extrabold text-ink transition hover:bg-pearl">
                <MessageCircle size={19} /> WhatsApp
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="rounded-[1.8rem] bg-ink/5 p-6 sm:p-8">
          <p className="eyebrow text-ink/55">Affordable & Personalized Interior Solutions</p>
          <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-ink sm:text-5xl">
            Elegant Designs for Every Budget
          </h2>
          <ul className="mt-7 grid gap-4">
            {budgetPoints.map((point) => (
              <li key={point} className="flex gap-3 text-sm font-semibold leading-6 text-ink/75 sm:text-base">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-antique" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
