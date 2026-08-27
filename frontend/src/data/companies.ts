export type Company = {
  name: string;
  url: string;
  logo: string;
  /** Shown on hover / focus. */
  blurb: string;
  /** Put the logo on a grey rounded chip (for light/white logos). */
  chip?: boolean;
};

export const companies: Company[] = [
  {
    name: "Bearing AI",
    url: "https://www.bearing.ai/",
    logo: "/companies/bearing.svg",
    blurb:
      "Led algorithms team building maritime optimization systems: mixed integer programming, routing, CO2 compliance platform, and large-scale AIS data analysis.",
  },
  {
    name: "AI Fund",
    url: "https://aifund.ai/",
    logo: "/companies/aifund.svg",
    blurb:
      "Built React/SEO customer service platform from scratch; implemented ML speech recognition pipelines using Airflow, S3, and AWS Transcribe.",
  },
  {
    name: "Rappi",
    url: "https://www.rappi.com.co/",
    logo: "/companies/rappi.svg",
    blurb:
      "Backend engineer across payments, gamification, and customer service teams; built automated testing pipelines and payment API integrations.",
  },
  {
    name: "Pragma",
    url: "https://www.pragma.co/",
    logo: "/companies/pragma.webp",
    chip: true,
    blurb:
      "Led NLP platform and e-commerce architecture; pioneered conversational services; prototyped IoT banking/retail solutions using Bluetooth Beacons and WiFi.",
  },
];
