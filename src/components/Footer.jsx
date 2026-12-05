import Icon from "./Icons.jsx";
import { Clock, Ext } from "./ui.jsx";
import { profile } from "../data.js";

const year = new Date().getFullYear();

// The foot of every page: the ways to reach me, the time here, and the name,
// set large and fading out.
export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <p className="foot-line">{profile.lede}</p>
        <div className="foot-row">
          <span>
            © {year} {profile.name}
          </span>
          <span className="foot-place">
            <Icon name="pin" />
            Bangalore
            <Clock />
          </span>
          <span className="foot-links">
            <Ext href={profile.github} aria-label="GitHub">
              <Icon name="github" />
            </Ext>
            <Ext href={profile.linkedin} aria-label="LinkedIn">
              <Icon name="linkedin" />
            </Ext>
            <a href={`mailto:${profile.email}`} aria-label="Email">
              <Icon name="mail" />
            </a>
            <Ext href={profile.source} className="foot-source">
              Source
            </Ext>
          </span>
        </div>
      </div>
      <p className="foot-name" aria-hidden="true">
        kaustubh
      </p>
    </footer>
  );
}
