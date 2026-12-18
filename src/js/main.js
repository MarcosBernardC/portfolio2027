import { loadProjects, renderProjects, slideRenderProjects } from "./projects.js";

const grid = document.querySelector("#projects-grid");
const buttons = [...document.querySelectorAll(".filter-btn")];

let projects = [];
let currentFilter = "all";
const transitionState = { timerId: null };

try {
  projects = await loadProjects();
  renderProjects(grid, projects, currentFilter);
} catch (err) {
  if (grid) {
    grid.innerHTML = `<p>No se pudieron cargar los proyectos en este momento.</p>`;
  }
  console.error(err);
}

for (const btn of buttons) {
  btn.addEventListener("click", () => {
    const nextFilter = btn.dataset.filter || "all";
    if (nextFilter === currentFilter) return;

    const prevFilter = currentFilter;
    currentFilter = nextFilter;

    buttons.forEach((b) => b.classList.toggle("is-active", b === btn));
    slideRenderProjects(grid, projects, prevFilter, nextFilter, transitionState);
  });
}
