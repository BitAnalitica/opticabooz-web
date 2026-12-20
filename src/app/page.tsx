import Hero from "@/components/Hero";
import Services, { FramesShowcase } from "@/components/Services";
import { FinalCta, HowItWorks, Visit } from "@/components/Visit";
import { BUSINESS, SITE_URL } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Optician",
  "@id": `${SITE_URL}/#optician`,
  name: BUSINESS.name,
  description:
    "Óptica en Santiago de Surco: medición de la vista con optometrista, venta de monturas y venta de lunas.",
  url: `${SITE_URL}/`,
  telephone: BUSINESS.phoneE164,
  image: `${SITE_URL}/images/hero-optica.webp`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Calle Barlovento 189",
    addressLocality: "Santiago de Surco",
    addressRegion: "Lima",
    postalCode: "15038",
    addressCountry: "PE",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: BUSINESS.geo.lat,
    longitude: BUSINESS.geo.lng,
  },
  hasMap: BUSINESS.mapsUrl,
  sameAs: [BUSINESS.facebook, BUSINESS.tiktok],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "09:00",
      closes: "20:00",
    },
  ],
};

export default function Home() {
  return (
    <main id="contenido">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Hero />
      <Services />
      <FramesShowcase />
      <HowItWorks />
      <Visit />
      <FinalCta />
    </main>
  );
}
