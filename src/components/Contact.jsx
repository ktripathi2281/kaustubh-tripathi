import Icon from "./Icons.jsx";
import { profile } from "../data.js";

const TOPICS = ["A role", "A collaboration", "Just saying hi"];

// The contact card: the address, with a copy button, and a short form that
// Web3Forms delivers to the inbox behind the public key in data.js. With
// JavaScript, src/page.js sends it in place and shows the reply; without, it
// posts as an ordinary form and Web3Forms returns the visitor to /#sent.
export default function Contact() {
  return (
    <div className="contact">
      <div className="contact-intro">
        <p className="contact-lead">Let’s build something dependable.</p>
        <p className="contact-text">
          {profile.availability}. Email is quickest, or send a note from here.
        </p>
        <div className="email-row">
          <a className="email" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <button type="button" className="btn btn--icon js-only" data-copy={profile.email} aria-label="Copy email address">
            <Icon name="copy" className="icon icon-copy" />
            <Icon name="check" className="icon icon-done" />
          </button>
        </div>
      </div>

      <form className="form" action="https://api.web3forms.com/submit" method="POST" aria-label="Send a message" data-letter>
        <input type="hidden" name="access_key" value={profile.letterKey} />
        <input type="hidden" name="subject" value="A message from your portfolio" />
        <input type="hidden" name="from_name" value={profile.site.replace(/^https?:\/\//, "")} />
        <input type="hidden" name="redirect" value={`${profile.site}/#sent`} />
        {/* Bots fill in the hidden box; people never see it. */}
        <input type="checkbox" name="botcheck" className="trap" tabIndex={-1} autoComplete="off" aria-hidden="true" />

        <fieldset className="topics">
          <legend className="field-label">Regarding</legend>
          <div className="topics-list">
            {TOPICS.map((topic, i) => (
              <label key={topic} className="topic">
                <input type="radio" name="regarding" value={topic} defaultChecked={i === 0} />
                <span>{topic}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="form-row">
          <label className="field">
            <span className="field-label">Name</span>
            <input type="text" name="name" required maxLength={100} autoComplete="name" />
          </label>
          <label className="field">
            <span className="field-label">Email</span>
            <input type="email" name="email" required maxLength={200} autoComplete="email" placeholder="you@example.com" />
          </label>
        </div>

        <label className="field">
          <span className="field-label">Message</span>
          <textarea name="message" rows={5} required minLength={10} maxLength={4000} placeholder="What’s on your mind?" />
        </label>

        <div className="form-foot">
          <button type="submit" className="btn btn--primary form-send">
            <Icon name="send" />
            Send message
          </button>
          <p className="form-status" role="status" aria-live="polite" />
        </div>

        {/* Shown in place of the form once it is sent (src/page.js). */}
        <div className="form-done" tabIndex={-1}>
          <span className="done-mark" aria-hidden="true">
            <Icon name="check" />
          </span>
          <div>
            <p className="done-title">Message sent.</p>
            <p className="form-note" />
          </div>
        </div>
      </form>

      {/* Without JavaScript, Web3Forms returns the visitor here. */}
      <p className="form-sent" id="sent">
        Message sent. Thank you; I’ll write back soon.
      </p>
    </div>
  );
}
