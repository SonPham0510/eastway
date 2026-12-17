import type { Metadata } from "next";
import { COMPANY } from "@/app/company";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import OfficeMap from "@/components/OfficeMap";
import CtaBanner from "@/components/sections/CtaBanner";
import LocationDirectory, { type LocationItem } from "@/components/LocationDirectory";

export const metadata: Metadata = {
  title: "Find EASTWAY locations worldwide",
  description:
    "CÔNG TY TNHH LOGISTICS EASTWAY — Trụ sở chính, Văn phòng đại diện tại TP. Hồ Chí Minh và mạng lưới kho bãi, cảng biển, hàng không toàn cầu.",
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
        <section id="office" lang="vi" className="scroll-mt-24 border-t border-line bg-white">
          <div className="container-page py-16 md:py-20">
            <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-start lg:gap-12">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-brand">
                  Văn phòng tại TP. Hồ Chí Minh
                </p>
                <h2 className="mt-4 text-[26px] font-black leading-[1.15] tracking-[-0.02em] text-ink md:text-[32px]">
                  {COMPANY.legalName}
                </h2>
                <p className="mt-3 text-[14px] text-muted">
                  MST: <span className="font-semibold text-ink">{COMPANY.taxCode}</span>
                </p>
                <dl className="mt-6 space-y-4 text-[14px] leading-[1.65] text-muted">
                  <div>
                    <dt className="font-semibold text-ink">Trụ sở chính</dt>
                    <dd className="mt-1">{COMPANY.registeredAddress}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-ink">Văn phòng đại diện</dt>
                    <dd className="mt-1">{COMPANY.representativeOffice}</dd>
                  </div>
                </dl>
              </div>

              <OfficeMap />
            </div>
          </div>
        </section>
        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}
