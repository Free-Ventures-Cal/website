import React, { useState } from "react";
import { Link } from "react-router-dom";
import Layout, { Out } from "../Layout";
import { Facts, Header, Rows, Section } from "../Sections";
import { LINKS, STATUS } from "../links";
import { partners } from "../data/partners";
import { summary, logos, press, testimonials } from "../data/results";

const FACTS = [
  ["Batch", "4 or 5 startups, every spring and fall"],
  ["Length", "10 to 12 weeks"],
  ["Time", "About 5 hours a week, Mon and Wed, 6 to 8 PM"],
  ["Equity", "We take none"],
];

const PROVIDE = [
  [
    "Mentors",
    "One-on-one time every Monday with four or five mentors, including founders who have sold or listed companies and partners at venture firms.",
  ],
  [
    "Curriculum",
    "Experts every Wednesday on what your batch needs most, such as design, product or sales.",
  ],
  [
    "Point people",
    "One or two of us are assigned to your startup, for honest feedback, help with problems and the right introductions.",
  ],
  [
    "Funding, legal and banking",
    "Equity-free money for your costs, and help raising from top investors. Cooley and SVB help you incorporate and open an account.",
  ],
  [
    "After the batch",
    "Continued help with fundraising, hiring and introductions, plus our sponsors’ benefits.",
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
    <Layout title="Founders">
      <main className="founders">
        <div className="program">
          <Header
            title="Berkeley’s Zero-Equity Startup Accelerator"
            form={LINKS.founderForm}
            status={STATUS.founders}
          >
            Free Ventures is a student-run nonprofit at UC Berkeley, founded in 2013. We help student
            founders turn research, side projects and early products into companies.
          </Header>
          <Facts items={FACTS} />
          <Section title="What we provide">
            <Rows items={PROVIDE} />
          </Section>
          <Section title="Who we look for">
            <p className="lead">
              Builders in any industry with an MVP, a prototype or early traction. At least one of you
              is a Berkeley student. Graduate and PhD students are welcome!
            </p>
          </Section>
        </div>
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
