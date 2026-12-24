import React, { useState } from "react";
import Layout, { Out } from "../Layout";
import PixelLogos from "../PixelLogos";
import { batches, exits } from "../data/companies";

function Company({ name, line, tag, url, acquired, batch }) {
  const buyer = acquired && `Acquired by ${acquired[0]}${batch ? ` in ${acquired[1]}` : ""}`;
  return (
    <li>
      <h3>
        {url ? <Out href={url}>{name}</Out> : <span>{name}</span>}
        <span className="tag">{(batch ? [buyer] : [tag, buyer]).filter(Boolean).join(", ")}</span>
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

const VIEWS = ["Batches", "Exits"];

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
            {VIEWS.map((name) => (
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
            aria-label={view === "Exits" ? "Companies that were acquired" : "Batches, newest first"}
            tabIndex={0}
          >
            {view === "Exits" ? (
              <ul className="companies appear">
                {exits.map((company) => (
                  <Company key={company.name} {...company} />
                ))}
              </ul>
            ) : (
              batches.map((batch) => <Batch key={batch.name} {...batch} />)
            )}
          </div>
        </div>
      </main>
    </Layout>
  );
}
