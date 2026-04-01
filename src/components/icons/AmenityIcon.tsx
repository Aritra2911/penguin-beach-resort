import { cn } from "@/lib/cn";
import type { Amenity } from "@/lib/data";

export function AmenityIcon({
  name,
  className
}: {
  name: Amenity["icon"];
  className?: string;
}) {
  const common = "stroke-current";
  const props = {
    className: cn("h-6 w-6", className),
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.8
  } as const;

  switch (name) {
    case "pool":
      return (
        <svg {...props}>
          <path
            className={common}
            d="M3 18c1.5-1.2 3-1.2 4.5 0s3 1.2 4.5 0 3-1.2 4.5 0 3 1.2 4.5 0"
          />
          <path className={common} d="M6 12V5a2 2 0 0 1 4 0v7" />
          <path className={common} d="M10 8H6" />
        </svg>
      );
    case "kids":
      return (
        <svg {...props}>
          <path className={common} d="M8 21v-6a4 4 0 0 1 8 0v6" />
          <path className={common} d="M9 10a3 3 0 1 0 6 0 3 3 0 0 0-6 0Z" />
          <path className={common} d="M5 21h14" />
        </svg>
      );
    case "jacuzzi":
      return (
        <svg {...props}>
          <path className={common} d="M4 16h16v5H4z" />
          <path className={common} d="M7 16v-3a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3v3" />
          <path className={common} d="M8 6c0 1.5-1 1.5-1 3" />
          <path className={common} d="M12 6c0 1.5-1 1.5-1 3" />
          <path className={common} d="M16 6c0 1.5-1 1.5-1 3" />
        </svg>
      );
    case "wifi":
      return (
        <svg {...props}>
          <path className={common} d="M5 10a10 10 0 0 1 14 0" />
          <path className={common} d="M8 13a6 6 0 0 1 8 0" />
          <path className={common} d="M11 16a2 2 0 0 1 2 0" />
          <path className={common} d="M12 19h.01" />
        </svg>
      );
    case "tv":
      return (
        <svg {...props}>
          <path className={common} d="M5 7h14v10H5z" />
          <path className={common} d="M8 21h8" />
          <path className={common} d="M12 17v4" />
        </svg>
      );
    case "pickup":
      return (
        <svg {...props}>
          <path className={common} d="M4 16V9a2 2 0 0 1 2-2h9l3 4v5" />
          <path className={common} d="M7 16a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z" />
          <path className={common} d="M17 16a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z" />
          <path className={common} d="M4 12h15" />
        </svg>
      );
    case "bonfire":
      return (
        <svg {...props}>
          <path className={common} d="M12 21c3 0 5-2 5-5 0-2.2-1.4-3.8-3-5-1.2 1.6-2 2.3-2 3.7 0-1.4-.8-2.1-2-3.7-1.6 1.2-3 2.8-3 5 0 3 2 5 5 5Z" />
          <path className={common} d="M6 22l12-2" />
          <path className={common} d="M18 22 6 20" />
        </svg>
      );
    case "hookah":
      return (
        <svg {...props}>
          <path className={common} d="M8 3h8" />
          <path className={common} d="M12 3v7a4 4 0 0 1-4 4H6" />
          <path className={common} d="M6 14v7" />
          <path className={common} d="M6 21h10a3 3 0 0 0 3-3v-4" />
          <path className={common} d="M19 7h1" />
        </svg>
      );
    default:
      return null;
  }
}

