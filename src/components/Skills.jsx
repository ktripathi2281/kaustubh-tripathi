import * as icons from "simple-icons";
import { practices, skills } from "../data.js";

// Two rows of skills, each a logo and a name, scrolling past in opposite
// directions and pausing under the pointer (styles.css, Skills). Each row is
// written twice so it can loop without a seam; screen readers hear it once.
// Rendered only at build time, so the icon set never reaches the browser.

// The page's background, which every logo must stand out against.
const BG = [0x0b, 0x0b, 0x0c];

const luminance = (rgb) => {
  const [r, g, b] = rgb.map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

// A brand's own colour, lifted toward white until it reads on the dark page
// (3:1, the WCAG minimum for graphics). Black-and-white logos take the
// page's light grey instead.
function readable(hex) {
  const rgb = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
  if (Math.max(...rgb) - Math.min(...rgb) < 24) return "#c9c9cf";
  for (let t = 0; t <= 1; t += 0.05) {
    const mixed = rgb.map((c) => Math.round(c + (255 - c) * t));
    if (contrast(mixed, BG) >= 3.2) return `rgb(${mixed.join(" ")})`;
  }
  return "#ededef";
}

const iconFor = (slug) => slug && icons[`si${slug[0].toUpperCase()}${slug.slice(1)}`];

// Each logo is drawn once, as a symbol, and every copy of it points there.
function Symbols() {
  const used = skills.flat().map(([, slug]) => [slug, iconFor(slug)]).filter(([, icon]) => icon);
  return (
    <svg className="skill-symbols" aria-hidden="true" focusable="false">
      {used.map(([slug, icon]) => (
        <symbol key={slug} id={`si-${slug}`} viewBox="0 0 24 24">
          <path d={icon.path} />
        </symbol>
      ))}
      <symbol id="si-plain" viewBox="0 0 24 24">
        <rect x="4" y="4" width="16" height="16" rx="4" />
      </symbol>
    </svg>
  );
}

function Logo({ slug }) {
  const icon = iconFor(slug);
  return (
    <span className="skill-mark" aria-hidden="true">
      <svg viewBox="0 0 24 24" style={icon ? { fill: readable(icon.hex) } : undefined}>
        <use href={icon ? `#si-${slug}` : "#si-plain"} />
      </svg>
    </span>
  );
}

function Row({ items, reverse }) {
  const list = items.map(([name, slug]) => (
    <li className="skill" key={name}>
      <Logo slug={slug} />
      {name}
    </li>
  ));
  return (
    <div className={`marquee${reverse ? " marquee--reverse" : ""}`} style={{ "--dur": `${items.length * 3.6}s` }}>
      <div className="marquee-track">
        <ul className="marquee-list">{list}</ul>
        <ul className="marquee-list marquee-copy" aria-hidden="true">
          {list}
        </ul>
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <>
      <div className="skills">
        <Symbols />
        {skills.map((row, i) => (
          <Row key={i} items={row} reverse={i % 2 === 1} />
        ))}
      </div>
      <p className="practices">
        <span className="practices-k">With models:</span>{" "}
        {practices.map((p, i) => (
          <span key={p}>
            <span className="practice">
              {p}
              {i < practices.length - 1 && <span className="practices-sep"> ·</span>}
            </span>{" "}
          </span>
        ))}
      </p>
    </>
  );
}
