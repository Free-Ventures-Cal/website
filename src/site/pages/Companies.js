import React, { useState } from "react";
import Layout, { Out } from "../Layout";
import Logo3D from "../Logo3D";
import { LINKS } from "../links";
import { batches } from "../data/companies";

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
          {companies.map((c) => (
            <li key={c.name}>
              <h3>
                {c.url ? <Out href={c.url}>{c.name}</Out> : <span>{c.name}</span>}
                {c.tag && <span className="tag">{c.tag}</span>}
              </h3>
              <p>{c.line}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default function Companies() {
  const [scrolled, setScrolled] = useState(false);
  return (
    <Layout title="Companies" action={<Out href={LINKS.founderForm}>Apply</Out>}>
      <main className="split wide">
        <Logo3D />
        <div className="copy">
          <h1 className="label">Our companies, batch by batch</h1>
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
