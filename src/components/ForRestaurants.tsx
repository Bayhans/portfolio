"use client";

import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, MapPin, Palette, RefreshCw, Search, Smartphone, UtensilsCrossed } from "lucide-react";
import { useContent } from "@/i18n";
import { pageHref } from "@/lang";
import { Reveal, Stagger, StaggerItem } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const icons = {
  menu: UtensilsCrossed,
  phone: Smartphone,
  map: MapPin,
  search: Search,
  palette: Palette,
  refresh: RefreshCw,
};

export function ForRestaurants() {
  const { lang, projects, restaurantOffer, site, ui } = useContent();
  const example = projects.find((p) => p.slug === "restaurants")?.url;
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(restaurantOffer.mailSubject)}&body=${encodeURIComponent(
    restaurantOffer.mailBody,
  )}`;

  return (
    <section id="restaurants" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-28">
      <SectionHeading eyebrow={restaurantOffer.eyebrow} title={restaurantOffer.title} intro={restaurantOffer.intro} />

      <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {restaurantOffer.points.map((pt) => {
          const Icon = icons[pt.icon as keyof typeof icons];
          return (
            <StaggerItem key={pt.title} className="h-full">
              <div className="group flex h-full gap-4 rounded-2xl border border-line bg-elevated p-5 transition-colors hover:border-accent/50">
                <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/20 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                  <Icon className="size-5" />
                </div>
                <div>
                  <h3 className="font-semibold">{pt.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{pt.text}</p>
                </div>
              </div>
            </StaggerItem>
          );
        })}
      </Stagger>

      <Reveal className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
        <motion.a
          href={mailto}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="inline-flex max-w-full items-center gap-2 rounded-full bg-linear-to-r from-accent to-accent-2 px-6 py-3 font-medium text-white shadow-lg shadow-accent/25"
        >
          <UtensilsCrossed className="size-4 shrink-0" />
          {restaurantOffer.cta}
        </motion.a>
        <a
          href={pageHref("restaurants", lang)}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-accent underline-offset-4 hover:underline"
        >
          {ui.restaurantsMore}
          <ArrowRight className="size-4 rtl:-scale-x-100" />
        </a>
        {example && (
          <a
            href={example}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-accent underline-offset-4 hover:underline"
          >
            {ui.liveExample}
            <ArrowUpRight className="size-4 rtl:-scale-x-100" />
          </a>
        )}
      </Reveal>
    </section>
  );
}
