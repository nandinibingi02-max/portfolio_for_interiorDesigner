import Reveal from "./Reveal";

const timeline = [
  { year: "2023", title: "Professional Training", detail: "AutoCAD and 3ds Max interior visualization training." },
  { year: "2024", title: "Practical Project Work", detail: "Residential bedrooms, kitchens, TV units, storage, and living halls." },
  { year: "Now", title: "Client-Ready Interiors", detail: "Focused on functional space planning and premium 3D presentations." },
];

const experience = [
  {
    company: "Sidhu Interior Designers",
    location: "Begumpet, Hyderabad",
    duration: "Previous role",
    role: "Interior Designer",
    detail: "Gained hands-on interior design experience across residential planning, 2D drafting, modular detailing, and client-focused 3D visualization work.",
  },
  {
    company: "Amrutha Interior Designers",
    location: "Nagole, Hyderabad",
    duration: "Currently working",
    role: "Interior Designer",
    detail: "Currently working on bedroom, kitchen, living hall, cafe, storage, and presentation design projects with a focus on practical layouts and realistic renders.",
  },
];

export default function About() {
  return (
    <section id="about" className="section-shell scroll-mt-24">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div className="space-y-7 lg:sticky lg:top-28">
          <Reveal>
            <p className="eyebrow">About the designer</p>
            <h2 className="mt-5 font-display text-4xl font-bold leading-tight text-pearl sm:text-6xl">
              Young vision, refined detailing, practical execution.
            </h2>
          </Reveal>

          <Reveal delay={0.08} className="glass-panel rounded-[1.6rem] p-5 sm:p-6">
            <p className="eyebrow">Experience</p>
            <h3 className="mt-4 font-display text-3xl font-bold leading-tight text-pearl">
              2+ Years Professional Interior Design Experience
            </h3>
            <p className="mt-4 leading-7 text-smoke">
              Experience with Sidhu Interior Designers and currently with Amrutha Interior Designers, working across residential interiors, space planning, 2D drafting, modular detailing, and realistic 3D visualization.
            </p>

            <div className="mt-6 grid gap-3">
              {experience.map((item) => (
                <div key={item.company} className="rounded-[1.2rem] border border-white/10 bg-ink/35 p-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h4 className="font-extrabold text-ivory">{item.company}</h4>
                      <p className="mt-1 text-sm font-bold text-champagne">{item.role}</p>
                      <p className="mt-1 text-sm text-smoke">{item.location}</p>
                    </div>
                    <span className="rounded-full border border-champagne/20 bg-champagne/10 px-3 py-1 text-xs font-extrabold uppercase tracking-[0.18em] text-champagne">
                      {item.duration}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-smoke">{item.detail}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="space-y-7">
          <Reveal className="glass-panel rounded-[2rem] p-7 sm:p-10">
            <p className="text-lg leading-8 text-smoke">
              Hello, I'm Bingi Gouri Shanker an Interior Designer with 2 years of practical experience and 1 year of professional training. My work blends space planning, 2D drafting, 3D visualization, and realistic rendering to help clients clearly imagine their future spaces before execution.
            </p>
            <p className="mt-5 text-lg leading-8 text-smoke">
              My portfolio includes residential bedrooms, modular kitchens, living hall TV units, dressing zones, crockery units, and cafe interiors with a strong eye for lighting, storage, proportions, and material harmony.
            </p>
          </Reveal>

          <div className="grid gap-4">
            {timeline.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.08} className="grid gap-4 rounded-[1.5rem] border border-white/10 bg-white/[0.045] p-5 sm:grid-cols-[110px_1fr]">
                <div className="font-display text-3xl font-bold text-champagne">{item.year}</div>
                <div>
                  <h3 className="text-xl font-extrabold text-ivory">{item.title}</h3>
                  <p className="mt-2 leading-7 text-smoke">{item.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
