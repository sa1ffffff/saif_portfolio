import { Arrow, Footer, Header } from "@/components/Chrome";
import Phone from "@/components/Phone";
import { links } from "@/lib/site";
import confirmed from "@/assets/safar/confirmed.webp";
import rides from "@/assets/safar/rides.webp";
import request from "@/assets/safar/request.webp";

const others = [
  {
    id: "zones",
    name: "Zones Mess Menu",
    href: links.zones,
    code: links.zonesCode,
    text: "The office dinner menu by day, week and month, rated by the people eating it. Used by 100+ people a day.",
    stack: "React, TanStack, Supabase"
  },
  {
    id: "nana",
    name: "Nana Herbiotics",
    href: links.nana,
    code: links.nanaCode,
    text: "A storefront for a herbal care brand. Cash on delivery, with every order checked and sent to WhatsApp.",
    stack: "React, TypeScript, Supabase"
  }
];

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <section className="intro">
          <h1>
            I build software that gets people <a href="#safar">home</a>, <a href="#zones">fed</a>, and{" "}
            <a href="#nana">looking good</a>.
          </h1>
        </section>

        <section className="feature" id="safar" aria-labelledby="safar-name">
          <div className="feature-copy">
            <h2 id="safar-name">Safar</h2>
            <p className="feature-lead">
              Carpooling for Pakistan. Offer the seats you have, or ask for the one you need.
            </p>
            <div className="actions">
              {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- full navigation, so the view transition runs */}
              <a className="button" href="/safar">Take the walkthrough</a>
              <a className="text-link" href={links.safarRelease}>Get the Android beta</a>
            </div>
            <p className="stack">Kotlin, Jetpack Compose, Firebase, Cloudflare Workers</p>
          </div>
          <div className="feature-phones">
            <Phone src={rides} alt="Safar’s Rides screen with a ride from G-11 Markaz to Jinnah Avenue" className="side left" priority />
            <Phone src={confirmed} alt="A confirmed ride in Safar, with its route drawn across Islamabad" className="lead" priority sizes="(max-width: 900px) 60vw, 380px" />
            <Phone src={request} alt="Safar’s Request a ride screen" className="side right" priority />
          </div>
        </section>

        <section className="rows" aria-label="More work">
          {others.map((p) => (
            <article className={`row ${p.id}`} id={p.id} key={p.id}>
              <h2>
                <a href={p.href} target="_blank" rel="noreferrer">
                  {p.name}
                  <Arrow />
                </a>
              </h2>
              <div className="row-text">
                <p>{p.text}</p>
                <p className="stack">
                  {p.stack} <a href={p.code} target="_blank" rel="noreferrer" aria-label={`${p.name} source code`}>Code</a>
                </p>
              </div>
            </article>
          ))}
        </section>
      </main>
      <Footer />
    </>
  );
}
