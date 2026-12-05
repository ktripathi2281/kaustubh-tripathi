import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import Icon from "./Icons.jsx";
import { Monogram } from "./ui.jsx";
import { profile, projects } from "../data.js";

// `essay` comes from content/essays/<slug>.md, turned into HTML at build
// time by vite/markdown.js.
export default function EssayPage({ essay, slug }) {
  const { meta, html, words } = essay;
  const minutes = Math.max(1, Math.round(words / 230));
  const project = projects.find((p) => p.id === (meta.plate || slug));

  return (
    <>
      <a href="#essay" className="skip-link">
        Skip to the essay
      </a>
      <div className="backdrop" aria-hidden="true" />
      <Header home={false} />

      <main className="wrap essay" id="essay" tabIndex={-1}>
        <article aria-labelledby="essay-title">
          <a className="back" href="/#writing">
            <Icon name="back" />
            All writing
          </a>
          <header className="essay-head">
            <p className="essay-kicker">
              Essay {meta.number} · {meta.project}
            </p>
            <h1 id="essay-title">{meta.title}</h1>
            {meta.subtitle && <p className="essay-sub">{meta.subtitle}</p>}
            <p className="essay-meta">
              <Monogram className="monogram--sm" />
              <span>
                {profile.name}
                {meta.with && <> with {meta.with}</>}
              </span>
              <span aria-hidden="true">·</span>
              <span>{minutes} min read</span>
              {/^draft/i.test(meta.status || "") && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="pill pill--wip">Draft</span>
                </>
              )}
            </p>
          </header>

          <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />

          <footer className="essay-end">
            <a className="btn" href="/#writing">
              <Icon name="back" />
              All writing
            </a>
            {project && (
              <a className="btn" href={`/#${project.id}`}>
                {project.name}, the project
                <Icon name="arrow" />
              </a>
            )}
          </footer>
        </article>
      </main>
      <Footer />
    </>
  );
}
