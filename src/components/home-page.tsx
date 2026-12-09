import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { ARCHIVE, BGA, CCL, MAIL, copy, type Lang } from "@/lib/content";
import { Mark } from "@/components/mark";

const NAV = [
  ["honours", "honours"],
  ["side", "side"],
  ["path", "path"],
  ["laws", "laws"],
  ["leagues", "leagues"],
  ["atlas", "atlas"],
] as const;

const PREMIUM_HOME = new Set([1, 3, 5]);
const PREMIUM_AWAY = new Set([2, 4]);

export function HomePage() {
  const [lang, setLang] = useState<Lang>("zh");
  const [open, setOpen] = useState(false);
  const [codeOpen, setCodeOpen] = useState(false);
  const [seat, setSeat] = useState(1);
  const t = copy[lang];

  useEffect(() => {
    const stored = window.localStorage.getItem("chk-lang");
    if (stored === "en" || stored === "zh") setLang(stored);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-Hant" : "en";
    window.localStorage.setItem("chk-lang", lang);
  }, [lang]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  function go(id: string) {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div className="min-h-screen bg-parchment text-ink">
      <a
        href="#honours"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:bg-parchment focus:px-4 focus:py-2"
      >
        {t.nav.honours}
      </a>

      <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-ink text-parchment">
        <div className="flex h-14 items-center justify-between gap-4 px-4 md:px-8">
          <a href="#top" className="flex items-center gap-3" onClick={() => go("top")}>
            <Mark className="size-7" />
            <span className="text-sm tracking-[0.18em] uppercase">Carcassonne HK</span>
          </a>
          <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
            {NAV.map(([id, key]) => (
              <button key={id} type="button" onClick={() => go(id)} className="text-sm text-quiet-ink hover:text-parchment">
                {t.nav[key]}
              </button>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <LangSwitch lang={lang} setLang={setLang} />
            <a
              href={MAIL}
              className="hidden h-10 items-center bg-clay px-4 text-sm text-parchment sm:inline-flex"
            >
              {t.nav.join}
            </a>
            <button
              type="button"
              className="inline-flex size-11 items-center justify-center lg:hidden"
              aria-expanded={open}
              aria-label={open ? t.close : t.menu}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </header>

      {open ? (
        <div className="fixed inset-0 z-30 flex flex-col bg-ink px-6 pt-20 text-parchment lg:hidden">
          {NAV.map(([id, key]) => (
            <button
              key={id}
              type="button"
              onClick={() => go(id)}
              className="border-b border-white/10 py-4 text-left font-display text-4xl"
            >
              {t.nav[key]}
            </button>
          ))}
          <a href={MAIL} className="mt-8 inline-flex h-12 items-center justify-center bg-clay text-parchment">
            {t.nav.join}
          </a>
        </div>
      ) : null}

      <main id="top">
        <section className="relative flex min-h-svh items-end overflow-hidden bg-ink text-parchment">
          <img
            src="/media/hero.jpg"
            alt={lang === "zh" ? "暮色中的城牆與港口" : "A walled citadel above a harbour at dusk"}
            className="absolute inset-0 h-full w-full object-cover"
            width={1792}
            height={1008}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgb(18 22 16 / 0.2) 0%, rgb(18 22 16 / 0.28) 40%, rgb(18 22 16 / 0.88) 100%)",
            }}
          />
          <div className="relative z-10 w-full px-5 pt-24 pb-10 md:px-10 md:pb-14">
            <p className="kicker rise text-gold">{t.heroKicker}</p>
            <h1 className="display hero-title rise rise-late mt-4 max-w-5xl text-parchment">
              {t.heroLine1}
              <br />
              <span className="italic text-gold">{t.heroLine2}</span>
            </h1>
            <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <p className="max-w-md text-base leading-relaxed text-quiet-ink md:text-lg">{t.heroDeck}</p>
              <p className="kicker text-parchment">{t.heroPlate}</p>
            </div>
          </div>
        </section>

        <div className="border-y border-ink/15 bg-clay text-parchment" aria-hidden="true">
          <div className="marquee py-3">
            <div className="marquee-track kicker">
              <span className="px-4">{t.marquee.repeat(4)}</span>
              <span className="px-4">{t.marquee.repeat(4)}</span>
            </div>
          </div>
        </div>

        <section id="honours" className="px-5 py-20 md:px-10 md:py-28">
          <div className="grid items-end gap-8 md:grid-cols-12">
            <div className="md:col-span-7">
              <p className="kicker text-clay">{t.honoursKicker}</p>
              <h2 className="display mt-4 text-5xl md:text-7xl">{t.honoursTitle}</h2>
            </div>
            <p className="max-w-sm text-quiet md:col-span-5 md:justify-self-end">{t.honoursDeck}</p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-12 md:items-start">
            <img
              src="/media/medals.jpg"
              alt={lang === "zh" ? "綠呢上的金牌與兩面銅牌" : "A gold medal and two bronze medals on green felt"}
              className="aspect-3/2 w-full object-cover md:col-span-5"
              width={1728}
              height={1152}
            />
            <ol className="md:col-span-7">
              {t.honours.map((h) => (
                <li key={h.year} className="border-t border-line py-8">
                  <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
                    <span className="display text-6xl text-gold italic md:text-7xl">{h.year}</span>
                    <p className="text-right font-display text-2xl">
                      {h.medal}
                      <span className="mt-1 block text-base text-quiet">{h.opponent}</span>
                    </p>
                  </div>
                  <p className="kicker mt-5 text-quiet">
                    {h.date} · {h.event}
                  </p>
                  <p className="mt-2 font-display text-3xl">{h.title}</p>
                  <p className="mt-2 max-w-xl text-quiet">{h.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="side" className="bg-ink text-parchment">
          <div className="grid md:grid-cols-2">
            <img
              src="/media/table2.jpg"
              alt={lang === "zh" ? "木桌上的風景磚與木製旅人" : "Landscape tiles and wooden travelers on a dark table"}
              className="aspect-4/3 h-full w-full object-cover md:aspect-auto md:min-h-[36rem]"
              width={1600}
              height={1200}
            />
            <div className="flex flex-col justify-between px-5 py-16 md:px-12 md:py-20">
              <div>
                <p className="kicker text-gold">{t.sideKicker}</p>
                <h2 className="display mt-4 text-5xl md:text-6xl">{t.sideTitle}</h2>
                {t.sideBody.map((p) => (
                  <p key={p} className="mt-6 max-w-md text-lg leading-relaxed text-quiet-ink">
                    {p}
                  </p>
                ))}
              </div>
              <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8">
                {t.stats.map((s) => (
                  <div key={s.label}>
                    <dt className="display plate text-4xl text-gold">{s.n}</dt>
                    <dd className="mt-2 text-sm text-quiet-ink">{s.label}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section id="path" className="px-5 py-20 md:px-10 md:py-28">
          <p className="kicker text-clay">{t.pathKicker}</p>
          <div className="mt-4 grid gap-6 md:grid-cols-12">
            <h2 className="display text-5xl md:col-span-7 md:text-7xl">{t.pathTitle}</h2>
            <p className="max-w-sm text-quiet md:col-span-5 md:self-end">{t.pathDeck}</p>
          </div>
          <ol className="mt-14 grid gap-px bg-line md:grid-cols-4">
            {t.steps.map((step) => (
              <li key={step.n} className="bg-parchment p-6 md:min-h-72">
                <span className="display text-4xl text-clay">{step.n}</span>
                <h3 className="mt-8 font-display text-2xl">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-quiet">{step.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="laws" className="border-t border-line px-5 py-20 md:px-10 md:py-28">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="kicker text-clay">{t.lawsKicker}</p>
              <h2 className="display mt-4 text-5xl">{t.lawsTitle}</h2>
              <p className="mt-5 max-w-sm text-quiet">{t.lawsDeck}</p>
            </div>
            <ul className="lg:col-span-8">
              {t.laws.map((law) => (
                <li key={law.n} className="grid grid-cols-12 gap-3 border-t border-line py-5">
                  <span className="col-span-2 plate text-sm text-clay md:col-span-1">{law.n}</span>
                  <h3 className="col-span-10 font-display text-2xl md:col-span-3">{law.title}</h3>
                  <p className="col-span-12 text-quiet md:col-span-8">{law.body}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-16 grid gap-10 border border-line p-5 md:p-8 lg:grid-cols-2">
            <div>
              <h3 className="font-display text-3xl">{t.seatsTitle}</h3>
              <p className="mt-3 max-w-md text-sm text-quiet">{t.seatsHint}</p>
              <SeatRow label={t.seatsHome} premium={PREMIUM_HOME} seat={seat} setSeat={setSeat} filled={t.seatsPremium} openLabel={t.seatsOpen} />
              <SeatRow label={t.seatsAway} premium={PREMIUM_AWAY} seat={seat} setSeat={setSeat} filled={t.seatsPremium} openLabel={t.seatsOpen} />
              <p className="mt-6 text-sm text-quiet">{t.seatsNote}</p>
            </div>
            <div>
              <div className="flex items-center justify-between gap-4">
                <h3 className="font-display text-3xl">{t.cupTitle}</h3>
                <button
                  type="button"
                  className="h-11 shrink-0 border border-ink px-4 text-sm"
                  aria-expanded={codeOpen}
                  onClick={() => setCodeOpen((v) => !v)}
                >
                  {codeOpen ? t.cupHide : t.cupToggle}
                </button>
              </div>
              {codeOpen ? (
                <ol className="mt-6 space-y-4">
                  {t.cup.map((line, i) => (
                    <li key={line} className="grid grid-cols-12 gap-3 text-sm leading-relaxed">
                      <span className="col-span-2 plate text-clay md:col-span-1">0{i + 1}</span>
                      <span className="col-span-10 md:col-span-11">{line}</span>
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="mt-6 text-quiet">{t.cup[1]}</p>
              )}
            </div>
          </div>
        </section>

        <section id="leagues" className="bg-parchment-2 px-5 py-20 md:px-10 md:py-28">
          <p className="kicker text-clay">{t.leaguesKicker}</p>
          <h2 className="display mt-4 max-w-4xl text-5xl md:text-7xl">{t.leaguesTitle}</h2>
          <p className="mt-6 max-w-2xl text-quiet">{t.leaguesDeck}</p>
          <div className="mt-8 flex flex-wrap gap-2">
            {t.format.map((item) => (
              <span key={item} className="border border-ink/20 px-3 py-2 text-sm">
                {item}
              </span>
            ))}
          </div>
          <ul className="mt-12">
            {t.leagues.map((league, i) => (
              <li key={league.name} className="grid gap-1 border-t border-ink/15 py-5 md:grid-cols-12 md:items-baseline md:gap-4">
                <span className="plate text-sm text-clay md:col-span-1">0{i + 1}</span>
                <span className="font-display text-2xl md:col-span-4">{league.name}</span>
                <span className="md:col-span-3">{league.when}</span>
                <span className="text-quiet md:col-span-4">{league.detail}</span>
              </li>
            ))}
          </ul>
        </section>

        <section id="atlas" className="px-5 py-20 md:px-10 md:py-28">
          <p className="kicker text-clay">{t.atlasKicker}</p>
          <h2 className="display mt-4 max-w-3xl text-5xl md:text-7xl">{t.atlasTitle}</h2>
          <p className="mt-6 max-w-xl text-quiet">{t.atlasDeck}</p>
          <div className="mt-12 grid gap-px bg-line md:grid-cols-3">
            {t.circuits.map((c) => (
              <article key={c.title} className="bg-parchment p-6">
                <h3 className="font-display text-2xl">{c.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-quiet">{c.body}</p>
              </article>
            ))}
          </div>
          <p className="mt-12 font-display text-3xl leading-snug md:text-5xl">
            {t.places.map((place, i) => (
              <span key={place}>
                {place}
                {i < t.places.length - 1 ? <span className="text-gold"> · </span> : null}
              </span>
            ))}
          </p>
          <div className="mt-10 flex flex-wrap gap-6 text-sm">
            <OutLink href={BGA}>Board Game Arena</OutLink>
            <OutLink href={CCL}>carcassonne.gg</OutLink>
          </div>
        </section>

        <section id="watch" className="border-t border-line px-5 py-20 md:px-10">
          <p className="kicker text-clay">{t.watchKicker}</p>
          <h2 className="display mt-4 text-5xl">{t.watchTitle}</h2>
          <p className="mt-4 max-w-lg text-quiet">{t.watchDeck}</p>
          <ul className="mt-10 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
            {t.watch.map((item) => (
              <li key={item.title} className="bg-parchment p-5">
                {item.href ? (
                  <a href={item.href} className="group block" target="_blank" rel="noreferrer">
                    <WatchCard title={item.title} meta={item.meta} linked />
                  </a>
                ) : (
                  <WatchCard title={item.title} meta={item.meta} />
                )}
              </li>
            ))}
          </ul>
        </section>

        <section id="join" className="relative min-h-[80svh] overflow-hidden bg-ink text-parchment">
          <img
            src="/media/harbour.jpg"
            alt={lang === "zh" ? "夜裡的維港，前景有人放下一塊風景磚" : "Hong Kong harbour at night, a tile being placed in the foreground"}
            className="absolute inset-0 h-full w-full object-cover opacity-60"
            width={1728}
            height={1152}
          />
          <div className="absolute inset-0 bg-ink/55" />
          <div className="relative z-10 flex min-h-[80svh] flex-col justify-end px-5 py-16 md:px-10">
            <p className="kicker text-gold">{t.joinKicker}</p>
            <h2 className="display mt-4 max-w-4xl text-6xl md:text-8xl">{t.joinTitle}</h2>
            <p className="mt-6 max-w-md text-lg text-quiet-ink">{t.joinBody}</p>
            <a
              href={MAIL}
              className="mt-8 inline-flex h-14 w-fit items-center gap-3 bg-clay px-6 text-parchment"
            >
              {t.joinCta}
              <ArrowUpRight className="size-4" />
            </a>
            <p className="mt-4 text-sm text-quiet-ink">{t.joinNote}</p>
          </div>
        </section>
      </main>

      <footer className="flex flex-col gap-4 bg-ink px-5 py-8 text-sm text-quiet-ink md:flex-row md:items-center md:justify-between md:px-10">
        <p className="max-w-xl">{t.footerNote}</p>
        <a href={ARCHIVE} className="underline decoration-gold underline-offset-4" target="_blank" rel="noreferrer">
          {t.archive}
        </a>
      </footer>
    </div>
  );
}

function LangSwitch({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  return (
    <div className="flex border border-white/20" role="group" aria-label="Language">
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
          className={
            "h-10 min-w-11 px-3 text-sm " + (lang === id ? "bg-parchment text-ink" : "text-quiet-ink")
          }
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
    <div className="mt-6">
      <p className="kicker text-quiet">{label}</p>
      <div className="mt-2 grid grid-cols-5 gap-2">
        {[1, 2, 3, 4, 5].map((n) => {
          const isPremium = premium.has(n);
          const active = seat === n;
          return (
            <button
              key={label + n}
              type="button"
              aria-pressed={active}
              onClick={() => setSeat(n)}
              className={
                "flex h-16 flex-col items-center justify-center border text-xs " +
                (isPremium ? "border-ink bg-ink text-parchment " : "border-line bg-parchment text-ink ") +
                (active ? "ring-2 ring-clay ring-offset-2 ring-offset-parchment" : "")
              }
            >
              <span className="plate text-base">{n}</span>
              <span>{isPremium ? filled : openLabel}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function OutLink({ href, children }: { href: string; children: string }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 underline decoration-gold underline-offset-4">
      {children}
      <ArrowUpRight className="size-4" />
    </a>
  );
}

function WatchCard({ title, meta, linked }: { title: string; meta: string; linked?: boolean }) {
  return (
    <>
      <p className="font-display text-xl group-hover:text-clay">{title}</p>
      <p className="mt-2 text-sm text-quiet">{meta}</p>
      {linked ? <ArrowUpRight className="mt-6 size-4 text-clay" /> : null}
    </>
  );
}
