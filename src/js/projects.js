export const FILTER_ORDER = ["all", "producto", "python", "hardware"];

export async function loadProjects(url = "src/data/projects.json") {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`No se pudo cargar ${url} (${res.status})`);
  }
  return res.json();
}

function buildCardsFragment(projects, filter = "all") {
  const items =
    filter === "all"
      ? projects
      : projects.filter((project) => project.category === filter);

  const fragment = document.createDocumentFragment();

  for (const project of items) {
    const card = document.createElement("article");
    card.className = "project-card";

    const meta = document.createElement("div");
    meta.className = "project-meta";

    const cat = document.createElement("span");
    cat.textContent = project.category;

    const status = document.createElement("span");
    status.textContent = project.status;
    meta.append(cat, status);

    const title = document.createElement("h3");
    title.className = "project-title";
    title.textContent = project.title;

    const summary = document.createElement("p");
    summary.textContent = project.summary;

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

    card.append(meta, title, summary, tags, link);
    fragment.append(card);
  }

  return fragment;
}

export function renderProjects(grid, projects, filter = "all") {
  if (!grid) return;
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
