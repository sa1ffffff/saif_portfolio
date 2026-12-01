/**
 * Safar's ride matching, ported from the Cloudflare Worker that runs it in production.
 * Score (0..1) = 45% pickup + 30% drop-off + 25% time, measured to the driver's road route.
 */
export const MATCH_THRESHOLD = 0.65;
export const WEIGHTS = { pickup: 0.45, drop: 0.3, time: 0.25 };
const FULL_SCORE_M = 300; // this close counts as door to door
const LIMIT_M = 2500; // local rides: beyond this a stop doesn't match at all
const R = 6371000;
const rad = (d: number) => (d * Math.PI) / 180;

export type LatLng = [number, number];

export function haversine([aLat, aLng]: LatLng, [bLat, bLng]: LatLng) {
  const dLat = rad(bLat - aLat);
  const dLng = rad(bLng - aLng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(aLat)) * Math.cos(rad(bLat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

/** Closest approach of a point to a path: where, how far, and how far along (0..1). */
export function nearestOnPath([lat, lng]: LatLng, path: LatLng[]) {
  const kx = Math.cos(rad(lat)) * (Math.PI / 180) * R;
  const ky = (Math.PI / 180) * R;
  const xy = ([pLat, pLng]: LatLng) => [(pLng - lng) * kx, (pLat - lat) * ky];
  let best = { meters: Infinity, along: 0, point: path[0] };
  let total = 0;
  const lengths = [0];
  for (let i = 1; i < path.length; i++) {
    const [ax, ay] = xy(path[i - 1]);
    const [bx, by] = xy(path[i]);
    total += Math.hypot(bx - ax, by - ay);
    lengths.push(total);
  }
  for (let i = 1; i < path.length; i++) {
    const [ax, ay] = xy(path[i - 1]);
    const [bx, by] = xy(path[i]);
    const dx = bx - ax;
    const dy = by - ay;
    const len2 = dx * dx + dy * dy;
    const t = len2 === 0 ? 0 : Math.max(0, Math.min(1, -(ax * dx + ay * dy) / len2));
    const d = Math.hypot(ax + t * dx, ay + t * dy);
    if (d < best.meters) {
      best = {
        meters: d,
        along: total ? (lengths[i - 1] + t * Math.sqrt(len2)) / total : 0,
        point: [
          path[i - 1][0] + t * (path[i][0] - path[i - 1][0]),
          path[i - 1][1] + t * (path[i][1] - path[i - 1][1])
        ]
      };
    }
  }
  return best;
}

function distanceScore(meters: number) {
  if (meters <= FULL_SCORE_M) return 1;
  if (meters >= LIMIT_M) return 0;
  return 1 - (meters - FULL_SCORE_M) / (LIMIT_M - FULL_SCORE_M);
}

export type Verdict = {
  match: boolean;
  total: number;
  parts: { pickup: number; drop: number; time: number };
  pickup: ReturnType<typeof nearestOnPath>;
  drop: ReturnType<typeof nearestOnPath>;
  passes: boolean;
  /** Set when a hard rule rules the ride out, whatever the score. */
  blocked: "order" | "pickup" | "drop" | "time" | null;
};

/** [offsetMin]: the driver's departure relative to the rider's preferred time, in minutes. */
export function evaluate(origin: LatLng, dest: LatLng, offsetMin: number, flexMin: number, route: LatLng[]): Verdict {
  const pickup = nearestOnPath(origin, route);
  const drop = nearestOnPath(dest, route);
  const p = distanceScore(pickup.meters);
  const d = distanceScore(drop.meters);
  const t = Math.max(0, 1 - 0.5 * (Math.abs(offsetMin) / Math.max(15, flexMin)));
  const parts = { pickup: WEIGHTS.pickup * p, drop: WEIGHTS.drop * d, time: WEIGHTS.time * t };
  const blocked =
    Math.abs(offsetMin) > flexMin ? "time"
    : pickup.along > drop.along + 0.02 ? "order"
    : p === 0 ? "pickup"
    : d === 0 ? "drop"
    : null;
  const total = blocked ? 0 : parts.pickup + parts.drop + parts.time;
  return {
    match: !blocked && total >= MATCH_THRESHOLD,
    total,
    parts: blocked ? { pickup: 0, drop: 0, time: 0 } : parts,
    pickup,
    drop,
    passes: pickup.meters + 50 < haversine(origin, route[0]),
    blocked
  };
}

export const distanceLabel = (m: number) =>
  m < 1000 ? `${Math.max(10, Math.floor(m / 10) * 10)} m` : `${(m / 1000).toFixed(1)} km`;
