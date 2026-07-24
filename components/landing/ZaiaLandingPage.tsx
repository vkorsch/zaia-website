"use client";

import Image from "next/image";
import type { CSSProperties, ReactNode, Ref } from "react";
import { useLayoutEffect, useRef, useState } from "react";
import {
  ArrowRight,
  BrainCircuit,
  ChevronDown,
  CloudCog,
  Download,
  ExternalLink,
  FileSearch,
  Filter,
  Keyboard,
  PackageCheck,
  SlidersHorizontal,
  UsersRound,
} from "lucide-react";
import { FeatureCard } from "./FeatureCard";
import { Hero } from "./Hero";
import { SectionHeader } from "./SectionHeader";

type FaqItem = {
  question: string;
  answer: ReactNode;
};

const navItems = [
  { label: "Answers", href: "#answers" },
  { label: "Insights", href: "#insights" },
  { label: "About", href: "#about" },
];

const faqItems: FaqItem[] = [
  {
    question: "Welche KI nutzt ZAIA??",
    answer:
      "ZAIA unterstützt lokale und cloudbasierte Modelle. Nutzer können je nach Bedarf zwischen verfügbaren Modellen wechseln.",
  },
  {
    question: "Ist ein API-Key wirklich notwenig?",
    answer:
      "Nicht zwingend. ZAIA funktioniert mit lokalen KI-Modellen auch ohne API-Key.",
  },
  {
    question: "Verändert ZAIA meine Daten?",
    answer:
      "Nein, ZAIA unterstützt deine Arbeit, ohne deine Bibliothek ungefragt zu verändern.",
  },
  {
    question: "Nutzt ZAIA Tags und Metadaten?",
    answer:
      "Ja, ZAIA kann Tags und bibliografische Metadaten einbeziehen, um Suche und Filterung gezielter zu machen.",
  },
  {
    question: "Für wen ist ZAIA gedacht?",
    answer:
      "Für Studierende, Forschende und alle, die wissenschaftlich mit Zotero arbeiten.",
  },
  {
    question: "Wie installiere ich ZAIA?",
    answer: (
      <>
        ZAIA kannst du direkt über den Installationsbereich auf dieser Seite
        aufrufen. Dort findest du auch die Installationsanleitung, Hinweise zur
        Einrichtung und alle nächsten Schritte für den Start.
        <a
          href="#download"
          className="mt-4 inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#ff6265]/35 bg-[#ff6265]/12 px-4 text-sm font-bold text-white transition hover:border-[#ff6265]/55 hover:bg-[#ff6265]/18"
        >
          Zur Installation
          <ArrowRight aria-hidden="true" size={15} />
        </a>
      </>
    ),
  },
];

const features = [
  {
    icon: CloudCog,
    title: "Lokale & Cloud-KI",
    description: "ZAIA unterstützt lokale KI-Modelle und cloudbasierte Sprachmodelle. So kann je nach Bedarf zwischen lokaler Verarbeitung, Flexibilität und leistungsstarken LLMs gewählt werden.",
  },
  {
    icon: UsersRound,
    title: "Group Libraries",
    description:
      "ZAIA ist mit Zotero Group Libraries kompatibel und unterstützt damit auch gemeinsame Literaturbestände in Projekt- und Forschungsteams.",
  },
  {
    icon: Keyboard,
    title: "Shortcuts",
    description: "ZAIA bietet praktische Shortcuts für zentrale Aktionen im Plugin. So lassen sich wichtige Funktionen schneller ausführen und der Arbeitsfluss in Zotero bleibt effizient.",
  },
  {
    icon: SlidersHorizontal,
    title: "Filtermöglichkeiten",
    description: "Tags und Metainformationen helfen dabei, Literaturbestände gezielter zu durchsuchen und relevante Quellen schneller in Zotero zu finden.",
  },
  {
    icon: BrainCircuit,
    title: "Skills",
    description:
      "Skills erweitern ZAIA um spezialisierte Funktionen für wissenschaftliche Arbeitsprozesse - zum Beispiel Zusammenfassungen, Quellenanalyse oder Schreibunterstützung.",
  },
  {
    icon: FileSearch,
    title: "Kontextauswahl",
    description:
      "ZAIA ermöglicht eine dynamische Kontextauswahl, sodass gezielt bestimmt werden kann, welche Quellen, Tags oder Bibliotheksbereiche für eine Anfrage berücksichtigt werden.",
  },
];

const teamMembers = [
  {
    name: "Frank Baum",
    role: "Setup & KI-Anbindung",
  },
  {
    name: "Vincent Korsch",
    role: "UI-Design & Branding",
  },
  {
    name: "Nicolas Medda",
    role: "Embedding & Indexierung",
  },
  {
    name: "Timo Rausch",
    role: "KI-Anbindung & Architektur",
  },
  {
    name: "Henrik Schneider",
    role: "Indexierung & Datenspeicherung",
  },
];

const installationSteps = [
  "Lade das aktuelle ZIP-Paket von ZAIA herunter und entpacke es.",
  "Öffne Zotero Desktop.",
  "Öffne in der oberen Menüleiste Werkzeuge → Plugins.",
  "Klicke auf das Zahnrad und wähle Install Plugin From File… aus.",
  "Wähle im entpackten Ordner die Datei zaia-zotero-ai-assistent.xpi aus.",
  "Bestätige die Installation, wenn Zotero danach fragt.",
  "Starte Zotero neu, falls Zotero oder ZAIA dich dazu auffordert.",
];

function GithubMark({ size = 16 }: { size?: number }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      className="shrink-0"
    >
      <path d="M12 2C6.48 2 2 6.58 2 12.25c0 4.52 2.87 8.35 6.84 9.71.5.09.68-.22.68-.49 0-.24-.01-.89-.01-1.74-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.72 0 0 .84-.28 2.75 1.05A9.31 9.31 0 0 1 12 6.97c.85 0 1.7.12 2.5.34 1.9-1.33 2.74-1.05 2.74-1.05.55 1.41.2 2.46.1 2.72.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.79-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.59.69.49A10.17 10.17 0 0 0 22 12.25C22 6.58 17.52 2 12 2Z" />
    </svg>
  );
}

function InstallationIntro({
  rootRef,
}: {
  rootRef?: Ref<HTMLDivElement>;
}) {
  return (
    <div ref={rootRef} className="flex max-w-3xl flex-col items-start">
      <div className="mb-5 inline-flex self-start items-center gap-2 rounded-full border border-[#ff6265]/25 bg-[#ff6265]/10 px-4 py-2 text-sm font-semibold text-[#ff9a9b]">
        <PackageCheck aria-hidden="true" size={16} />
        Jetzt verfügbar
      </div>
      <h2 className="font-display text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
        <span className="gradient-text">ZAIA</span> installieren
      </h2>
      <p className="mt-5 max-w-2xl text-lg leading-8 text-zinc-300">
        Installiere ZAIA direkt für Zotero Desktop. Im Installationsbereich
        findest du außerdem die Anleitung, Hinweise zur Einrichtung und die
        wichtigsten Schritte für einen schnellen Start.
      </p>
    </div>
  );
}

function InstallationGuide({
  isOpen,
  onToggle,
  contentRef,
  rootRef,
}: {
  isOpen: boolean;
  onToggle: () => void;
  contentRef?: Ref<HTMLDivElement>;
  rootRef?: Ref<HTMLElement>;
}) {
  return (
    <article
      ref={rootRef}
      className="h-full rounded-[8px] border border-white/[0.09] bg-white/[0.045] p-5 transition duration-300 hover:border-[#ff6265]/35 hover:bg-white/[0.06]"
    >
      <button
        type="button"
        aria-expanded={isOpen}
        className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
        onClick={onToggle}
      >
        <span className="font-display text-lg font-bold text-white">
          Installationsanleitung
        </span>
        <ChevronDown
          aria-hidden="true"
          size={19}
          className={`shrink-0 text-[#ff6b6d] transition duration-300 ${isOpen ? "rotate-180" : ""
            }`}
        />
      </button>
      <div
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          }`}
      >
        <div ref={contentRef} className="overflow-hidden">
          <ol className="mt-5 space-y-3 text-sm leading-7 text-zinc-400">
            {installationSteps.map((step, index) => (
              <li key={step} className="flex gap-3">
                <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border border-[#ff6265]/30 bg-[#ff6265]/10 text-xs font-bold text-[#ff9a9b]">
                  {index + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </article>
  );
}

function InstallationCard() {
  return (
    <div className="flex h-full w-full flex-col rounded-[8px] border border-white/[0.09] bg-[#202121]/90 p-5 shadow-[0_24px_80px_rgba(0,0,0,0.24)] transition-all duration-300 ease-out sm:min-w-[340px]">
      <div className="mb-5 flex size-12 items-center justify-center rounded-[8px] bg-gradient-to-r from-[#ff6265] to-[#e03340] text-white shadow-[0_0_34px_rgba(224,51,64,0.3)]">
        <Download aria-hidden="true" size={23} />
      </div>
      <p className="font-display text-2xl font-bold text-white">
        Release 2.0.0
      </p>
      <p className="mt-3 text-sm leading-7 text-zinc-400">
        Veröffentlicht am: 24.07.2026
      </p>
      <div className="flex-1" />
      <a
        href="/downloads/zaia-v2.0.0.zip"
        download="zaia-v2.0.0.zip"
        className="mt-7 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#ff6265] to-[#e03340] px-5 text-sm font-bold text-white shadow-[0_16px_42px_rgba(224,51,64,0.28)] transition hover:brightness-110"
      >
        ZIP-Paket herunterladen
        <Download aria-hidden="true" size={16} />
      </a>
      <a
        href="https://github.com/Rausch6/wi-projekt-gruppe-2-sose-2026"
        target="_blank"
        rel="noreferrer"
        className="mt-3 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.045] px-5 text-sm font-bold text-white transition hover:border-white/25 hover:bg-white/[0.07]"
      >
        <GithubMark size={16} />
        GitHub öffnen
        <ExternalLink aria-hidden="true" size={16} />
      </a>
    </div>
  );
}

function Background() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
      <div className="absolute inset-0 bg-[linear-gradient(90deg,#2c2d2d_0%,#242425_100%)]" />
      <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgba(255,255,255,0.9)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.9)_1px,transparent_1px)] [background-size:72px_72px]" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#ff6265]/70 to-transparent" />
    </div>
  );
}

function LetterMark({
  letter,
  label,
  align = "right",
}: {
  letter: string;
  label: string;
  align?: "left" | "right";
}) {
  const position = align === "left" ? "left-4 lg:left-10" : "right-4 lg:right-10";

  return (
    <div aria-hidden="true" className={`absolute top-8 ${position} -z-10`}>
      <p className="font-display text-[9rem] font-bold leading-none text-white/[0.025] sm:text-[13rem] lg:text-[17rem]">
        {letter}
      </p>
      <p className="mt-[-1.2rem] text-xs font-semibold uppercase tracking-[0.28em] text-white/[0.08]">
        {label}
      </p>
    </div>
  );
}

function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#242425]/82 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <a
          href="#zaia"
          className="block"
          aria-label="ZAIA-Startseite"
        >
          <Image
            src="/brand/logolong.png?v=20260704"
            alt="ZAIA"
            width={192}
            height={50}
            className="h-8 w-auto object-contain sm:h-9"
            unoptimized
            priority
          />
        </a>
        <nav className="hidden items-center gap-7 text-sm font-medium text-zinc-400 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <a
          href="#download"
          className="hidden min-h-10 items-center justify-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.045] px-4 text-sm font-bold text-white transition hover:border-[#ff6265]/45 hover:bg-white/[0.07] sm:inline-flex"
        >
          Installieren
          <ArrowRight aria-hidden="true" size={15} />
        </a>
      </div>
    </header>
  );
}

function AnswersSection() {
  const [openFaqItems, setOpenFaqItems] = useState<Set<string>>(new Set());

  return (
    <section id="answers" className="relative py-20 sm:py-24">
      <LetterMark letter="A" label="Answers" align="left" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          eyebrow="Answers"
          title="Klare Antworten auf die ersten Fragen."
          description="Alle häufig gestellten Fragen rund um unser Plugin, auf einen Blick."
          align="center"
        />

        <div className="mt-12 grid items-start gap-4 lg:grid-cols-2">
          {faqItems.map((item) => {
            const isOpen = openFaqItems.has(item.question);

            return (
              <article
                key={item.question}
                className="self-start rounded-[8px] border border-white/[0.09] bg-white/[0.045] p-5 transition duration-300 hover:border-[#ff6265]/35 hover:bg-white/[0.06]"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                  onClick={() => {
                    setOpenFaqItems((currentItems) => {
                      const nextItems = new Set(currentItems);

                      if (nextItems.has(item.question)) {
                        nextItems.delete(item.question);
                      } else {
                        nextItems.add(item.question);
                      }

                      return nextItems;
                    });
                  }}
                >
                  <span className="font-display text-lg font-bold text-white">
                    {item.question}
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    size={19}
                    className={`shrink-0 text-[#ff6b6d] transition duration-300 ${isOpen ? "rotate-180" : ""
                      }`}
                  />
                </button>
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${isOpen
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                    }`}
                >
                  <div className="overflow-hidden">
                    <div className="mt-4 flex max-w-2xl flex-col text-sm leading-7 text-zinc-400">
                      {item.answer}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function InsightsSection() {
  return (
    <section
      id="insights"
      className="relative border-y border-white/[0.07] bg-black/[0.1] py-20 sm:py-24"
    >
      <LetterMark letter="I" label="Insights" align="right" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="Insights"
            title="Features, die Bibliothekskontext in Forschungsfortschritt verwandeln."
            description="Die wichtigsten Features, mit denen ZAIA wissenschaftliches Arbeiten in Zotero smarter macht."
          />
          <div className="flex items-center gap-3 rounded-[8px] border border-[#ff6265]/20 bg-[#ff6265]/10 px-4 py-3 text-sm font-semibold text-[#ff9a9b]">
            <Filter aria-hidden="true" size={18} />
            Für Zotero-Arbeitsabläufe konzipiert
          </div>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="relative py-20 sm:py-24">
      <LetterMark letter="A" label="About" align="left" />
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:px-10">
        <SectionHeader
          eyebrow="About"
          title="Das Team hinter ZAIA."
          description="ZAIA entsteht im Rahmen des Moduls “Wirtschaftsinformatik-Projekt” an der Universität Potsdam. Hinter dem Plugin steht ein studentisches Projektteam, das Konzeption, Design, Entwicklung und Projektmanagement gemeinsam umsetzt."
        />

        <div className="grid gap-4 sm:grid-cols-2">
          {teamMembers.map((item) => (
            <article
              key={item.name}
              className="rounded-[8px] border border-white/[0.09] bg-[#242525]/85 p-5"
            >
              <p className="font-display text-lg font-bold text-white">
                {item.name}
              </p>
              <p className="mt-3 text-sm leading-7 text-zinc-400">{item.role}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function DownloadSection() {
  const [isInstallationGuideOpen, setIsInstallationGuideOpen] = useState(false);
  const [isLargeViewport, setIsLargeViewport] = useState(false);
  const [cardFrame, setCardFrame] = useState({ height: 0, offset: 0 });
  const installationIntroRef = useRef<HTMLDivElement>(null);
  const installationGuideRef = useRef<HTMLElement>(null);
  const installationGuideContentRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");

    const syncLayout = () => {
      const introHeight = installationIntroRef.current?.offsetHeight ?? 0;
      const guideElement = installationGuideRef.current;
      const guideButton = guideElement?.querySelector("button");
      const guideContentHeight =
        installationGuideContentRef.current?.scrollHeight ?? 0;
      const guideStyles = guideElement
        ? window.getComputedStyle(guideElement)
        : null;
      const guideVerticalPadding = guideStyles
        ? Number.parseFloat(guideStyles.paddingTop) +
        Number.parseFloat(guideStyles.paddingBottom)
        : 0;
      const guideCollapsedHeight =
        (guideButton instanceof HTMLElement ? guideButton.offsetHeight : 0) +
        guideVerticalPadding;
      const guideTargetHeight = isInstallationGuideOpen
        ? guideCollapsedHeight + guideContentHeight
        : guideCollapsedHeight;
      const verticalGap = 28;
      const nextIsLargeViewport = mediaQuery.matches;

      setIsLargeViewport((currentValue) =>
        currentValue === nextIsLargeViewport ? currentValue : nextIsLargeViewport,
      );
      setCardFrame((currentFrame) => {
        const nextFrame = {
          height: isInstallationGuideOpen
            ? guideTargetHeight
            : introHeight + verticalGap + guideTargetHeight,
          offset: isInstallationGuideOpen ? introHeight + verticalGap : 0,
        };

        if (
          currentFrame.height === nextFrame.height &&
          currentFrame.offset === nextFrame.offset
        ) {
          return currentFrame;
        }

        return nextFrame;
      });
    };

    syncLayout();
    const animationFrame = window.requestAnimationFrame(syncLayout);
    mediaQuery.addEventListener("change", syncLayout);
    window.addEventListener("resize", syncLayout);

    const resizeObserver =
      typeof ResizeObserver === "undefined"
        ? null
        : new ResizeObserver(() => {
          syncLayout();
        });

    if (resizeObserver) {
      if (installationIntroRef.current) {
        resizeObserver.observe(installationIntroRef.current);
      }

      resizeObserver.observe(document.documentElement);
    }

    return () => {
      window.cancelAnimationFrame(animationFrame);
      resizeObserver?.disconnect();
      mediaQuery.removeEventListener("change", syncLayout);
      window.removeEventListener("resize", syncLayout);
    };
  }, [isInstallationGuideOpen]);

  const installationCardStyle: CSSProperties = isLargeViewport
    ? {
      height: cardFrame.height || undefined,
      transform: `translateY(${cardFrame.offset}px)`,
    }
    : {};

  return (
    <section
      id="download"
      className="border-t border-white/[0.07] bg-white/[0.025] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_auto]">
          <div className="flex flex-col">
            <InstallationIntro rootRef={installationIntroRef} />
            <div className="mt-7">
              <InstallationGuide
                rootRef={installationGuideRef}
                contentRef={installationGuideContentRef}
                isOpen={isInstallationGuideOpen}
                onToggle={() => setIsInstallationGuideOpen((isOpen) => !isOpen)}
              />
            </div>
          </div>
          <div
            className="transition-transform duration-300 ease-out will-change-transform"
            style={installationCardStyle}
          >
            <InstallationCard />
          </div>
        </div>
      </div>
    </section>
  );
}

export function ZaiaLandingPage() {
  return (
    <div className="relative isolate min-h-screen overflow-hidden text-zinc-100">
      <Background />
      <SiteHeader />
      <main>
        <Hero />
        <AnswersSection />
        <InsightsSection />
        <AboutSection />
        <DownloadSection />
      </main>
      <footer className="border-t border-white/[0.07] px-5 py-8 text-center text-sm text-zinc-500 sm:px-8">
        <span className="font-display font-bold tracking-[0.16em] text-zinc-300">
          ZAIA
        </span>{" "}
        - Research reimagined.
      </footer>
    </div>
  );
}
