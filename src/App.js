import React, { useEffect, useState } from "react";
import { BrowserRouter, Route, Switch, useLocation } from "react-router-dom";
import Home from "./site/pages/Home";
import Founders from "./site/pages/Founders";
import Fellowship from "./site/pages/Fellowship";
import Portfolio from "./site/pages/Portfolio";
import Incubations from "./site/pages/Incubations";
import Team from "./site/pages/Team";
import Partners from "./site/pages/Partners";
import Contact from "./site/pages/Contact";
import NotFound from "./site/pages/NotFound";
import "./site/site.css";

const FADE_OUT = 220; // milliseconds, the same as .leaving in site.css

// Keeps the old page up while it fades out, then swaps in the new one, which fades in.
// The clock and menu stay put, except to and from the landing page, which has no menu.
function Pages() {
  const location = useLocation();
  const [shown, setShown] = useState(location);
  const [whole, setWhole] = useState(false);
  const leaving = location.pathname !== shown.pathname;

  useEffect(() => {
    if (!leaving) return undefined;
    setWhole(location.pathname === "/" || shown.pathname === "/");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = setTimeout(() => setShown(location), still ? 0 : FADE_OUT);
    return () => clearTimeout(timer);
  }, [location, shown, leaving]);

  return (
    <div className={`view${leaving ? " leaving" : ""}${whole ? " whole" : ""}`}>
      <Switch location={shown}>
        <Route exact path="/" component={Home} />
        <Route exact path="/founders" component={Founders} />
        <Route exact path="/fellowship" component={Fellowship} />
        <Route exact path="/portfolio" component={Portfolio} />
        <Route exact path="/incubations" component={Incubations} />
        <Route exact path="/team" component={Team} />
        <Route exact path="/partners" component={Partners} />
        <Route exact path="/contact" component={Contact} />
        <Route component={NotFound} />
      </Switch>
    </div>
  );
}

// Old addresses such as /program are redirected in public/_redirects.
export default function App() {
  return (
    <BrowserRouter basename={process.env.PUBLIC_URL}>
      <Pages />
    </BrowserRouter>
  );
}
