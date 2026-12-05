import Header from "./Header.jsx";
import Icon from "./Icons.jsx";

// Vercel serves 404.html for any address that isn't one.
export default function NotFound() {
  return (
    <>
      <div className="backdrop" aria-hidden="true" />
      <Header home={false} />
      <main className="wrap lost">
        <p className="lost-code">404</p>
        <h1>This page doesn’t exist.</h1>
        <p className="lost-text">The address may have changed, or it may never have been here.</p>
        <a className="btn btn--primary" href="/">
          <Icon name="back" />
          Back home
        </a>
      </main>
    </>
  );
}
