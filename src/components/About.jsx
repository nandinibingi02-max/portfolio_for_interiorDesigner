import Reveal from "./Reveal";

const experience = [
  {
    company: "Lavior Studio",
    location: "Karwan, Hyderabad",
    duration: "Currently Working",
    role: "Freelance Interior Designer",
    detail:
      "Providing freelance interior design services, creating 3D models, realistic renders and design concepts using SketchUp and D5 Render.",
  },
  {
    company: "Amrutha Interiors",
    location: "Nagole, Hyderabad",
    duration: "July 2025 – October 2026",
    role: "Interior Designer",
    detail:
      "Worked on various company projects, creating 3D models and realistic renders for interior design concepts using AutoCAD, 3ds Max and V-Ray.",
  },
  {
    company: "Siddhu Interiors",
    location: "Begumpet, Hyderabad",
    duration: "May 2024 – January 2025",
    role: "Junior Interior Designer",
    detail:
      "Assisted in interior design projects, preparing design concepts and supporting the development of interior spaces.",
  },
];

export default function About() {
  return (
    <section id="about" className="section-shell scroll-mt-24">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div className="space-y-7 lg:sticky lg:top-28">
          <Reveal>
            <p className="eyebrow">About</p>
            <h2 className="mt-5 font-display text-4xl font-bold leading-tight text-pearl sm:text-6xl">
              About Me
            </h2>
            <p className="mt-4 font-display text-2xl font-bold leading-snug text-ivory sm:text-3xl">
              Creating thoughtful spaces through design and visualization.
            </p>
          </Reveal>

          <Reveal delay={0.08} className="glass-panel rounded-[1.6rem] p-5 sm:p-6">
            <p className="text-lg leading-8 text-smoke">
              Creative and dedicated Interior Designer with 2+ years of experience in interior and exterior design. Passionate about transforming ideas into functional and visually appealing spaces through thoughtful design, 3D modelling and realistic visualization.
            </p>
          </Reveal>
        </div>

        <div className="space-y-7">
          <Reveal>
            <p className="eyebrow">Experience</p>
            <h3 className="mt-4 font-display text-3xl font-bold leading-tight text-pearl sm:text-4xl">
              Professional Experience
            </h3>
          </Reveal>

          <div className="grid gap-4">
            {experience.map((item, index) => (
              <Reveal
                key={item.company}
                delay={index * 0.08}
                className="rounded-[1.5rem] border border-white/10 bg-white/[0.045] p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h4 className="font-extrabold text-ivory">{item.company}</h4>
                    <p className="mt-1 text-sm font-bold text-champagne">{item.role}</p>
                    <p className="mt-1 text-sm text-smoke">{item.location}</p>
                  </div>
                  <span className="rounded-full border border-champagne/20 bg-champagne/10 px-3 py-1 text-xs font-extrabold text-champagne">
                    {item.duration}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-6 text-smoke">{item.detail}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
