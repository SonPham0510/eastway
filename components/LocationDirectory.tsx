"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import SearchBar from "./SearchBar";
import { PinIcon } from "./icons";

export interface LocationItem {
  id: string;
  title: string;
  image: string;
  alt: string;
  body: string;
  points: string[];
}

export default function LocationDirectory({
  locations,
}: {
  locations: LocationItem[];
}) {
  const [query, setQuery] = useState("");
  const [pendingHash, setPendingHash] = useState<string | null>(null);

  const locationIds = useMemo(
    () => new Set(locations.map((loc) => loc.id)),
    [locations]
  );

  useEffect(() => {
    const revealHash = (rawHash: string) => {
      const id = rawHash.replace(/^#/, "");
      if (!id || !locationIds.has(id)) return;
      setQuery("");
      setPendingHash(id);
    };

    const onHashChange = () => revealHash(window.location.hash);
    const onDocumentClick = (event: MouseEvent) => {
      if (
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      const anchor = (event.target as HTMLElement | null)?.closest("a[href]");
      if (!anchor || anchor.getAttribute("target") === "_blank") return;
      const href = anchor.getAttribute("href") ?? "";
      const hashIndex = href.indexOf("#");
      if (hashIndex === -1) return;
      revealHash(href.slice(hashIndex));
    };

    window.addEventListener("hashchange", onHashChange);
    document.addEventListener("click", onDocumentClick);
    return () => {
      window.removeEventListener("hashchange", onHashChange);
      document.removeEventListener("click", onDocumentClick);
    };
  }, [locationIds]);

  useEffect(() => {
    if (!pendingHash) return;
    const target = document.getElementById(pendingHash);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
      setPendingHash(null);
    }
  }, [pendingHash, query]);

  const normalized = query.trim().toLowerCase();
  const filtered = useMemo(() => {
    if (!normalized) return locations;
    const terms = normalized.split(/\s+/);
    return locations.filter((loc) => {
      const haystack = [loc.title, loc.body, ...loc.points]
        .join(" ")
        .toLowerCase();
      return terms.every((term) => haystack.includes(term));
    });
  }, [locations, normalized]);

  return (
    <>
      <section className="bg-brand">
        <div className="container-page flex flex-col items-center py-16 text-center md:py-20">
          <h1 className="text-[32px] font-black leading-[1.15] tracking-[-0.02em] text-white md:text-[46px]">
            Find EASTWAY locations
            <br className="hidden sm:block" /> around the world
          </h1>
          <div className="mt-9 w-full max-w-[600px]">
            <SearchBar
              placeholder="Find location near"
              value={query}
              onChange={setQuery}
              onSearch={setQuery}
            />
          </div>
          <p className="mt-5 text-[13px] text-white/70">
            120+ countries · 48 gateway ports · 19 air cargo stations
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className="container-page py-16 md:py-20">
          <h2 className="text-center text-[26px] font-black tracking-[-0.02em] text-ink md:text-[32px]">
            In-store shipping services near you
          </h2>
          <p className="mx-auto mt-4 max-w-[680px] text-center text-[15px] leading-[1.7] text-muted">
            We are here to help with packing, documentation and door-to-door
            freight. Find the EASTWAY team closest to your cargo.
          </p>

          {normalized && (
            <div
              role="status"
              aria-live="polite"
              className="mt-8 flex flex-wrap items-center justify-center gap-3 text-[14px] text-muted"
            >
              <span>
                Showing {filtered.length} of {locations.length} location groups
                for &ldquo;{query.trim()}&rdquo;
              </span>
              <button
                type="button"
                onClick={() => setQuery("")}
                className="font-semibold text-brand underline-offset-4 hover:underline"
              >
                Clear search
              </button>
            </div>
          )}

          {filtered.length > 0 ? (
            <div className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((location, index) => (
                <article
                  key={location.id}
                  id={location.id}
                  className="scroll-mt-24"
                >
                  <div className="relative aspect-[364/220] w-full overflow-hidden rounded-[3px]">
                    <Image
                      src={location.image}
                      alt={location.alt}
                      fill
                      priority={index === 0}
                      sizes="(min-width: 1024px) 360px, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <h3 className="mt-5 flex items-center gap-2 text-[19px] font-bold text-ink">
                    <PinIcon className="h-4 w-4 text-brand" />
                    {location.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.65] text-muted">
                    {location.body}
                  </p>
                  <ul className="mt-4 space-y-1.5 text-[14px] leading-[1.5] text-muted">
                    {location.points.map((point) => (
                      <li key={point} className="flex gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-[9px] h-[3px] w-[3px] shrink-0 rounded-full bg-muted"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-12 rounded-[4px] border border-line bg-surface px-6 py-10 text-center">
              <p className="text-[16px] font-bold text-ink">
                No matching locations found
              </p>
              <p className="mt-2 text-[14px] text-muted">
                Try searching for a port, airport code (e.g. Rotterdam, IST,
                Singapore), or service like bonded warehousing.
              </p>
              <button
                type="button"
                onClick={() => setQuery("")}
                className="mt-5 inline-flex h-10 items-center justify-center rounded-[3px] bg-brand px-5 text-[14px] font-semibold text-white transition-colors hover:bg-brand-dark"
              >
                Show all locations
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
