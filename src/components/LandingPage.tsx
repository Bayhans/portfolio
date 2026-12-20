"use client";

import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronDown,
  Layers,
  LinkHorizontal,
  Mail,
  MapPin,
  Package,
  Palette,
  Plug,
  RefreshCw,
  Route,
  Search,
  ShieldCheck,
  Smartphone,
  UtensilsCrossed,
  Warehouse,
} from "lucide-react";
import { LangProvider } from "@/i18n";
import { contentFor, homeHref, type Lang } from "@/lang";
import { Footer } from "./Footer";
import { LandingStructuredData } from "./StructuredData";
import { Nav } from "./Nav";
import { Screens, screenshots } from "./Projects";
import { Reveal, Stagger, StaggerItem } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const icons: Record<string, typeof Mail> = {
  menu: UtensilsCrossed,
  phone: Smartphone,
  map: MapPin,
  search: Search,
  palette: Palette,
  refresh: RefreshCw,
  package: Package,
  route: Route,
  link: LinkHorizontal,
  warehouse: Warehouse,
  plug: Plug,
  shield: ShieldCheck,
  layers: Layers,
};

const ease = [0.22, 1, 0.36, 1] as const;

/** A page for one service (restaurant websites or delivery systems), in one language */
export function LandingPage({ lang, page }: { lang: Lang; page: "restaurants" | "logistics" }) {
  const content = contentFor[lang];
  const { site, ui, projects } = content;
  const l = content.landing[page];
  const project = projects.find((p) => p.slug === page);
  const shots = screenshots[page];
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(l.mailSubject)}&body=${encodeURIComponent(l.mailBody)}`;

  return (
    <LangProvider lang={lang} page={page}>
      <LandingStructuredData content={content} page={page} />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:start-4 focus:z-[60] focus:rounded-full focus:bg-fg focus:px-4 focus:py-2 focus:text-bg"
      >
        {ui.skipToContent}
      </a>
      <Nav />
      <main id="main">
        {/* Intro */}
        <section className="relative isolate overflow-hidden">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
            <div className="light-a absolute -top-40 -start-24 size-[22rem] rounded-full bg-accent/20 blur-3xl will-change-transform sm:size-[34rem]" />
            <div className="light-b absolute -bottom-40 -end-24 size-[20rem] rounded-full bg-accent-2/20 blur-3xl will-change-transform sm:size-[30rem]" />
          </div>
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 pt-32 pb-20 sm:pt-40 lg:grid-cols-[1.1fr_1fr]">
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}>
              <nav aria-label={ui.breadcrumb} className="mb-6 text-sm text-muted">
                <a href={homeHref(lang)} className="transition-colors hover:text-fg">
                  {site.name}
                </a>
                <span className="mx-2">/</span>
                <span className="text-fg">{l.navLabel}</span>
              </nav>
              <p className="mb-4 font-mono text-sm tracking-widest text-accent uppercase">{l.eyebrow}</p>
              <h1 className="text-4xl leading-tight font-semibold tracking-tight sm:text-6xl">{l.title}</h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{l.intro}</p>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <motion.a
                  href={mailto}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex max-w-full items-center gap-2 rounded-full bg-linear-to-r from-accent to-accent-2 px-6 py-3 font-medium text-white shadow-lg shadow-accent/25"
                >
                  <Mail className="size-4 shrink-0" />
                  {l.cta}
                </motion.a>
                {project?.url && (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-accent underline-offset-4 hover:underline"
                  >
                    {ui.liveExample}
                    <ArrowUpRight className="size-4 rtl:-scale-x-100" />
                  </a>
                )}
              </div>
            </motion.div>

            {shots ? (
              <motion.div
                initial={{ opacity: 0, y: 32 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.15, ease }}
                className="group"
              >
                <Screens shots={shots} alt={ui.screenshotAlt[page] ?? l.navLabel} />
              </motion.div>
            ) : (
              l.stack && (
                <motion.div
                  initial={{ opacity: 0, y: 32 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9, delay: 0.15, ease }}
                  className="rounded-3xl border border-line bg-elevated/70 p-8 backdrop-blur"
                >
                  <p className="mb-5 font-mono text-xs tracking-widest text-muted uppercase">{l.stackTitle}</p>
                  <ul className="flex flex-wrap gap-2" dir="ltr">
                    {l.stack.map((t, i) => (
                      <motion.li
                        key={t}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 + i * 0.05 }}
                        className="rounded-md bg-bg px-3 py-1.5 font-mono text-sm text-muted ring-1 ring-line"
                      >
                        {t}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              )
            )}
          </div>
        </section>

        {/* Features */}
        <section className="mx-auto max-w-6xl px-6 py-20">
          <SectionHeading eyebrow={l.eyebrow} title={l.featuresTitle} />
          <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {l.features.map((f) => {
              const Icon = icons[f.icon] ?? Layers;
              return (
                <StaggerItem key={f.title} className="h-full">
                  <div className="h-full rounded-2xl border border-line bg-elevated/70 p-6 transition-[border-color,translate] duration-300 hover:border-accent/50 motion-safe:hover:-translate-y-1">
                    <div className="mb-4 grid size-11 place-items-center rounded-xl bg-linear-to-br from-accent to-accent-2 text-white shadow-lg shadow-accent/20">
                      <Icon className="size-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-semibold">{f.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{f.text}</p>
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>
        </section>

        {/* Steps */}
        <section className="mx-auto max-w-6xl px-6 py-20">
          <SectionHeading eyebrow={l.navLabel} title={l.stepsTitle} />
          <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {l.steps.map((step, i) => (
              <StaggerItem key={step.title} className="h-full">
                <div className="relative h-full rounded-2xl border border-line p-6">
                  <span className="text-gradient font-mono text-4xl font-semibold">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-3 font-semibold">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </section>

        {/* FAQ */}
        <section className="mx-auto max-w-3xl px-6 py-20">
          <SectionHeading eyebrow="FAQ" title={l.faqTitle} />
          <Reveal>
            <div className="divide-y divide-line rounded-2xl border border-line bg-elevated/50">
              {l.faq.map((item) => (
                <details key={item.q} className="group px-6 py-5 [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium">
                    {item.q}
                    <ChevronDown className="size-5 shrink-0 text-muted transition-transform group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <p className="mt-3 leading-relaxed text-muted">{item.a}</p>
                </details>
              ))}
            </div>
          </Reveal>
        </section>

        {/* Closing call to action */}
        <section className="mx-auto max-w-6xl px-6 pt-10 pb-28">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-line bg-elevated/70 px-8 py-14 text-center">
              <div aria-hidden="true" className="absolute -top-24 start-1/2 size-72 -translate-x-1/2 rounded-full bg-accent/15 blur-3xl rtl:translate-x-1/2" />
              <h2 className="relative text-3xl font-semibold tracking-tight sm:text-4xl">{l.closingTitle}</h2>
              <p className="relative mx-auto mt-4 max-w-xl text-lg leading-relaxed text-muted">{l.closingText}</p>
              <div className="relative mt-8 flex flex-col items-center gap-5">
                <motion.a
                  href={mailto}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex max-w-full items-center gap-2 rounded-full bg-linear-to-r from-accent to-accent-2 px-6 py-3 font-medium text-white shadow-lg shadow-accent/25"
                >
                  <Mail className="size-4 shrink-0" />
                  {l.cta}
                </motion.a>
                <a href={homeHref(lang)} className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-fg">
                  <ArrowLeft className="size-4 rtl:-scale-x-100" aria-hidden="true" />
                  {ui.backHome}
                </a>
              </div>
            </div>
          </Reveal>
        </section>
      </main>
      <Footer />
    </LangProvider>
  );
}
