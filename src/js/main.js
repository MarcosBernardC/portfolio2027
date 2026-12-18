import { loadProjects, renderProjects } from "./projects.js";

const grid = document.querySelector("#projects-grid");
const buttons = [...document.querySelectorAll(".filter-btn")];

let projects = [];

try {
  projects = await loadProjects();
  renderProjects(grid, projects, "all");
} catch (err) {
  if (grid) {
    grid.innerHTML = `<p>No se pudieron cargar los proyectos en este momento.</p>`;
  }
  console.error(err);
}

for (const btn of buttons) {
  btn.addEventListener("click", () => {
    buttons.forEach((b) => b.classList.toggle("is-active", b === btn));
    renderProjects(grid, projects, btn.dataset.filter);
  });
}
