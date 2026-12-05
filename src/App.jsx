import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Intro, { REVEAL } from "./components/Intro.jsx";
import Diagram from "./components/Diagrams.jsx";
import { Horizon } from "./components/InkLine.jsx";
import { NumeralSeal, Title, VerticalLabel } from "./components/marks.jsx";
import { about, certificates, essays, profile, projects, timeline, toolkit } from "./data.js";
import { ja, numerals, titles } from "./ja.js";

const year = new Date().getFullYear();

function Ext({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  );
}

function Opening() {
  return (
    <section
      className="scene scene--opening"
      id="opening"
      tabIndex={-1}
      aria-labelledby="name"
      style={{ "--intro-reveal": `${REVEAL}ms` }}
    >
      <div className="above reveal">
        <div className="head">
          <VerticalLabel text={ja.works} />
          <div className="text">
            <p className="label">
              Selected works · {profile.since}–{year}
            </p>
            <Title as="h1" ja={titles.name} className="name" id="name">
              {profile.name}
            </Title>
            <p className="label">
              {profile.role} · {profile.location}
            </p>
            <p className="sentence">{profile.lede}</p>
          </div>
        </div>
      </div>
      <Ledger />
      <Horizon seed={101} />
      <div className="below reveal opening-below">
        <ul className="links">
          <li>
            <Ext href={profile.resume}>Résumé</Ext>
          </li>
          <li>
            <a href={`mailto:${profile.email}`}>Email</a>
          </li>
          <li>
            <Ext href={profile.github}>GitHub</Ext>
          </li>
          <li>
            <Ext href={profile.linkedin}>LinkedIn</Ext>
          </li>
        </ul>
        <p className="label hint">
          Scroll <span aria-hidden="true">↓</span>
        </p>
      </div>
      <Index />
    </section>
  );
}

// Beside the name on a wide screen (under it on a phone): where I am now, in
// four short lines, like the colophon of a catalogue.
function Ledger() {
  return (
    <aside className="ledger reveal" aria-label="At a glance">
      <dl>
        <div>
          <dt className="label">Now</dt>
          <dd>{profile.now}</dd>
        </div>
        <div>
          <dt className="label">Certified</dt>
          <dd>
            {certificates.map((c, i) => (
              <span key={c.href}>
                {i > 0 && " and "}
                <Ext href={c.href}>{i ? c.title.replace(/^Claude Certified /, "") : c.title}</Ext>
              </span>
            ))}
            , by Anthropic
          </dd>
        </div>
        <div>
          <dt className="label">Writing</dt>
          <dd>
            {essays.map((e, i) => (
              <span key={e.slug}>
                {i > 0 && ", "}
                <a href={`/essays/${e.slug}/`}>{e.title}</a>
              </span>
            ))}
          </dd>
        </div>
        <div>
          <dt className="label">Open to</dt>
          <dd>Software &amp; AI engineering roles</dd>
        </div>
      </dl>
    </aside>
  );
}

// Under the opening's line: every work in the scroll, by its numeral, as a
// table of contents.
function Index() {
  return (
    <nav className="below reveal index" aria-label="The works">
      <ol>
        {projects.map((p, n) => (
          <li key={p.id}>
            <a href={`#${p.id}`}>
              <span className="index-n" lang="ja" aria-hidden="true">
                {numerals[n]}
              </span>
              <span className="index-text">
                <span className="index-name">{p.name}</span>
                <span className="index-type">{p.type}</span>
              </span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

// The stack and three points, set out in full beside the diagram on a wide
// screen; a phone opens them from Details instead (styles.css, .facts).
function Facts({ project: p }) {
  return (
    <div className="facts">
      <dl className="more-facts">
        <div>
          <dt className="label">Built with</dt>
          <dd>{p.stack}</dd>
        </div>
        {p.context && (
          <div>
            <dt className="label">Context</dt>
            <dd>{p.context}</dd>
          </div>
        )}
      </dl>
      <ul className="more-points">
        {p.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </div>
  );
}

// The stack and three points, closed until asked for. A native disclosure, so
// it opens without JavaScript and screen readers announce it as expandable.
function Details({ project: p }) {
  return (
    <details className="more">
      <summary className="label">
        <span className="more-label">Details</span>
        <span className="visually-hidden">: {p.name}</span>
      </summary>
      <div className="more-body">
        <dl className="more-facts">
          <div>
            <dt className="label">Built with</dt>
            <dd>{p.stack}</dd>
          </div>
          {p.context && (
            <div>
              <dt className="label">Context</dt>
              <dd>{p.context}</dd>
            </div>
          )}
        </dl>
        <ul className="more-points">
          {p.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </div>
    </details>
  );
}

function Work({ project: p, n }) {
  return (
    <section className="scene scene--work" id={p.id} tabIndex={-1} aria-labelledby={`${p.id}-name`}>
      <div className="above reveal">
        <p className="label">{p.type}</p>
        <Title as="h2" ja={titles[p.id]} className="title" id={`${p.id}-name`}>
          {p.name}
        </Title>
        <p className="summary">{p.summary}</p>
        {p.inProgress && (
          <p className="label status">
            <span className="ja-inline" lang="ja" aria-hidden="true">
              {ja.inProgress}
            </span>
            In progress
          </p>
        )}
        <Facts project={p} />
        <Details project={p} />
      </div>
      <Diagram id={p.id} />
      <Horizon seed={211 + n * 37}>
        <NumeralSeal numeral={numerals[n]} />
      </Horizon>
      <div className="below reveal">
        <ul className="links">
          {p.links.map((l) => (
            <li key={l.label}>
              {l.internal ? (
                <a href={l.href}>
                  {l.label}
                  <span className="visually-hidden">: {p.name}</span>
                </a>
              ) : (
                <Ext href={l.href}>
                  {l.label}
                  <span className="visually-hidden">: {p.name}</span>
                </Ext>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// One point on the timeline: a dot on the line, the line on to the next point
// (heavier through a stretch of time), and what happened.
function Moment({ moment: m, last }) {
  return (
    <li className={`tl-item${m.span ? " tl-item--span" : ""}${m.now ? " tl-item--now" : ""}`}>
      <span className="tl-node" aria-hidden="true">
        <svg viewBox="0 0 12 12" focusable="false">
          <circle cx="6" cy="6" r="4.6" />
        </svg>
      </span>
      {!last && <span className="tl-line" aria-hidden="true" />}
      <p className="tl-when label">{m.datetime ? <time dateTime={m.datetime}>{m.when}</time> : m.when}</p>
      <div className="tl-body">
        <p className="tl-what">{m.what}</p>
        {m.where && <p className="tl-where">{m.where}</p>}
        {m.points && (
          <ul className="tl-points">
            {m.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        )}
        {m.certificates && (
          <ul className="tl-certs">
            {certificates.map((c) => (
              <li key={c.href}>
                <Ext href={c.href}>{c.title}</Ext>
              </li>
            ))}
          </ul>
        )}
        {m.now && (
          <ul className="links tl-links">
            <li>
              <a href="#contact">Write to me</a>
            </li>
          </ul>
        )}
      </div>
    </li>
  );
}

function Background() {
  return (
    <section className="scene scene--about" id="about" tabIndex={-1} aria-labelledby="about-title">
      <div className="above reveal">
        <div className="head">
          <VerticalLabel text={ja.background} />
          <div className="text">
            <h2 className="label" id="about-title">
              Background
            </h2>
            <p className="about-intro">{about}</p>
            <div className="about-grid">
              <ol className="timeline">
                {timeline.map((m, i) => (
                  <Moment key={m.when} moment={m} last={i === timeline.length - 1} />
                ))}
              </ol>
              <section className="toolkit" aria-labelledby="toolkit-title">
                <h3 className="label" id="toolkit-title">
                  Toolkit
                </h3>
                <dl>
                  {toolkit.map(([kind, tools]) => (
                    <div key={kind}>
                      <dt className="label">{kind}</dt>
                      <dd>{tools}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            </div>
          </div>
        </div>
      </div>
      <Horizon seed={977} />
    </section>
  );
}

export default function App() {
  return (
    <>
      <a href="#opening" className="skip-link">
        Skip to the works
      </a>
      <Header />
      <main>
        <Opening />
        {projects.map((p, n) => (
          <Work key={p.id} project={p} n={n} />
        ))}
        <Background />
      </main>
      <Footer />
      <Intro />
    </>
  );
}
