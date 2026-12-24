import React, { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { LINKS } from "./links";

const MENU = ["Founders", "Fellowship", "Companies", "Incubations", "Team", "Partners"];

export function Out({ href, children, ...rest }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
      {children}
    </a>
  );
}

function Clock() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);
  const zone = { timeZone: "America/Los_Angeles" };
  const date = now.toLocaleDateString("en-US", {
    ...zone, month: "2-digit", day: "2-digit", year: "numeric",
  });
  const time = now.toLocaleTimeString("en-US", {
    ...zone, hour: "numeric", minute: "2-digit", second: "2-digit",
  });
  return (
    <header className="top">
      <span>{date}</span>
      <Link to="/" className="wordmark">
        <img src="/wordmark.png" alt="Free Ventures, home" width="592" height="81" />
      </Link>
      <span className="time">{time} PT</span>
    </header>
  );
}

// Every page: clock on top, the page, then its links. "Info" swaps the links for the menu.
export default function Layout({ title, note, action, children }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    document.title = title ? `${title} | Free Ventures` : "Free Ventures";
    window.scrollTo(0, 0);
  }, [title]);

  return (
    <div className="page">
      <Clock />
      {children}
      <footer className="bottom">
        {open ? (
          <nav className="menu appear" aria-label="Main">
            {MENU.map((name) => (
              <NavLink key={name} to={`/${name.toLowerCase()}`} activeClassName="here">
                {name}
              </NavLink>
            ))}
            <Out href={LINKS.founderForm} className="apply">
              Apply
            </Out>
          </nav>
        ) : (
          note
        )}
        <div className="actions">
          {!open && action}
          <button type="button" className="link" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? "Close" : "Info"}
          </button>
        </div>
      </footer>
    </div>
  );
}
