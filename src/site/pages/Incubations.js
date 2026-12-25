import React, { useCallback, useRef, useState } from "react";
import Layout from "../Layout";
import Logo3D from "../Logo3D";
import Skyline from "../Skyline";

export default function Incubations() {
  const logo = useRef(null);
  const [zapped, setZapped] = useState(false);
  const zap = useCallback(() => setZapped(true), []);
  const note = (
    <div className="centered">
      <h1 className="soon">Incubations</h1>
      <p>Companies, projects, and ideas we build from the ground up at Berkeley. Coming soon.</p>
    </div>
  );
  return (
    <Layout title="Incubations" note={note}>
      <div ref={logo}>{!zapped && <Logo3D full wire />}</div>
      <Skyline logo={logo} onZap={zap} />
    </Layout>
  );
}
