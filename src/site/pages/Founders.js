import React, { useState } from "react";
import { Link } from "react-router-dom";
import Layout, { Out } from "../Layout";
import { STATUS } from "../links";
import { partners } from "../data/partners";
import { summary, logos, press, testimonials } from "../data/results";

const FACTS = [
  ["Batch", "4 or 5 startups, every spring and fall"],
  ["Length", "10 to 12 weeks"],
  ["Time", "About 5 hours a week, Mon and Wed, 6 to 8 PM"],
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
    "One or two of us are your point people. They give honest feedback, work through problems with you and find the right introductions.",
  ],
  [
    "Funding, legal and banking",
    "Equity-free money for your costs, and help raising from top investors. Cooley and SVB help you incorporate and open an account.",
  ],
  [
    "Who we look for",
    "Builders in any industry with an MVP, a prototype or early traction. At least one of you is a Berkeley student.",
  ],
  [
    "Support after the batch",
    "Alumni companies keep getting help with fundraising, hiring and introductions, plus our sponsors’ benefits.",
  ],
];

const Logos = ({ groups }) => (
  <dl>
    {groups.map(({ label, items, more }) => (
      <div key={label}>
        <dt>{label}</dt>
        <dd>
          {items.map(({ name, logo, width }) => (
            <img
              key={name}
              src={`${process.env.PUBLIC_URL}/results/${logo}`}
              alt={name}
              style={{ width: `calc(${width}px * var(--scale))` }}
            />
          ))}
          {more && <span className="more">and more</span>}
        </dd>
      </div>
    ))}
  </dl>
);

// A row of quotes that slides past. It is drawn twice so the loop has no gap.
function Quotes() {
  const [paused, setPaused] = useState(false);
  return (
    <section className={paused ? "quotes paused" : "quotes"} aria-labelledby="quotes">
      <h2 id="quotes">What founders say</h2>
      <div className="rail">
        <div className="run">
          {[false, true].map((copy) => (
            <ul key={String(copy)} aria-hidden={copy}>
              {testimonials.map(({ name, company, quote }) => (
                <li key={name}>
                  <blockquote>“{quote}”</blockquote>
                  <p>
                    {name}, {company}
                  </p>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <button type="button" className="pause" onClick={() => setPaused(!paused)}>
        {paused ? "Play" : "Pause"}
      </button>
    </section>
  );
}

export default function Founders() {
  return (
    <Layout title="Founders" note={<p className="centered">{STATUS.founders}</p>}>
      <main className="founders">
        <section className="program">
          <h1 className="headline">Berkeley’s Zero-Equity Startup Accelerator</h1>
          <p className="intro">
            Free Ventures is a student-run nonprofit at UC Berkeley, founded in 2013. We help student
            founders turn research, side projects and early products into companies.
          </p>
          <dl className="facts">
            {FACTS.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <h2 className="group">A semester of building, with people who have done it before</h2>
          <ul className="points">
            {DETAILS.map(([name, text]) => (
              <li key={name}>
                <h3>{name}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </section>
        <section className="results">
          <h2 className="summary">{summary}</h2>
          <Logos groups={logos.slice(0, 1)} />
          <Quotes />
          <Logos groups={logos.slice(1)} />
          <Link to="/portfolio">See every company</Link>
        </section>
        <h2 className="supported">Free Ventures and our founders in the news</h2>
        <ul className="strip press">
          {press.map(({ name, logo, width, url }) => (
            <li key={name}>
              <Out href={url}>
                <img src={`${process.env.PUBLIC_URL}/press/${logo}`} alt={`${name} article`} style={{ width }} />
              </Out>
            </li>
          ))}
        </ul>
        <h2 className="supported">Supported by</h2>
        <ul className="strip">
          {partners.map(({ name, logo, width }) => (
            <li key={name}>
              <img src={`${process.env.PUBLIC_URL}/partners/${logo}`} alt={name} style={{ width: width * 0.75 }} />
            </li>
          ))}
        </ul>
      </main>
    </Layout>
  );
}
