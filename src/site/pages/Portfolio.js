import React, { useState } from "react";
import Layout, { Out } from "../Layout";
import PixelLogos from "../PixelLogos";
import { batches, exits, topRaises } from "../data/companies";

// "batch" is only passed under Exits and Top raises, where it isn't already the heading.
function Company({ name, line, tag, url, acquired, raised, batch }) {
  const news = acquired
    ? `Acquired by ${acquired[0]}${batch ? ` in ${acquired[1]}` : ""}`
    : raised && `Raised $${raised}M+`;
  return (
    <li>
      <h3>
        {url ? <Out href={url}>{name}</Out> : <span>{name}</span>}
        <span className="tag">{(batch ? [news] : [tag, news]).filter(Boolean).join(", ")}</span>
      </h3>
      <p>{line}</p>
      {batch && <p className="from">{[batch, tag].filter(Boolean).join(", ")}</p>}
    </li>
  );
}

function Batch({ name, companies }) {
  const [open, setOpen] = useState(false);
  return (
    <section>
      <h2>
        <button type="button" className="big" aria-expanded={open} onClick={() => setOpen(!open)}>
          {name}
        </button>
      </h2>
      {open && (
        <ul className="companies appear">
          {companies.map((company) => (
            <Company key={company.name} {...company} />
          ))}
        </ul>
      )}
    </section>
  );
}

const VIEWS = {
  Batches: "Batches, newest first",
  Exits: "Companies that were acquired",
  "Top raises": "Companies that raised the most",
};

export default function Portfolio() {
  const [view, setView] = useState("Batches");
  const [scrolled, setScrolled] = useState(false);
  return (
    <Layout title="Portfolio">
      <main className="portfolio">
        <div className="next">
          <h1 className="headline">The next:</h1>
          <PixelLogos />
          <p>Companies started by Berkeley founders.</p>
        </div>
        <div className="ours">
          <div className="views" role="group" aria-label="Our companies">
            {Object.keys(VIEWS).map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={view === name}
                onClick={() => {
                  setView(name);
                  setScrolled(false);
                }}
              >
                {name}
              </button>
            ))}
          </div>
          <div
            key={view}
            className={scrolled ? "batches scrolled" : "batches"}
            onScroll={(e) => setScrolled(e.currentTarget.scrollTop > 8)}
            role="region"
            aria-label={VIEWS[view]}
            tabIndex={0}
          >
            {view === "Batches" ? (
              batches.map((batch) => <Batch key={batch.name} {...batch} />)
            ) : (
              <ul className="companies appear">
                {(view === "Exits" ? exits : topRaises).map((company) => (
                  <Company key={company.name} {...company} />
                ))}
              </ul>
            )}
          </div>
        </div>
      </main>
    </Layout>
  );
}
