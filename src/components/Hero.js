import React from "react";

function Hero() {
  return React.createElement(
    "section",
    { className: "hero" },
    React.createElement(
      "div",
      { className: "hero-left" },
      React.createElement("p", { className: "hi" }, "Hello, I am"),
      React.createElement("h1", { className: "name" }, "James Emmanuel B. Pagdali-an"),
      React.createElement("h2", { className: "role" }, "Aspiring Front-End Developer"),
      React.createElement(
        "div",
        { className: "hero-cta" },
        React.createElement(
          "a",
          { href: "#projects", className: "btn secondary" },
          "View My Work"
        ),
        React.createElement(
          "a",
          { href: "#contact", className: "btn" },
          "Contact Me"
        )
      )
    ),
    React.createElement(
      "div",
      { className: "profile-card" },
      React.createElement("p", null, "James Pagdali-an"),
      React.createElement("p", null, "Front-End Developer")
    )
  );
}

export default Hero;
