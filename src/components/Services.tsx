import Image from "next/image";
import type { ComponentType, SVGProps } from "react";
import Reveal from "./Reveal";
import { ArrowIcon, EyeIcon, GlassesIcon, LensIcon, WhatsAppIcon } from "./Icons";
import { WA } from "@/lib/site";

type Service = {
  n: string;
  title: string;
  text: string;
  cta: string;
  href: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
};

const SERVICES: Service[] = [
  {
    n: "01",
    title: "Medición de la vista",
    text: "Examen de la vista con optometrista para conocer tu medida actual y elegir los lentes adecuados para ti.",
    cta: "Consultar medición",
    href: WA.examen,
    Icon: EyeIcon,
  },
  {
    n: "02",
    title: "Monturas",
    text: "Una gran variedad de modelos de monturas para que encuentres el estilo que mejor va contigo.",
    cta: "Consultar monturas",
    href: WA.monturas,
    Icon: GlassesIcon,
  },
  {
    n: "03",
    title: "Lunas y lentes",
    text: "Venta de lunas y lentes. Cuéntanos qué necesitas por WhatsApp y te orientamos con las opciones disponibles.",
    cta: "Consultar lunas",
    href: WA.lunas,
    Icon: LensIcon,
  },
];

export default function Services() {
  return (
    <section
      id="servicios"
      aria-labelledby="servicios-title"
      className="relative bg-white py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal className="max-w-2xl">
          <p className="eyebrow rule-dot text-brass">Servicios</p>
          <h2
            id="servicios-title"
            className="mt-3 font-serif text-[2.4rem] leading-[1.02] text-navy md:text-5xl"
          >
            Todo para tu salud visual,{" "}
            <span className="italic">en un solo lugar</span>
          </h2>
          <p className="mt-4 text-[1.02rem] leading-relaxed text-muted">
            Escríbenos por WhatsApp para consultar disponibilidad o cómo agendar
            tu atención.
          </p>
        </Reveal>

        <ul className="mt-10 grid gap-4 md:mt-14 md:grid-cols-3 md:gap-6">
          {SERVICES.map((s, i) => (
            <li key={s.n}>
              <Reveal delay={i * 0.1} className="h-full">
                <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-line bg-ivory p-6 transition-shadow duration-300 hover:shadow-[0_24px_50px_-30px_rgba(18,38,58,0.45)] md:p-7">
                  <span
                    aria-hidden="true"
                    className="absolute right-5 top-3 font-serif text-6xl italic leading-none text-gold/35"
                  >
                    {s.n}
                  </span>
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-navy text-gold-light">
                    <s.Icon className="h-7 w-7" />
                  </span>
                  <h3 className="mt-6 font-serif text-[1.9rem] leading-tight text-navy">
                    {s.title}
                  </h3>
                  <p className="mt-3 flex-1 leading-relaxed text-muted">{s.text}</p>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex min-h-12 items-center justify-between gap-3 rounded-full border border-brass/40 bg-white px-5 font-semibold text-brass transition-colors hover:bg-brass hover:text-white"
                  >
                    <span className="inline-flex items-center gap-2">
                      <WhatsAppIcon className="h-5 w-5" />
                      {s.cta}
                    </span>
                    <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </a>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function FramesShowcase() {
  return (
    <section
      id="monturas"
      aria-labelledby="monturas-title"
      className="relative overflow-hidden bg-navy py-16 text-white md:py-28"
    >
      <div
        aria-hidden="true"
        className="lens-grid pointer-events-none absolute inset-0 opacity-60"
      />
      <div className="relative mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-2 md:items-center md:gap-16 md:px-8">
        <Reveal className="relative mx-auto w-full max-w-md md:max-w-none">
          <div className="relative aspect-[4/5] w-[82%] overflow-hidden rounded-[2rem] rounded-bl-[5rem]">
            <Image
              src="/images/exhibicion-monturas.webp"
              alt="Exhibidor de madera con monturas de lentes en una óptica"
              fill
              sizes="(min-width: 768px) 38vw, 70vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-6 right-0 w-[52%] overflow-hidden rounded-[1.5rem] border-[5px] border-navy shadow-2xl">
            <div className="relative aspect-[4/3]">
              <Image
                src="/images/eleccion-montura.webp"
                alt="Mujer probándose una montura frente a un exhibidor de lentes"
                fill
                sizes="(min-width: 768px) 24vw, 46vw"
                className="object-cover"
              />
            </div>
          </div>
          <div
            aria-hidden="true"
            className="absolute -right-2 -top-4 h-20 w-20 rounded-full border border-gold/60 md:h-28 md:w-28"
          />
        </Reveal>

        <Reveal delay={0.1} className="pt-4 md:pt-0">
          <p className="eyebrow rule-dot text-gold-light">Monturas</p>
          <h2
            id="monturas-title"
            className="mt-3 font-serif text-[2.4rem] leading-[1.02] md:text-5xl"
          >
            Encuentra la montura{" "}
            <span className="italic text-gold-light">que va contigo</span>
          </h2>
          <p className="mt-5 text-[1.02rem] leading-relaxed text-white/80">
            Contamos con una gran variedad de modelos de monturas. Visítanos en
            Calle Barlovento 189, en Santiago de Surco, o pregúntanos primero por
            WhatsApp.
          </p>
          <ul className="mt-6 space-y-3 text-white/90">
            {[
              "Gran variedad de modelos",
              "Atención de lunes a sábado, de 9:00 a. m. a 8:00 p. m.",
              "Consultas rápidas por WhatsApp",
            ].map((t) => (
              <li key={t} className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="mt-2 h-2 w-2 shrink-0 rounded-full bg-gold"
                />
                {t}
              </li>
            ))}
          </ul>
          <a
            href={WA.monturas}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-light mt-8 inline-flex min-h-14 w-full items-center justify-center gap-2.5 rounded-full bg-ivory px-6 font-semibold text-navy transition-colors hover:bg-white sm:w-auto"
          >
            <WhatsAppIcon className="h-5 w-5 text-brass" />
            Preguntar por monturas
          </a>
        </Reveal>
      </div>
    </section>
  );
}
