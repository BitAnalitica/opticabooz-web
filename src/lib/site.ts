export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://opticabooz-web.vercel.app"
).replace(/\/$/, "");

export const BUSINESS = {
  name: "Óptica Booz",
  phoneDisplay: "+51 962 207 093",
  phoneE164: "+51962207093",
  whatsapp: "51962207093",
  address: {
    street: "Calle Barlovento 189",
    reference: "a cuadras del Óvalo Higuereta",
    locality: "Santiago de Surco",
    postalCode: "15038",
    region: "Lima",
    country: "PE",
    full: "Calle Barlovento 189 (a cuadras del Óvalo Higuereta), Santiago de Surco 15038, Lima, Perú",
  },
  geo: { lat: -12.1279656, lng: -76.9994999 },
  mapsUrl:
    "https://www.google.com/maps/place/%C3%93ptica+Booz/@-12.1279656,-76.9994999,17z/data=!3m1!4b1!4m6!3m5!1s0x9105c7f81a6a3c8b:0x2a53e1836a966a1b!8m2!3d-12.1279656!4d-76.9994999!16s%2Fg%2F11f8lb96_l?authuser=0&hl=es-419&entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D",
  mapEmbed:
    "https://www.google.com/maps?q=-12.1279656,-76.9994999&hl=es&z=17&output=embed",
  hours: "Lunes a sábado, 9:00 a. m. – 8:00 p. m.",
  hoursSunday: "Domingo cerrado",
  facebook: "https://www.facebook.com/opticabooz",
  tiktok: "https://www.tiktok.com/@opticabooz",
} as const;

export function waLink(message: string) {
  return `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const WA = {
  general: waLink(
    "Hola, quiero solicitar información sobre Óptica Booz.",
  ),
  cita: waLink(
    "Hola, quiero consultar cómo agendar una medición de la vista en Óptica Booz.",
  ),
  examen: waLink(
    "Hola, quiero información sobre el examen y la medición de la vista en Óptica Booz.",
  ),
  monturas: waLink(
    "Hola, quiero información sobre las monturas disponibles en Óptica Booz.",
  ),
  lunas: waLink(
    "Hola, quiero información sobre lunas y lentes en Óptica Booz.",
  ),
  visita: waLink(
    "Hola, quiero consultar cómo llegar a Óptica Booz y el horario de atención.",
  ),
} as const;
