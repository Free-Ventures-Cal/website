import React, { useState } from "react";
import Layout, { Out } from "../Layout";
import { batches } from "../data/companies";
import { berkeleyFounders } from "../data/berkeleyFounders";

// "The next:" stays put while the logos slide past it. The list is drawn twice so it loops.
function TheNext() {
  const [paused, setPaused] = useState(false);
  return (
    <section className={paused ? "next paused" : "next"} aria-label="The next">
      <h1 className="headline">The next:</h1>
      <div className="rail">
        <div className="run">
          {[false, true].map((copy) => (
            <ul key={String(copy)} aria-hidden={copy}>
              {berkeleyFounders.map(({ name, logo, height, wordmark }) => (
                <li key={name}>
                  <img src={`/berkeley/${logo}`} alt={wordmark ? name : ""} style={{ height }} />
                  {!wordmark && name}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <p>All started by Berkeley founders.</p>
      <button type="button" className="link pause" onClick={() => setPaused(!paused)}>
        {paused ? "Play" : "Pause"}
      </button>
    </section>
  );
}

function Batch({ name, companies }) {
  const [open, setOpen] = useState(false);
  return (
    <section>
      <h3>
        <button type="button" className="big" aria-expanded={open} onClick={() => setOpen(!open)}>
          {name}
        </button>
      </h3>
      {open && (
        <ul className="companies appear">
          {companies.map((c) => (
            <li key={c.name}>
              <h4>
                {c.url ? <Out href={c.url}>{c.name}</Out> : <span>{c.name}</span>}
                {c.tag && <span className="tag">{c.tag}</span>}
              </h4>
              <p>{c.line}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default function Portfolio() {
  const [scrolled, setScrolled] = useState(false);
  return (
    <Layout title="Portfolio">
      <main className="portfolio">
        <TheNext />
        <h2 className="label">Our companies, batch by batch</h2>
        <div
          className={scrolled ? "batches scrolled" : "batches"}
          onScroll={(e) => setScrolled(e.currentTarget.scrollTop > 8)}
          role="region"
          aria-label="Batches, newest first"
          tabIndex={0}
        >
          {batches.map((batch) => (
            <Batch key={batch.name} {...batch} />
          ))}
        </div>
      </main>
    </Layout>
  );
}
