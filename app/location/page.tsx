import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CtaBanner from "@/components/sections/CtaBanner";
import LocationDirectory, { type LocationItem } from "@/components/LocationDirectory";

export const metadata: Metadata = {
  title: "Find EASTWAY locations worldwide",
  description:
    "EASTWAY gateway offices, air cargo stations and bonded warehouses across 120+ countries.",
};

const locations: LocationItem[] = [
  {
    id: "sea",
    title: "Gateway offices",
    image: "/images/port-aerial.jpg",
    alt: "Aerial view of a container terminal",
    body: "Port-side teams in 48 gateways handling documentation, customs and terminal coordination.",
    points: [
      "Rotterdam · Antwerp · Hamburg",
      "Shanghai · Ningbo · Shenzhen",
      "Singapore · Port Klang · Jebel Ali",
      "Istanbul · Mersin · Izmir",
    ],
  },
  {
    id: "air",
    title: "Air cargo stations",
    image: "/images/air-cargo.jpg",
    alt: "Cargo aircraft being loaded",
    body: "19 airfreight stations with bonded transit sheds and 24/7 build-up capability.",
    points: [
      "IST · FRA · AMS · LHR",
      "PVG · HKG · SIN · DXB",
      "JFK · ORD · LAX · ATL",
      "Screening and X-ray on site",
    ],
  },
  {
    id: "warehouse",
    title: "Warehouse network",
    image: "/images/warehouse.jpg",
    alt: "Warehouse racking filled with palletised freight",
    body: "Bonded and free-zone warehousing with pick, pack and cross-dock services.",
    points: [
      "Cross-dock and transload",
      "Bonded storage and customs holds",
      "Pick, pack and kitting",
      "Inventory visibility via portal",
    ],
  },
];

export default function LocationPage() {
  return (
    <>
      <Header active="Location" />
      <main id="main">
        <LocationDirectory locations={locations} />
        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}
