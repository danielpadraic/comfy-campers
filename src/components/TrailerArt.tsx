import type { TrailerArtTone } from "@/lib/trailers";

const skies: Record<TrailerArtTone, string> = {
  meadow:
    "bg-[linear-gradient(165deg,#143528_0%,#1B4332_40%,#7D9A62_74%,#E4C98A_100%)]",
  pine: "bg-[linear-gradient(165deg,#0E241C_0%,#1B4332_48%,#3E6B52_100%)]",
  lake: "bg-[linear-gradient(165deg,#16343A_0%,#1B4332_42%,#8FB39A_78%,#E7D7B8_100%)]",
  desert:
    "bg-[linear-gradient(165deg,#3A4030_0%,#6A6248_42%,#C4A36A_78%,#E7D3B0_100%)]",
  dusk: "bg-[linear-gradient(165deg,#1A2430_0%,#1B4332_46%,#C46A3A_100%)]",
};

export function TrailerArt({
  art,
  className = "",
}: {
  art: TrailerArtTone;
  className?: string;
}) {
  return (
    <div className={`relative overflow-hidden ${skies[art]} ${className}`}>
      <svg
        viewBox="0 0 800 500"
        preserveAspectRatio="xMidYMax slice"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <circle cx="660" cy="84" r="36" fill="#E07A3D" fillOpacity="0.95" />
        <circle cx="660" cy="84" r="62" fill="#E07A3D" fillOpacity="0.22" />
        <path d="M48 270 78 340H18Z" fill="#0F2A20" fillOpacity="0.45" />
        <path d="M86 240 128 348H44Z" fill="#0F2A20" fillOpacity="0.6" />
        <path d="M700 230 742 348H658Z" fill="#0F2A20" fillOpacity="0.4" />
        <path
          d="M0 330c90-48 170-16 250-46s150-6 230 24 170 16 320-28v220H0Z"
          fill="#0F2A20"
          fillOpacity="0.28"
        />
        <path
          d="M0 400c130-46 210 12 330-18s190-8 270 18 130 10 200-22v122H0Z"
          fill="#0F2A20"
          fillOpacity="0.5"
        />
      </svg>
      <div className="card-art absolute inset-x-[7%] bottom-[12%]">
        <svg viewBox="0 0 420 170" className="h-auto w-full" aria-hidden="true">
          <ellipse cx="230" cy="154" rx="118" ry="9" fill="#0F2A20" fillOpacity="0.28" />
          <path d="M22 108h56" stroke="#F8F5F0" strokeWidth="5" strokeLinecap="round" />
          <circle cx="16" cy="108" r="7" fill="#E07A3D" />
          <circle cx="16" cy="108" r="2.4" fill="#F8F5F0" />
          <rect x="76" y="46" width="300" height="84" rx="16" fill="#F8F5F0" />
          <rect x="148" y="32" width="44" height="16" rx="3" fill="#F8F5F0" />
          <rect x="96" y="64" width="54" height="30" rx="4" fill="#1B4332" fillOpacity="0.78" />
          <rect x="160" y="64" width="82" height="30" rx="4" fill="#1B4332" fillOpacity="0.78" />
          <path d="M102 70h14" stroke="#F8F5F0" strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round" />
          <rect x="258" y="62" width="48" height="54" rx="4" fill="#EFE8DC" stroke="#1B4332" strokeWidth="2" />
          <circle cx="296" cy="92" r="2.2" fill="#1B4332" />
          <rect x="96" y="104" width="248" height="8" rx="2" fill="#E07A3D" />
          <path d="M96 46h160" stroke="#E07A3D" strokeWidth="4" strokeLinecap="round" />
          <circle cx="150" cy="136" r="18" fill="#1C1917" />
          <circle cx="150" cy="136" r="7" fill="#EFE8DC" />
          <circle cx="310" cy="136" r="18" fill="#1C1917" />
          <circle cx="310" cy="136" r="7" fill="#EFE8DC" />
        </svg>
      </div>
    </div>
  );
}
