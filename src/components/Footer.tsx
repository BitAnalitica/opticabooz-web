import Link from "next/link";
import { FacebookIcon, GlassesIcon, TikTokIcon, WhatsAppIcon } from "./Icons";
import { BUSINESS, WA } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-navy pb-28 pt-14 text-white/80 md:pb-14">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-12 md:px-8">
        <div className="md:col-span-5">
          <div className="flex items-center gap-2.5 text-white">
            <GlassesIcon className="h-5 w-10 text-gold-light" />
            <span className="font-serif text-[1.8rem] leading-none">
              Óptica <span className="italic">Booz</span>
            </span>
          </div>
          <p className="mt-4 max-w-sm leading-relaxed">
            Óptica en Santiago de Surco: medición de la vista, monturas y lunas.
          </p>
          <div className="mt-5 flex gap-3">
            <a
              href={BUSINESS.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook de Óptica Booz"
              className="focus-light inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white/85 transition-colors hover:border-gold-light hover:text-gold-light"
            >
              <FacebookIcon className="h-5 w-5" />
            </a>
            <a
              href={BUSINESS.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok de Óptica Booz"
              className="focus-light inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white/85 transition-colors hover:border-gold-light hover:text-gold-light"
            >
              <TikTokIcon className="h-5 w-5" />
            </a>
          </div>
        </div>

        <div className="md:col-span-4">
          <h2 className="eyebrow text-gold-light">Contacto</h2>
          <address className="mt-4 not-italic leading-relaxed">
            Calle Barlovento 189 (a cuadras del Óvalo Higuereta),
            <br />
            Santiago de Surco 15038, Lima, Perú
          </address>
          <p className="mt-2">{BUSINESS.hours}</p>
          <p>{BUSINESS.hoursSunday}</p>
          <a
            href={WA.general}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-light mt-2 inline-flex min-h-11 items-center gap-2 font-semibold text-white underline-offset-4 hover:underline"
          >
            <WhatsAppIcon className="h-5 w-5" />
            {BUSINESS.phoneDisplay}
          </a>
        </div>

        <nav aria-label="Enlaces del pie de página" className="md:col-span-3">
          <h2 className="eyebrow text-gold-light">Enlaces</h2>
          <ul className="mt-3 flex flex-col">
            {[
              { href: "/#servicios", label: "Servicios" },
              { href: "/#monturas", label: "Monturas" },
              { href: "/#visita", label: "Cómo visitarnos" },
            ].map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="focus-light inline-flex min-h-11 items-center hover:text-white"
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-light inline-flex min-h-11 items-center hover:text-white"
              >
                Google Maps
              </a>
            </li>
            <li>
              <Link
                href="/creditos"
                className="focus-light inline-flex min-h-11 items-center hover:text-white"
              >
                Créditos de fotos
              </Link>
            </li>
          </ul>
        </nav>
      </div>

      <div className="mx-auto mt-10 flex max-w-6xl flex-col gap-2 border-t border-white/10 px-5 pt-6 text-sm text-white/70 sm:flex-row sm:items-center sm:justify-between md:px-8">
        <p>
          © {new Date().getFullYear()} Óptica Booz ·{" "}
          <span className="text-white/60">Sitio de demostración</span>
        </p>
        <p>
          Diseñado por{" "}
          <a
            href="https://bitanalitica.com"
            target="_blank"
            rel="noopener noreferrer"
            className="focus-light font-semibold text-white underline underline-offset-4"
          >
            Bitanalitica.com
          </a>
        </p>
      </div>
    </footer>
  );
}
