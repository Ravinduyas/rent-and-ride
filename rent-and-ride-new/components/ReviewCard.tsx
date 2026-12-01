import { FaStar } from "react-icons/fa";
import { SiGoogle, SiTripadvisor } from "react-icons/si";
import type { Review } from "@/data/content";
import { asset } from "@/lib/asset";

export default function ReviewCard({
  review,
  layout = "card",
}: {
  review: Review;
  /** "row" is the avatar-left list style used on the Reviews page. */
  layout?: "card" | "row";
}) {
  const r = review;
  const SourceIcon = r.source === "Google" ? SiGoogle : SiTripadvisor;

  if (layout === "row") {
    return (
      <article className="flex gap-4 border-b border-line py-5 last:border-0">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold-soft font-semibold text-gold-deep">
          {r.name[0]}
        </span>
        <div className="min-w-0 flex-1">
          <p className="flex flex-wrap items-center gap-x-2 text-sm">
            <span className="font-semibold text-ink">{r.name}</span>
            {(r.origin || r.when) && (
              <span className="text-xs text-ink-muted">{[r.origin, r.when].filter(Boolean).join(" · ")}</span>
            )}
          </p>
          {r.source === "Tripadvisor" ? <TripadvisorBubbles className="mt-1.5" /> : <Stars className="mt-1" />}
          <p className="mt-2 whitespace-pre-line text-[0.8125rem] leading-6 text-ink-soft">{r.text}</p>
          {r.photo && (
            <div className="skeleton mt-3.5 aspect-[4/3] w-full max-w-[17rem] overflow-hidden rounded-xl border border-line/70">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={asset(r.photo)}
                alt={r.photoAlt ?? `Photo from ${r.name}'s review`}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
                style={r.photoPosition ? { objectPosition: r.photoPosition } : undefined}
              />
            </div>
          )}
        </div>
      </article>
    );
  }

  return (
    <article className="card group flex h-full flex-col overflow-hidden">
      {r.photo && (
        <div className="skeleton aspect-[4/3] w-full overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset(r.photo)}
            alt={r.photoAlt ?? `Photo from ${r.name}'s review`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            style={r.photoPosition ? { objectPosition: r.photoPosition } : undefined}
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2">
          <p className="flex items-center gap-2 text-sm font-medium text-ink">
            <SourceIcon className={r.source === "Google" ? "text-[#4285F4]" : "text-[#00AF87]"} />
            {r.source}
          </p>
          {r.source === "Tripadvisor" ? <TripadvisorBubbles /> : <Stars />}
        </div>
        <p className="mt-3 line-clamp-4 flex-1 text-[0.8125rem] leading-6 text-ink-soft">{r.text}</p>
        <p className="mt-4 text-[0.8125rem] font-medium text-ink">
          – {r.name}{r.origin && `, ${r.origin}`}
        </p>
      </div>
    </article>
  );
}

export function Stars({ className = "" }: { className?: string }) {
  return (
    <span className={`flex gap-0.5 text-[#F5B301] ${className}`} role="img" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <FaStar key={i} size={13} />
      ))}
    </span>
  );
}

export function TripadvisorBubbles({
  className = "",
  size = "md",
  tone = "default",
}: {
  className?: string;
  size?: "sm" | "md";
  tone?: "default" | "light";
}) {
  const dot = size === "sm" ? "h-2.5 w-2.5" : "h-3 w-3";
  const color = tone === "light" ? "text-[#34E0A1]" : "text-[#00AF87]";
  return (
    <span
      className={`inline-flex items-center gap-[3px] ${color} ${className}`}
      role="img"
      aria-label="5 out of 5 bubbles"
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className={`${dot} rounded-full bg-current`} />
      ))}
    </span>
  );
}
