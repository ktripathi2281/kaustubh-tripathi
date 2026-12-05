import Icon from "./Icons.jsx";
import { profile } from "../data.js";

const nav = [
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "writing", label: "Writing" },
  { id: "contact", label: "Contact" },
];

// A slim bar that stays at the top: the mark, the four sections, the résumé.
// src/page.js marks the section in view.
export default function Header({ home = true }) {
  const base = home ? "" : "/";
  return (
    <header className="site-header">
      <div className="bar">
        <a className="brand" href={home ? "#top" : "/"} aria-label={`${profile.name}, home`}>
          <span className="brand-mark" aria-hidden="true">
            k
          </span>
          <span className="brand-name" aria-hidden="true">
            kaustubh
          </span>
        </a>
        <nav className="nav" aria-label="Primary">
          {nav.map((item) => (
            <a key={item.id} href={`${base}#${item.id}`} data-nav={item.id}>
              {item.label}
            </a>
          ))}
        </nav>
        <a className="btn btn--sm bar-resume" href={profile.resume} target="_blank" rel="noreferrer">
          <Icon name="file" />
          Résumé
        </a>
      </div>
    </header>
  );
}
