"use client";

import { useEffect, useRef } from "react";
import { asset } from "@/lib/asset";

/**
 * Drone clips of the coast, in a grid: a wide clip across the top, the tall
 * (portrait) clip down one side, and two more wide clips beside it.
 *
 *   Phones:  [   wide 1    ]      Desktop: [   wide 1   ][tall][wide 2]
 *            [             ]               [            ][    ][wide 3]
 *            [tall][wide 2 ]
 *            [    ][wide 3 ]
 *
 * The grid's auto-placement fills it in this order on both layouts; each
 * cell crops its clip (object-cover) close to the clip's own shape.
 *
 * The clips are muted and loop like moving photos. None of them downloads
 * until it nears the screen, and each pauses again once scrolled away, so
 * they cost nothing while the visitor is elsewhere on the page. Visitors who
 * prefer reduced motion get the play controls instead of autoplay.
 */
const CLIPS = [
  { src: "/drone-videos/VID-20261205-WA0012.mp4", cell: "col-span-2 row-span-2" },
  { src: "/drone-videos/VID-20261205-WA0015.mp4", cell: "row-span-2" },
  { src: "/drone-videos/VID-20261205-WA0013.mp4", cell: "" },
  { src: "/drone-videos/VID-20261205-WA0016.mp4", cell: "" },
];

export default function DroneVideos() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const videos = Array.from(root.current?.querySelectorAll("video") ?? []);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      videos.forEach((v) => {
        v.controls = true;
        v.preload = "metadata";
      });
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const v = e.target as HTMLVideoElement;
          if (e.isIntersecting) v.play().catch(() => {});
          else v.pause();
        }
      },
      { rootMargin: "200px 0px" },
    );
    videos.forEach((v) => io.observe(v));
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={root}
      className="grid auto-rows-[6.5rem] grid-cols-2 gap-3 min-[480px]:auto-rows-[9rem] sm:auto-rows-[11rem] md:gap-4 lg:auto-rows-[8.5rem] lg:grid-cols-4 xl:auto-rows-[10rem]"
    >
      {CLIPS.map(({ src, cell }, i) => (
        <div
          key={src}
          data-reveal
          style={{ "--reveal-delay": `${i * 80}ms` } as React.CSSProperties}
          className={`skeleton relative overflow-hidden rounded-2xl bg-ink ${cell}`}
        >
          <video
            src={asset(src)}
            muted
            loop
            playsInline
            preload="none"
            aria-label="Drone footage of the south coast around Weligama"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
      ))}
    </div>
  );
}
