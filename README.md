# portfolio2027

Portafolio técnico estático preparado para GitHub Pages, con fragmentos HTML
editables en `src/partials/`, datos en `src/data/projects.json` y ensamblado
mediante `Makefile` + `scripts/build.py`.

## Uso local
```bash
# Ensamblar index.html y levantar servidor local en http://localhost:8000
make all

# O por separado:
make build
make serve
```

## Estructura
- `src/partials/` — Fragmentos HTML (`header`, `hero`, `projects`, `stack`, `trajectory`, `certifications`, `footer`).
- `src/data/projects.json` y `src/data/certifications.json` — Datos desacoplados de la vista.
- `src/js/` — Orquestación, filtros de proyectos y render de certificaciones.
- `src/css/partials/` — Fragmentos CSS (`base`, `background`, `header`, `hero`, `projects`, `stack`, `trajectory`, `certifications`, `footer`).
- `src/css/styles.css` — CSS ensamblado a partir de `src/css/partials/*.css` (no editar a mano).
- `index.html` — HTML ensamblado a partir de `src/partials/*.html` (no editar a mano).
- `scripts/build.py` — Ensambla los partials HTML y CSS en `index.html` y `src/css/styles.css`.
- `assets/` — CV en PDF e imágenes.
