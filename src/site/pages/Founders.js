import React, { useState } from "react";
import { Link } from "react-router-dom";
import Layout, { Out } from "../Layout";
import Logo3D from "../Logo3D";
import { LINKS, STATUS } from "../links";
import { partners } from "../data/partners";

const RESULTS = [
  ["Raised", "Over $300M across 100+ companies"],
  ["Backed by", "Y Combinator, Accel, Greylock, KPCB, Lightspeed"],
  ["Acquired by", "Coinbase, Discord, Opendoor"],
  ["Founders", "Thiel Fellows and Forbes 30 Under 30"],
];

const results = (
  <div className="results">
    <dl>
      {RESULTS.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
    <Link to="/companies">See every company</Link>
  </div>
);

const TOPICS = [
  ["Results", results],
  ["The batch", "One semester with four or five startups. We run it every spring and fall."],
  [
    "Every week",
    "One-on-one mentors on Mondays. Curriculum on Wednesdays, built around what your batch needs.",
  ],
  ["Point person", "One or two of us on your side, for the whole batch and after it."],
  ["Funding", "Equity-free money for your costs, and help raising from top investors."],
  [
    "Who we look for",
    "Builders with something to show. At least one of you is a Berkeley student.",
  ],
];

export default function Founders() {
  const [selected, setSelected] = useState("Results");
  return (
    <Layout
      title="Founders"
      note={<p className="centered">{STATUS.founders}</p>}
      action={<Out href={LINKS.founderForm}>Apply</Out>}
    >
      <main className="split">
        <Logo3D />
        <div className="copy">
          <h1 className="label">FreeV Founders, our zero-equity accelerator</h1>
          <ul>
            {TOPICS.map(([name, text]) => (
              <li key={name}>
                <h2>
                  <button
                    type="button"
                    className="big"
                    aria-expanded={selected === name}
                    onClick={() => setSelected(name)}
                  >
                    {name}
                  </button>
                </h2>
                {selected === name && <div className="answer appear">{text}</div>}
              </li>
            ))}
          </ul>
        </div>
      </main>
      <h2 className="supported">Supported by</h2>
      <ul className="strip">
        {partners.map(({ name, logo, width }) => (
          <li key={name}>
            <img src={`/partners/${logo}`} alt={name} style={{ width: width * 0.75 }} />
          </li>
        ))}
      </ul>
    </Layout>
  );
}
