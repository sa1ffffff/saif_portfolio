import { Arrow, Footer } from "@/components/Chrome";
import CopyEmail from "@/components/CopyEmail";
import Nav from "@/components/Nav";
import Phone from "@/components/Phone";
import { certifications, currently, EMAIL, experience, links, projects, skills } from "@/lib/site";
import confirmed from "@/assets/safar/confirmed.webp";
import rides from "@/assets/safar/rides.webp";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <section className="wrap hero">
          <h1>
            Saifullah Waseem <span>is a full-stack and Android developer.</span>
          </h1>
          <div className="hero-side">
            <p>
              I’m a product intern at ImagineArt and study computer science at NUST SEECS in Islamabad. I build web apps
              and Android apps that people use, and I’m open to internships and engineering roles.
            </p>
            <div className="actions">
              <a className="button" href="#work">See my work</a>
              <a className="text-link" href="#contact">Get in touch</a>
            </div>
          </div>
        </section>

        <section className="wrap work" id="work" aria-labelledby="work-title">
          <h2 id="work-title" className="section-title">Work</h2>

          <article className="feature" aria-labelledby="safar-name">
            <div className="feature-copy">
              <h3 id="safar-name">Safar</h3>
              <p className="feature-lead">
                An Android carpooling app for Pakistan. Drivers offer empty seats, riders going the same way take them, and
                they split the fuel.
              </p>
              <p className="stack">Kotlin, Jetpack Compose, Firebase, Cloudflare Workers</p>
              <div className="actions">
                {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- full navigation, so the view transition runs */}
                <a className="button" href="/safar">Take the walkthrough</a>
                <a className="text-link" href={links.safarRelease}>Get the beta</a>
              </div>
            </div>
            <div className="feature-phones">
              <Phone src={rides} alt="Safar’s Rides screen with a ride from G-11 Markaz to Jinnah Avenue" className="back" />
              <Phone
                src={confirmed}
                alt="A confirmed ride in Safar, with its route drawn across Islamabad"
                className="lead"
                sizes="(max-width: 900px) 60vw, 320px"
              />
            </div>
          </article>

          <div className="cards">
            {projects.map((p) => (
              <article className={`card ${p.id}`} key={p.id}>
                <h3>
                  <a href={p.href} target="_blank" rel="noreferrer">
                    {p.name}
                    <Arrow />
                  </a>
                </h3>
                <p>{p.text}</p>
                <p className="stack">{p.stack.join(", ")}</p>
                <a className="text-link card-code" href={p.code} target="_blank" rel="noreferrer" aria-label={`${p.name} source code`}>
                  Source code
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="wrap split" id="about" aria-labelledby="about-title">
          <h2 id="about-title" className="section-title">About</h2>
          <div>
            <div className="prose">
              <p>
                I started with C++, writing algorithms, managing memory and building a 3D racing game. That’s still how I
                think about full-stack work: I want to know what each state change and network call costs.
              </p>
              <p>
                At Zones in Islamabad I worked as an account manager for US customers, and built the Mess Menu app my
                coworkers used to see and rate dinner. Now I’m a product intern at ImagineArt. Outside work, most of my
                time goes to Safar, alongside algorithms and deep learning.
              </p>
            </div>
            <dl className="skills">
              {skills.map((s) => (
                <div key={s.group}>
                  <dt>{s.group}</dt>
                  <dd>{s.items}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="wrap split" id="experience" aria-labelledby="experience-title">
          <h2 id="experience-title" className="section-title">Experience and education</h2>
          <ol className="timeline">
            {experience.map((e) => (
              <li key={e.title}>
                <p className="timeline-date">{e.date}</p>
                <div>
                  <h3>{e.title}</h3>
                  <p className="timeline-place">{e.place}</p>
                  {e.details.map((d) => (
                    <p className="timeline-detail" key={d}>{d}</p>
                  ))}
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="wrap split" id="certifications" aria-labelledby="cert-title">
          <h2 id="cert-title" className="section-title">Certifications</h2>
          <ul className="certs">
            {certifications.map((c) => (
              <li key={c.url}>
                <a href={c.url} target="_blank" rel="noreferrer">
                  <span className="cert-title">{c.title}</span>
                  <span className="cert-meta">{c.issuer}, {c.date}</span>
                  <Arrow />
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="wrap split" aria-labelledby="now-title">
          <h2 id="now-title" className="section-title">Currently</h2>
          <ul className="now">
            {currently.map((c) => (
              <li key={c.title}>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="wrap contact" id="contact" aria-labelledby="contact-title">
          <h2 id="contact-title">Let’s build something.</h2>
          <p>I’m in Islamabad (UTC+5) and reply within a day.</p>
          <a className="contact-email" href={links.email}>{EMAIL}</a>
          <div className="actions">
            <CopyEmail />
            <a className="text-link" href={links.linkedin}>LinkedIn</a>
            <a className="text-link" href={links.github}>GitHub</a>
            <a className="text-link" href={links.whatsapp}>WhatsApp</a>
            <a className="text-link" href={links.resume}>Résumé</a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
