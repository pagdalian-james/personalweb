import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

function App() {
  return React.createElement(
    React.Fragment,
    null,
    React.createElement(Header),
    React.createElement(Hero),
    React.createElement(About),
    React.createElement(Projects),
    React.createElement(Contact),
    React.createElement("footer", null, "© 2025 James Pagdali-an")
  );
}

export default App;
