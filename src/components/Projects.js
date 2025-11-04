import React from "react";

function Projects() {
  return (
    <section id="projects" className="section">
      <h2>My Projects</h2>
      <div className="projects-grid">
        <div className="card">
          <h3>Pokedex App</h3>
          <p>
            A React-based Pokédex application that displays Pokémon details with
            a sleek interface and dynamic search feature.
          </p>
          <span className="tag">React</span> <span className="tag">API</span>
        </div>
      </div>
    </section>
  );
}

export default Projects;
