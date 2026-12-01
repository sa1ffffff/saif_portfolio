"use client";

import Image from "next/image";
import { useState } from "react";
import light from "@/assets/safar/theme-light.webp";
import dark from "@/assets/safar/theme-dark.webp";

export default function ThemeCompare() {
  const [x, setX] = useState(50);
  return (
    <div className="compare">
      <div className="compare-screen">
        <Image src={light} alt="Safar’s Rides screen in light mode, City to city selected, Islamabad to Lahore" fill sizes="400px" quality={92} />
        <div className="compare-dark" style={{ clipPath: `inset(0 0 0 ${x}%)` }}>
          <Image src={dark} alt="The same screen in dark mode" fill sizes="400px" quality={92} />
        </div>
        <span className="compare-line" style={{ transform: `translateX(${x}cqw)` }} aria-hidden="true" />
        {/* A real slider on top gives drag, touch and keyboard control. */}
        <input
          type="range"
          min={0}
          max={100}
          step={0.5}
          value={x}
          onChange={(e) => setX(Number(e.target.value))}
          aria-label="Reveal dark mode"
          aria-valuetext={`${Math.round(100 - x)}% dark`}
        />
      </div>
    </div>
  );
}
