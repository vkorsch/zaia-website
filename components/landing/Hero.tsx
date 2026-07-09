import Image from "next/image";
import {
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  FileSearch,
  HelpCircle,
  LibraryBig,
  MessageSquareText,
  Search,
  Settings,
  Sparkles,
} from "lucide-react";
import appIcon from "@/app/images/zaia-app-icon.png";

function PopoutIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 5h14a2 2 0 0 1 2 2v12H3V7a2 2 0 0 1 2-2Z" />
      <path d="M8 5v14" />
      <path d="M13 9h4v4m0-4-6 6" />
    </svg>
  );
}

function MetadataIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
      <path d="M8 5v4" />
      <path d="M14 10v4" />
      <path d="M10 15v4" />
    </svg>
  );
}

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
      aria-hidden="true"
      className="relative mx-auto w-full max-w-[300px] sm:max-w-[340px] lg:max-w-[380px]"
    >
      <div className="absolute -inset-10 -z-20 rounded-[48px] bg-gradient-to-br from-[#ff6265]/30 via-[#ff6265]/10 to-transparent blur-3xl" />

      <div className="relative animate-[zaia-float_7s_ease-in-out_infinite]">
        <div className="absolute inset-0 -z-10 translate-x-5 translate-y-7 rotate-6 rounded-[8px] border border-white/[0.06] bg-white/[0.02]" />

        <div className="-rotate-3 transition-transform duration-500 ease-out hover:rotate-0">
          <div className="overflow-hidden rounded-[8px] border border-white/[0.12] bg-[#303030] text-zinc-50 shadow-[0_45px_150px_rgba(0,0,0,0.55)]">
            {/* zai-top */}
            <div className="px-4 pb-3 pt-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="min-w-0 flex-1 truncate text-[15px] font-[650] leading-[1.3]">
                  ZAIA – Zotero AI Assistent
                </h3>
                <div className="flex flex-none items-center gap-1">
                  <span className="flex size-[26px] items-center justify-center rounded-[6px] text-zinc-200">
                    <HelpCircle size={16} />
                  </span>
                  <span className="flex size-[26px] items-center justify-center rounded-[6px] text-zinc-200">
                    <PopoutIcon size={16} />
                  </span>
                  <span className="flex size-[26px] items-center justify-center rounded-[6px] text-zinc-200">
                    <Settings size={16} />
                  </span>
                </div>
              </div>

              {/* zai-model-picker (expanded) */}
              <div className="mt-3 rounded-[8px] border border-white/[0.12] bg-[#3b3b3b] p-1">
                <div className="flex w-full items-center justify-between gap-2 rounded-[5px] px-2.5 py-1.5">
                  <span className="text-[12px] font-[650]">Modellauswahl</span>
                  <ChevronUp size={12} className="shrink-0 opacity-70" />
                </div>

                <div className="grid gap-2 px-0.5 pb-0.5">
                  <div
                    className="grid grid-cols-2 gap-[3px] rounded-[7px] border border-white/[0.12] bg-[#424242] p-[3px]"
                    role="group"
                    aria-label="LLM Anbieter"
                  >
                    <span className="rounded-[5px] bg-[#1e1e1e] px-2 py-1 text-center text-[12px] font-semibold shadow-[0_1px_2px_rgba(0,0,0,0.35)]">
                      Cloud
                    </span>
                    <span className="rounded-[5px] px-2 py-1 text-center text-[12px] font-semibold text-zinc-300">
                      Lokal
                    </span>
                  </div>

                  <div className="flex h-8 items-center justify-between rounded-[6px] border border-white/[0.14] bg-[#1e1e1e] px-2.5">
                    <span className="truncate text-[13px]">qwen3.6-27b</span>
                    <ChevronDown size={12} className="shrink-0 opacity-70" />
                  </div>
                </div>
              </div>
            </div>

            <div className="mx-4 my-3 h-px bg-white/[0.12]" />

            {/* zai-main (welcome, vertically centered) */}
            <div className="flex min-h-[220px] flex-col items-center justify-center px-6 py-6 text-center">
              <Image
                src={appIcon}
                alt="ZAIA App-Icon"
                className="mb-3 h-[72px] w-[72px]"
              />
              <h4 className="text-[15px] font-[650] leading-[1.35]">
                Willkommen bei ZAIA
              </h4>
              <p className="mt-1.5 max-w-[220px] text-[13px] leading-[1.45] text-zinc-400">
                Dein Zotero AI Assistent für Fragen, Zusammenfassungen und
                Recherche in deiner Bibliothek.
              </p>
            </div>

            {/* zai-footer / composer */}
            <div className="px-3 pb-3">
              <div className="relative rounded-[8px] border border-white/[0.14] bg-[#3b3b3b]">
                <div className="min-h-[72px] px-2.5 pb-[42px] pr-[54px] pt-2.5 text-[13px] text-zinc-500">
                  Frag etwas zur Bibliothek...
                </div>
                <div className="absolute bottom-2 left-2 flex items-center gap-1.5 text-zinc-300">
                  <MetadataIcon size={15} />
                  <span className="text-[12px]">Kontext</span>
                </div>
                <span className="absolute bottom-2 right-2 flex size-[38px] items-center justify-center rounded-[6px] bg-white text-[#1f2933]">
                  <ArrowUp size={20} />
                </span>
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
