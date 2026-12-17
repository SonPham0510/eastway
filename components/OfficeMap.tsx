import { COMPANY } from "@/app/company";
import { ArrowRightIcon, PinIcon } from "./icons";

export default function OfficeMap({
  id,
  className = "",
}: {
  id?: string;
  className?: string;
}) {
  return (
    <div
      id={id}
      lang="vi"
      className={`overflow-hidden rounded-[6px] border border-line bg-white ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line bg-surface px-5 py-4 md:px-6">
        <div className="min-w-0">
          <p className="flex items-center gap-2 text-[14px] font-bold text-ink">
            <PinIcon className="h-4 w-4 shrink-0 text-brand" />
            <span>Văn phòng đại diện — {COMPANY.brand}</span>
          </p>
          <p className="mt-1 text-[13px] leading-[1.6] text-muted">
            {COMPANY.representativeOffice}
          </p>
        </div>

        <a
          href={COMPANY.map.directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-10 shrink-0 items-center gap-2 rounded-[3px] bg-brand px-4 text-[14px] font-semibold text-white transition-colors hover:bg-brand-dark"
        >
          Chỉ đường
          <ArrowRightIcon className="h-3.5 w-3.5" />
        </a>
      </div>

      <div className="relative h-[280px] w-full bg-surface sm:h-[340px] md:h-[380px]">
        <iframe
          src={COMPANY.map.embedUrl}
          title={COMPANY.map.iframeTitle}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="block h-full w-full border-0"
        />
      </div>
    </div>
  );
}
