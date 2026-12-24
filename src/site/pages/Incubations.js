import React from "react";
import Layout from "../Layout";
import Logo3D from "../Logo3D";
import Skyline from "../Skyline";

export default function Incubations() {
  const note = (
    <div className="centered">
      <h1 className="soon">Incubations</h1>
      <p>Companies we build from the ground up at Berkeley. Coming soon.</p>
    </div>
  );
  return (
    <Layout title="Incubations" note={note}>
      <Skyline />
      <Logo3D full wire />
    </Layout>
  );
}
