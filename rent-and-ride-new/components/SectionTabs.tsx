"use client";

import { useEffect, useState } from "react";
import { MdElectricScooter, MdTwoWheeler, MdOutlineElectricRickshaw } from "react-icons/md";
import { RiFileList3Line } from "react-icons/ri";
import type { SectionIcon, SectionLink } from "@/lib/sections";

const ICONS: Record<SectionIcon, React.ComponentType<{ size?: number }>> = {
  scooter: MdElectricScooter,
  bike: MdTwoWheeler,
  tuktuk: MdOutlineElectricRickshaw,
  permit: RiFileList3Line,
};

/**
 * Jump links pinned under the header, highlighting the section currently on
 * screen. Each target section needs SECTION_OFFSET (lib/sections.ts) so its
 * heading doesn't land underneath these tabs.
 */
export default function SectionTabs({ sections }: { sections: SectionLink[] }) {
  const [active, setActive] = useState(sections[0]?.id);

  useEffect(() => {
    const els = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => !!el);

    // A section counts as current while it crosses a band ~35–40% down the
    // screen.
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: "-35% 0px -60% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [sections]);

  return (
    <nav
      aria-label="On this page"
      className="sticky top-[7rem] z-30 lg:top-[4.5rem] border-b border-line bg-white/95 backdrop-blur"
    >
      {/* Phones: equal-width tabs, icon stacked over a short label, so all
          four fit even at 320px. Wider screens: natural-width pills. */}
      <ul
        className="container-x grid gap-1.5 py-2.5 sm:flex sm:gap-2"
        style={{ gridTemplateColumns: `repeat(${sections.length}, minmax(0, 1fr))` }}
      >
        {sections.map(({ id, label, short, icon }) => {
          const Icon = ICONS[icon];
          const on = id === active;
          return (
            <li key={id} className="min-w-0 sm:shrink-0">
              <a
                href={`#${id}`}
                aria-current={on ? "true" : undefined}
                onClick={() => setActive(id)}
                className={`flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-xl border px-1 py-1.5 text-[0.6875rem] font-medium leading-tight transition sm:min-h-11 sm:flex-row sm:gap-2 sm:rounded-full sm:px-4 sm:py-0 sm:text-sm ${
                  on
                    ? "border-ink bg-ink text-white"
                    : "border-line bg-white text-ink-soft hover:border-gold hover:text-gold-deep"
                }`}
              >
                <Icon size={17} />
                {short ? (
                  <>
                    <span className="sm:hidden">{short}</span>
                    <span className="hidden sm:inline">{label}</span>
                  </>
                ) : (
                  label
                )}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
