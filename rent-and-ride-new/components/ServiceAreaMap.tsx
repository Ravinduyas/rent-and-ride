/**
 * A satellite map of the towns we serve, each marked with a big pin and its
 * name, styled after Google's hybrid view (satellite photo + roads + place
 * names). Google's embedded map can only show one small pin, hence this.
 *
 * Built from Esri map tiles laid side by side (the satellite photo, then
 * transparent road and place-name layers on top), with the pins placed by
 * converting each town's latitude/longitude to map pixels (Web Mercator, the
 * projection the tiles use). No map library and no script: it renders on the
 * server and scales with its container, because every tile and pin is
 * positioned in percentages of the map's own size.
 */
import { HiOutlineExternalLink } from "react-icons/hi";

type Place = { name: string; lat: number; lng: number };

const ZOOM = 13;
const TILE = 256;
const WORLD = TILE * 2 ** ZOOM;

const ESRI = "https://server.arcgisonline.com/ArcGIS/rest/services";
// Bottom to top. Esri tile URLs take zoom/row/column.
const LAYERS = [
  `${ESRI}/World_Imagery/MapServer/tile`,
  `${ESRI}/Reference/World_Transportation/MapServer/tile`,
  `${ESRI}/Reference/World_Boundaries_and_Places/MapServer/tile`,
];

// Room around the pins, in map pixels: at the top for the pins and their
// names, and at the bottom for names placed under a pin and for the sea.
// Generous, so the map stays tall enough on a phone.
const PAD = { left: 100, right: 100, top: 190, bottom: 120 };

// Towns closer than this (in map pixels, side to side) would have their
// names collide, so the more southern one shows its name below its pin.
const CROWDED = 200;

function project({ lat, lng }: { lat: number; lng: number }) {
  const sin = Math.sin((lat * Math.PI) / 180);
  return {
    x: ((lng + 180) / 360) * WORLD,
    y: (0.5 - Math.log((1 + sin) / (1 - sin)) / (4 * Math.PI)) * WORLD,
  };
}

export default function ServiceAreaMap({
  places,
  mapsUrl,
  className = "",
}: {
  places: readonly Place[];
  /** Where "Open in Maps" goes. */
  mapsUrl: string;
  className?: string;
}) {
  const points = places.map((p) => ({ ...p, ...project(p) }));
  const minX = Math.min(...points.map((p) => p.x)) - PAD.left;
  const maxX = Math.max(...points.map((p) => p.x)) + PAD.right;
  const minY = Math.min(...points.map((p) => p.y)) - PAD.top;
  const maxY = Math.max(...points.map((p) => p.y)) + PAD.bottom;
  const width = maxX - minX;
  const height = maxY - minY;

  const tiles: { x: number; y: number }[] = [];
  for (let ty = Math.floor(minY / TILE); ty <= Math.floor(maxY / TILE); ty++) {
    for (let tx = Math.floor(minX / TILE); tx <= Math.floor(maxX / TILE); tx++) {
      tiles.push({ x: tx, y: ty });
    }
  }

  const pct = (v: number, of: number) => `${(v / of) * 100}%`;

  return (
    <figure
      className={`relative w-full overflow-hidden bg-[#1d3b4a] ${className}`}
      style={{ aspectRatio: `${width} / ${height}` }}
      aria-label={`Satellite map of our service areas: ${places.map((p) => p.name).join(", ")}`}
    >
      {LAYERS.map((layer) =>
        tiles.map(({ x, y }) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={`${layer}-${x}-${y}`}
            src={`${layer}/${ZOOM}/${y}/${x}`}
            alt=""
            loading="lazy"
            decoding="async"
            draggable={false}
            className="absolute max-w-none select-none"
            style={{
              left: pct(x * TILE - minX, width),
              top: pct(y * TILE - minY, height),
              // A hair over 1 tile wide hides seams between tiles when scaled.
              width: pct(TILE + 0.5, width),
              height: pct(TILE + 0.5, height),
            }}
          />
        )),
      )}

      {points.map((p) => {
        const below = points.some((q) => q !== p && Math.abs(q.x - p.x) < CROWDED && q.y < p.y);
        return (
          <div
            key={p.name}
            className="absolute -translate-x-1/2"
            style={{ left: pct(p.x - minX, width), top: pct(p.y - minY, height) }}
          >
            {/* The pin: its tip sits exactly on the town. */}
            <svg
              viewBox="0 0 24 34"
              className="absolute bottom-0 left-1/2 h-12 w-auto -translate-x-1/2 drop-shadow-[0_4px_6px_rgba(0,0,0,0.5)] sm:h-16"
              aria-hidden
            >
              <path
                d="M12 0C5.4 0 0 5.3 0 11.9 0 20.8 12 34 12 34s12-13.2 12-22.1C24 5.3 18.6 0 12 0z"
                fill="#EA4335"
              />
              <circle cx="12" cy="12" r="4.5" fill="#fff" />
            </svg>
            <div
              className={`absolute left-1/2 -translate-x-1/2 ${
                below ? "top-1" : "bottom-[3.25rem] sm:bottom-[4.25rem]"
              }`}
            >
              <span className="whitespace-nowrap rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold text-ink shadow-md sm:px-3 sm:py-1 sm:text-sm">
                {p.name}
              </span>
            </div>
          </div>
        );
      })}

      <a
        href={mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute left-2 top-2 inline-flex items-center gap-1.5 rounded bg-white px-2.5 py-1.5 text-xs font-medium text-[#1a73e8] shadow-md transition hover:bg-gray-50 sm:text-sm"
      >
        Open in Maps <HiOutlineExternalLink size={14} />
      </a>

      <figcaption className="absolute bottom-0 right-0 bg-white/80 px-1.5 py-0.5 text-[10px] text-ink-soft">
        Imagery © Esri, Maxar, Earthstar Geographics
      </figcaption>
    </figure>
  );
}
