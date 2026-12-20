import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import MotionProvider from "@/components/MotionProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { SITE_URL } from "@/lib/site";

const instrument = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-instrument",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Óptica Booz | Óptica en Santiago de Surco, Lima",
    template: "%s | Óptica Booz",
  },
  description:
    "Óptica Booz en Calle Barlovento 189, Santiago de Surco: medición de la vista, gran variedad de monturas y venta de lunas. Escríbenos por WhatsApp.",
  alternates: { canonical: "/" },
  applicationName: "Óptica Booz",
  openGraph: {
    type: "website",
    locale: "es_PE",
    url: "/",
    siteName: "Óptica Booz",
    title: "Óptica Booz | Óptica en Santiago de Surco, Lima",
    description:
      "Medición de la vista, gran variedad de monturas y venta de lunas en Santiago de Surco. Escríbenos por WhatsApp.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Óptica Booz | Óptica en Santiago de Surco, Lima",
    description:
      "Medición de la vista, gran variedad de monturas y venta de lunas en Santiago de Surco.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#FAF8F4",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es-PE"
      className={`${instrument.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <MotionProvider>
          <a
            href="#contenido"
            className="sr-only z-[60] rounded-full bg-navy px-5 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
          >
            Saltar al contenido
          </a>
          <Header />
          <div className="flex-1">{children}</div>
          <Footer />
          <FloatingWhatsApp />
        </MotionProvider>
      </body>
    </html>
  );
}
