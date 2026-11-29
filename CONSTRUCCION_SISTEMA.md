# Procedimiento agentico para el sistema de estudio de Métodos Computacionales

Este documento describe el flujo de trabajo y las instrucciones para replicar o continuar el sistema de estudio (`sistema_estudio/`) en cualquier plataforma agentica (OpenCode, Claude, Gemini, etc.).

## 1. Objetivo del sistema

Sistema web estático (HTML/CSS/JS) para estudiar la materia **Métodos Computacionales** (Lic. en Sistemas de Información, UNNE), con 4 secciones:

1. **Compilado teórico** (por unidad).
2. **Preguntero - Teoría** (20 multiple-choice por unidad).
3. **Preguntero - Práctica** (20 multiple-choice por unidad).
4. **Formulero** (fórmulas en LaTeX por unidad).

## 2. Estructura de carpetas y archivos

```
sistema_estudio/
├── index.html
├── css/styles.css
├── js/
│   ├── app.js                  (router por hash, menú, lista de unidades)
│   ├── teoria.js               (carga y render de Markdown + KaTeX)
│   ├── preguntas-teoricas.js   (quiz de una pregunta + vista de todas)
│   ├── preguntas-practicas.js  (quiz de una pregunta + vista de todas)
│   └── formulas.js             (render KaTeX)
├── data/
│   ├── unidades.json           (7 unidades: id, titulo, descripcion, tieneFormulario)
│   ├── teoria/                 (unidad_N.md copiado de compilados/)
│   ├── preguntas-teoricas/     (unidad_N.json)
│   ├── preguntas-practicas/    (unidad_N.json)
│   └── formulas/               (unidad_N.json)
├── compilados/                 (fuentes: compilado_final_unidad_N.md)
├── .opencode/agents/           (definiciones de agentes)
│   ├── preguntas-teoricas.md
│   ├── preguntas-practicas.md
│   ├── formulero.md
│   └── verificador.md
└── README.md
```

## 3. Convenciones de contenido

### 3.1 Unidades
`data/unidades.json` contiene las 7 unidades del programa. Cada elemento:
```json
{"id": 1, "titulo": "INTRODUCCIÓN", "descripcion": "...", "tieneFormulario": false}
```

### 3.2 Teoría
- Fuente: `compilados/compilado_final_unidad_N.md`.
- Si aún no existe el compilado final pero hay un `borrador_unidad_N.md` completo, se usa ese borrador como fuente y se corrigen en **ambos archivos** las incompatibilidades de LaTeX (por ejemplo, `\sen` → `\sin`) para mantener la copia idéntica.
- Acción: copiar el archivo **íntegro** a `data/teoria/unidad_N.md`.
- Render: `marked` para Markdown y `KaTeX` para `$...$`, `$$...$$`, `\(...\)` y `\[...\]`.
- `\tag{...}` sólo es válido dentro de fórmulas de visualización (`$$...$$`); el renderizador debe pasar `displayMode: true` en ese caso.
- Nota: las referencias `§N` se muestran como `sección N`.

### 3.3 Preguntas (teóricas y prácticas)
Esquema JSON por unidad:
```json
{
  "preguntas": [
    {
      "enunciado": "...",
      "opciones": ["...", "...", "...", "..."],
      "correcta": 0,
      "explicacion": "..."
    }
  ]
}
```
Reglas:
- Exactamente **20 preguntas**.
- **4 opciones** por pregunta, una sola correcta.
- Fórmulas, exponentes y símbolos matemáticos entre `$...$` (LaTeX).
- Explicación obligatoria tras responder (justifica la respuesta correcta/incorrecta).
- Las preguntas se muestran **de a una**, en orden **aleatorio** y con opciones **barajadas** (posición de la correcta aleatoria).

### 3.4 Formulero
Esquema JSON por unidad:
```json
{
  "formulas": [
    {"nombre": "...", "latex": "...", "descripcion": "..."}
  ]
}
```
Reglas:
- Solo fórmulas **directamente relevantes** al tema/unidad (métodos numéricos).
- Descartar fórmulas de ejemplos físicos genéricos (ej. balance de agua, caída libre) si no son el foco.
- LaTeX compatible con KaTeX.

### 3.5 Mensajes de vacío
Si una sección no tiene contenido, mostrar: `Aún no hay ... para esta unidad.`

## 4. Agentes y roles

Se definen 4 agentes (subagentes) para la generación de contenido:

| Agente | Entrada | Salida |
|---|---|---|
| `preguntas-teoricas` | `compilados/compilado_final_unidad_N.md` | `data/preguntas-teoricas/unidad_N.json` |
| `preguntas-practicas` | `compilados/compilado_final_unidad_N.md` | `data/preguntas-practicas/unidad_N.json` |
| `formulero` | `compilados/compilado_final_unidad_N.md` | `data/formulas/unidad_N.json` |
| `verificador` | todo el código | reporte de errores |

### 4.1 Prompt base para los agentes de contenido
```
Lee <ruta del compilado_final_unidad_N.md> y genera <salida esperada>.
- 20 preguntas multiple-choice con explicación (teórico/práctico).
- Envuelve toda fórmula, número con exponente o símbolo matemático en $...$.
- Guarda el JSON en <ruta de salida>.
```

### 4.2 Prompt del formulero
```
Lee <compilado>. Extrae solo fórmulas directamente relevantes al tema/unidad.
Descarta ejemplos genéricos que no sean el foco. Devuelve:
{"formulas":[{"nombre":"...","latex":"...","descripcion":"..."}]}
```

## 5. Flujo de replicación paso a paso

1. **Preparar fuentes**
   - Colocar `compilado_final_unidad_N.md` en `compilados/` (o, en su defecto, un borrador completo de la unidad).
2. **Copiar teoría**
   - `Copy-Item compilados/compilado_final_unidad_N.md data/teoria/unidad_N.md`
3. **Generar preguntas y fórmulas** (en paralelo por unidad)
   - Ejecutar los agentes `preguntas-teoricas`, `preguntas-practicas` y `formulero` con el compilado como entrada.
   - Guardar cada salida en su carpeta correspondiente.
4. **Validar JSON**
   - Verificar que haya 20 preguntas y esquema correcto.
5. **Verificar el sitio**
   - Abrir con un servidor estático (`python -m http.server` o Live Server).
   - Revisar las 4 secciones por unidad.

## 6. Ejecución local

- No abrir `index.html` con `file://` (el navegador bloquea `fetch` por CORS).
- Usar `python -m http.server 8000` y abrir `http://localhost:8000`.

## 7. Notas de implementación técnica

- Navegación por **hash**: `#teoria`, `#teoria/1`, `#preguntas-teoricas/2`, etc.
- Los scripts de sección se cargan bajo demanda (`js/app.js` → `loadSectionScript`).
- El render de LaTeX se hace **antes** de Markdown en teoría para evitar que `<` se escape.
- Delimitadores soportados en teoría: `$...$`, `$$...$$`, `\(...\)` y `\[...\]` (los compilados de algunas unidades usan los dos últimos).
- Cada fórmula se sustituye por un token (`@@MATH_n@@`), se parsea el Markdown completo y recién al final se restauran los HTML renderizados; así las fórmulas no rompen tablas ni listas.
- En los quizzes, se usa un `math(t)` que:
  1. Normaliza patrones sueltos (`10^{-3}`, `0.5×10^{-3}`).
  2. Extrae bloques `$$...$$` y `$...$` a tokens.
  3. Renderiza con KaTeX y restaura el HTML.
- El quiz mantiene el estado (selección, corrección, índice) al navegar entre preguntas y al alternar vista de una/todas.

## 8. Estado actual de las unidades

| Unidad | Fuente de teoría | Preguntas | Fórmulas |
|---|---|---|---|
| 1–5 | `compilado_final_unidad_N.md` | 20 + 20 | según tema |
| 6 | `compilado_final_unidad_6.md` (aprobado por el juez; reemplaza al borrador inicial) | 20 + 20 | 22 |
| 7 | `compilado_final_unidad_7.md`, revisado y aprobado por el juez (595 líneas), construido desde las fuentes del Tema 7 (EDO I/II/III, TP 7, hoja de fórmulas, ejercicios resueltos y Burden/Chapra) | 20 + 20 | 22 |

Verificación final: 7/7 unidades con teoría renderizable, 140 preguntas multiple-choice y todos los bloques LaTeX válidos con KaTeX (sin tokens residuales y con tablas consistentes).

### Reintegraciones posteriores (control de versiones de la fuente)

- **U5**: el compilado final se actualizó (835 líneas) y corrigió el Ejercicio 1 ($y_0=6$, $\Delta^3=4$, $a_3=2/3$). Se recopió la teoría y se regeneraron los tres JSON. Se corrigió además $\\,^{\circ}\\mathrm{C}$ → $^\\circ\\mathrm{C}$ en 11 lugares: KaTeX no admite superíndice sobre el espacio $\\,$.
- **U6**: el borrador servido (1006 líneas) fue reemplazado por `compilado_final_unidad_6.md` (515 líneas), aprobado por el juez. Cambios incorporados a teoría, preguntas y fórmulas: error de Simpson 3/8 $-\\dfrac{3h^5}{80}f^{(4)}(\\xi)=-\\dfrac{(b-a)^5}{6480}f^{(4)}(\\xi)$ (se descartó $-\\dfrac{3(b-a)^5}{71680}$), tabla de Romberg triangular superior con los valores de Chapra y ejemplo combinado $I=1{,}645077$, $E_t=-0{,}004544$ ($-0{,}28\\%$) justificado por paridad de segmentos.
- **U7**: el compilado final inicial (561 líneas) fue corregido por el juez y ampliado a 595 líneas (`feedback_unidad_7.md`). Se recopió la teoría y se regeneraron los tres JSON. Cambios incorporados: cotas de Hamming con valor absoluto ($h<0{,}75/|f_y|$ y $h<0{,}65/|f_y|$ para el modificado), EDO $y'=6x^2/y$ en el arranque, sexta columna $C(y)$ iterado en la tabla 10.1 ($1{,}119$, $1{,}981$, $3{,}249$, $5{,}066$, $7{,}623$), distinción entre $2{,}1272892$ (RK4) y $w_4=2{,}1272056$ (corrector) en Burden §5.6, Milne generalizado a 6 franjas con error $-\frac{8}{945}h^7f^{(VII)}$, $E_P=\frac{28}{29}(y_i^m-y_i^0)$ con el subíndice del paso anterior, nota $f^{(IV)}=y^{(5)}$ y $C-P=O(h^5y^{(5)})$ en Adams con modificadores $\frac{251}{270}$ y $-\frac{19}{270}$.
- **Regla operativa**: ante un cambio del compilado, recopiar la teoría verificando hash idéntico **y regenerar los JSON desde esa misma fuente**, para evitar que pregunteros y formulero queden referidos a una versión anterior. Si un agente escribe un JSON inválido por un escape suelto, esperar a que termine la escritura y validar con `JSON.parse` antes de corregir.
