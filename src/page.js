// Everything the pages do in the browser. They arrive fully rendered (see
// entry-server.jsx), so this only adds: the time in Bangalore, the copy
// button, sections and cards arriving as they scroll in (their diagrams
// drawing themselves), the section in view marked in the bar, and the contact
// form sent in place. Without JavaScript every part is simply there.

const root = document.documentElement;
const motion = root.classList.contains("motion");

// Addresses from earlier designs, so links shared before still land.
const ALIASES = {
  opening: "top",
  plates: "projects",
  works: "projects",
  about: "experience",
  statement: "experience",
  chronology: "experience",
  certificates: "certifications",
  enquiries: "contact",
};
const alias = ALIASES[decodeURIComponent(location.hash.slice(1))];
if (alias) document.getElementById(alias)?.scrollIntoView();

// The time in Bangalore, to the minute.
const clocks = document.querySelectorAll("[data-clock]");
if (clocks.length) {
  const format = new Intl.DateTimeFormat("en-US", { hour: "2-digit", minute: "2-digit", hour12: true, timeZone: "Asia/Kolkata" });
  const tick = () => {
    const now = new Date();
    const text = format.format(now);
    clocks.forEach((c) => {
      c.textContent = text;
      c.dateTime = now.toISOString();
    });
    setTimeout(tick, 60_000 - (Date.now() % 60_000) + 50);
  };
  tick();
}

// Copy the email address.
for (const button of document.querySelectorAll("[data-copy]")) {
  const label = button.getAttribute("aria-label");
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      button.classList.add("is-done");
      button.setAttribute("aria-label", "Copied");
      setTimeout(() => {
        button.classList.remove("is-done");
        button.setAttribute("aria-label", label);
      }, 1800);
    } catch {
      location.href = `mailto:${button.dataset.copy}`;
    }
  });
}

// The bar gains a border once the page has scrolled.
const header = document.querySelector(".site-header");
const onScroll = () => header?.classList.toggle("is-scrolled", scrollY > 8);
addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Sections and cards arrive once, as a fifth of them comes into view; a
// card's diagram draws itself then (styles.css, Diagrams).
if (motion) {
  const arrivals = new IntersectionObserver(
    (entries) => {
      for (const en of entries) {
        if (!en.isIntersecting) continue;
        en.target.classList.add("is-here");
        arrivals.unobserve(en.target);
      }
    },
    { threshold: 0.2, rootMargin: "0px 0px -6% 0px" }
  );
  document.querySelectorAll(".reveal").forEach((el) => arrivals.observe(el));
}

// Mark the section in view in the bar.
const links = new Map([...document.querySelectorAll("[data-nav]")].map((a) => [a.dataset.nav, a]));
if (links.size) {
  const sections = [...links.keys()].map((id) => document.getElementById(id)).filter(Boolean);
  const inView = new Set();
  const spy = new IntersectionObserver(
    (entries) => {
      for (const en of entries) en.isIntersecting ? inView.add(en.target.id) : inView.delete(en.target.id);
      const current = sections.find((s) => inView.has(s.id))?.id;
      links.forEach((a, id) => (id === current ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current")));
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );
  sections.forEach((s) => spy.observe(s));
}

// The contact form (components/Contact.jsx), sent in place through
// Web3Forms. If it can't be sent, the words stay where they were written.
const form = document.querySelector("form[data-letter]");
form?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const data = new FormData(form);
  const status = form.querySelector(".form-status");
  const send = form.querySelector(".form-send");
  const name = String(data.get("name")).trim();
  const email = String(data.get("email")).trim();
  const topic = String(data.get("regarding"));

  const sent = () => {
    form.querySelector(".form-note").textContent = `Thank you, ${name}. I’ll write back to ${email} soon.`;
    form.classList.add("is-sent");
    form.querySelector(".form-done").focus({ preventScroll: true });
  };
  if (data.get("botcheck")) return sent();

  send.disabled = true;
  status.textContent = "Sending…";
  try {
    const res = await fetch(form.action, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: data.get("access_key"),
        subject: `${topic}: a message from ${name}`,
        from_name: name,
        name,
        email,
        replyto: email,
        regarding: topic,
        message: String(data.get("message")).trim(),
      }),
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok || !json.success) throw new Error(json.message || `HTTP ${res.status}`);
    status.textContent = "";
    sent();
  } catch {
    const address = document.querySelector(".email")?.getAttribute("href") || "";
    status.replaceChildren(
      "It couldn’t be sent just now. Your message is still here: try again, or ",
      Object.assign(document.createElement("a"), { href: address, textContent: "email me directly" }),
      "."
    );
    send.disabled = false;
  }
});
