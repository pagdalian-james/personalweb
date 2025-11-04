import React from "react";

function Header() {
  return (
    <header className="header-wrap">
      <div className="brand">
        <div className="logo">James Pagdali-an</div>
      </div>
      <nav className="nav">
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
}

export default Header;
