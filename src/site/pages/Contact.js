import React from "react";
import Layout, { Socials } from "../Layout";
import { team } from "../data/team";

// The exec team is the Directors group in data/team.js.
const exec = team.find((group) => group.name === "Directors").people;

export default function Contact() {
  return (
    <Layout title="Contact">
      <main className="sheet">
        <h1 className="headline">Get in touch.</h1>
        <p className="intro">
          Questions about the accelerator, the fellowship or working with us? Email anyone on our
          exec team.
        </p>
        <ul className="exec">
          {exec.map(({ name, role, email }) => (
            <li key={email}>
              <h2>{name}</h2>
              <p>{role}</p>
              <a href={`mailto:${email}`}>{email}</a>
            </li>
          ))}
        </ul>
        <h2 className="group follow">Follow us</h2>
        <Socials />
      </main>
    </Layout>
  );
}
