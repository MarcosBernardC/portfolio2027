export async function loadProjects(url = "src/data/projects.json") {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`No se pudo cargar ${url} (${res.status})`);
  }
  return res.json();
}

export function renderProjects(grid, projects, filter = "all") {
  if (!grid) return;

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

  grid.replaceChildren(fragment);
}
