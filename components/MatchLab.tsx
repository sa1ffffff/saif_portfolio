"use client";

import { useMemo, useRef, useState } from "react";
import { BOUNDS, DRIVER_ROUTE, MAJOR_ROADS, MINOR_ROADS, VIEW } from "@/lib/islamabad";
import { distanceLabel, evaluate, haversine, MATCH_THRESHOLD, type LatLng } from "@/lib/matching";

type Pt = { x: number; y: number };
type Pin = "from" | "to";

const toLatLng = ({ x, y }: Pt): LatLng => [BOUNDS.north - y / BOUNDS.ky, BOUNDS.west + x / BOUNDS.kx];
const toPt = ([lat, lng]: LatLng): Pt => ({ x: (lng - BOUNDS.west) * BOUNDS.kx, y: (BOUNDS.north - lat) * BOUNDS.ky });
const routePts = DRIVER_ROUTE.map(toPt);
const routeD = "M" + routePts.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join("L");
const start = routePts[0];
const end = routePts[routePts.length - 1];
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const MARGIN = 60;
const FLEX = 30;
const ARROWS: Record<string, [number, number]> = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1]
};

const PARTS = [
  { key: "pickup", label: "Pickup", max: 45 },
  { key: "drop", label: "Drop-off", max: 30 },
  { key: "time", label: "Time", max: 25 }
] as const;

export default function MatchLab() {
  const svg = useRef<SVGSVGElement>(null);
  const [pins, setPins] = useState<Record<Pin, Pt>>({ from: { x: 470, y: 590 }, to: { x: 905, y: 215 } });
  const [offset, setOffset] = useState(8);
  const [dragging, setDragging] = useState<Pin | null>(null);
  const grab = useRef<{ pin: Pin; id: number; dx: number; dy: number } | null>(null);

  const v = useMemo(
    () => evaluate(toLatLng(pins.from), toLatLng(pins.to), offset, FLEX, DRIVER_ROUTE),
    [pins, offset]
  );

  const local = (e: React.PointerEvent): Pt => {
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.current!.getScreenCTM()!.inverse());
    return { x: p.x, y: p.y };
  };
  const place = (pin: Pin, p: Pt) =>
    setPins((s) => ({
      ...s,
      [pin]: { x: clamp(p.x, MARGIN, VIEW.width - MARGIN), y: clamp(p.y, MARGIN, VIEW.height - MARGIN) }
    }));

  const down = (pin: Pin) => (e: React.PointerEvent<SVGGElement>) => {
    if (grab.current || e.button !== 0) return; // one pointer at a time
    e.currentTarget.setPointerCapture(e.pointerId);
    const p = local(e);
    grab.current = { pin, id: e.pointerId, dx: pins[pin].x - p.x, dy: pins[pin].y - p.y };
    setDragging(pin);
  };
  const move = (e: React.PointerEvent) => {
    const g = grab.current;
    if (!g || g.id !== e.pointerId) return;
    const p = local(e);
    place(g.pin, { x: p.x + g.dx, y: p.y + g.dy });
  };
  const up = (e: React.PointerEvent) => {
    if (grab.current?.id !== e.pointerId) return;
    grab.current = null;
    setDragging(null);
  };
  const nudge = (pin: Pin) => (e: React.KeyboardEvent) => {
    const d = ARROWS[e.key];
    if (!d) return;
    e.preventDefault();
    const n = e.shiftKey ? 50 : 10;
    place(pin, { x: pins[pin].x + d[0] * n, y: pins[pin].y + d[1] * n });
  };

  const fromLink = toPt(v.pickup.point);
  const toLink = toPt(v.drop.point);
  const total = Math.round(v.total * 100);
  const fromStart = haversine(toLatLng(pins.from), DRIVER_ROUTE[0]);

  const reason =
    v.blocked === "order" ? "Ahmed would reach your drop-off before your pickup."
    : v.blocked === "pickup" ? `The closest he comes to your pickup is ${distanceLabel(v.pickup.meters)}.`
    : v.blocked === "drop" ? `The closest he comes to your drop-off is ${distanceLabel(v.drop.meters)}.`
    : v.blocked === "time" ? "He leaves outside your half-hour window."
    : v.passes ? `Ahmed passes ${distanceLabel(v.pickup.meters)} from your pickup. His ride starts ${distanceLabel(fromStart)} away.`
    : `Ahmed starts ${distanceLabel(v.pickup.meters)} from your pickup.`;

  const when = offset === 0 ? "exactly when you want" : `${Math.abs(offset)} min ${offset < 0 ? "before" : "after"} you want`;

  const pinProps = (pin: Pin, label: string) => ({
    className: "pin",
    "data-drag": dragging === pin,
    transform: `translate(${pins[pin].x} ${pins[pin].y})`,
    tabIndex: 0,
    role: "button",
    "aria-label": `${label}. Use arrow keys to move.`,
    onPointerDown: down(pin),
    onPointerMove: move,
    onPointerUp: up,
    onPointerCancel: up,
    onKeyDown: nudge(pin)
  });

  return (
    <div className="lab-grid" data-match={v.match}>
      <div className="lab-map">
        <svg
          ref={svg}
          viewBox={`0 0 ${VIEW.width} ${VIEW.height}`}
          role="group"
          aria-label="Map of Islamabad with Ahmed’s route from G-11 Markaz to Jinnah Avenue"
        >
          <path d={MINOR_ROADS} className="road minor" />
          <path d={MAJOR_ROADS} className="road major" />
          <path d={routeD} className="driver-case" />
          <path d={routeD} className="driver" />
          <line className="reach" x1={pins.from.x} y1={pins.from.y} x2={fromLink.x} y2={fromLink.y} />
          <line className="reach" x1={pins.to.x} y1={pins.to.y} x2={toLink.x} y2={toLink.y} />
          <circle cx={start.x} cy={start.y} r="9" className="end-ring" />
          <rect x={end.x - 9} y={end.y - 9} width="18" height="18" rx="3" className="end-square" />
          <text x={start.x - 20} y={start.y + 44} className="map-label" textAnchor="middle">G-11 Markaz</text>
          <text x={end.x - 24} y={end.y - 4} className="map-label" textAnchor="end">Jinnah Avenue</text>
          <g {...pinProps("from", "Your pickup")}>
            <circle r="56" className="pin-hit" />
            <circle r="34" className="pin-halo" />
            <circle r="15" className="pin-ring" />
            <text y="-30" textAnchor="middle" className="pin-label">You</text>
          </g>
          <g {...pinProps("to", "Your drop-off")}>
            <circle r="56" className="pin-hit" />
            <circle r="34" className="pin-halo" />
            <rect x="-14" y="-14" width="28" height="28" rx="6" className="pin-square" />
            <text y="64" textAnchor="middle" className="pin-label">Going to</text>
          </g>
        </svg>
        <p className="lab-credit">© OpenStreetMap contributors</p>
      </div>

      <div className="lab-panel">
        <p className="lab-verdict" aria-live="polite">
          <strong>{v.match ? "Ride found" : "No match"}</strong>
          <span>{reason}</span>
        </p>

        <div className="score" role="img" aria-label={`Score ${total} out of 100. A ride matches at ${MATCH_THRESHOLD * 100}.`}>
          <div className="score-track">
            {PARTS.map((p) => (
              <span key={p.key} style={{ flexBasis: `${p.max}%` }}>
                <i style={{ transform: `scaleX(${(v.parts[p.key] * 100) / p.max})` }} />
              </span>
            ))}
          </div>
          <dl>
            {PARTS.map((p) => (
              <div key={p.key} style={{ flexBasis: `${p.max}%` }}>
                <dt>{p.label}</dt>
                <dd>
                  {Math.round(v.parts[p.key] * 100)}
                  <span>/{p.max}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <p className="lab-total">
          <b>{total}</b> points. A match needs {MATCH_THRESHOLD * 100}.
        </p>

        <label className="lab-time">
          <span>Ahmed leaves {when}</span>
          <input
            type="range"
            min={-45}
            max={45}
            step={1}
            value={offset}
            onChange={(e) => setOffset(Number(e.target.value))}
            aria-valuetext={`Leaves ${when}`}
          />
        </label>
      </div>
    </div>
  );
}
