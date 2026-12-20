import Image from "next/image";
import Reveal from "./Reveal";
import { ClockIcon, PinIcon, WhatsAppIcon } from "./Icons";
import { BUSINESS, WA } from "@/lib/site";

const STEPS = [
  {
    title: "Escríbenos",
    text: "Envíanos un mensaje por WhatsApp y cuéntanos qué necesitas: medición de la vista, monturas o lunas.",
  },
  {
    title: "Consulta tu visita",
    text: "Te respondemos con la información para coordinar tu atención dentro de nuestro horario.",
  },
  {
    title: "Visítanos en Surco",
    text: "Te esperamos en Calle Barlovento 189, a cuadras del Óvalo Higuereta.",
  },
];

export function HowItWorks() {
  return (
    <section
      aria-labelledby="pasos-title"
      className="bg-ivory py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal className="max-w-2xl">
          <p className="eyebrow rule-dot text-brass">Cómo empezar</p>
          <h2
            id="pasos-title"
            className="mt-3 font-serif text-[2.4rem] leading-[1.02] text-navy md:text-5xl"
          >
            Agenda tu atención{" "}
            <span className="italic">por WhatsApp</span>
          </h2>
        </Reveal>
        <ol className="relative mt-10 grid gap-5 md:mt-14 md:grid-cols-3 md:gap-6">
          {STEPS.map((s, i) => (
            <li key={s.title}>
              <Reveal delay={i * 0.1}>
                <div className="flex gap-4 rounded-[1.5rem] bg-white p-5 shadow-[0_1px_0_0_rgba(18,38,58,0.06)] ring-1 ring-line md:block md:p-7">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold font-serif text-2xl italic text-brass">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-serif text-[1.7rem] leading-tight text-navy md:mt-5">
                      {s.title}
                    </h3>
                    <p className="mt-2 leading-relaxed text-muted">{s.text}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Visit() {
  return (
    <section
      id="visita"
      aria-labelledby="visita-title"
      className="bg-mist py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal className="max-w-2xl">
          <p className="eyebrow rule-dot text-brass">Ubicación y horario</p>
          <h2
            id="visita-title"
            className="mt-3 font-serif text-[2.4rem] leading-[1.02] text-navy md:text-5xl"
          >
            Cómo <span className="italic">visitarnos</span>
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-5 md:mt-14 md:grid-cols-5 md:gap-6">
          <Reveal className="md:col-span-2">
            <div className="flex h-full flex-col gap-6 rounded-[1.75rem] bg-white p-6 shadow-[0_20px_50px_-35px_rgba(18,38,58,0.5)] md:p-8">
              <div className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ivory text-brass ring-1 ring-line">
                  <PinIcon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-semibold text-navy">Dirección</h3>
                  <address className="mt-1 not-italic leading-relaxed text-muted">
                    Calle Barlovento 189
                    <br />
                    <span className="text-[0.95rem]">(a cuadras del Óvalo Higuereta)</span>
                    <br />
                    Santiago de Surco 15038, Lima, Perú
                  </address>
                  <a
                    href={BUSINESS.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex min-h-11 items-center font-semibold text-brass underline underline-offset-4"
                  >
                    Abrir en Google Maps
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ivory text-brass ring-1 ring-line">
                  <ClockIcon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-semibold text-navy">Horario</h3>
                  <dl className="mt-1 space-y-1 text-muted">
                    <div className="flex flex-wrap gap-x-2">
                      <dt>Lunes a sábado:</dt>
                      <dd className="font-medium text-ink">9:00 a. m. – 8:00 p. m.</dd>
                    </div>
                    <div className="flex flex-wrap gap-x-2">
                      <dt>Domingo:</dt>
                      <dd className="font-medium text-ink">cerrado</dd>
                    </div>
                  </dl>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ivory text-brass ring-1 ring-line">
                  <WhatsAppIcon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-semibold text-navy">Teléfono / WhatsApp</h3>
                  <a
                    href={`tel:${BUSINESS.phoneE164}`}
                    className="mt-1 inline-flex min-h-11 items-center text-muted underline-offset-4 hover:underline"
                  >
                    {BUSINESS.phoneDisplay}
                  </a>
                </div>
              </div>

              <a
                href={WA.visita}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full bg-navy px-6 font-semibold text-white transition-colors hover:bg-navy-2"
              >
                <WhatsAppIcon className="h-5 w-5 text-gold-light" />
                Consultar por WhatsApp
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="md:col-span-3">
            <div className="relative h-full min-h-[320px] overflow-hidden rounded-[1.75rem] bg-white ring-1 ring-line">
              <iframe
                title="Mapa de ubicación de Óptica Booz en Calle Barlovento 189, Santiago de Surco"
                src={BUSINESS.mapEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full border-0"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section
      id="contacto"
      aria-labelledby="contacto-title"
      className="bg-ivory px-5 py-16 md:px-8 md:py-24"
    >
      <Reveal className="mx-auto max-w-6xl">
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-navy px-6 py-12 text-center text-white md:rounded-[2.5rem] md:px-16 md:py-20">
          <div className="absolute inset-0 -z-20">
            <Image
              src="/images/prueba-lentes.webp"
              alt=""
              fill
              sizes="(min-width: 1152px) 1152px, 100vw"
              className="object-cover object-[70%_30%]"
            />
          </div>
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-navy/85"
          />
          <div
            aria-hidden="true"
            className="mx-auto mb-6 h-px w-16 bg-gold"
          />
          <h2
            id="contacto-title"
            className="mx-auto max-w-2xl font-serif text-[2.5rem] leading-[1.02] md:text-6xl"
          >
            ¿Tienes una consulta sobre{" "}
            <span className="italic text-gold-light">tus lentes?</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[1.02rem] leading-relaxed text-white/85">
            Escríbenos por WhatsApp al {BUSINESS.phoneDisplay}. Atendemos de
            lunes a sábado, de 9:00 a. m. a 8:00 p. m.
          </p>
          <a
            href={WA.general}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-light mt-8 inline-flex min-h-14 w-full items-center justify-center gap-2.5 rounded-full bg-ivory px-7 font-semibold text-navy transition-colors hover:bg-white sm:w-auto"
          >
            <WhatsAppIcon className="h-5 w-5 text-brass" />
            Escribir por WhatsApp
          </a>
        </div>
      </Reveal>
    </section>
  );
}
