import React, { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { LINKS } from "./links";

const MENU = ["Founders", "Team", "Portfolio", "Fellowship", "Incubations", "Partners", "Contact"];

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
        <img src={`${process.env.PUBLIC_URL}/wordmark.png`} alt="Free Ventures, home" width="592" height="81" />
      </Link>
      <span className="time">{time} PT</span>
    </header>
  );
}

export function Menu() {
  return (
    <nav className="menu" aria-label="Main">
      {MENU.map((name) => (
        <NavLink key={name} to={`/${name.toLowerCase()}`} activeClassName="here">
          {name}
        </NavLink>
      ))}
      <Out href={LINKS.founderForm} className="apply">
        Apply
      </Out>
    </nav>
  );
}

export function Socials() {
  return (
    <p className="socials">
      <Out href={LINKS.linkedin}>LinkedIn</Out>
      <Out href={LINKS.x}>X</Out>
      <Out href={LINKS.instagram}>Instagram</Out>
    </p>
  );
}

// Every page: clock on top, the page, then the menu, which stays at the bottom of the screen.
// The landing page sets menu={false} and shows it behind its INFO button instead.
export default function Layout({ title, note, action, menu = true, children }) {
  useEffect(() => {
    document.title = title ? `${title} | Free Ventures` : "Free Ventures";
    window.scrollTo(0, 0);
  }, [title]);

  return (
    <div className="page">
      <Clock />
      {children}
      {(note || action) && (
        <div className="bottom">
          {note}
          {action}
        </div>
      )}
      {menu && <Menu />}
    </div>
  );
}
