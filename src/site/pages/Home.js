import React, { useState } from "react";
import Layout, { Menu, Socials } from "../Layout";
import Logo3D from "../Logo3D";

export default function Home() {
  const [open, setOpen] = useState(false);
  const note = open ? (
    <div className="info appear">
      <p>
        Free Ventures supports and builds alongside Berkeley’s best founders. We’re a zero-equity
        accelerator.
      </p>
      <Menu />
      <Socials />
    </div>
  ) : (
    <h1 className="caps">Free Ventures</h1>
  );
  const button = (
    <button type="button" className="link caps" aria-expanded={open} onClick={() => setOpen(!open)}>
      {open ? "Close" : "Info"}
    </button>
  );
  return (
    <Layout menu={false} note={note} action={button}>
      <Logo3D full />
    </Layout>
  );
}
