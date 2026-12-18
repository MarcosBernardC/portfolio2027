export async function loadCertifications(url = "src/data/certifications.json") {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`No se pudo cargar ${url} (${res.status})`);
  }
  return res.json();
}

export function renderCertifications(grid, certifications) {
  if (!grid) return;

  const fragment = document.createDocumentFragment();

  for (const cert of certifications) {
    const card = document.createElement("article");
    card.className = "certification-card";

    const header = document.createElement("div");
    header.className = "certification-card__header";

    const category = document.createElement("span");
    category.className = "certification-card__category";
    category.textContent = cert.category;

    const year = document.createElement("span");
    year.className = "certification-card__year";
    year.textContent = cert.year;

    header.append(category, year);

    const title = document.createElement("h3");
    title.textContent = cert.title;

    const issuer = document.createElement("p");
    issuer.className = "certification-card__issuer";
    issuer.textContent = cert.issuer;

    card.append(header, title, issuer);

    if (cert.details) {
      const details = document.createElement("p");
      details.className = "certification-card__details";
      details.textContent = cert.details;
      card.append(details);
    }

    const link = document.createElement("a");
    link.className = "certification-card__link";
    link.href = cert.url || "#certifications";
    if (cert.url?.startsWith("http")) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }

    const arrow = document.createElement("span");
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = " ↗";

    link.append("Ver credencial", arrow);
    card.append(link);
    fragment.append(card);
  }

  grid.replaceChildren(fragment);
}
