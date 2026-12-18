const BODY_CLASS = "project-card__body";
const INNER_CLASS = "project-card__body-inner";
const TOGGLE_CLASS = "project-fold";
const EXPANDED_CLASS = "is-expanded";

let nextBodyId = 0;

function setState(card, body, toggle, label, projectName, expanded) {
  card.classList.toggle(EXPANDED_CLASS, expanded);
  toggle.setAttribute("aria-expanded", String(expanded));
  toggle.setAttribute(
    "aria-label",
    `${expanded ? "Ocultar" : "Ver"} detalles de ${projectName}`,
  );
  label.textContent = expanded ? "Ocultar detalles" : "Ver detalles";
  body.inert = !expanded;
  body.setAttribute("aria-hidden", String(!expanded));
}

function enhanceCard(card, startExpanded) {
  if (card.dataset.foldReady === "true") return;

  const meta = card.querySelector(".project-meta");
  const title = card.querySelector(".project-title");
  const summary = card.querySelector(".project-card__summary");
  const collapsible = [...card.children].filter(
    (child) => child !== meta && child !== title && child !== summary,
  );

  if (!collapsible.length) return;

  const body = document.createElement("div");
  body.className = BODY_CLASS;
  body.id = `project-details-${++nextBodyId}`;

  const inner = document.createElement("div");
  inner.className = INNER_CLASS;

  card.insertBefore(body, collapsible[0]);
  inner.append(...collapsible);
  body.append(inner);

  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = TOGGLE_CLASS;
  toggle.setAttribute("aria-controls", body.id);

  const label = document.createElement("span");
  label.className = "project-fold__label";

  const icon = document.createElement("span");
  icon.className = "project-fold__icon";
  icon.setAttribute("aria-hidden", "true");
  icon.textContent = "⌄";

  toggle.append(label, icon);
  card.append(toggle);

  const projectName = title?.textContent?.trim() || "proyecto";

  toggle.addEventListener("click", () => {
    setState(
      card,
      body,
      toggle,
      label,
      projectName,
      !card.classList.contains(EXPANDED_CLASS),
    );
  });

  card.dataset.foldReady = "true";
  setState(card, body, toggle, label, projectName, startExpanded);
}

export function initProjectFold(grid, { startExpanded = false } = {}) {
  if (!grid) return () => {};

  const enhanceAll = () => {
    for (const card of grid.querySelectorAll(".project-card")) {
      enhanceCard(card, startExpanded);
    }
  };

  const observer = new MutationObserver(enhanceAll);
  observer.observe(grid, { childList: true, subtree: true });
  enhanceAll();

  return () => observer.disconnect();
}
