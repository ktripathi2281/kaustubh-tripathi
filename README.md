# Kaustubh Tripathi · Software & AI Engineer

A personal site set out as one dark, narrow column: a short profile at the top, then experience, projects,
toolkit, writing and a way to get in touch. One accent, a warm vermilion, marks what matters: the section
numbers, the key path in each drawing, the current role.

Projects are shown by how they work, not how they look. Each card carries a small line drawing of the
system, built from its README or the résumé, that draws itself stroke by stroke as the card scrolls into
view.

React 19 + Vite, plain CSS, no UI or animation libraries. Every page is rendered to static HTML at build
time and reads in full without JavaScript; a small script then adds the motion, the clock and the form.

- **Content:** [`src/data.js`](src/data.js) holds all text, links and metadata. Essays are Markdown in
  [`content/essays/`](content/essays/).
- **The drawings:** [`src/components/Diagrams.jsx`](src/components/Diagrams.jsx), one per project. Strokes
  are timed there; [`src/styles.css`](src/styles.css) draws them when a card arrives.
- **Skills:** [`src/components/Skills.jsx`](src/components/Skills.jsx), two rows of logos that scroll past in
  opposite directions, in pure CSS. The logos come from [Simple Icons](https://simpleicons.org) (CC0) at build
  time, each brand colour lifted until it reads on the dark page; none of the icon set reaches the browser.
- **In the browser:** [`src/page.js`](src/page.js): the time in Bangalore, the copy button, cards arriving as
  they scroll in, the section in view marked in the bar, and the contact form.
- **The contact form:** [`src/components/Contact.jsx`](src/components/Contact.jsx), delivered by Web3Forms
  (the public key is in `data.js`). With JavaScript it sends in place; without, it posts as an ordinary form.
- **Styles:** [`src/styles.css`](src/styles.css). The colour tokens are at the top.
- **Type:** Geist and Geist Mono, self-hosted in [`src/fonts/`](src/fonts/).
- **Prerendering:** [`vite/prerender.js`](vite/prerender.js) fills each page's `<!--ssr:…-->` placeholder
  from [`src/entry-server.jsx`](src/entry-server.jsx), in dev and in the build.
  [`vite/markdown.js`](vite/markdown.js) turns the essays into HTML at build time.
- **Link previews:** [`cards.html`](cards.html) is a dev-only page that draws the share images in
  `public/og/` at 1200×630.

```bash
npm install
npm run dev      # local dev server
npm run build    # production build to dist/
npm run cards    # recapture public/og/*.png (needs the dev server and Chrome or Edge)
```

Deploys to Vercel as a standard Vite project.

The previous design, a hanging scroll in ink on paper, is kept at the tag `hanging-scroll-v1` and the branch
`archive/hanging-scroll`.

## Credits

- Geist and Geist Mono are under the SIL Open Font License; see [`src/fonts/OFL-Geist.txt`](src/fonts/OFL-Geist.txt).
