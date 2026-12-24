import React, { useState } from "react";
import { Link } from "react-router-dom";
import Layout from "../Layout";
import Logo3D from "../Logo3D";
import { STATUS } from "../links";
import { partners } from "../data/partners";
import { numbers, logos } from "../data/results";

const results = (
  <div className="results">
    <ul className="numbers">
      {numbers.map(([number, label]) => (
        <li key={label}>
          <strong>{number}</strong> {label}
        </li>
      ))}
    </ul>
    <dl>
      {logos.map(({ label, items }) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>
            {items.map(({ name, logo, width }) => (
              <img key={name} src={`/results/${logo}`} alt={name} style={{ width }} />
            ))}
          </dd>
        </div>
      ))}
    </dl>
    <Link to="/portfolio">See every company</Link>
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

const FACTS = [
  ["Length", "10 to 12 weeks"],
  ["Time", "About 5 hours a week"],
  ["Sessions", "Mon and Wed, 6 to 8 PM"],
  ["Equity", "We take none"],
];

const DETAILS = [
  [
    "Mentors who have done it",
    "Each Monday you rotate through one-on-one time with four or five mentors. They include founders who have sold or listed companies, and partners at venture firms.",
  ],
  [
    "Curriculum for your batch",
    "On Wednesdays, experts cover what this group needs most, such as design, product, user interviews or sales.",
  ],
  [
    "Someone in your corner",
    "Your point person gives honest feedback, works through problems with you and finds the right introductions.",
  ],
  [
    "Legal and banking help",
    "Cooley and SVB help you incorporate, open a business account and split equity between founders.",
  ],
  [
    "Any industry, any stage",
    "Bring an MVP, a prototype or early traction. We care that you build things and know your space.",
  ],
  [
    "Support after the batch",
    "Alumni companies keep getting help with fundraising, hiring and introductions, plus our sponsors’ benefits.",
  ],
];

export default function Founders() {
  const [selected, setSelected] = useState(null);
  return (
    <Layout title="Founders" note={<p className="centered">{STATUS.founders}</p>}>
      <main className="founders">
        <div className="split">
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
                      onClick={() => setSelected(selected === name ? null : name)}
                    >
                      {name}
                    </button>
                  </h2>
                  {selected === name && <div className="answer appear">{text}</div>}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <h2 className="supported">Supported by</h2>
        <ul className="strip">
          {partners.map(({ name, logo, width }) => (
            <li key={name}>
              <img src={`/partners/${logo}`} alt={name} style={{ width: width * 0.75 }} />
            </li>
          ))}
        </ul>
        <section className="program">
          <h2 className="headline">A semester of building, with people who have done it before.</h2>
          <dl className="facts">
            {FACTS.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <ul className="points">
            {DETAILS.map(([name, text]) => (
              <li key={name}>
                <h3>{name}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </Layout>
  );
}
