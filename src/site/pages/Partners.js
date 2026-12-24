import React from "react";
import Layout, { Out } from "../Layout";
import { LINKS } from "../links";
import { partners } from "../data/partners";

const REASONS = [
  ["Meet founders early", "Get to know our current and alumni companies."],
  ["Reach Berkeley’s builders", "Students, founders and researchers on ambitious projects."],
  ["Know the campus", "Learn what Berkeley students care about."],
  ["Back a nonprofit", "Give student founders resources and mentorship."],
];

export default function Partners() {
  return (
    <Layout title="Partners" action={<a href={LINKS.partnerEmail}>Become a partner</a>}>
      <main className="partners">
        <h1 className="label">The partners behind Berkeley’s founders</h1>
        <ul className="logos">
          {partners.map(({ name, logo, width, url }) => {
            const image = <img src={`/partners/${logo}`} alt={name} style={{ width }} />;
            return <li key={name}>{url ? <Out href={url}>{image}</Out> : image}</li>;
          })}
        </ul>
        <div>
          <p className="hosted">
            We’ve hosted hackathons, recruiting events, fireside chats, dinners and retreats with
            our sponsors.
          </p>
          <ul className="points four">
            {REASONS.map(([name, text]) => (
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
