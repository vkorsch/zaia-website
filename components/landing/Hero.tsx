import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Database,
  FileSearch,
  LibraryBig,
  MessageSquareText,
  Search,
  Sparkles,
} from "lucide-react";

const sourceRows = [
  {
    title: "Literaturreview mit Retrieval-Augmentierung",
    meta: "Zeitschriftenartikel - 2026",
    score: "94%",
  },
  {
    title: "Kontextbewusste Quellenbewertung",
    meta: "Konferenzbeitrag - 2025",
    score: "88%",
  },
  {
    title: "Kollaborative Annotationsabläufe",
    meta: "Arbeitspapier - 2024",
    score: "81%",
  },
];

const insightTags = ["Methodenfit", "hohe Relevanz", "geteilte Bibliothek"];

const productPillars = [
  {
    icon: Search,
    title: "Suchen",
    description:
      "Finde relevante Quellen in deiner Bibliothek schneller und gezielter.",
  },
  {
    icon: MessageSquareText,
    title: "Fragen",
    description:
      "Stelle Fragen an deine Literatur und erhalte kontextbezogene Antworten direkt aus deiner Bibliothek.",
  },
  {
    icon: FileSearch,
    title: "Analysieren",
    description:
      "Verstehe Inhalte, Argumente und Zusammenhänge einzelner Quellen einfacher und schneller.",
  },
];

function HeroMockup() {
  return (
    <div
      className="relative mx-auto w-full max-w-[660px]"
      aria-label="Abstrakte Vorschau der ZAIA-Oberfläche"
    >
      <div
        aria-hidden="true"
        className="absolute -inset-3 rounded-[8px] bg-gradient-to-r from-[#ff6265]/18 to-transparent blur-2xl"
      />
      <div className="relative overflow-hidden rounded-[8px] border border-white/[0.12] bg-[#202121]/95 shadow-[0_30px_120px_rgba(0,0,0,0.42)]">
        <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="size-2.5 rounded-full bg-[#ff6265]" />
            <span className="size-2.5 rounded-full bg-white/30" />
            <span className="size-2.5 rounded-full bg-white/20" />
          </div>
          <div className="flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.04] px-3 py-1 text-xs text-zinc-400">
            <Sparkles aria-hidden="true" size={13} />
            ZAIA-Assistent aktiv
          </div>
        </div>

        <div className="grid gap-0 lg:grid-cols-[1.12fr_0.88fr]">
          <div className="border-b border-white/[0.08] p-4 sm:p-5 lg:border-b-0 lg:border-r">
            <div className="mb-5 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">
                  Zotero-Bibliothek
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-white">
                  1.284 Quellen
                </h3>
              </div>
              <div className="flex size-11 items-center justify-center rounded-[8px] bg-white/[0.06] text-[#ff6b6d]">
                <LibraryBig aria-hidden="true" size={22} />
              </div>
            </div>

            <div className="mb-5 flex items-center gap-3 rounded-[8px] border border-white/[0.09] bg-white/[0.045] px-3 py-2.5">
              <Search aria-hidden="true" className="shrink-0 text-zinc-500" size={18} />
              <span className="min-w-0 flex-1 truncate text-sm text-zinc-300">
                Fachartikel zur KI-gestützten Quellenbewertung
              </span>
              <span className="rounded-full bg-[#ff6265]/15 px-2.5 py-1 text-xs font-semibold text-[#ff8789]">
                semantisch
              </span>
            </div>

            <div className="space-y-3">
              {sourceRows.map((source) => (
                <div
                  key={source.title}
                  className="grid grid-cols-[1fr_auto] gap-4 rounded-[8px] border border-white/[0.08] bg-white/[0.035] p-3"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-zinc-100">
                      {source.title}
                    </p>
                    <p className="mt-1 text-xs text-zinc-500">{source.meta}</p>
                  </div>
                  <div className="flex items-center gap-1.5 self-start rounded-full bg-white/[0.05] px-2.5 py-1 text-xs font-semibold text-zinc-300">
                    <CheckCircle2
                      aria-hidden="true"
                      size={13}
                      className="text-[#ff6b6d]"
                    />
                    {source.score}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col p-4 sm:p-5">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex size-11 items-center justify-center rounded-[8px] bg-gradient-to-r from-[#ff6265] to-[#e03340] text-white">
                <Bot aria-hidden="true" size={21} />
              </div>
              <div>
                <p className="font-display text-lg font-bold text-white">
                  Fragen an Ihre Bibliothek
                </p>
                <p className="text-xs text-zinc-500">Kontextbezogene Antworten</p>
              </div>
            </div>

            <div className="rounded-[8px] border border-white/[0.09] bg-white/[0.04] p-4">
              <div className="mb-4 flex items-start gap-3">
                <MessageSquareText
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-[#ff6b6d]"
                  size={18}
                />
                <p className="text-sm leading-6 text-zinc-300">
                  Welche Quellen eignen sich am besten zur Bewertung von KI-Recherchewerkzeugen?
                </p>
              </div>
              <div className="space-y-2.5">
                <div className="h-2 rounded-full bg-gradient-to-r from-[#ff6265] to-[#e03340]" />
                <div className="h-2 w-4/5 rounded-full bg-white/[0.14]" />
                <div className="h-2 w-2/3 rounded-full bg-white/[0.1]" />
              </div>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2">
              {insightTags.map((tag) => (
                <div
                  key={tag}
                  className="rounded-[8px] border border-white/[0.08] bg-white/[0.035] px-2.5 py-3 text-center text-[11px] font-medium uppercase tracking-[0.08em] text-zinc-400"
                >
                  {tag}
                </div>
              ))}
            </div>

            <div className="mt-auto pt-5">
              <div className="rounded-[8px] border border-[#ff6265]/25 bg-[#ff6265]/10 p-4">
                <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-[#ff8789]">
                  <Database aria-hidden="true" size={16} />
                  12 Quellengruppen analysiert
                </div>
                <p className="text-sm leading-6 text-zinc-300">
                  ZAIA hebt die relevantesten Fachartikel, Argumente, Metadaten
                  und kollaborativen Kontexte direkt im Recherchefluss hervor.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section
      id="zaia"
      className="relative mx-auto grid w-full max-w-7xl gap-12 px-5 pb-16 pt-12 sm:px-8 sm:pt-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:px-10 lg:pb-20 lg:pt-24"
    >
      <div aria-hidden="true" className="absolute right-4 top-8 -z-10 lg:right-10">
        <p className="font-display text-[9rem] font-bold leading-none text-white/[0.025] sm:text-[13rem] lg:text-[17rem]">
          Z
        </p>
      </div>
      <div className="max-w-3xl">
        <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.05] px-4 py-2 text-sm text-zinc-300">
          <Sparkles aria-hidden="true" size={16} className="text-[#ff6b6d]" />
          Zotero AI Assistent
        </div>

        <h1 className="font-display text-5xl font-bold leading-[0.95] text-white sm:text-6xl lg:text-7xl xl:text-8xl">
          <span className="block gradient-text">ZAIA</span>
          <span className="block">Research reimagined</span>
        </h1>

        <p className="mt-7 max-w-2xl text-lg leading-8 text-zinc-300 sm:text-xl sm:leading-9">
          ZAIA ist ein KI-gestütztes Zotero-Plugin,
          das wissenschaftliches Arbeiten direkt in deiner
          Literaturverwaltung smarter macht.
        </p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <a
            href="#download"
            className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#ff6265] to-[#e03340] px-6 text-sm font-bold text-white shadow-[0_16px_42px_rgba(224,51,64,0.28)] transition hover:brightness-110"
          >
            ZAIA installieren
            <ArrowRight
              aria-hidden="true"
              size={17}
              className="transition group-hover:translate-x-0.5"
            />
          </a>
          <a
            href="#insights"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.045] px-6 text-sm font-bold text-zinc-100 transition hover:border-white/25 hover:bg-white/[0.07]"
          >
            Insights ansehen
          </a>
        </div>

        <div className="mt-10 grid gap-3 border-t border-white/[0.08] pt-6 sm:grid-cols-3">
          {productPillars.map((pillar) => {
            const Icon = pillar.icon;

            return (
              <article
                key={pillar.title}
                className="group rounded-[8px] border border-white/[0.09] bg-white/[0.04] p-4 shadow-[0_18px_70px_rgba(0,0,0,0.18)] transition duration-300 hover:-translate-y-1 hover:border-[#ff6265]/45 hover:bg-white/[0.065]"
              >
                <div className="mb-4 flex size-10 items-center justify-center rounded-[8px] border border-white/[0.1] bg-white/[0.055] text-[#ff6b6d] shadow-[0_0_28px_rgba(255,98,101,0.14)] transition duration-300 group-hover:border-[#ff6265]/45">
                  <Icon aria-hidden="true" size={19} strokeWidth={1.8} />
                </div>
                <h2 className="font-display text-base font-bold text-white">
                  {pillar.title}
                </h2>
                <p className="mt-2 text-xs leading-6 text-zinc-400">
                  {pillar.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>

      <HeroMockup />
    </section>
  );
}
