export async function injectPartials(selector = "[data-partial]") {
  const targets = [...document.querySelectorAll(selector)];
  await Promise.all(
    targets.map(async (el) => {
      const name = el.dataset.partial;
      if (!name) return;
      const res = await fetch(`src/partials/\${name}.html`);
      if (!res.ok) return;
      el.innerHTML = await res.text();
    })
  );
}
