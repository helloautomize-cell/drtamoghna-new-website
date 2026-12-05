/**
 * Typed map of published images. Components import from here;
 * no hard-coded image paths in components.
 */
export type SiteImage = { src: string; width: number; height: number; alt: string; widths?: readonly number[]; avif?: string; jpg?: string };

const B = "/images";

export const images = {
  heroDesktop: {
    src: `${B}/doctors/dr-das-hero.jpg`, widths: [380, 600, 793],
    width: 793,
    height: 1190,
    alt: "Dr. Tamoghna Das, physician at Medcare Diabetes, Obesity and Echocardiography Clinic, Bongaigaon, in a white coat with a stethoscope",
  },
  heroMobile: {
    src: `${B}/doctors/dr-das-hero-mobile.jpg`, widths: [390, 640, 793],
    width: 793,
    height: 991,
    alt: "Dr. Tamoghna Das, physician at Medcare Diabetes, Obesity and Echocardiography Clinic, Bongaigaon, in a white coat with a stethoscope",
  },
  portrait: {
    src: `${B}/doctors/dr-das-portrait.jpg`, widths: [400, 793],
    width: 793,
    height: 991,
    alt: "Dr. Tamoghna Das, physician at Medcare Diabetes, Obesity and Echocardiography Clinic, Bongaigaon, in a white coat with a stethoscope",
  },
  avatar: { src: `${B}/doctors/dr-das-avatar.jpg`, widths: [96, 256, 512], width: 512, height: 512, alt: "Dr. Tamoghna Das" },
  consultation: {
    src: `${B}/doctors/dr-das-consultation.jpg`, widths: [640, 1024, 1536],
    width: 1536,
    height: 960,
    alt: "Dr. Tamoghna Das explaining a report to a patient during a consultation at Medcare",
  },
  consultation3x2: {
    src: `${B}/doctors/dr-das-consultation-3x2.jpg`, widths: [768, 1536],
    width: 1536,
    height: 1024,
    alt: "Dr. Tamoghna Das explaining a report to a patient during a consultation at Medcare",
  },
  writingPlan: {
    src: `${B}/doctors/dr-das-writing-plan.jpg`, widths: [640, 910],
    width: 910,
    height: 569,
    alt: "Dr. Tamoghna Das writing a treatment plan at his desk",
  },
  cmeTalk: {
    src: `${B}/doctors/dr-das-api-cme-talk.jpg`, widths: [640, 1280],
    width: 1280,
    height: 853,
    alt: "Dr. Tamoghna Das speaking at the Association of Physicians of India Mid Term CME, Assam State Chapter",
  },
  fellowshipCert: {
    src: `${B}/doctors/medcare-fellowship-certificate.jpg`, widths: [800, 1200, 1600],
    avif: `${B}/doctors/medcare-fellowship-certificate.avif`,
    width: 1600,
    height: 1067,
    alt: "Dr. Tamoghna Das receiving his Post Graduate Fellowship in Clinical Echocardiography certificate at the 53rd Comprehensive Course on Echocardiography, JROP Institute, Delhi",
  },
  facultyBadge: {
    src: `${B}/doctors/dr-das-faculty-badge.jpg`, widths: [480, 900],
    avif: `${B}/doctors/dr-das-faculty-badge.avif`,
    width: 900,
    height: 1200,
    alt: "Faculty badge reading Dr. Tamoghna Das, Faculty, 53rd Comprehensive Course on Echocardiography (Hands-on Session), 19 to 22 November 2026, JROP Institute & Research Centre, Delhi",
  },
  facultyTalk: {
    src: `${B}/doctors/dr-das-faculty-talk.jpg`, widths: [640, 948],
    avif: `${B}/doctors/dr-das-faculty-talk.avif`,
    width: 948,
    height: 632,
    alt: "Dr. Tamoghna Das speaking at the 53rd Comprehensive Course on Echocardiography, JROP Institute, Delhi",
  },
  facultyFelicitation: {
    src: `${B}/doctors/dr-das-faculty-felicitation.jpg`, widths: [640, 960, 1280],
    avif: `${B}/doctors/dr-das-faculty-felicitation.avif`,
    width: 1280,
    height: 720,
    alt: "Dr. Tamoghna Das holding a certificate on stage with the course faculty at the 53rd Comprehensive Course on Echocardiography, JROP Institute, Delhi",
  },
  fellowshipPortrait: {
    src: `${B}/doctors/dr-das-fellowship-portrait.jpg`, widths: [480, 853],
    avif: `${B}/doctors/dr-das-fellowship-portrait.avif`,
    width: 853,
    height: 1066,
    alt: "Dr. Tamoghna Das holding his Post Graduate Fellowship in Clinical Echocardiography certificate and citation at JROP Institute, Delhi",
  },
  plaques: {
    src: `${B}/doctors/dr-das-plaques.jpg`, widths: [640, 1536],
    width: 1536,
    height: 1024,
    alt: "Plaques from the RSSDI Assam Chapter Mid-Term CME 2022 and HEPATOCON 2024",
  },
  awardsShelf: {
    src: `${B}/clinic/dr-das-awards-shelf.jpg`, widths: [640, 915],
    width: 915,
    height: 645,
    alt: "",
  },
  consultationRoom: {
    src: `${B}/clinic/clinic-consultation-room.jpg`, widths: [640, 1246],
    width: 1246,
    height: 934,
    alt: "Dr. Tamoghna Das at his desk in the consultation room at Medcare, Bongaigaon",
  },
  echoScreen: {
    src: `${B}/clinic/echo-screen.jpg`, widths: [640, 1024, 1536],
    width: 1536,
    height: 1024,
    alt: "Echocardiography images with Doppler measurements on the screen of the echo system at Medcare",
  },
  exteriorWide: {
    src: `${B}/medcare-storefront.webp`, widths: [640, 960, 1280],
    avif: `${B}/medcare-storefront.avif`,
    jpg: `${B}/medcare-storefront.jpg`,
    width: 1280,
    height: 720,
    alt: "Medcare Diabetes & Obesity Clinic storefront on Chapaguri Road, Bongaigaon, with the Medcare logo and Assamese name on the sign",
  },
  exterior: {
    src: `${B}/clinic/clinic-exterior.jpg`, widths: [640, 1320],
    width: 1320,
    height: 880,
    alt: "Front of Medcare Diabetes, Obesity and Echocardiography Clinic on Chapaguri Road, North Bongaigaon, at dusk",
  },
  reception: {
    src: `${B}/clinic/clinic-reception.jpg`, widths: [640, 1024, 1536],
    width: 1536,
    height: 960,
    alt: "Reception desk at Medcare, where patients register on arrival",
  },
  team: {
    src: `${B}/medcare-team.webp`, widths: [800, 1200, 1600],
    avif: `${B}/medcare-team.avif`,
    jpg: `${B}/medcare-team.jpg`,
    width: 1600,
    height: 1067,
    alt: "The Medcare team at the reception desk of Medcare Diabetes, Obesity and Echocardiography Clinic, Bongaigaon",
  },
  examRoom: {
    src: `${B}/clinic/clinic-exam-room.jpg`, widths: [640, 1536],
    width: 1536,
    height: 1024,
    alt: "Examination couch behind privacy curtains at Medcare",
  },
  doorSign: {
    src: `${B}/clinic/clinic-door-sign.jpg`, widths: [640, 1312],
    width: 1312,
    height: 875,
    alt: "Consultation room door sign for Dr. Tamoghna Das, MBBS, MD Internal Medicine, Gauhati Medical College",
  },
  openingDay: {
    src: `${B}/clinic/clinic-opening-day.jpg`, widths: [640, 1536],
    width: 1536,
    height: 1024,
    alt: "Medcare decorated with marigold garlands on its opening day in September 2023",
  },
  echoLoop: {
    src: `${B}/video/echo-room-loop.mp4`,
    width: 960,
    height: 540,
    alt: "Dr. Tamoghna Das performing an echocardiogram at Medcare",
  },
  echoPoster: {
    src: `${B}/video/echo-room-poster.jpg`,
    width: 960,
    height: 540,
    alt: "Dr. Tamoghna Das performing an echocardiogram at Medcare",
  },
} as const satisfies Record<string, SiteImage>;

export type ImageKey = keyof typeof images;

/**
 * Responsive srcset for JPEGs. Variants (`<name>-<w>w.jpg`) are emitted by
 * scripts/process-images.mjs from the widths in the image manifest.
 */
export function imgSrcSet(im: SiteImage, format?: string): string | undefined {
  if (!im.widths || im.widths.length < 2) return undefined;
  const ext = format ?? im.src.slice(im.src.lastIndexOf("."));
  const base = im.src.slice(0, im.src.lastIndexOf("."));
  const parts = im.widths
    .slice(0, -1)
    .map((w) => `${base}-${w}w${ext} ${w}w`);
  parts.push(`${im.src} ${im.widths[im.widths.length - 1]}w`);
  return parts.join(", ");
}

export function imgFormatSrcSet(im: SiteImage, format: string): string | undefined {
  if (!im.widths || im.widths.length < 2) return undefined;
  const ext = format.startsWith(".") ? format : `.${format}`;
  const base = im.src.slice(0, im.src.lastIndexOf("."));
  const parts = im.widths
    .slice(0, -1)
    .map((w) => `${base}-${w}w${ext} ${w}w`);
  parts.push(`${base}${ext} ${im.widths[im.widths.length - 1]}w`);
  return parts.join(", ");
}
