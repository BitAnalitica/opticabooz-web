"use client";

import Image from "next/image";
import { m, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowIcon, ClockIcon, PinIcon, WhatsAppIcon } from "./Icons";
import { BUSINESS, WA } from "@/lib/site";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "10%"]);
  const cardY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -28]);

  return (
    <section
      id="inicio"
      ref={ref}
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 -z-10 h-72 w-72 rounded-full bg-mist blur-3xl"
      />
      <div className="mx-auto grid max-w-6xl gap-0 px-5 pb-14 pt-4 md:grid-cols-12 md:items-center md:gap-10 md:px-8 md:pb-24 md:pt-10 lg:gap-14">
        {/* Photo composition */}
        <div className="relative md:order-2 md:col-span-6">
          <m.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease }}
            className="relative mx-auto aspect-[5/4] w-full max-w-md overflow-hidden rounded-[2rem] rounded-tr-[5.5rem] bg-mist shadow-[0_30px_60px_-30px_rgba(18,38,58,0.45)] sm:aspect-[4/4] md:aspect-[4/5] md:max-w-none"
          >
            <m.div style={{ y: photoY }} className="absolute -inset-y-[6%] inset-x-0">
              <Image
                src="/images/hero-optica.webp"
                alt="Mujer con lentes dentro de una óptica, con vitrinas de monturas al fondo"
                fill
                priority
                fetchPriority="high"
                sizes="(min-width: 768px) 46vw, (min-width: 480px) 448px, 100vw"
                className="object-cover object-[50%_22%]"
              />
            </m.div>
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-navy/35 via-transparent to-transparent"
            />
          </m.div>

          {/* Decorative brass frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-3 -top-3 -z-10 h-28 w-28 rounded-[1.75rem] border border-gold/70 md:-left-5 md:-top-5 md:h-40 md:w-40"
          />

          {/* Overlapping secondary photo */}
          <m.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35, ease }}
            className="absolute -bottom-8 right-3 hidden w-40 overflow-hidden rounded-2xl border-[5px] border-ivory shadow-[0_20px_40px_-20px_rgba(18,38,58,0.5)] lg:block lg:-left-10 md:right-auto md:w-48 lg:w-56"
          >
            <div className="relative aspect-[4/3]">
              <Image
                src="/images/monturas.webp"
                alt="Monturas de lentes exhibidas en repisas de vidrio"
                fill
                sizes="224px"
                className="object-cover"
              />
            </div>
          </m.div>

          {/* Floating info chip */}
          <m.div
            style={{ y: cardY }}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.5, ease }}
            className="absolute left-3 top-4 flex items-center gap-2 rounded-full bg-ivory/90 px-3.5 py-2 text-[0.8rem] font-semibold text-navy shadow-lg backdrop-blur md:left-auto md:right-4 md:top-6"
          >
            <ClockIcon className="h-4 w-4 text-brass" />
            Lun – Sáb · 9 a. m. – 8 p. m.
          </m.div>
        </div>

        {/* Copy */}
        <div className="pt-8 md:order-1 md:col-span-6 md:pt-0">
          <m.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="eyebrow rule-dot text-brass"
          >
            Óptica en Santiago de Surco
          </m.p>
          <m.h1
            id="hero-title"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08, ease }}
            className="mt-4 font-serif text-[2.9rem] leading-[0.98] tracking-[-0.015em] text-navy sm:text-6xl lg:text-[4.6rem]"
          >
            Tu mirada, <br className="hidden sm:block" />
            <span className="italic text-brass">en buenas manos.</span>
          </m.h1>
          <m.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.16, ease }}
            className="mt-14 max-w-xl md:mt-5 text-[1.05rem] leading-relaxed text-muted md:text-lg"
          >
            En Óptica Booz te ayudamos con la medición de la vista, una gran
            variedad de monturas y la venta de lunas para tus lentes.
          </m.p>

          <m.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.24, ease }}
            className="mt-7 flex flex-col gap-3 sm:flex-row md:flex-col lg:flex-row md:items-start lg:items-center"
          >
            <a
              href={WA.cita}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-14 items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-navy px-6 text-base font-semibold text-white shadow-[0_16px_30px_-16px_rgba(18,38,58,0.7)] transition-colors hover:bg-navy-2"
            >
              <WhatsAppIcon className="h-5 w-5 text-gold-light" />
              Consultar por WhatsApp
            </a>
            <a
              href="#servicios"
              className="inline-flex min-h-14 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-navy/20 bg-white/70 px-6 text-base font-semibold text-navy transition-colors hover:border-navy/40 hover:bg-white"
            >
              Ver servicios
              <ArrowIcon className="h-4 w-4" />
            </a>
          </m.div>

          <m.a
            href={BUSINESS.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.36 }}
            className="mt-6 inline-flex min-h-11 items-start gap-2 text-[0.95rem] text-navy/85 underline-offset-4 hover:underline"
          >
            <PinIcon className="mt-0.5 h-5 w-5 shrink-0 text-brass" />
            <span>
              Calle Barlovento 189, Surco{" "}
              <span className="text-muted">· a cuadras del Óvalo Higuereta</span>
            </span>
          </m.a>
        </div>
      </div>
    </section>
  );
}
