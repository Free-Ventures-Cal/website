import React from "react";
import Layout, { Out } from "../Layout";
import Logo3D from "../Logo3D";
import { LINKS } from "../links";

const STATUS = "Fall 2026 applications are closed. Use the form to hear about a future semester.";

const PARTS = [
  ["Shadow founders", "Sit in on weekly sessions between our team and batch companies."],
  ["Learn how startups work", "A weekly curriculum on building and scaling a company."],
  [
    "Solve a real problem",
    "Finish with a project for a batch company, and present it to our team.",
  ],
  [
    "Go further",
    "Recruiting help, our alumni network, and a guaranteed first-round interview to join our team.",
  ],
];

export default function Fellowship() {
  return (
    <Layout
      title="Fellowship"
      note={<p className="centered">{STATUS}</p>}
      action={<Out href={LINKS.fellowshipForm}>Apply</Out>}
    >
      <main className="split wide">
        <Logo3D />
        <div className="copy">
          <h1 className="label">FreeV Fellowship</h1>
          <p className="headline">Six weeks inside Berkeley’s startup world.</p>
          <p className="intro">
            For undergraduates who are new to startups and venture capital. Plan on 5 to 7 hours a
            week.
          </p>
          <ul className="points">
            {PARTS.map(([name, text]) => (
              <li key={name}>
                <h2>{name}</h2>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </main>
    </Layout>
  );
}
