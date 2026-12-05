// Small pieces shared by the pages.

// A link that leaves the site, in a new tab.
export function Ext({ href, children, ...props }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" {...props}>
      {children}
    </a>
  );
}

// "Plain **bold** plain" → text with the starred words in <strong>.
export function rich(text) {
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));
}

// A section's heading: its number, its name, a hairline, and an optional note.
export function SectionHead({ n, id, children, aside }) {
  return (
    <div className="sec-head">
      <span className="sec-n" aria-hidden="true">
        {n}
      </span>
      <h2 id={id}>{children}</h2>
      <span className="sec-rule" aria-hidden="true" />
      {aside && <span className="sec-aside">{aside}</span>}
    </div>
  );
}

// The initials, standing in for a photo.
export function Monogram({ className = "" }) {
  return (
    <span className={`monogram ${className}`} aria-hidden="true">
      KT
    </span>
  );
}

// The time in Bangalore, filled in and kept current by src/page.js. Shown
// only when JavaScript runs, since a time rendered at build would be wrong.
export function Clock() {
  return (
    <span className="clock js-only">
      <time data-clock>--:--</time> IST
    </span>
  );
}
