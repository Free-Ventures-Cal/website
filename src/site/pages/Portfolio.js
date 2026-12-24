import React, { useState } from "react";
import Layout, { Out } from "../Layout";
import PixelLogos from "../PixelLogos";
import { batches } from "../data/companies";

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
        <div className="next">
          <h1 className="headline">The next:</h1>
          <PixelLogos />
          <p>Companies started by Berkeley founders.</p>
        </div>
        <div className="ours">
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
        </div>
      </main>
    </Layout>
  );
}
