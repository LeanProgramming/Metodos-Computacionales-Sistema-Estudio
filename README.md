# Sistema de estudio — Métodos Computacionales (UNNE)

Sistema web estático (HTML/CSS/JS) para estudiar la materia.

## Estructura
- `index.html` — menú principal.
- `css/styles.css` — estilos.
- `js/` — lógica y secciones.
- `data/unidades.json` — listado de unidades.
- `data/teoria/unidad_N.md` — compilado teórico completo (copiar `compilado_final_unidad_N.md`).
- `data/preguntas-teoricas/unidad_N.json` — 20 preguntas multiple-choice teóricas.
- `data/preguntas-practicas/unidad_N.json` — 20 preguntas multiple-choice prácticas.
- `data/formulas/unidad_N.json` — fórmulas en LaTeX.
- `data/finales.json` — consignas abiertas de finales anteriores, agrupadas por unidad, con ampliaciones y preguntas de repaso. Unifica los bancos de `Apuntes/Pregunta de finales`, cotejados con el compilado de exámenes.

## Flujo
1. Compilar una unidad con la skill `compilar-unidad` → genera `compilado_final_unidad_N.md`.
2. Copiar ese archivo a `data/teoria/unidad_N.md`.
3. Generar preguntas/fórmulas (agentes) y guardar en los JSON correspondientes.

## Estado
Unidades **1 a 7 completas**: teoría, 20 preguntas teóricas, 20 prácticas y formulero (según corresponda).

## Ejecución
No abrir con `file://`: el navegador bloquea `fetch` por CORS. Servir con un servidor estático, por ejemplo:

```
python -m http.server 8000
```

y visitar `http://localhost:8000`.
