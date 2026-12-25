import React from "react";
import { Link } from "react-router-dom";
import Layout, { Out } from "../Layout";
import { partners } from "../data/partners";

const EVENTS = ["Hackathons", "Recruiting events", "Fireside chats", "Dinners", "Retreats"];

const REASONS = [
  ["Meet founders early", "Get to know our current and alumni companies."],
  ["Reach Berkeley’s builders", "Students, founders and researchers on ambitious projects."],
  ["Know the campus", "Learn what Berkeley students care about."],
  ["Back a nonprofit", "Give student founders resources and mentorship."],
];

export default function Partners() {
  return (
    <Layout title="Partners" action={<Link to="/contact">Become a partner</Link>}>
      <main className="partners">
        <h1 className="label">The partners behind Berkeley’s founders</h1>
        <ul className="logos">
          {partners.map(({ name, logo, width, url }) => {
            const image = <img src={`${process.env.PUBLIC_URL}/partners/${logo}`} alt={name} style={{ width: width * 0.8 }} />;
            return <li key={name}>{url ? <Out href={url}>{image}</Out> : image}</li>;
          })}
        </ul>
        <section className="hosted">
          <h2>What we’ve hosted with our sponsors</h2>
          <ul>
            {EVENTS.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </section>
        <section>
          <h2 className="subhead">Why companies work with us</h2>
          <ul className="points">
            {REASONS.map(([name, text]) => (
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
