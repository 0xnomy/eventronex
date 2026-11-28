import { Marquee } from "../fx/Motion";

/** Two caution-tape tickers crossing in an X. Purely decorative. */
export function Tapes({ a, b }: { a: string[]; b: string[] }) {
  return (
    <div aria-hidden className="relative z-10 -my-10 h-52 overflow-x-clip sm:h-64">
      <div className="absolute inset-x-[-5%] top-1/2 -translate-y-1/2 -rotate-[4deg] bg-hot py-3 text-ink shadow-[0_20px_60px_-20px_rgba(255,90,31,.6)]">
        <Marquee speed={45} itemClassName="gap-6 pr-6">
          {a.map((t) => (
            <span key={t} className="display flex items-center gap-6 text-3xl sm:text-5xl">
              {t} <span className="text-2xl">✺</span>
            </span>
          ))}
        </Marquee>
      </div>
      <div className="absolute inset-x-[-5%] top-1/2 -translate-y-1/2 rotate-[3deg] bg-bone py-3 text-ink">
        <Marquee speed={35} reverse itemClassName="gap-6 pr-6">
          {b.map((t) => (
            <span key={t} className="flex items-center gap-6">
              <span className="serif-i text-3xl sm:text-5xl">{t}</span>
              <span className="text-xl text-hot">●</span>
            </span>
          ))}
        </Marquee>
      </div>
    </div>
  );
}
