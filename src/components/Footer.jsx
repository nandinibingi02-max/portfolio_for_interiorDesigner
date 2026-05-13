export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 py-10">
      <div className="mx-auto w-[min(100%-28px,1500px)]">
        <div className="text-center">
          <h2 className="font-display text-[18px] font-bold uppercase tracking-[0.18em] text-champagne">
            Thanks for visiting my portfolio!
          </h2>
          <p className="mt-4 text-base text-smoke">
            I would love to help you bring your interior design vision to life.
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-8 text-sm text-smoke sm:flex-row sm:items-center sm:justify-between">
          <p className="font-bold text-ivory">Bingi Gouri Shanker</p>
          <p>Designed with creativity and passion.</p>
        </div>
      </div>
    </footer>
  );
}
