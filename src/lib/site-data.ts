export const ASSET_BASE = "/model-oils";

export const CONTACT = {
  legalName: "MODEL PETROL ÜRÜNLERİ OTOMOTİV SANAYİ TİCARET LİMİTED ŞİRKETİ",
  email: "info@modelgrup.com",
  emailDisplay: "info [at] modelgrup.com",
  phone: "+90 533 456 7975",
  whatsapp:
    "https://wa.me/905334567975?text=Hello,%20I%27m%20interested%20in%20a%20MODEL%20GRUP%20quote.",
  address: "Ucevler Mah. Izmir Yolu Cad. No: 241/334, Nilufer / Bursa, Turkiye",
  factoryAddress: "Yaylacık Mahallesi, Ferhan Sokak, A Blok No:20/1 Başiskele/Kocaeli - Türkiye",
  hours: "Mon-Fri: 09:00-18:00 (UTC+3)",
  instagram: "https://www.instagram.com/modelgrupofficial/",
} as const;

import type { NavKey } from "./i18n/ui";

export const NAV_LINKS: {
  key: NavKey;
  to: string;
  highlight: boolean;
}[] = [
  { key: "industries", to: "/industries", highlight: false },
  { key: "export", to: "/export", highlight: false },
  { key: "about", to: "/about", highlight: false },
  { key: "blog", to: "/blog", highlight: false },
  { key: "contact", to: "/contact", highlight: false },
];

export const PACKAGING = ["1L", "3L", "4L", "5L", "7L", "10.5L", "20L", "200L"];
