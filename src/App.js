import React from "react";
import { BrowserRouter, Route, Switch } from "react-router-dom";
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

// Old addresses such as /program are redirected in public/_redirects.
export default function App() {
  return (
    <BrowserRouter basename={process.env.PUBLIC_URL}>
      <Switch>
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
    </BrowserRouter>
  );
}
