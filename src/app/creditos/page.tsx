import type { Metadata } from "next";
import Link from "next/link";
import { CREDITS } from "@/lib/credits";

export const metadata: Metadata = {
  title: "Créditos de fotos",
  description:
    "Créditos de las fotografías utilizadas en el sitio de demostración de Óptica Booz.",
  alternates: { canonical: "/creditos" },
  robots: { index: false, follow: true },
};

export default function Creditos() {
  return (
    <main id="contenido" className="mx-auto max-w-3xl px-5 py-14 md:px-8 md:py-20">
      <p className="eyebrow rule-dot text-brass">Créditos</p>
      <h1 className="mt-3 font-serif text-[2.6rem] leading-none text-navy md:text-5xl">
        Créditos de <span className="italic">fotos</span>
      </h1>
      <p className="mt-5 leading-relaxed text-muted">
        Las fotografías de este sitio de demostración provienen de Pexels y se
        usan bajo la licencia de Pexels. Son imágenes ilustrativas y no
        corresponden necesariamente al local de Óptica Booz.
      </p>
      <ul className="mt-8 divide-y divide-line rounded-[1.5rem] bg-white ring-1 ring-line">
        {CREDITS.map((c) => (
          <li key={c.url} className="p-5">
            <p className="font-semibold text-navy">{c.title}</p>
            <p className="mt-1 text-sm text-muted">
              Fotografía: {c.author} · {c.use}
            </p>
            <a
              href={c.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex min-h-11 items-center text-sm font-medium text-brass underline underline-offset-4"
            >
              Ver en Pexels
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-sm text-muted">
        Licencia:{" "}
        <a
          href="https://www.pexels.com/license/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center font-medium text-brass underline underline-offset-4"
        >
          Pexels License
        </a>
      </p>
      <Link
        href="/"
        className="mt-4 inline-flex min-h-12 items-center rounded-full bg-navy px-6 font-semibold text-white"
      >
        Volver al inicio
      </Link>
    </main>
  );
}
