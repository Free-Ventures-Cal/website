import React from "react";
import { Out } from "./Layout";

// The building blocks shared by the Founders and Fellowship pages.

// The top of the page: title and intro on the left, the big Apply button on the right.
export const Header = ({ title, form, status, children }) => (
  <header className="masthead">
    <div>
      <h1 className="headline">{title}</h1>
      <p className="intro">{children}</p>
    </div>
    <div className="apply-now">
      <Out href={form}>Apply</Out>
      {status && <p>{status}</p>}
    </div>
  </header>
);

// Key facts in one line, such as length and time.
export const Facts = ({ items }) => (
  <dl className="facts">
    {items.map(([label, value]) => (
      <div key={label}>
        <dt>{label}</dt>
        <dd>{value}</dd>
      </div>
    ))}
  </dl>
);

// A titled part of the page: the title on the left, the content on the right.
export const Section = ({ title, children }) => (
  <section className="part">
    <h2>{title}</h2>
    <div>{children}</div>
  </section>
);

// A list with one short topic per line.
export const Rows = ({ items }) => (
  <ul className="rows">
    {items.map(([name, text]) => (
      <li key={name}>
        <h3>{name}</h3>
        <p>{text}</p>
      </li>
    ))}
  </ul>
);
