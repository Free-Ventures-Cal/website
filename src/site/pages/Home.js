import React from "react";
import Layout, { Socials } from "../Layout";
import Logo3D from "../Logo3D";

export default function Home() {
  const note = (
    <div className="landing">
      <h1>Free Ventures</h1>
      <p>
        We support and build alongside Berkeley’s best founders, as a zero-equity accelerator.
      </p>
      <Socials />
    </div>
  );
  return (
    <Layout note={note}>
      <Logo3D full />
    </Layout>
  );
}
