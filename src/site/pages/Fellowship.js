import React from "react";
import Layout from "../Layout";
import Network from "../Network";
import { Facts, Header, Rows, Section } from "../Sections";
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

export default function Fellowship() {
  return (
    <Layout title="Fellowship">
      <main className="program">
        <Header
          title="Six weeks inside Berkeley’s startup world"
          form={LINKS.fellowshipForm}
          status={STATUS.fellowship}
          art={<Network />}
        >
          The FreeV Fellowship is a friendly introduction to entrepreneurship and venture capital, for
          undergraduates of any background.
        </Header>
        <Facts items={FACTS} />
        <Section title="What you’ll do">
          <Rows items={TASKS} />
        </Section>
        <Section title="The final project">
          <p className="lead">
            You and other fellows are paired with a startup in our batch. Find a problem it’s facing,
            work out what the founders should do, and present it to the whole Free Ventures team.
          </p>
        </Section>
        <Section title="What you get">
          <Rows items={PERKS} />
        </Section>
      </main>
    </Layout>
  );
}
