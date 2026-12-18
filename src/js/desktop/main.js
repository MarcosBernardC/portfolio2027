import {
  loadProjects,
  renderProjects,
  slideRenderProjects,
} from "../core/projects.js";

import {
  loadCertifications,
  renderCertifications,
} from "../core/certifications.js";

import { initProjectFold } from "./project-fold.js";

const grid = document.querySelector("#projects-grid");
const certificationsGrid = document.querySelector("#certifications-grid");
const buttons = [...document.querySelectorAll(".filter-btn")];

initProjectFold(grid);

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

try {
  const certifications = await loadCertifications();
  renderCertifications(certificationsGrid, certifications);
} catch (err) {
  if (certificationsGrid) {
    certificationsGrid.innerHTML = `<p>No se pudieron cargar las certificaciones en este momento.</p>`;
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
