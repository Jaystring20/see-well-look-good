import anchor from "@/assets/hmo-logos/anchor.png";
import avon from "@/assets/hmo-logos/avon.png";
import axaMansard from "@/assets/hmo-logos/axa-mansard.png";
import clearline from "@/assets/hmo-logos/clearline.png";
import hallmark from "@/assets/hmo-logos/hallmark.png";
import healthassur from "@/assets/hmo-logos/healthassur.png";
import hygeia from "@/assets/hmo-logos/hygeia.png";
import leadway from "@/assets/hmo-logos/leadway-health.png";
import metroHealth from "@/assets/hmo-logos/metro-health.png";
import nemHealth from "@/assets/hmo-logos/nem-health.jpg";
import nnpc from "@/assets/hmo-logos/nnpc.png";
import novo from "@/assets/hmo-logos/novo.webp";
import redcare from "@/assets/hmo-logos/redcare.png";
import reliance from "@/assets/hmo-logos/reliance.svg";
import springtide from "@/assets/hmo-logos/springtide.jpeg";
import venus from "@/assets/hmo-logos/venus.png";

export interface HmoPartner {
  name: string;
  logo?: string;
  website?: string;
}

export const hmoPartners: HmoPartner[] = [
  { name: "Hygeia HMO", logo: hygeia, website: "https://hygeiahmo.com" },
  { name: "Avon Healthcare", logo: avon, website: "https://avonhealthcare.com" },
  { name: "AXA Mansard", logo: axaMansard, website: "https://axamansard.com" },
  { name: "Leadway Health", logo: leadway, website: "https://leadwayhealth.com" },
  { name: "Reliance HMO", logo: reliance, website: "https://reliancehmo.com" },
  { name: "Clearline HMO", logo: clearline, website: "https://clearlinehmo.com" },
  { name: "Redcare HMO", logo: redcare, website: "https://redcarehmo.com" },
  { name: "Hallmark HMO", logo: hallmark, website: "https://hallmarkhmo.com" },
  { name: "Novo Health Africa", logo: novo, website: "https://novohealthafrica.org" },
  { name: "Anchor HMO", logo: anchor, website: "https://anchorhmo.com" },
  { name: "Metro Health HMO", logo: metroHealth, website: "https://metrohealthhmo.com" },
  { name: "NEM Health", logo: nemHealth, website: "https://nem-insurance.com" },
  { name: "NNPC", logo: nnpc, website: "https://nnpcgroup.com" },
  { name: "Springtide HMO", logo: springtide, website: "https://springtidehmo.com" },
  { name: "Venus Medicare", logo: venus, website: "https://venusmedicare.com" },
  { name: "Health-Assur", logo: healthassur, website: "https://healthassur.com" },
  // Text-only partners (logos pending sourcing from each provider)
  { name: "Mediplan" },
  { name: "Capitol Hill" },
  { name: "Swift Health" },
  { name: "Century Medic Aid" },
  { name: "Nonsuch HMO" },
  { name: "First Guarantee HMO" },
  { name: "UNIC Insurance" },
  { name: "ProHealth HMO" },
  { name: "Wellness Healthcare" },
  { name: "Serene Healthcare" },
  { name: "Twins Medium Clinic" },
  { name: "United Healthcare" },
  { name: "Sterling Health" },
  { name: "Regenix" },
  { name: "Rothauge" },
  { name: "Life Action Plus" },
  { name: "Oceanic Health" },
  { name: "DOT HMO" },
  { name: "HCI Healthcare" },
  { name: "Hyssop Health" },
  { name: "Gorah Medicare" },
  { name: "Greenfield Health" },
  { name: "Fountain Healthcare" },
  { name: "Roding Healthcare" },
];
