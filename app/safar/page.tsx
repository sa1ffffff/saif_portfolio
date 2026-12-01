import type { Metadata } from "next";
import { Footer } from "@/components/Chrome";
import MatchLab from "@/components/MatchLab";
import Nav from "@/components/Nav";
import Phone from "@/components/Phone";
import ThemeCompare from "@/components/ThemeCompare";
import Walkthrough from "@/components/Walkthrough";
import { links } from "@/lib/site";
import confirmed from "@/assets/safar/confirmed.webp";

const description =
  "A walkthrough of Safar, a carpooling app for Pakistan: why it exists, how a ride works, and the matching behind it.";

export const metadata: Metadata = {
  title: "Safar",
  description,
  alternates: { canonical: "/safar" },
  openGraph: {
    title: "Safar, carpooling for Pakistan",
    description,
    url: "/safar",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Safar, a carpooling app by Saifullah Waseem" }]
  }
};

const decisions = [
  ["One seat, sold once", "Accepting a request reserves the seat inside a single database transaction, so two taps at the same moment can’t overbook a car."],
  ["Your number stays yours", "Drivers on your route see a name and a photo. Asking for a ride never shows them your number."],
  ["Rides end on their own", "A ride closes an hour after it leaves. A Worker sweeps every hour and posts weekly commutes a week ahead."],
  ["It runs for free", "Firebase handles sign-in and live data. One Cloudflare Worker does photos, push, routes and matching, all on free plans."]
];

export default function SafarPage() {
  return (
    <div className="safar">
      <Nav fixed />
      <main id="main">
        <section className="s-hero">
          <div className="s-hero-copy">
            <span className="nastaliq s-hero-urdu" lang="ur" dir="rtl" aria-hidden="true">سفر</span>
            <h1>Safar</h1>
            <p>Urdu for journey. An Android app that puts people going the same way in the same car.</p>
          </div>
          <Phone
            src={confirmed}
            alt="A confirmed ride in Safar from E-8 to Al Kausar Plaza, with its route across Islamabad"
            className="lead"
            priority
            sizes="(max-width: 900px) 70vw, 400px"
          />
        </section>

        <section className="maqsad" aria-labelledby="maqsad">
          <h2 id="maqsad">
            <span className="nastaliq" lang="ur" dir="rtl">مقصد</span>
            <span className="maqsad-gloss">Maqsad, the purpose</span>
          </h2>
          <div className="maqsad-text">
            <p>Someone near you is driving where you’re going.</p>
            <p>They have three empty seats. You’re about to pay for a whole car.</p>
            <p>Safar puts you in one of those seats, and you split the fuel.</p>
          </div>
          <p className="maqsad-note">
            I wanted a ride that students and commuters could afford, find and trust. So Safar is free, takes no cut, and
            never touches the money. The fare is agreed between the two people in the car.
          </p>
        </section>

        <Walkthrough />

        <section className="lab" aria-labelledby="lab">
          <div className="lab-intro">
            <h2 id="lab">How it knows a ride fits</h2>
            <p>
              A ride doesn’t have to start near you if it passes you on the way, so Safar measures to the real road. Drag
              the pins. This is the scoring the app runs.
            </p>
          </div>
          <MatchLab />
        </section>

        <section className="theme" aria-labelledby="theme">
          <div className="theme-copy">
            <h2 id="theme">Slate and bone</h2>
            <p>
              One family of four tones, set in Instrument Sans. The strongest contrast goes to the main action, your
              selection and the route. Drag across the screen to go from day to night.
            </p>
            <ul className="swatches">
              <li style={{ background: "#e3dccb", color: "#1b1e26" }}>Bone</li>
              <li style={{ background: "#4a5868", color: "#f3f0e8" }}>Slate</li>
              <li style={{ background: "#263038", color: "#f3f0e8" }}>Deep slate</li>
              <li style={{ background: "#1b1e26", color: "#f3f0e8" }}>Ink</li>
            </ul>
          </div>
          <ThemeCompare />
        </section>

        <section className="built" aria-labelledby="built">
          <h2 id="built">Under the hood</h2>
          <dl>
            {decisions.map(([title, text]) => (
              <div key={title}>
                <dt>{title}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
          <p className="built-history">
            Version 1 was Java, for my object-oriented programming course in spring 2026. Version 2 was a rewrite in Kotlin
            and Jetpack Compose that November. Version 2.4 added ride requests and matching.
          </p>
        </section>

        <section className="arrive">
          <span className="arrive-pin" aria-hidden="true" />
          <h2>You’ve arrived.</h2>
          <p>Safar is in beta on Android.</p>
          <div className="actions">
            <a className="button" href={links.safarRelease}>Get the beta</a>
            <a className="text-link" href={links.safarCode}>Read the code</a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
