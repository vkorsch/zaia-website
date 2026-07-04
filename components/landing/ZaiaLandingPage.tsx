import Image from "next/image";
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
  MessageSquareText,
  PackageCheck,
  Search,
  SlidersHorizontal,
  UsersRound,
} from "lucide-react";
import { FeatureCard } from "./FeatureCard";
import { Hero } from "./Hero";
import { SectionHeader } from "./SectionHeader";

const githubUrl = "https://github.com/vkorsch/zaia-website";

const navItems = [
  { label: "Answers", href: "#answers" },
  { label: "Insights", href: "#insights" },
  { label: "About", href: "#about" },
];

const faqItems = [
  {
    question: "What is ZAIA?",
    answer:
      "ZAIA is an AI-powered Zotero plugin for smarter search, source analysis, and research assistance.",
  },
  {
    question: "Who is ZAIA for?",
    answer:
      "ZAIA is built for students, researchers, and teams working with scientific literature in Zotero.",
  },
  {
    question: "Does ZAIA work inside Zotero?",
    answer:
      "Yes. ZAIA is designed to integrate directly into Zotero instead of replacing your research library.",
  },
  {
    question: "Can ZAIA use local AI models?",
    answer:
      "Local model support is part of the product direction, especially for privacy-conscious workflows.",
  },
  {
    question: "Does ZAIA support cloud-based LLMs?",
    answer:
      "Cloud-based LLM support is planned as an optional path for users who prefer hosted models.",
  },
  {
    question: "Is ZAIA designed for group libraries?",
    answer:
      "Yes. Collaborative research workflows and Zotero group libraries are considered in the concept.",
  },
  {
    question: "What are ZAIA Skills?",
    answer:
      "ZAIA Skills are modular research actions such as summaries, source evaluation, argument analysis, and writing support.",
  },
  {
    question: "Is ZAIA already available?",
    answer:
      "ZAIA is currently in development. Release information will be shared when the first prototype is ready.",
  },
];

const features = [
  {
    icon: Search,
    title: "AI-powered Search",
    description: "Search through your Zotero library more intelligently.",
  },
  {
    icon: MessageSquareText,
    title: "Ask Your Library",
    description:
      "Ask questions and get contextual answers based on your sources.",
  },
  {
    icon: FileSearch,
    title: "Source Analysis",
    description: "Analyze papers, arguments, relevance, and sentiment.",
  },
  {
    icon: SlidersHorizontal,
    title: "Smart Filters",
    description: "Filter by tags, metadata, and bibliographic criteria.",
  },
  {
    icon: CloudCog,
    title: "Local & Cloud AI",
    description:
      "Connect local models without an API key or choose cloud-based LLMs.",
  },
  {
    icon: UsersRound,
    title: "Group Library Support",
    description:
      "Designed for collaborative research workflows in Zotero.",
  },
  {
    icon: BrainCircuit,
    title: "Research Skills",
    description:
      "Modular skills for summaries, source evaluation, argument analysis, and writing support.",
  },
  {
    icon: Keyboard,
    title: "Shortcut Access",
    description:
      "Access ZAIA quickly while reading, filtering, and working through your library.",
  },
];

const aboutCards = [
  {
    label: "Project context",
    text: "ZAIA is created as part of a Wirtschaftsinformatik project with a clear product-oriented prototype scope.",
  },
  {
    label: "Prototype goal",
    text: "The goal is to explore how an AI-powered Zotero plugin can support real scientific work without moving users into another tool.",
  },
  {
    label: "Research workflow",
    text: "The focus is practical support for searching, filtering, understanding, and evaluating literature collections.",
  },
  {
    label: "Professional standard",
    text: "The project is presented as a serious research software concept, not as a generic student project page.",
  },
];

const downloadNotes = [
  "For Zotero Desktop",
  "Prototype in development",
  "Release information will be available soon",
];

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
          aria-label="ZAIA home"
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
          Download
          <ArrowRight aria-hidden="true" size={15} />
        </a>
      </div>
    </header>
  );
}

function AnswersSection() {
  return (
    <section id="answers" className="relative py-20 sm:py-24">
      <LetterMark letter="A" label="Answers" align="left" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          eyebrow="Answers"
          title="Clear answers for the first questions."
          description="Short, practical answers about what ZAIA is, how it fits into Zotero, and where the prototype is heading."
          align="center"
        />

        <div className="mt-12 grid gap-4 lg:grid-cols-2">
          {faqItems.map((item) => (
            <details
              key={item.question}
              className="group rounded-[8px] border border-white/[0.09] bg-white/[0.045] p-5 transition hover:border-[#ff6265]/35 hover:bg-white/[0.06]"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left [&::-webkit-details-marker]:hidden">
                <span className="font-display text-lg font-bold text-white">
                  {item.question}
                </span>
                <ChevronDown
                  aria-hidden="true"
                  size={19}
                  className="shrink-0 text-[#ff6b6d] transition group-open:rotate-180"
                />
              </summary>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-zinc-400">
                {item.answer}
              </p>
            </details>
          ))}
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
            title="Features that turn library context into research progress."
            description="ZAIA combines search, questions, source analysis, filters, model flexibility, collaboration, modular skills, and fast access."
          />
          <div className="flex items-center gap-3 rounded-[8px] border border-[#ff6265]/20 bg-[#ff6265]/10 px-4 py-3 text-sm font-semibold text-[#ff9a9b]">
            <Filter aria-hidden="true" size={18} />
            Zotero-aware by design
          </div>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
          title="A focused prototype for AI-supported literature work."
          description="ZAIA is developed as part of a Wirtschaftsinformatik project. The aim is to prototype a serious AI-supported Zotero plugin that helps researchers work with scientific sources in a more contextual, searchable, and assistive way."
        />

        <div className="grid gap-4 sm:grid-cols-2">
          {aboutCards.map((item) => (
            <article
              key={item.label}
              className="rounded-[8px] border border-white/[0.09] bg-[#242525]/85 p-5"
            >
              <p className="font-display text-lg font-bold text-white">
                {item.label}
              </p>
              <p className="mt-3 text-sm leading-7 text-zinc-400">{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function DownloadSection() {
  return (
    <section
      id="download"
      className="border-t border-white/[0.07] bg-white/[0.025] py-20 sm:py-24"
    >
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_auto] lg:items-center lg:px-10">
        <div>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#ff6265]/25 bg-[#ff6265]/10 px-4 py-2 text-sm font-semibold text-[#ff9a9b]">
            <PackageCheck aria-hidden="true" size={16} />
            Prototype in development
          </div>
          <h2 className="font-display text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            Download <span className="gradient-text">ZAIA</span>
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-zinc-300">
            The plugin is currently in development. Follow our progress and get
            ready for the first release.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            {downloadNotes.map((note) => (
              <span
                key={note}
                className="rounded-full border border-white/[0.1] bg-white/[0.045] px-4 py-2 text-sm text-zinc-300"
              >
                {note}
              </span>
            ))}
          </div>
        </div>

        <div className="w-full rounded-[8px] border border-white/[0.09] bg-[#202121]/90 p-5 shadow-[0_24px_80px_rgba(0,0,0,0.24)] sm:min-w-[340px]">
          <div className="mb-5 flex size-12 items-center justify-center rounded-[8px] bg-gradient-to-r from-[#ff6265] to-[#e03340] text-white shadow-[0_0_34px_rgba(224,51,64,0.3)]">
            <Download aria-hidden="true" size={23} />
          </div>
          <p className="font-display text-2xl font-bold text-white">
            First release
          </p>
          <p className="mt-3 text-sm leading-7 text-zinc-400">
            Release information will be available soon.
          </p>
          <button
            type="button"
            disabled
            className="mt-7 inline-flex min-h-12 w-full cursor-not-allowed items-center justify-center rounded-full bg-gradient-to-r from-[#ff6265]/70 to-[#e03340]/70 px-5 text-sm font-bold text-white opacity-75"
          >
            Coming soon
          </button>
          <a
            href={githubUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.045] px-5 text-sm font-bold text-white transition hover:border-[#ff6265]/45 hover:bg-white/[0.07]"
          >
            GitHub placeholder
            <ExternalLink aria-hidden="true" size={16} />
          </a>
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
