import Image from "next/image";

export default function Logo({
  className = "",
  tone = "dark",
}: {
  className?: string;
  tone?: "dark" | "light";
}) {
  if (tone === "light") {
    return (
      <span className={`inline-flex items-center gap-2.5 ${className}`}>
        <Image
          src="/images/eastway-mark-light.png"
          alt=""
          aria-hidden="true"
          width={320}
          height={284}
          className="h-7 w-auto shrink-0"
        />
        <span className="text-[22px] font-black uppercase leading-none tracking-[0.04em] text-white">
          Eastway
        </span>
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center ${className}`}>
      <Image
        src="/images/eastway-logo.png"
        alt="EASTWAY Logistics — Beyond Borders, Beyond Expectations"
        width={904}
        height={269}
        priority
        className="h-9 w-auto shrink-0 sm:h-10"
      />
    </span>
  );
}

export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/images/eastway-mark.png"
      alt="EASTWAY"
      width={320}
      height={284}
      className={className}
    />
  );
}
