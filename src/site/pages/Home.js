import React from "react";
import Layout from "../Layout";
import Logo3D from "../Logo3D";

export default function Home() {
  const line = (
    <h1 className="tagline">
      Free Ventures supports and builds alongside Berkeley’s best founders. We’re a zero-equity
      accelerator.
    </h1>
  );
  return (
    <Layout note={line}>
      <Logo3D full />
    </Layout>
  );
}
