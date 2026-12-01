import Link from "next/link";
import type { Vehicle } from "@/data/vehicles";
import { responsive, CARD_WIDTHS } from "@/lib/img";

export default function VehicleCard({
  vehicle,
  compact = false,
  wide = false,
}: {
  vehicle: Vehicle;
  /** Home page row: day price only, smaller type, always stacked. */
  compact?: boolean;
  /** A lone vehicle: photo beside the details from sm up, instead of a small stacked card. */
  wide?: boolean;
}) {
  const v = vehicle;
  const specs = [
    v.note ?? v.transmission,
    v.engine === "Electric" ? null : v.engine,
    `${v.seats} People`,
  ].filter(Boolean);

  // Grid cards sit photo-left on phones (a full-width photo per vehicle made
  // the list very long) and stack from the sm breakpoint up.
  const row = !compact;

  return (
    <Link
      href={`/book/?vehicle=${v.slug}`}
      aria-label={`Book the ${v.name}, $${v.perDay} per day`}
      className={`card group flex h-full cursor-pointer overflow-hidden transition hover:-translate-y-0.5 hover:border-gold/60 hover:shadow-lift active:translate-y-0 ${
        wide ? "flex-col sm:flex-row" : row ? "flex-row sm:flex-col" : "flex-col"
      }`}
    >
      <div
        className={`skeleton overflow-hidden ${
          wide
            ? "relative aspect-[4/3] sm:aspect-auto sm:min-h-[20rem] sm:w-1/2 sm:shrink-0"
            : row
              ? "w-[40%] shrink-0 sm:w-auto sm:aspect-[4/3]"
              : "aspect-[4/3]"
        }`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          {...responsive(
            v.image,
            CARD_WIDTHS,
            compact
              ? "(min-width: 1024px) 230px, 220px"
              : "(min-width: 1024px) 380px, (min-width: 640px) 50vw, 40vw"
          )}
          alt={v.name}
          loading="lazy"
          decoding="async"
          className={`h-full w-full object-cover transition duration-500 group-hover:scale-105 ${wide ? "absolute inset-0" : ""}`}
          style={v.imagePosition ? { objectPosition: v.imagePosition } : undefined}
        />
      </div>

      <div className={`flex min-w-0 flex-1 flex-col ${compact ? "p-3.5" : wide ? "p-5 sm:justify-center sm:p-8" : "p-4 sm:p-5"}`}>
        <h3 className={`font-semibold text-ink transition-colors group-hover:text-gold-deep ${compact ? "text-sm" : wide ? "text-xl sm:text-2xl" : "text-base"}`}>
          {v.name}
        </h3>
        <p className="mt-1 text-xs text-ink-muted">{specs.join(" • ")}</p>

        <p
          className={`flex flex-wrap items-baseline gap-x-4 gap-y-0.5 ${
            wide ? "mt-3" : "mt-auto pt-2.5 sm:pt-3"
          } ${compact ? "text-sm" : "text-[0.9375rem]"}`}
        >
          <span>
            <span className="font-semibold text-gold-deep">${v.perDay}</span>
            <span className="text-ink-muted">/day</span>
          </span>
          {!compact && (
            <span>
              <span className="font-semibold text-ink">${v.perWeek}</span>
              <span className="text-ink-muted">/week</span>
            </span>
          )}
        </p>
      </div>
    </Link>
  );
}
