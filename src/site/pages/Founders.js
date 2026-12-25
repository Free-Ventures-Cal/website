import React from "react";
import { Link } from "react-router-dom";
import Layout, { Out } from "../Layout";
import { STATUS } from "../links";
import { partners } from "../data/partners";
import { summary, logos, press } from "../data/results";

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

export default function Founders() {
  return (
    <Layout title="Founders" note={<p className="centered">{STATUS.founders}</p>}>
      <main className="founders">
        <section className="results">
          <h1 className="headline">Berkeley’s Zero-Equity Startup Accelerator</h1>
          <p className="summary">{summary}</p>
          <dl>
            {logos.map(({ label, items, more }) => (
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
        <section className="program">
          <h2 className="headline">A semester of building, with people who have done it before.</h2>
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
          <ul className="points">
            {DETAILS.map(([name, text]) => (
              <li key={name}>
                <h3>{name}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </section>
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
