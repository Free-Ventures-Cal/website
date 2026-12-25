import React, { useState } from "react";
import Layout, { Out } from "../Layout";
import { LINKS } from "../links";
import { team, alumni, photo } from "../data/team";

const ICONS = {
  linkedin: (
    <>
      <rect x="2.8" y="2.8" width="18.4" height="18.4" rx="3" />
      <path d="M7.6 10.4V16.8M7.6 7.3V7.4M11.4 16.8V10.4M11.4 13.2C11.4 11.4 12.5 10.3 14.1 10.3C15.8 10.3 16.7 11.4 16.7 13.2V16.8" />
    </>
  ),
  email: (
    <>
      <rect x="2.5" y="4.8" width="19" height="14.4" rx="2" />
      <path d="M3 6.6L12 13.2L21 6.6" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="4.6" width="18" height="16.4" rx="2" />
      <path d="M3 9.8H21M8 2.6V6.4M16 2.6V6.4" />
    </>
  ),
};

const Icon = ({ name }) => (
  <svg width="21" height="21" viewBox="0 0 24 24" aria-hidden="true">
    {ICONS[name]}
  </svg>
);

// A portrait with the Free Ventures logo in its corner.
const Photo = ({ name, alt = "", className = "" }) => (
  <span className={`photo ${className}`}>
    <img src={photo(name)} alt={alt} />
    <img src={`${process.env.PUBLIC_URL}/favicon.svg`} alt="" className="badge" />
  </span>
);

function Person({ name, role, linkedin, email, calendar, open, onClick }) {
  return (
    <li>
      <button type="button" className="person" aria-expanded={open} onClick={onClick}>
        <span className="name">{name}</span>
        <span className="role">{role}</span>
      </button>
      <div className="icons">
        {linkedin && (
          <Out href={linkedin} aria-label={`${name} on LinkedIn`}>
            <Icon name="linkedin" />
          </Out>
        )}
        {email && (
          <a href={`mailto:${email}`} aria-label={`Email ${name}`}>
            <Icon name="email" />
          </a>
        )}
        {calendar && (
          <Out href={calendar} aria-label={`Book a coffee chat with ${name}`}>
            <Icon name="calendar" />
          </Out>
        )}
      </div>
      {open && <Photo name={name} alt={`Portrait of ${name}`} className="headshot appear" />}
    </li>
  );
}

// Each row is drawn twice so the loop has no gap.
function Row({ people, back }) {
  return (
    <div className="rail">
      <div className={back ? "run back" : "run"}>
        {[false, true].map((copy) => (
          <ul key={String(copy)} aria-hidden={copy}>
            {people.map(({ name, role }) => (
              <li key={name}>
                <Photo name={name} />
                <div>
                  <div className="name">{name}</div>
                  <div className="role">{role}</div>
                </div>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export default function Team() {
  const [selected, setSelected] = useState(null);
  const [paused, setPaused] = useState(false);
  const size = Math.ceil(alumni.length / 3);
  const rows = [0, 1, 2].map((i) => alumni.slice(i * size, (i + 1) * size));

  return (
    <Layout title="Team" action={<Out href={LINKS.joinTeam}>Join the team</Out>}>
      <main className="team">
        <h1 className="label">The people behind Free Ventures</h1>
        {team.map((group) => (
          <section key={group.name}>
            <h2 className="group">{group.name}</h2>
            <ul className="people">
              {group.people.map((p) => (
                <Person
                  key={p.name}
                  {...p}
                  open={selected === p.name}
                  onClick={() => setSelected(selected === p.name ? null : p.name)}
                />
              ))}
            </ul>
          </section>
        ))}
      </main>
      <section className={paused ? "alumni paused" : "alumni"} aria-labelledby="alumni">
        <div className="alumni-top">
          <h2 className="group" id="alumni">
            Alumni
          </h2>
          <button type="button" className="pause" onClick={() => setPaused(!paused)}>
            {paused ? "Play" : "Pause"}
          </button>
        </div>
        {rows.map((people, i) => (
          <Row key={people[0].name} people={people} back={i === 1} />
        ))}
      </section>
    </Layout>
  );
}
