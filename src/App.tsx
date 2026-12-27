import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { profile } from "./data/profile";
import { research } from "./data/research";
import { projects } from "./data/projects";
import { awards, education, experience, languages, skills } from "./data/experience";
import { certificates } from "./data/certificates";
import { BelemTower, BulbArrow, DnaOrb, Ecg, HeartMascot, Planet, Rocket, SosPhone, Sparkle, Swirls } from "./components/Art";
import { Parallax, Reveal, usePageScroll } from "./components/Motion";
import { Sign } from "./components/Sign";
import { Orbit } from "./components/Orbit";
import { Certificates } from "./components/Certificates";

const nav = [
  ["about", "about"],
  ["areas", "areas"],
  ["research", "research"],
  ["projects", "projects"],
  ["experience", "experience"],
  ["skills", "skills"],
  ["certificates", "certificates"],
] as const;

/** Scattered twinkling doodles for a section background. */
function Doodles({ seed }: { seed: number }) {
  const kinds = ["star", "plus", "ring"] as const;
  return (
    <div className="doodles" aria-hidden="true">
      {Array.from({ length: 9 }, (_, i) => {
        const r = (n: number) => ((Math.sin(seed * 97 + i * 13.7 + n) + 1) / 2) * 100;
        return (
          <Sparkle
            key={i}
            kind={kinds[i % 3]}
            className="doodle"
            style={{ left: `${r(1)}%`, top: `${r(2)}%`, width: 14 + (i % 3) * 8, animationDelay: `${(i % 5) * 0.6}s` }}
          />
        );
      })}
    </div>
  );
}

function Hero() {
  const reduce = useReducedMotion();
  const tower = usePageScroll([0, 900], [0, -260]);
  const sign = usePageScroll([0, 900], [0, -90]);
  const right = usePageScroll([0, 900], [0, -180]);
  const planet = usePageScroll([0, 900], [0, 140]);
  const z = (v: typeof tower) => (reduce ? 0 : v);

  return (
    <section className="hero" id="home">
      <Doodles seed={1} />
      <motion.div className="hero-tower" style={{ y: z(tower) }}>
        <BelemTower />
      </motion.div>
      <motion.div className="hero-planet" style={{ y: z(planet) }}>
        <Planet hue="#3a2f7a" ring={false} className="float-c" />
      </motion.div>
      <motion.div className="hero-right" style={{ y: z(right) }}>
        <SosPhone className="hero-phone float-a" />
        <DnaOrb className="hero-orb float-c" />
      </motion.div>
      <Planet hue="#e0884a" className="hero-planet2 float-b" />

      <motion.div className="hero-sign-wrap" style={{ y: z(sign) }}>
        <motion.div
          initial={reduce ? false : { scale: 0.6, opacity: 0, rotate: -8 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 90, damping: 12, delay: 0.15 }}
          className="float-b"
        >
          <Sign antenna className="hero-sign">
            <h1>
              <span>Ismael</span>
              <span>Lourenço</span>
            </h1>
            <p className="hero-mono">pre-med · researcher · builder</p>
          </Sign>
          <div className="hero-spike" aria-hidden="true">
            <i />
            <i />
          </div>
        </motion.div>
      </motion.div>

    </section>
  );
}

function About() {
  return (
    <section className="about" id="about">
      <Doodles seed={2} />
      <Parallax className="about-planet" speed={0.5} rotate={10}>
        <Planet hue="#2fa37a" className="float-c" />
      </Parallax>
      <div className="about-stage">
        <Reveal from={220}>
          <BulbArrow className="about-arrow" />
        </Reveal>
        <Reveal className="about-a" delay={0.1}>
          <Sign tilt={-2} className="float-a">
            {profile.photo && (
              <img className="about-photo" src={`${import.meta.env.BASE_URL}${profile.photo}`} alt={profile.name} width={140} height={140} />
            )}
            <h2 className="sign-title">Hi, I'm Ismael</h2>
            {profile.bio.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </Sign>
        </Reveal>
        <Reveal className="about-b" delay={0.2}>
          <Sign tilt={2} className="float-c">
            <h2 className="sign-title">Outside the CV</h2>
            {profile.outside.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
            <div className="sign-links">
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              {profile.links.map((l) => (
                <a key={l.label} href={l.url} target="_blank" rel="noreferrer">
                  {l.label}
                </a>
              ))}
              {profile.cv && (
                <a href={profile.cv} target="_blank" rel="noreferrer">
                  CV
                </a>
              )}
            </div>
          </Sign>
        </Reveal>
      </div>
    </section>
  );
}

function Stats() {
  const published = research.filter((r) => r.status === "Preprint" || r.status === "Published").length;
  const stats = [
    { n: String(published), l: "preprints", cls: "st1", tilt: -4 },
    { n: String(projects.length), l: "projects", cls: "st2", tilt: 3 },
    { n: "4th", l: "of 50+ at a research symposium", cls: "st3", tilt: -2, big: true },
    { n: String(certificates.length), l: "certificates", cls: "st4", tilt: 2, big: true },
    { n: "3 yrs", l: "playing the violin", cls: "st5", tilt: 4 },
    { n: "700", l: "people at my largest talk", cls: "st6", tilt: -3 },
  ];
  return (
    <section className="stats">
      <Doodles seed={3} />
      <div className="stats-stage">
        <Reveal className="monitor-wrap">
          <div className="monitor float-b">
            <div className="monitor-screen">
              <Ecg className="monitor-ecg" />
              <p>Future doctor</p>
              <span>in progress · since the day I got curious</span>
            </div>
          </div>
        </Reveal>
        {stats.map((s, i) => (
          <Reveal key={s.l} className={`stat ${s.cls}`} delay={0.08 * i} from={260}>
            <div className={`float-${"abc"[i % 3]}`} style={{ animationDelay: `${-i * 0.9}s` }}>
              <Sign tilt={s.tilt} className={s.big ? "stat-sign big" : "stat-sign"}>
                <b>{s.n}</b>
                <span>{s.l}</span>
              </Sign>
              <div className="pole" aria-hidden="true">
                <i />
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Heading({ children, sub }: { children: string; sub?: string }) {
  return (
    <Reveal className="heading">
      <h2>{children}</h2>
      {sub && <p>{sub}</p>}
    </Reveal>
  );
}

function Areas() {
  return (
    <section className="areas" id="areas">
      <Doodles seed={4} />
      <Heading sub="Click a block to open it">Areas</Heading>
      <Orbit />
    </section>
  );
}

function Research() {
  return (
    <section className="research" id="research">
      <Doodles seed={5} />
      <Parallax className="deco deco-r1" speed={0.6}>
        <DnaOrb className="float-a" />
      </Parallax>
      <Heading sub="Independent researcher · ORCID 0009-0000-3114-5585">Research</Heading>
      <div className="cards">
        {research.map((r, i) => (
          <Reveal key={r.title} delay={(i % 2) * 0.1}>
            <article className="card">
              <div className="chips">
                <span className="chip">{r.type}</span>
                {r.status && <span className={`chip s-${r.status.replace(/\s/g, "").toLowerCase()}`}>{r.status}</span>}
                <span className="chip ghost">{r.year}</span>
              </div>
              <h3>{r.title}</h3>
              <p className="card-venue">{r.venue}</p>
              <p>{r.summary}</p>
              {r.details && (
                <ul className="card-list">
                  {r.details.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              )}
              {r.highlight && <p className="card-hl">★ {r.highlight}</p>}
              {(r.abstract || r.links?.length || r.cite) && (
                <div className="card-actions">
                  {r.abstract && (
                    <details>
                      <summary>Abstract</summary>
                      <p>{r.abstract}</p>
                    </details>
                  )}
                  {r.links?.map((l) => (
                    <a key={l.url} className="btn" href={l.url} target="_blank" rel="noreferrer">
                      {l.label} ↗
                    </a>
                  ))}
                  {r.cite && <CopyCite text={r.cite} />}
                </div>
              )}
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function CopyCite({ text }: { text: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      className="btn ghost-btn"
      onClick={() => {
        navigator.clipboard?.writeText(text).then(
          () => {
            setDone(true);
            setTimeout(() => setDone(false), 1800);
          },
          () => setDone(false),
        );
      }}
    >
      {done ? "Copied ✓" : "Copy citation"}
    </button>
  );
}

function Skills() {
  return (
    <section className="skills" id="skills">
      <Doodles seed={11} />
      <Heading sub="Each one backed by work on this page">Skills</Heading>
      <div className="skill-groups">
        {skills.map((g, gi) => (
          <Reveal key={g.group} delay={gi * 0.06}>
            <div className="skill-group">
              <h3>{g.group}</h3>
              <ul>
                {g.skills.map((sk, i) => (
                  <li key={sk} className={`float-${"abc"[i % 3]}`} style={{ animationDelay: `${-i * 0.4}s` }}>
                    {sk}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
        <Reveal delay={0.3}>
          <Sign tilt={-1.5} className="lang-sign">
            <h3 className="sign-title">Languages</h3>
            <ul className="langs">
              {languages.map((l) => (
                <li key={l.name}>
                  <b>{l.name}</b>
                  <span>{l.level}</span>
                </li>
              ))}
            </ul>
          </Sign>
        </Reveal>
      </div>
    </section>
  );
}

function Projects() {
  const [first, ...rest] = projects;
  return (
    <section className="projects" id="projects">
      <Doodles seed={6} />
      <Heading sub="Built to solve problems I see around me">Projects</Heading>
      <Reveal>
        <article className="card feature">
          <div className="feature-art">
            <SosPhone className="float-a" />
          </div>
          <div>
            <div className="chips">
              <span className="chip s-preprint">{first.status}</span>
              <span className="chip ghost">{first.year}</span>
            </div>
            <h3 className="feature-title">{first.name}</h3>
            <p className="card-venue">{first.tagline}</p>
            <p>{first.description}</p>
            <p className="tags">{first.tags.join(" · ")}</p>
            <div className="card-actions">
              {first.links?.map((l) => (
                <a key={l.url} className="btn" href={l.url} target="_blank" rel="noreferrer">
                  {l.label} ↗
                </a>
              ))}
            </div>
          </div>
        </article>
      </Reveal>
      <div className="cards three">
        {rest.map((p, i) => (
          <Reveal key={p.name} delay={(i % 3) * 0.1}>
            <article className="card">
              <div className="chips">
                <span className="chip">{p.status}</span>
                <span className="chip ghost">{p.year}</span>
              </div>
              <h3>{p.name}</h3>
              <p className="card-venue">{p.tagline}</p>
              <p>{p.description}</p>
              <p className="tags">{p.tags.join(" · ")}</p>
              {p.links && (
                <div className="card-actions">
                  {p.links.map((l) => (
                    <a key={l.url} className="btn" href={l.url} target="_blank" rel="noreferrer">
                      {l.label} ↗
                    </a>
                  ))}
                </div>
              )}
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="experience" id="experience">
      <Doodles seed={7} />
      <Parallax className="deco deco-e1" speed={0.7} rotate={8}>
        <Planet hue="#c2507e" className="float-b" />
      </Parallax>
      <Heading>Experience</Heading>
      <Reveal className="log-wrap">
        <Sign antenna className="log">
          <ol className="log-list">
            {experience.map((e) => (
              <li key={e.role + e.org}>
                <p className="log-period">{e.period}</p>
                <div>
                  <h3>{e.role}</h3>
                  <p className="log-org">
                    {e.org}
                    {e.place ? `, ${e.place}` : ""}
                  </p>
                  <ul>
                    {e.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
          <h3 className="log-sub">Education</h3>
          <ol className="log-list">
            {education.map((e) => (
              <li key={e.role}>
                <p className="log-period">{e.period}</p>
                <div>
                  <h3>{e.role}</h3>
                  <p className="log-org">
                    {e.org}
                    {e.place ? `, ${e.place}` : ""}
                  </p>
                  <ul>
                    {e.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </Sign>
      </Reveal>
    </section>
  );
}

function Awards() {
  return (
    <section className="awards" id="awards">
      <Doodles seed={8} />
      <Heading>Awards</Heading>
      <div className="award-row">
        {awards.map((a, i) => (
          <Reveal key={a.title + a.event} delay={i * 0.08} from={220}>
            <div className={`float-${"abc"[i % 3]}`} style={{ animationDelay: `${-i}s` }}>
              <Sign tilt={[-3, 2, -1, 3, -2][i % 5]} className="award">
                <b>{a.title}</b>
                <span>
                  {a.event}, {a.year}
                </span>
                {a.detail && <em>{a.detail}</em>}
              </Sign>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function CertSection() {
  return (
    <section className="certs" id="certificates">
      <Doodles seed={9} />
      <Parallax className="deco deco-c1" speed={0.5}>
        <Planet hue="#3f8fd8" className="float-a" />
      </Parallax>
      <Heading sub={`${certificates.length} certificates`}>Certificates</Heading>
      <Reveal className="acc-wrap">
        <Certificates />
      </Reveal>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <Doodles seed={10} />
      <Parallax className="foot-rocket" speed={0.9}>
        <Rocket className="float-a" />
      </Parallax>
      <Planet hue="#2a2470" ring={false} className="foot-planet" />
      <Reveal className="foot-text">
        <h2>Next stop: medical school.</h2>
        <div className="sign-links light">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          {profile.links.map((l) => (
            <a key={l.label} href={l.url} target="_blank" rel="noreferrer">
              {l.label}
            </a>
          ))}
        </div>
        <p className="foot-small">Designed and built by Ismael Lourenço, from Lisbon.</p>
      </Reveal>
      <HeartMascot className="foot-mascot float-b" />
    </footer>
  );
}

export default function App() {
  const swirl = usePageScroll([0, 8000], [0, -900]);
  const reduce = useReducedMotion();
  return (
    <>
      <motion.div className="bg-swirls" style={{ y: reduce ? 0 : swirl }} aria-hidden="true">
        <Swirls />
        <Swirls />
      </motion.div>

      <header className="nav">
        <a href="#home" className="nav-logo" aria-label="Back to top">
          <HeartMascot />
        </a>
        <nav className="nav-links">
          {nav.map(([id, label]) => (
            <a key={id} href={`#${id}`}>
              {label}
            </a>
          ))}
        </nav>
      </header>

      <main>
        <Hero />
        <About />
        <Stats />
        <Areas />
        <Research />
        <Projects />
        <Experience />
        <Awards />
        <Skills />
        <CertSection />
      </main>
      <Footer />
    </>
  );
}
