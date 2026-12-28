"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Google's embedded map, reloaded whenever its frame changes size or the
 * screen's pixel density changes (window resized, phone rotated, browser
 * zoom, device switched in DevTools). Google draws the map once, at the size
 * it measured on load, and does not always redraw it, which left a small map
 * stuck in the top-left corner of the frame.
 */
export default function MapEmbed({
  src,
  title,
  className = "",
}: {
  src: string;
  title: string;
  className?: string;
}) {
  const ref = useRef<HTMLIFrameElement>(null);
  const [key, setKey] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let last = { w: el.clientWidth, h: el.clientHeight, dpr: window.devicePixelRatio };
    let timer: ReturnType<typeof setTimeout> | undefined;

    const check = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        const now = { w: el.clientWidth, h: el.clientHeight, dpr: window.devicePixelRatio };
        // Ignore sub-pixel jitter and frames that are hidden (0 × 0).
        const changed =
          now.w > 0 &&
          now.h > 0 &&
          (Math.abs(now.w - last.w) > 2 || Math.abs(now.h - last.h) > 2 || now.dpr !== last.dpr);
        last = now;
        if (changed) setKey((k) => k + 1);
      }, 400);
    };

    const observer = new ResizeObserver(check);
    observer.observe(el);
    window.addEventListener("resize", check);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
      window.removeEventListener("resize", check);
    };
  }, [key]);

  return (
    <iframe
      key={key}
      ref={ref}
      src={src}
      title={title}
      className={className}
      loading="lazy"
      allowFullScreen
      referrerPolicy="strict-origin-when-cross-origin"
    />
  );
}
