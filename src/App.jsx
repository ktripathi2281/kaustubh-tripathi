import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Contact from "./components/Contact.jsx";
import Diagram from "./components/Diagrams.jsx";
import Icon from "./components/Icons.jsx";
import Skills from "./components/Skills.jsx";
import { Clock, Ext, Monogram, SectionHead, rich } from "./components/ui.jsx";
import { certificates, essays, experience, intro, profile, projects } from "./data.js";

const essayFiles = import.meta.glob("../content/essays/*.md", { eager: true, import: "default" });
const essayList = essays.map((e) => {
  const { meta, words } = essayFiles[`../content/essays/${e.slug}.md`];
  return { ...e, meta, minutes: Math.max(1, Math.round(words / 230)) };
});

const pad = (n) => String(n).padStart(2, "0");

function Hero() {
  const latest = projects[0];
  return (
    <section className="hero" aria-labelledby="name">
      <div className="hero-top rise">
        <div className="avatar">
          <Monogram />
        </div>
        <div className="hero-id">
          <h1 id="name">{profile.name}</h1>
          <p className="handle">@{profile.handle}</p>
          <p className="hero-role">
            <span>{profile.role}</span>
            <span className="sep" aria-hidden="true">
              /
            </span>
            <span>{profile.now}</span>
          </p>
          <p className="hero-meta">
            <span>
              <Icon name="pin" />
              {profile.location}
            </span>
            <span className="js-only hero-clock">
              <Icon name="clock" />
              <Clock />
            </span>
          </p>
        </div>
      </div>

      <ul className="hero-intro rise">
        {intro.map((line) => (
          <li key={line}>{rich(line)}</li>
        ))}
      </ul>

      <div className="hero-tiles rise">
        <a className="tile" href={`#${latest.id}`}>
          <span className="tile-k">Latest project</span>
          <span className="tile-title">{latest.name}</span>
          <span className="tile-text">{latest.type}</span>
          <Icon name="arrow" className="icon tile-go" />
        </a>
        <a className="tile" href="#certifications">
          <span className="tile-k">Certified by Anthropic</span>
          <span className="tile-title">Claude Developer &amp; Architect</span>
          <span className="tile-text">Two credentials, September 2026</span>
          <Icon name="arrow" className="icon tile-go" />
        </a>
      </div>

      <div className="hero-links rise">
        <a className="btn btn--primary" href={`mailto:${profile.email}`}>
          <Icon name="mail" />
          Email me
        </a>
        <Ext className="btn" href={profile.github}>
          <Icon name="github" />
          GitHub
        </Ext>
        <Ext className="btn" href={profile.linkedin}>
          <Icon name="linkedin" />
          LinkedIn
        </Ext>
        <Ext className="btn" href={profile.resume}>
          <Icon name="file" />
          Résumé
        </Ext>
        <span className="status">
          <span className="dot dot--live" aria-hidden="true" />
          {profile.availability}
        </span>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="section reveal" id="experience" tabIndex={-1} aria-labelledby="experience-title">
      <SectionHead n="01" id="experience-title">
        Experience
      </SectionHead>
      <ol className="xp">
        {experience.map((x) => (
          <li key={x.org} className={`xp-item${x.current ? " is-current" : ""}`}>
            <details className="xp-row" open={x.current}>
              <summary>
                <span className={`xp-mark${x.mark.length > 3 ? " xp-mark--long" : ""}`} aria-hidden="true">
                  {x.mark}
                </span>
                <span className="xp-main">
                  <span className="xp-org">
                    {x.org}
                    {x.current ? <span className="pill pill--live">Current</span> : <span className="pill">Completed</span>}
                  </span>
                  <span className="xp-role">
                    {x.role} · {x.where}
                  </span>
                </span>
                <span className="xp-when">
                  <time dateTime={x.datetime}>{x.start}</time> – {x.end}
                </span>
                <Icon name="chevron" className="icon chev" />
              </summary>
              <ul className="points">
                {x.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </details>
          </li>
        ))}
      </ol>

      <div className="certs" id="certifications" tabIndex={-1}>
        <h3 className="sub">Certifications</h3>
        <ul className="cert-list">
          {certificates.map((c) => (
            <li key={c.href}>
              <Ext className="cert" href={c.href}>
                <span className="cert-icon" aria-hidden="true">
                  <Icon name="badge" />
                </span>
                <span className="cert-main">
                  <span className="cert-title">{c.title}</span>
                  <span className="cert-meta">
                    {c.issuer} · {c.issued} · Credly
                  </span>
                </span>
                <Icon name="arrow" className="icon go" />
              </Ext>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function ProjectLink({ link, project }) {
  const icon = link.label === "Source" ? "github" : link.label === "Essay" ? "book" : "arrow";
  const body = (
    <>
      <Icon name={icon} />
      {link.label}
      <span className="visually-hidden">: {project}</span>
    </>
  );
  return link.internal ? (
    <a className="btn btn--sm" href={link.href}>
      {body}
    </a>
  ) : (
    <Ext className="btn btn--sm" href={link.href}>
      {body}
    </Ext>
  );
}

function Card({ project: p, n }) {
  return (
    <article className="card reveal" id={p.id} tabIndex={-1} aria-labelledby={`${p.id}-name`}>
      <div className="card-art">
        <span className="card-n" aria-hidden="true">
          {pad(n + 1)}
        </span>
        <Diagram id={p.id} />
      </div>
      <div className="card-body">
        <p className="card-type">{p.type}</p>
        <h3 className="card-name" id={`${p.id}-name`}>
          {p.name}
          {p.inProgress && <span className="pill pill--wip">In progress</span>}
        </h3>
        <p className="card-sum">{p.summary}</p>
        <ul className="tags" aria-label="Built with">
          {p.tech.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <details className="more">
          <summary>
            How it works
            <span className="visually-hidden">: {p.name}</span>
            <Icon name="chevron" className="icon chev" />
          </summary>
          <ul className="points">
            {p.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          {p.context && <p className="card-ctx">{p.context}</p>}
        </details>
        <div className="card-links">
          {p.links.map((l) => (
            <ProjectLink key={l.label} link={l} project={p.name} />
          ))}
        </div>
      </div>
    </article>
  );
}

function Projects() {
  return (
    <section className="section" id="projects" tabIndex={-1} aria-labelledby="projects-title">
      <SectionHead n="02" id="projects-title" aside={`${projects.length} projects`}>
        Projects
      </SectionHead>
      <p className="sec-intro reveal">Each one is drawn as it works, not as it looks.</p>
      <div className="cards">
        {projects.map((p, n) => (
          <Card key={p.id} project={p} n={n} />
        ))}
      </div>
    </section>
  );
}

function SkillsSection() {
  return (
    <section className="section reveal" id="skills" tabIndex={-1} aria-labelledby="skills-title">
      <SectionHead n="03" id="skills-title">
        Skills
      </SectionHead>
      <Skills />
    </section>
  );
}

function Writing() {
  return (
    <section className="section reveal" id="writing" tabIndex={-1} aria-labelledby="writing-title">
      <SectionHead n="04" id="writing-title">
        Writing
      </SectionHead>
      <ul className="posts">
        {essayList.map((e) => (
          <li key={e.slug}>
            <a className="post" href={`/essays/${e.slug}/`}>
              <span className="post-n">Essay {e.meta.number}</span>
              <span className="post-main">
                <span className="post-title">{e.meta.title}</span>
                <span className="post-sub">{e.meta.subtitle}</span>
              </span>
              <span className="post-meta">
                {e.meta.project} · {e.minutes} min
              </span>
              <Icon name="arrow" className="icon go" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function App() {
  return (
    <>
      <a href="#projects" className="skip-link">
        Skip to the projects
      </a>
      <div className="backdrop" aria-hidden="true" />
      <Header />
      <main className="wrap" id="top">
        <Hero />
        <Experience />
        <Projects />
        <SkillsSection />
        <Writing />
        <section className="section reveal" id="contact" tabIndex={-1} aria-labelledby="contact-title">
          <SectionHead n="05" id="contact-title">
            Contact
          </SectionHead>
          <Contact />
        </section>
      </main>
      <Footer />
    </>
  );
}
