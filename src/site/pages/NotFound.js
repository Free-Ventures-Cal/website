import React from "react";
import { Link } from "react-router-dom";
import Layout from "../Layout";
import Logo3D from "../Logo3D";

export default function NotFound() {
  const note = (
    <div className="centered">
      <h1 className="soon">This page doesn’t exist</h1>
      <p>
        It may have moved. <Link to="/">Go to the homepage</Link>
      </p>
    </div>
  );
  return (
    <Layout title="Page not found" note={note}>
      <Logo3D full wire />
    </Layout>
  );
}
