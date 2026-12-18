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
- `src/partials/` — Fragmentos HTML (`header`, `hero`, `projects`, `stack`, `trajectory`, `footer`).
- `src/data/projects.json` — Datos de proyectos desacoplados de la vista.
- `src/js/` — Orquestación y filtros de proyectos.
- `src/css/styles.css` — Estilos base.
- `scripts/build.py` — Ensambla `src/partials/*.html` dentro de `index.html`.
- `assets/` — CV en PDF e imágenes.
