"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Phone from "./Phone";
import home from "@/assets/safar/home.webp";
import rides from "@/assets/safar/rides.webp";
import request from "@/assets/safar/request.webp";
import found from "@/assets/safar/found.webp";
import foundDetail from "@/assets/safar/found-detail.webp";
import confirmed from "@/assets/safar/confirmed.webp";

const steps = [
  {
    src: home,
    alt: "Safar’s home screen: a dark map of Islamabad above a search field and an Offer a ride button",
    title: "Open it and the city is there",
    text: "The map shows every open ride around you, nearest first. Nobody has posted yet in this one, so Safar says so and hands you the wheel."
  },
  {
    src: rides,
    alt: "The Rides screen with Local and City to city tiles and one ride from G-11 Markaz to Jinnah Avenue for Rs 250",
    title: "Across town or across the country",
    text: "Rides sort themselves into Local and City to city from their two addresses. Drivers never pick a label, so they can’t pick the wrong one."
  },
  {
    src: request,
    alt: "The Request a ride screen with pickup, drop-off, time and a 30 minute flexibility window",
    title: "Nobody going your way? Ask once",
    text: "Say where, when and how flexible you are. Safar keeps looking after you close the app."
  },
  {
    src: found,
    alt: "The Notifications screen: Ride found for 7:23 PM, Ahmed passes 710 m from your pickup",
    title: "Then the ride finds you",
    text: "Ahmed posts a trip that passes 710 metres from your pickup. You hear about it with his name, the time and the distance."
  },
  {
    src: confirmed,
    alt: "A ride detail screen reading You’re confirmed, 1 seat reserved, with call, WhatsApp and message buttons",
    title: "The seat is yours",
    text: "The driver accepts and the seat is reserved. Call, WhatsApp or message to sort out pickup, then settle the fuel between you."
  }
];

export default function Walkthrough() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(refs.current.indexOf(e.target as HTMLLIElement));
        }
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section className="walk" aria-label="One ride, start to finish">
      <ol className="walk-steps">
        {steps.map((s, i) => (
          <li key={s.title} ref={(el) => { refs.current[i] = el; }} data-active={i === active}>
            <h2>{s.title}</h2>
            <p>{s.text}</p>
            <div className="walk-inline">
              <Phone src={s.src} alt={s.alt} sizes="300px" />
              {s.src === found && <Lifted on />}
            </div>
          </li>
        ))}
      </ol>
      <div className="rail" aria-hidden="true">
        <span className="rail-fill" />
      </div>
      <div className="walk-stage">
        <div className="phone">
          <div className="phone-screen">
            {steps.map((s, i) => (
              <div
                key={s.title}
                className="stage-screen"
                data-state={i === active ? "on" : i < active ? "past" : "next"}
                aria-hidden={i !== active}
              >
                <Image src={s.src} alt={s.alt} fill sizes="380px" quality={90} />
              </div>
            ))}
          </div>
          <Lifted on={steps[active].src === found} />
        </div>
      </div>
    </section>
  );
}

/** The notification itself, raised off the screen so it can be read. */
function Lifted({ on }: { on: boolean }) {
  return (
    <div className="lifted" data-on={on} aria-hidden="true">
      <Image src={foundDetail} alt="" sizes="460px" quality={95} />
    </div>
  );
}
