import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Diagram from "./components/Diagrams.jsx";
import { Monogram } from "./components/ui.jsx";
import { profile, projects } from "./data.js";
import { parse } from "./lib/frontmatter.js";
import "./styles.css";
import "./cards.css";

// The link-preview images in public/og/, one per page (1200×630): the dark
// page, the name or the essay's title, and a drawing of the project beside it.
// A dev-only page: with `npm run dev` running, `npm run cards` captures each
// card as public/og/<id>.png. /cards.html shows them all; ?card=<id> shows one.
const sources = import.meta.glob("../content/essays/*.md", { query: "?raw", import: "default", eager: true });
const essays = Object.entries(sources).map(([path, source]) => ({
  slug: path.match(/([\w-]+)\.md$/)[1],
  meta: parse(source).meta,
}));

function Card({ id, drawing, label, children }) {
  return (
    <section className="og" id={`card-${id}`}>
      <div className="og-top">
        <span className="og-brand">
          <span className="brand-mark" aria-hidden="true">
            k
          </span>
          {profile.site.replace(/^https?:\/\//, "")}
        </span>
      </div>
      <div className="og-text">{children}</div>
      <figure className="og-art">
        <span className="og-art-label">{label}</span>
        <Diagram id={drawing} />
      </figure>
    </section>
  );
}

function Cards() {
  const only = new URLSearchParams(location.search).get("card");
  const cards = [
    {
      id: "home",
      drawing: projects[0].id,
      label: projects[0].name,
      body: (
        <>
          <div className="avatar og-avatar">
            <Monogram />
          </div>
          <h1 className="og-name">{profile.name}</h1>
          <p className="og-role">{profile.role}</p>
          <p className="og-sub">
            {profile.now} · {profile.location}
          </p>
        </>
      ),
    },
    ...essays.map(({ slug, meta }) => {
      const project = projects.find((p) => p.id === (meta.plate || slug));
      return {
        id: slug,
        drawing: project?.id,
        label: project?.name,
        body: (
          <>
            <p className="og-kicker">
              Essay {meta.number} · {meta.project}
            </p>
            <h1 className="og-title">{meta.title}</h1>
            <p className="og-sub">{meta.subtitle}</p>
            <p className="og-by">
              <Monogram className="og-by-mark" />
              {profile.name}
            </p>
          </>
        ),
      };
    }),
  ];

  return (
    <main className={`og-sheet${only ? " og-sheet--one" : ""}`}>
      {cards
        .filter((c) => !only || c.id === only)
        .map((c) => (
          <Card key={c.id} id={c.id} drawing={c.drawing} label={c.label}>
            {c.body}
          </Card>
        ))}
    </main>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Cards />
  </StrictMode>
);
