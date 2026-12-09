import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Editor } from "@/components/editor";
import { Mark } from "@/components/mark";
import {
  ARCHIVE,
  MAIL,
  circuits,
  communities,
  copy,
  films,
  interviews,
  streamers,
  type Lang,
} from "@/lib/content";
import { getSiteCopy, type CopyBundle } from "@/lib/site-store";

const NAV = [
  ["watch", "watch"],
  ["atlas", "atlas"],
  ["laws", "laws"],
  ["join", "join"],
] as const;

const PREMIUM_HOME = new Set([1, 3, 5]);
const PREMIUM_AWAY = new Set([2, 4]);

export function HomePage() {
  const [lang, setLang] = useState<Lang>("zh");
  const [bundle, setBundle] = useState<CopyBundle>(copy);
  const [open, setOpen] = useState(false);
  const [admin, setAdmin] = useState(false);
  const [codeOpen, setCodeOpen] = useState(false);
  const [seat, setSeat] = useState(1);
  const [film, setFilm] = useState(films[0].id);
  const t = bundle[lang];
  const active = films.find((item) => item.id === film) ?? films[0];

  useEffect(() => {
    const stored = window.localStorage.getItem("chk-lang");
    if (stored === "en" || stored === "zh") setLang(stored);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-Hant" : "en";
    window.localStorage.setItem("chk-lang", lang);
  }, [lang]);

  useEffect(() => {
    let cancelled = false;
    getSiteCopy()
      .then((state) => {
        if (!cancelled && state.body) setBundle(state.body);
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open || admin ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open, admin]);

  function go(id: string) {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div className="min-h-screen bg-night text-foam">
      <header className="fixed inset-x-0 top-0 z-40 flex h-14 items-center justify-between bg-night/80 px-4 backdrop-blur-md md:px-8">
        <a href="#top" className="flex items-center gap-3" onClick={() => go("top")}>
          <Mark className="size-7" />
          <span className="font-display text-sm tracking-wide">CHK</span>
        </a>
        <nav className="hidden items-center gap-6 lg:flex">
          {NAV.map(([id, key]) => (
            <button key={id} type="button" onClick={() => go(id)} className="text-sm text-steel hover:text-foam">
              {t.nav[key]}
            </button>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <LangSwitch lang={lang} setLang={setLang} />
          <a href={MAIL} className="press hidden h-10 items-center bg-signal px-4 text-sm text-night sm:inline-flex">
            {t.nav.join}
          </a>
          <button type="button" className="inline-flex size-11 items-center justify-center lg:hidden" aria-label={open ? t.close : t.menu} onClick={() => setOpen((v) => !v)}>
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </header>

      {open ? (
        <div className="fixed inset-0 z-30 flex flex-col bg-night px-6 pt-20 lg:hidden">
          {NAV.map(([id, key]) => (
            <button key={id} type="button" onClick={() => go(id)} className="border-b border-white/10 py-4 text-left font-display text-4xl">
              {t.nav[key]}
            </button>
          ))}
        </div>
      ) : null}

      <main id="top">
        <section className="relative flex min-h-svh items-end overflow-hidden">
          <img src="/media/hero.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" width={1792} height={1008} />
          <div className="absolute inset-0 bg-linear-to-t from-night via-night/30 to-night/20" />
          <div className="relative z-10 w-full px-5 pt-24 pb-8 md:px-10">
            <p className="rise text-sm text-signal">{t.heroPlate}</p>
            <h1 className="display hero-title rise d1 mt-3 text-foam">
              {t.heroLine2.replace("。", "").replace(".", "")}
            </h1>
            <div className="rise d2 mt-6 flex flex-wrap items-end justify-between gap-4">
              <p className="max-w-sm text-steel">{t.heroDeck}</p>
              <button type="button" className="press h-12 bg-foam px-5 text-night" onClick={() => go("watch")}>
                {t.nav.watch}
              </button>
            </div>
          </div>
        </section>

        <div className="marquee border-y border-white/10 bg-signal text-night">
          <div className="marquee-track">
            {[0, 1].map((copyIndex) => (
              <div key={copyIndex} className="flex">
                {communities.map((place) => (
                  <a key={copyIndex + place.name} href={place.href} target="_blank" rel="noreferrer" className="press px-5 py-3 font-display text-lg whitespace-nowrap">
                    {place.name}
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>

        <section id="honours" className="film flex gap-3 overflow-x-auto px-4 py-6 md:px-8">
          {t.honours.map((honour, index) => (
            <article key={honour.year} className="relative h-[70svh] w-[82vw] shrink-0 overflow-hidden md:w-[46vw]">
              <img
                src={index === 0 ? "/media/medals.jpg" : index === 1 ? "/media/harbour.jpg" : "/media/table2.jpg"}
                alt=""
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-night via-night/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="display text-7xl text-signal">{honour.year}</p>
                <p className="mt-2 font-display text-3xl">{honour.medal}</p>
                <p className="text-steel">{honour.opponent} · {honour.title}</p>
              </div>
            </article>
          ))}
        </section>

        <section id="watch" className="px-4 py-16 md:px-8">
          <h2 className="display text-5xl md:text-7xl">{t.watchTitle}</h2>
          <div className="relative mt-6 aspect-video w-full overflow-hidden bg-deep">
            <iframe
              key={active.id}
              src={`https://www.youtube-nocookie.com/embed/${active.id}?rel=0`}
              title={active.title}
              className="absolute inset-0 h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; compute-pressure"
              allowFullScreen
            />
          </div>
          <p className="mt-3 text-sm text-steel">{active.title}</p>
          <div className="film mt-5 flex gap-3 overflow-x-auto pb-2">
            {films.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilm(item.id)}
                className={"press w-44 shrink-0 text-left " + (item.id === active.id ? "opacity-100" : "opacity-70")}
              >
                <img src={`https://i.ytimg.com/vi/${item.id}/hqdefault.jpg`} alt="" className="aspect-video w-full object-cover" />
                <span className="mt-2 block text-xs leading-snug">{item.title}</span>
              </button>
            ))}
          </div>
          <div className="mt-8 grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {streamers.map((item) => (
              <a key={item.href} href={item.href} target="_blank" rel="noreferrer" className="press flex items-center justify-between bg-night px-4 py-5 hover:bg-deep">
                <span>
                  <span className="block font-display text-xl">{item.name}</span>
                  <span className="text-xs text-steel">{item.note}</span>
                </span>
                <ArrowUpRight className="size-4 text-signal" />
              </a>
            ))}
          </div>
        </section>

        <section id="atlas" className="bg-foam px-4 py-16 text-night md:px-8">
          <h2 className="display text-5xl md:text-7xl">{t.atlasTitle}</h2>
          <div className="mt-8 grid grid-cols-2 gap-2 md:grid-cols-4">
            {communities.map((place, index) => (
              <a
                key={place.href}
                href={place.href}
                target="_blank"
                rel="noreferrer"
                className={
                  "press flex min-h-28 items-end bg-night p-4 text-foam transition-colors duration-200 hover:bg-signal hover:text-night " +
                  (index % 7 === 0 ? "md:col-span-2 md:min-h-40" : "")
                }
              >
                <span className="font-display text-2xl md:text-3xl">{place.name}</span>
              </a>
            ))}
          </div>
          <div className="mt-10 grid gap-2 md:grid-cols-4">
            {circuits.map((item) => (
              <a key={item.href} href={item.href} target="_blank" rel="noreferrer" className="press border border-night/15 p-4 hover:bg-night hover:text-foam">
                <span className="block text-xs text-night/50">{item.note}</span>
                <span className="mt-2 block font-display text-2xl">{item.name}</span>
              </a>
            ))}
          </div>
          <ul className="mt-6 divide-y divide-night/10">
            {interviews.map((item) => (
              <li key={item.href}>
                <a href={item.href} target="_blank" rel="noreferrer" className="flex items-center justify-between py-4">
                  <span>
                    <span className="font-display text-xl">{item.name}</span>
                    <span className="ml-3 text-sm text-night/50">{item.note}</span>
                  </span>
                  <ArrowUpRight className="size-4" />
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section id="laws" className="px-4 py-16 md:px-8">
          <h2 className="display max-w-3xl text-5xl">{t.lawsTitle}</h2>
          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            <div>
              <SeatRow label={t.seatsHome} premium={PREMIUM_HOME} seat={seat} setSeat={setSeat} filled={t.seatsPremium} openLabel={t.seatsOpen} />
              <SeatRow label={t.seatsAway} premium={PREMIUM_AWAY} seat={seat} setSeat={setSeat} filled={t.seatsPremium} openLabel={t.seatsOpen} />
              <p className="mt-4 max-w-md text-sm text-steel">{t.seatsNote}</p>
            </div>
            <div>
              <button type="button" className="press h-11 border border-white/20 px-4 text-sm" aria-expanded={codeOpen} onClick={() => setCodeOpen((v) => !v)}>
                {codeOpen ? t.cupHide : t.cupToggle}
              </button>
              <ul className="mt-5 space-y-3 text-sm text-steel">
                {(codeOpen ? t.cup : t.laws.map((law) => `${law.title} — ${law.body}`)).map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="leagues" className="border-t border-white/10 px-4 py-12 md:px-8">
          <h2 className="font-display text-3xl">{t.leaguesTitle}</h2>
          <ul className="mt-6">
            {t.leagues.map((league) => (
              <li key={league.name} className="grid gap-1 border-t border-white/10 py-4 md:grid-cols-12">
                <span className="font-display text-xl md:col-span-4">{league.name}</span>
                <span className="text-steel md:col-span-3">{league.when}</span>
                <span className="text-steel md:col-span-5">{league.detail}</span>
              </li>
            ))}
          </ul>
        </section>

        <section id="join" className="relative min-h-[70svh] overflow-hidden">
          <img src="/media/harbour.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-night/60" />
          <div className="relative z-10 flex min-h-[70svh] flex-col justify-end px-5 py-14 md:px-10">
            <h2 className="display max-w-4xl text-6xl md:text-8xl">{t.joinTitle}</h2>
            <a href={MAIL} className="press mt-8 inline-flex h-14 w-fit items-center gap-2 bg-signal px-5 text-night">
              {t.joinCta}
              <ArrowUpRight className="size-4" />
            </a>
          </div>
        </section>
      </main>

      <footer className="flex items-center justify-between gap-4 px-5 py-6 text-xs text-steel md:px-10">
        <p className="max-w-xl">{t.footerNote}</p>
        <div className="flex items-center gap-4">
          <a href={ARCHIVE} className="underline decoration-signal underline-offset-4" target="_blank" rel="noreferrer">
            {t.archive}
          </a>
          <button
            type="button"
            className="relative size-11"
            onClick={() => setAdmin(true)}
            aria-label={lang === "zh" ? "編輯" : "Edit"}
          >
            <span className="absolute top-1/2 left-1/2 size-1.5 -translate-1/2 rounded-full bg-signal/70" />
          </button>
        </div>
      </footer>

      <Editor open={admin} onClose={() => setAdmin(false)} lang={lang} bundle={bundle} setBundle={setBundle} />
    </div>
  );
}

function LangSwitch({ lang, setLang }: { lang: Lang; setLang: (next: Lang) => void }) {
  return (
    <div className="flex border border-white/15" role="group" aria-label="Language">
      {(
        [
          ["zh", "繁"],
          ["en", "EN"],
        ] as const
      ).map(([id, label]) => (
        <button
          key={id}
          type="button"
          aria-pressed={lang === id}
          onClick={() => setLang(id)}
          className={"h-10 min-w-11 px-3 text-sm " + (lang === id ? "bg-foam text-night" : "text-steel")}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

function SeatRow({
  label,
  premium,
  seat,
  setSeat,
  filled,
  openLabel,
}: {
  label: string;
  premium: Set<number>;
  seat: number;
  setSeat: (n: number) => void;
  filled: string;
  openLabel: string;
}) {
  return (
    <div className="mt-4">
      <p className="text-xs text-steel">{label}</p>
      <div className="mt-2 grid grid-cols-5 gap-2">
        {[1, 2, 3, 4, 5].map((n) => {
          const on = premium.has(n);
          return (
            <button
              key={label + n}
              type="button"
              aria-pressed={seat === n}
              onClick={() => setSeat(n)}
              className={
                "press flex h-16 flex-col items-center justify-center border text-xs " +
                (on ? "border-signal bg-signal text-night " : "border-white/15 text-foam ") +
                (seat === n ? "ring-2 ring-foam" : "")
              }
            >
              <span className="text-base">{n}</span>
              <span>{on ? filled : openLabel}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
