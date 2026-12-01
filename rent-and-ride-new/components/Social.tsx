"use client";

import { useId } from "react";
import { SITE } from "@/lib/site";

const TIKTOK_NOTE =
  "M29.4 10h-4.7v18.4a4.2 4.2 0 1 1-4.2-4.2v-4.7a8.9 8.9 0 1 0 8.9 8.9v-9.3a11.3 11.3 0 0 0 6.8 2.2v-4.7a6.8 6.8 0 0 1-6.8-6.6z";

/** Full-colour brand social icons. */
export default function Social({
  size = "md",
  className = "",
}: {
  size?: "sm" | "md";
  className?: string;
}) {
  const uid = useId();
  const igWarm = `${uid}-ig-warm`;
  const igCool = `${uid}-ig-cool`;
  const fbClip = `${uid}-fb-clip`;

  // "sm" only shrinks on desktop; on touch screens every button stays 44px.
  const box = size === "sm" ? "h-11 w-11 lg:h-9 lg:w-9" : "h-11 w-11";
  const icon = size === "sm" ? "h-8 w-8 lg:h-7 lg:w-7" : "h-9 w-9";

  const items = [
    {
      label: "Instagram",
      href: SITE.social.instagram,
      svg: (
        <svg viewBox="0 0 48 48" className={icon} aria-hidden>
          <defs>
            <radialGradient id={igWarm} cx="30%" cy="107%" r="150%">
              <stop offset="0%" stopColor="#fd5" />
              <stop offset="10%" stopColor="#fd5" />
              <stop offset="35%" stopColor="#ff543f" />
              <stop offset="60%" stopColor="#fc5245" />
              <stop offset="75%" stopColor="#e64771" />
              <stop offset="88%" stopColor="#d53e91" />
              <stop offset="100%" stopColor="#c837ab" />
            </radialGradient>
            <radialGradient id={igCool} cx="15%" cy="15%" r="85%">
              <stop offset="0%" stopColor="#4168c9" />
              <stop offset="65%" stopColor="#4168c9" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect x="2" y="2" width="44" height="44" rx="11" fill={`url(#${igWarm})`} />
          <rect x="2" y="2" width="44" height="44" rx="11" fill={`url(#${igCool})`} />
          <rect x="11.5" y="11.5" width="25" height="25" rx="7" fill="none" stroke="#fff" strokeWidth="2.8" />
          <circle cx="24" cy="24" r="6" fill="none" stroke="#fff" strokeWidth="2.8" />
          <circle cx="31.5" cy="16.5" r="1.7" fill="#fff" />
        </svg>
      ),
    },
    {
      label: "Facebook",
      href: SITE.social.facebook,
      svg: (
        <svg viewBox="0 0 48 48" className={icon} aria-hidden>
          <defs>
            <clipPath id={fbClip}>
              <circle cx="24" cy="24" r="22" />
            </clipPath>
          </defs>
          <circle cx="24" cy="24" r="22" fill="#0866FF" />
          <g clipPath={`url(#${fbClip})`}>
            <path
              d="M27.3 46V30.3h5.2l.8-6.1h-6v-3.9c0-1.8.5-3 3.1-3h3.2v-5.5c-.6-.1-2.5-.2-4.7-.2-4.6 0-7.8 2.8-7.8 8v4.6h-5.2v6.1h5.2V46h6.2z"
              fill="#fff"
            />
          </g>
        </svg>
      ),
    },
    {
      label: "YouTube",
      href: SITE.social.youtube,
      svg: (
        <svg viewBox="0 0 48 48" className={icon} aria-hidden>
          <path
            d="M45.1 14.3a5.5 5.5 0 0 0-3.9-3.9C37.8 9.5 24 9.5 24 9.5s-13.8 0-17.2.9a5.5 5.5 0 0 0-3.9 3.9C2 17.7 2 24 2 24s0 6.3.9 9.7a5.5 5.5 0 0 0 3.9 3.9c3.4.9 17.2.9 17.2.9s13.8 0 17.2-.9a5.5 5.5 0 0 0 3.9-3.9C46 30.3 46 24 46 24s0-6.3-.9-9.7z"
            fill="#FF0000"
          />
          <path d="M19.5 30.2 30.9 24 19.5 17.8v12.4z" fill="#fff" />
        </svg>
      ),
    },
    {
      label: "TikTok",
      href: SITE.social.tiktok,
      svg: (
        <svg viewBox="0 0 48 48" className={icon} aria-hidden>
          <rect
            x="2.5"
            y="2.5"
            width="43"
            height="43"
            rx="11"
            fill="#010101"
            stroke="rgba(255,255,255,0.14)"
            strokeWidth="1"
          />
          <path d={TIKTOK_NOTE} fill="#25F4EE" transform="translate(-1.3 -1.3)" />
          <path d={TIKTOK_NOTE} fill="#FE2C55" transform="translate(1.3 1.3)" />
          <path d={TIKTOK_NOTE} fill="#FFFFFF" />
        </svg>
      ),
    },
  ];

  return (
    <ul className={`flex items-center gap-2 ${className}`}>
      {items.map(({ label, href, svg }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className={`flex ${box} items-center justify-center transition hover:scale-110`}
          >
            {svg}
          </a>
        </li>
      ))}
    </ul>
  );
}
