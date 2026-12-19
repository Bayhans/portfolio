"use client";

import { motion } from "framer-motion";
import { Eye, Link, Monitor, Network, Plug, Wrench } from "lucide-react";
import { useContent } from "@/i18n";
import { Stagger, StaggerItem } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const icons = { desktop: Monitor, network: Network, plug: Plug, access: Eye, link: Link, wrench: Wrench };

export function Services() {
  const { services, ui } = useContent();
  return (
    <section id="services" className="relative py-28">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-b from-transparent via-elevated/60 to-transparent" />
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow={ui.servicesEyebrow} title={ui.servicesTitle} intro={services.intro} />

        <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.items.map((s) => {
            const Icon = icons[s.icon as keyof typeof icons];
            return (
              <StaggerItem key={s.title} className="h-full">
                <motion.div
                  whileHover="hover"
                  className="group h-full rounded-2xl border border-line bg-bg p-7 transition-colors hover:border-accent/50"
                >
                  <motion.div
                    variants={{ hover: { rotate: -8, scale: 1.1 } }}
                    transition={{ type: "spring", stiffness: 300, damping: 15 }}
                    className="mb-5 grid size-12 place-items-center rounded-xl bg-linear-to-br from-accent to-accent-2 text-white shadow-lg shadow-accent/20"
                  >
                    <Icon className="size-5" />
                  </motion.div>
                  <h3 className="text-lg font-semibold">{s.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{s.text}</p>
                </motion.div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
