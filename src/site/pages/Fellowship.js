import React from "react";
import Layout, { Out } from "../Layout";
import { LINKS, STATUS } from "../links";

const FACTS = [
  ["Length", "6 weeks"],
  ["Time", "5 to 7 hours a week"],
  ["Open to", "Current UC Berkeley undergraduates"],
  ["To apply", "A resume and one short response"],
];

const TASKS = [
  [
    "Shadow founders",
    "Sit in each week as our point people advise the startups in our batch.",
  ],
  [
    "Learn how startups work",
    "Follow a weekly curriculum on building and scaling a company, made for fellows.",
  ],
  [
    "Go deep on a topic",
    "Pick a startup topic you care about, research it and reach out to founders in the space.",
  ],
  ["Meet people", "Join networking events and work closely with the other fellows."],
];

const PERKS = [
  ["Our network", "Meet our alumni, founders, investors and industry contacts."],
  ["Recruiting help", "One-on-one support as you look for roles in industry."],
  ["Curriculum decks", "Keep access to the decks we teach startups with."],
  [
    "A path to our team",
    "A guaranteed first-round interview for a spot on the Free Ventures team.",
  ],
];

const Points = ({ items }) => (
  <ul className="points four">
    {items.map(([name, text]) => (
      <li key={name}>
        <h3>{name}</h3>
        <p>{text}</p>
      </li>
    ))}
  </ul>
);

export default function Fellowship() {
  return (
    <Layout
      title="Fellowship"
      note={<p className="centered">{STATUS.fellowship}</p>}
      action={<Out href={LINKS.fellowshipForm}>Apply to the fellowship</Out>}
    >
      <main className="sheet">
        <h1 className="label">FreeV Fellowship</h1>
        <p className="headline">Six weeks inside Berkeley’s startup world.</p>
        <p className="intro">
          A friendly introduction to entrepreneurship and venture capital for undergraduates of any
          background or interest. You’ll work alongside founders and see how startups really get
          built.
        </p>
        <dl className="facts">
          {FACTS.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <section>
          <h2 className="group">What you’ll do</h2>
          <Points items={TASKS} />
        </section>
        <section>
          <h2 className="group">The final project</h2>
          <div className="project">
            <p>
              You and other fellows are paired with a startup in our batch. Together you find a
              problem it’s facing and work out what the founders should do about it.
            </p>
            <p>
              At the end of the six weeks, you present your recommendation to the whole Free
              Ventures team.
            </p>
          </div>
        </section>
        <section>
          <h2 className="group">What you get</h2>
          <Points items={PERKS} />
        </section>
      </main>
    </Layout>
  );
}
