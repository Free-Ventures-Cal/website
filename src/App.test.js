import React from "react";
import ReactDOM from "react-dom";
import App from "./App";

it("renders", () => {
  window.matchMedia = () => ({ matches: true });
  window.scrollTo = () => {};
  const div = document.createElement("div");
  ReactDOM.render(<App />, div);
  ReactDOM.unmountComponentAtNode(div);
});
