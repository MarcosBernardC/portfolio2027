import { fetchJSON } from "./data.js";

export const FILTER_ORDER = [
  "all",
  "software",
  "automatizacion",
  "datos",
  "electronica",
];

export const FILTER_GROUPS = {
  all: () => true,
  software: (project) => project.category.startsWith("software"),
  automatizacion: (project) => project.category.startsWith("office"),
  datos: (project) => project.category.startsWith("data"),
  electronica: (project) =>
    project.category.startsWith("electronics") ||
    project.category.startsWith("embedded"),
};

export const PROJECT_GROUPS = [
  {
    label: "Software",
    matches: (project) => project.category.startsWith("software"),
  },
  {
    label: "Electronics",
    matches: (project) => project.category.startsWith("electronics"),
  },
  {
    label: "Otros",
    matches: (project) =>
      !project.category.startsWith("software") &&
      !project.category.startsWith("electronics"),
  },
];

export function loadProjects(url = "src/data/projects.json") {
  return fetchJSON(url);
}

function createCard(project) {
  const card = document.createElement("article");
  card.className = "project-card";

  const meta = document.createElement("div");
  meta.className = "project-meta";

  const cat = document.createElement("span");
  cat.textContent = project.category;

  const stack = document.createElement("span");
  stack.textContent = project.tags?.[0] ?? "Proyecto";
  meta.append(cat, stack);

  const title = document.createElement("h3");
  title.className = "project-title";
  title.textContent = project.title;

  const summary = document.createElement("p");
  summary.className = "project-card__summary";

  const summaryLabel = document.createElement("span");
  summaryLabel.className = "project-card__summary-label";
  summaryLabel.textContent = "Resumen";

  const summaryText = document.createElement("span");
  summaryText.textContent = project.summary ?? "";

  summary.append(summaryLabel, summaryText);

  const tech = document.createElement("p");
  tech.className = "project-card__tech";

  const techLabel = document.createElement("span");
  techLabel.className = "project-card__tech-label";
  techLabel.textContent = "Resumen técnico";

  const techText = document.createElement("span");
  techText.textContent = project.techSummary ?? "";

  tech.append(techLabel, techText);

  const tags = document.createElement("div");
  tags.className = "tags";
  for (const tagText of project.tags ?? []) {
    const tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = tagText;
    tags.append(tag);
  }

  const link = document.createElement("a");
  link.className = "project-link";
  link.href = project.url || "#proyectos";
  link.textContent = project.url?.startsWith("http")
    ? "Ver en GitHub →"
    : "Ficha pendiente";
  if (project.url?.startsWith("http")) {
    link.target = "_blank";
    link.rel = "noreferrer";
  }

  card.append(meta, title);
  if (project.summary) card.append(summary);
  if (project.techSummary) card.append(tech);
  card.append(tags, link);

  return card;
}

function appendCards(container, projects) {
  for (const project of projects) {
    container.append(createCard(project));
  }
}

function buildCardsFragment(projects, filter = "all") {
  const fragment = document.createDocumentFragment();

  if (filter === "all") {
    for (const group of PROJECT_GROUPS) {
      const column = document.createElement("div");
      column.className = "project-column";

      const heading = document.createElement("h3");
      heading.className = "project-column__title";
      heading.textContent = group.label;

      const cards = document.createElement("div");
      cards.className = "project-column__cards";
      appendCards(cards, projects.filter(group.matches));

      column.append(heading, cards);
      fragment.append(column);
    }
  } else {
    const matches = FILTER_GROUPS[filter] ?? FILTER_GROUPS.all;
    appendCards(fragment, projects.filter(matches));
  }

  return fragment;
}

export function renderProjects(grid, projects, filter = "all") {
  if (!grid) return;
  grid.classList.toggle("is-grouped", filter === "all");
  grid.replaceChildren(buildCardsFragment(projects, filter));
}

export function getSlideDirection(prevFilter, nextFilter) {
  const prevIdx = FILTER_ORDER.indexOf(prevFilter);
  const nextIdx = FILTER_ORDER.indexOf(nextFilter);
  if (prevIdx === -1 || nextIdx === -1 || prevIdx === nextIdx) {
    return "forward";
  }
  return nextIdx > prevIdx ? "forward" : "backward";
}

export function slideRenderProjects(grid, projects, prevFilter, nextFilter, state) {
  if (!grid) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced || prevFilter === nextFilter) {
    renderProjects(grid, projects, nextFilter);
    return;
  }

  const direction = getSlideDirection(prevFilter, nextFilter);
  const outClass = direction === "forward" ? "is-leaving-left" : "is-leaving-right";
  const inClass = direction === "forward" ? "is-entering-right" : "is-entering-left";

  if (state.timerId) {
    clearTimeout(state.timerId);
    state.timerId = null;
  }

  grid.classList.remove("is-leaving-left", "is-leaving-right", "is-entering-left", "is-entering-right");
  void grid.offsetWidth;
  grid.classList.add(outClass);

  const DURATION_OUT = 150;
  state.timerId = window.setTimeout(() => {
    renderProjects(grid, projects, nextFilter);
    grid.classList.remove(outClass);
    grid.classList.add(inClass);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        grid.classList.remove(inClass);
      });
    });

    state.timerId = null;
  }, DURATION_OUT);
}
