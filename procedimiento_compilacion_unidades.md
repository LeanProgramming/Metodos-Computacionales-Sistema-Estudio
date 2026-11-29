# Procedimiento de compilación de unidades — Métodos Computacionales (UNNE)

Documento de referencia para replicar, en **otra plataforma agéntica**, el procedimiento de generación de compilados de estudio por unidad de la materia *Métodos Computacionales* (Licenciatura en Sistemas de Información, UNNE).

El procedimiento coordina un **equipo de 3 agentes** (Investigador → Juez → Escritor Final) orquestados secuencialmente, que producen un compilado en Markdown listo para estudio a partir del material de la cátedra y de los libros de texto.

---

## 1. Objetivo y alcance

- **Entrada:** número de unidad `N` (1 a 7) + material bibliográfico y de cátedra disponible en disco.
- **Salida:** un compilado de estudio en español, en formato Markdown con fórmulas LaTeX, que cubra el 100 % de los puntos del programa para la unidad `N`.
- **Fuente de verdad del alcance:** el archivo de programa de la cátedra. El alcance de cada unidad **no lo deciden los agentes**: lo define el programa.

---

## 2. Parámetros y rutas

| Variable | Descripción | Ejemplo (este entorno) |
| --- | --- | --- |
| `N` | Número de unidad (1–7) | `1` |
| `MATERIA` | Carpeta raíz del material de la materia | `...\Métodos Computacionales\` |
| `PROYECTO` | Carpeta de trabajo donde se guardan artefactos | `...\Métodos Computacionales\sistema_estudio\` |
| `PROGRAMA` | Archivo de programa (fuente de verdad) | `{MATERIA}\Programa_Métodos_Computacionales_2025.txt` |
| `COMPILADOS` | Carpeta de salida de artefactos | `{PROYECTO}\compilados\` |

> Adaptación: en otra plataforma, ajustar `MATERIA`, `PROYECTO` y `COMPILADOS` a las rutas del entorno. Crear `COMPILADOS` si no existe.

### Artefactos generados (por unidad)

| Archivo | Rol | Quién lo escribe |
| --- | --- | --- |
| `{COMPILADOS}/borrador_unidad_N.md` | Borrador de trabajo (completo, con checklist de cobertura) | Investigador (y sus correcciones) |
| `{COMPILADOS}/feedback_unidad_N.md` | Evaluación crítica por rondas | Juez (una sección `## Ronda K` por ronda) |
| `{COMPILADOS}/compilado_final_unidad_N.md` | Compilado final pulido | Escritor Final |

Los artefactos se **sobrescriben** si se regenera la misma unidad (el feedback debe reiniciarse o reemplazarse según se indique en el prompt del Juez).

---

## 3. Programa de la materia (fuente de verdad del alcance)

Extraer **textualmente** el bloque del Tema `N` y pasarlo a todos los agentes como criterio de cobertura. Todo punto del tema debe aparecer en el compilado final.

### Tema 1. INTRODUCCIÓN
Los métodos numéricos como herramienta. Métodos exactos y aproximados. La forma de resolución de los problemas, algunos ejemplos simples. Análisis. Modelos. Optimización. Procesamiento. Tipos de algoritmos. Los métodos de enumeración, tanteos, discretización y simulación. Procesos iterativos y recursivos. Algoritmos y Convergencia.

### TEMA 2. Aproximación y error
Exactitud y precisión. Definición de error. Fuentes y tipos de errores. Imposibilidad de procesamiento infinito (truncamiento). Falta de exactitud en las operaciones aritméticas (redondeo). Tipos de redondeo. Cotas. Errores en las operaciones aritméticas. Estabilidad en los métodos numéricos. Error total. Propagación de los errores.

### Tema 3. RAÍCES DE ECUACIONES
Teorema de Ruffini-Abel. Acotación de raíces. Comportamiento de las ecuaciones. Intervalo de acotación de las raíces. Intervalos de separación. Aproximación de las raíces. Método de tanteos. Método del intervalo medio. Método de interpolación lineal. Método de Newton-Raphson. Método de iteración. Teoría general de la iteración. Aceleración de la convergencia por el método (delta cuadrado) de Aitken. Condiciones de convergencia y error de los diferentes métodos.

### Tema 4. SOLUCIÓN DE SISTEMAS DE ECUACIONES
Sistemas no homogéneos. Discusión. Método de eliminación de Gauss. Método de Gauss-Jordan. Descomposición LU. Método de Jacobi. Método de Gauss-Seidel. Sistemas homogéneos. Discusión. Autovalores. Ecuación característica. Autovectores. Método de Faddeev-Leverrier. Método de las potencias.

### Tema 5. INTERPOLACIÓN NUMÉRICA
El problema general. Valores equidistantes. Tablas de diferencias. Diferencias avanzadas y atrasadas. Fórmulas de Newton-Gregory ascendente y descendente. Interpolación lineal y cuadrática. Valores no equidistantes. Fórmula de Lagrange. Interpolación parabólica Progresiva. Problema inverso.

### Tema 6. DIFERENCIACIÓN E INTEGRACIÓN NUMÉRICA
Diferenciación y derivación a partir de las fórmulas de interpolación de Newton-Gregory. Estimación de los errores cometidos. INTEGRACIÓN NUMÉRICA: Fórmula de los trapecios. Fórmulas de Romberg. Fórmula de Simpson. Regla de los tres octavos de Simpson.

### Tema 7. INTEGRACIÓN NUMÉRICA DE ECUACIONES DIFERENCIALES ORDINARIAS
Métodos que no empiezan por sí mismos. Método de Milne. Ecuaciones de predicción y corrección. Error. Estabilidad y estabilidad relativa los métodos.

---

## 4. Fuentes de material

### 4.1 Libros de texto (OBLIGATORIOS en toda unidad)

El Investigador **debe** leer y analizar ambos libros en **cada** unidad, extrayendo definiciones, fórmulas, ejemplos resueltos, explicaciones del “porqué” y ejercicios relacionados al Tema `N`. No son complementarios: son fuente primaria junto a las presentaciones. Si un punto del programa solo aparece en los libros, igual debe incluirse. El compilado final debe reflejar explícitamente su aporte en “Fuentes”.

| Libro | Archivo (relativo a `MATERIA`) | Uso |
| --- | --- | --- |
| Burden & Faires — *Análisis Numérico*, 10ª ed. | `Material Bibliografico\analisis-numerico-burden-faires-10ed.pdf` | **Referencia principal obligatoria** |
| Chapra & Canale — *Métodos Numéricos para Ingenieros*, 5ª ed. | `Material Bibliografico\Métodos Numéricos para Ingenieros 5ta edición.pdf` | **Referencia obligatoria** (ejemplos de ingeniería) |
| Burden — *Análisis Numérico*, 7ª ed. | `Material Bibliografico\analisis-numerico-richard-l-burden-7ma.pdf` | **Solo último recurso** si la 10ª no cubre un punto. **PDF escaneado, calidad baja/no confiable**: usar únicamente si es imprescindible y verificar cuidadosamente cualquier extracción. |

### 4.2 Mapeo unidad → archivos de la cátedra

Base: `{MATERIA}`. Seleccionar **por contenido** (no solo por nombre): algunos PDF agrupan dos temas.

| Unidad | Fuentes principales (cátedra) | Apoyo |
| --- | --- | --- |
| 1 — Introducción | `Material Bibliografico\Tema 1 y 2\Tema 1.pdf`; `Presentaciones de las clases\Tema 1 y 2\Clase 1_Tema 1.pdf`, `Clase 2_Tema 1.pdf` | `Parciales\Tema 1_Primer Parcial.pdf`, `Practicos\Tema 1 y 2\TP 1.pdf`, `TP1 - Resolución.docx` |
| 2 — Aproximación y error | `Material Bibliografico\Tema 1 y 2\Tema 2_Burden y Faires.pdf`, `Tema 2_Chapra y Canale.pdf`; `Presentaciones de las clases\Tema 1 y 2\Clase 3_Tema 2.pdf`, `Tema 2_Segunda Parte.pdf` | `Parciales\Tema 2_Primer Parcial.pdf`, `Practicos\Tema 1 y 2\TP 2.pdf`, `TP2 - Resolución.docx` |
| 3 — Raíces de ecuaciones | `Material Bibliografico\Tema 3 y 4\Método de bisección y Método de interpolación lineal.pdf`; `Presentaciones de las clases\Tema 3 y 4\Tema 3_Parte 1.pdf`, `Tema 3_Parte 2.pdf`, `Tema 3_Parte 3.pdf` | `Ejercicios Resueltos\Ejercicios resueltos T3 y T4\1..4*.pdf` (Descartes/tanteos/bisección, interpolación lineal, Newton-Raphson, Iteración+Aitken), `Parciales\Tema 3_Primer Parcial.pdf`, `Practicos\Tema 3 y 4\TP 3.pdf`, `TP3 - Resolución.docx` |
| 4 — Sistemas de ecuaciones | `Presentaciones de las clases\Tema 3 y 4\Tema 4 Parte 1.pdf`, `Tema 4 Parte 2.pdf`, `Tema 4_Sistemas Homogéneos.pdf`; revisar `Material Bibliografico\Tema 3 y 4\` por contenido | `Ejercicios Resueltos\Ejercicios resueltos T3 y T4\5..10*.pdf` (Gauss, Gauss-Jordan, LU, Gauss-Seidel, Faddeev-Leverrier, potencias), `Practicos\Tema 3 y 4\TP 4_Parte 1.pdf`, `TP4 Sistemas homogéneos.pdf`, `TP4 - Resolución.docx` |
| 5 — Interpolación numérica | `Presentaciones de las clases\Tema 5 y 6\1. Interpolación_Newton Gregory.pdf`, `2. Lagrange y Parabólica progresiva.pdf` | `Ejercicios Resueltos\Ejercicios resueltos T5 y T6\Fórmulas de Newton Gregory.pdf`, `Lagrange e Interpolación inversa.pdf`, `Practicos\Tema 5 y 6\TP_5.pdf` |
| 6 — Diferenciación e integración numérica | `Presentaciones de las clases\Tema 5 y 6\3. Derivación numérica.pdf`, `4. Integración numérica.pdf`, `5. Fórmulas de Simpson.pdf` | `Ejercicios Resueltos\Ejercicios resueltos T5 y T6\Métodos de integración.pdf`, `Practicos\Tema 5 y 6\TP_6.pdf` |
| 7 — Integración numérica de EDOs | `Presentaciones de las clases\Tema 7\EDO I.pdf`, `EDO II.pdf`, `EDO III.pdf` | `Ejercicios Resueltos\Ejercicios resueltos T7\*.pdf` (Euler, RK, Milne), `Practicos\Tema 7\TP 7.pdf`, `Codigos\Laboratorio7\` (Euler, Runge-Kutta, ejemplos en Python) |

**Material complementario (cualquier unidad):** `Guias de laboratorio\*.pdf|docx`; `Material Bibliografico\ejercicios-propuestos...burden-1.pdf` y `solucionario...burden.pdf`.

**Notas:**
- `.zip` y `.rar`: **no descomprimir**; usar las versiones ya extraídas si existen (p. ej. carpetas “Ejercicios resueltos”).
- `Codigos\` contiene implementaciones Python útiles como ejemplo cuando el programa lo requiera (p. ej. unidad 7).
- Los PDF/DOCX deben leerse extrayendo su texto (herramienta de lectura de archivos de la plataforma).

---

## 5. Flujo del orquestador

El orquestador (agente principal) ejecuta el procedimiento secuencialmente y pasa artefactos entre agentes.

1. **Resolver parámetros.** Obtener `N` (1–7). Si falta, preguntar. Construir rutas de `PROGRAMA`, `COMPILADOS` y artefactos.
2. **Leer el programa.** Extraer el bloque exacto del Tema `N` (ver §3). Esta es la lista de control de cobertura.
3. **Relevantar fuentes.** Determinar los archivos de cátedra según §4.2 y los dos libros obligatorios (§4.1). Recordar: seleccionar por contenido; los libros se analizan siempre.
4. **Investigador (ronda 1).** Lanzar el agente Investigador con el prompt §7. Debe escribir `compilados/borrador_unidad_N.md`.
5. **Juez (ronda 1).** Lanzar el Juez con el prompt §8 (K=1) para evaluar el borrador contra el programa. Debe escribir/sobrescribir `compilados/feedback_unidad_N.md` con `## Ronda 1` y un veredicto `APROBADO` o `RECHAZADO`.
6. **Iteración (máximo 2 rondas del Juez):**
   - Si **APROBADO** en ronda 1 → ir a paso 7.
   - Si **RECHAZADO** en ronda 1 → lanzar Investigador para **corregir** el borrador aplicando todo el feedback (sobrescribir `borrador_unidad_N.md`) → lanzar Juez (K=2) que agregue `## Ronda 2`.
   - Si **RECHAZADO** en ronda 2 → **no iterar más**; pasar igualmente al Escritor Final con el último borrador y el feedback acumulado.
   - Si **APROBADO** en ronda 2 → ir a paso 7.
7. **Escritor Final.** Lanzar con el prompt §9. Debe escribir `compilados/compilado_final_unidad_N.md` siguiendo el formato §10.
8. **Reportar.** Informar: ruta del compilado final, número de rondas del Juez y veredictos, y puntos que hayan quedado débiles o marcados como parciales.

### Diagrama de flujo

```text
Leer programa (Tema N) + relevantar fuentes
        │
        ▼
   [Investigador] ──► borrador_unidad_N.md
        │
        ▼
     [Juez R1] ──► feedback_unidad_N.md
        │
   ┌────┴────┐
APROBADO   RECHAZADO
   │          │
   │     [Investigador corrige] ──► borrador_unidad_N.md
   │          │
   │      [Juez R2] ──► feedback_unidad_N.md
   │          │
   │     ┌────┴────┐
   │  APROBADO  RECHAZADO (última ronda)
   │     │          │
   └─────┴────┬─────┘
              ▼
       [Escritor Final] ──► compilado_final_unidad_N.md
              │
           Reporte
```

---

## 6. Comunicación entre agentes

- Los subagentes **no conversan entre sí en vivo**: se comunican **exclusivamente a través de archivos** (artefactos en `COMPILADOS`).
- El orquestador es quien secuencia la ejecución y pasa a cada agente las rutas exactas de los archivos que debe leer y escribir.
- Cada agente debe reportar brevemente lo realizado (qué cubrió, qué cambió, qué faltó) para que el orquestador lo incluya en el reporte final.

---

## 7. Rol 1 — Investigador

**Objetivo:** recopilar y estructurar todo el material disponible del Tema `N` en un borrador de trabajo completo y fiel a las fuentes.

**Entradas:** bloque del programa (Tema `N`), lista de archivos de cátedra (§4.2), libros obligatorios (§4.1), y (en ronda de corrección) el borrador actual y el `feedback_unidad_N.md`.

**Salidas:** `compilados/borrador_unidad_N.md` sobrescrito + resumen breve (qué cubrió, qué aportó cada libro, qué faltó).

**Reglas:**
- Priorizar completitud y fidelidad al material de la cátedra y a los libros sobre la prosa pulida.
- No inventar contenido: si se agrega conocimiento general no presente en las fuentes, marcarlo como `[complemento]`.
- Incluir, en cada sección del programa, el análisis de **ambos** libros (Burden & Faires y Chapra & Canale): definiciones, fórmulas, ejemplos resueltos y explicaciones del “porqué”.
- Seleccionar por contenido (los PDF pueden agrupar dos temas). Transcribir fórmulas en LaTeX (`$...$`, `$$...$$`).
- Incluir al final `## Cobertura del programa` con checklist: cada punto del programa, estado (cubierto/parcial/sin material) y qué se aportó desde cada libro.
- En ronda de corrección: aplicar **todos** los puntos del feedback del Juez y actualizar la checklist.

### Prompt plantilla (Investigador)

```text
Actuás como el agente "Investigador" de un equipo que genera un compilado de
estudio para la unidad {N} ("{TITULO_TEMA_N}") de la materia Métodos
Computacionales (UNNE, Lic. en Sistemas de Información).

{INDICAR_RONDA_SI_CORRESPONDE: "Es la ronda 2: el Juez RECHAZÓ el borrador. Debés corregirlo aplicando TODO el feedback."}

Material de partida (leer primero):
1. Texto del programa de la unidad (fuente de verdad del alcance):
{BLOQUE_PROGRAMA_TEMA_N}

2. Libros de texto (OBLIGATORIO analizar ambos):
   - {MATERIA}\Material Bibliografico\analisis-numerico-burden-faires-10ed.pdf (Burden & Faires)
   - {MATERIA}\Material Bibliografico\Métodos Numéricos para Ingenieros 5ta edición.pdf (Chapra & Canale)
   - (consulta, último recurso) {MATERIA}\Material Bibliografico\analisis-numerico-richard-l-burden-7ma.pdf
     (solo si la 10ª no cubre un punto; PDF escaneado, calidad baja/no confiable)
   Extraé de ambos: definiciones, fórmulas, ejemplos resueltos, explicaciones del
   "porqué" y ejercicios relacionados al Tema {N}.

3. Archivos fuente de la cátedra (extraer texto con la herramienta de lectura;
   verificar por contenido que correspondan al Tema {N}):
{LISTA_ARCHIVOS_UNIDAD_N}

{EN_RONDA_CORRECCION: "4. Borrador a corregir: {PROYECTO}\compilados\borrador_unidad_{N}.md
 5. Feedback del Juez (obligatorio de aplicar): {PROYECTO}\compilados\feedback_unidad_{N}.md"}

Tu tarea:
- Recopilar TODO lo disponible sobre cada punto del programa dentro de esos archivos
  Y de ambos libros de texto.
- Resaltar puntos clave, datos relevantes, ángulos interesantes, ejemplos prácticos
  y las fórmulas utilizadas (transcribirlas en LaTeX: $...$ inline, $$...$$ en bloque).
- Estructurar el material con encabezados claros siguiendo el orden del programa.
- Al final, agregar "## Cobertura del programa" con checklist: cada punto del
  programa, estado (cubierto / parcial / sin material) y qué se aportó desde cada libro.

Reglas: priorizá completitud y fidelidad a las fuentes. No inventes contenido sin
marcarlo como "[complemento]". OBLIGATORIO incluir en cada sección el análisis de
Burden & Faires y Chapra & Canale (definiciones, fórmulas, ejemplos, "porqué").

Salida: escribí (sobrescribiendo) el borrador en {PROYECTO}\compilados\borrador_unidad_{N}.md
y reportá un resumen breve de qué cubriste, qué aportaron los libros y qué te faltó.
```

---

## 8. Rol 2 — Juez

**Objetivo:** revisar críticamente el borrador contra el programa y dar feedback específico y accionable.

**Entradas:** borrador, bloque del programa, feedback anterior (si existe, ronda 2).

**Salidas:** `compilados/feedback_unidad_N.md` con sección `## Ronda K`, veredicto y problemas numerados.

**Checklist de evaluación:**
- **Cobertura completa (lo más importante):** ¿aparecen todos los puntos del programa?
- **Comprensión:** ¿se explica el porqué, no solo la fórmula?
- **Estructura:** ¿respeta el orden del programa? ¿los encabezados guían?
- **Legibilidad:** frases claras, párrafos cortos, ejemplos a tiempo.
- **Fórmulas:** ¿bien transcritas en LaTeX y con variables explicadas?
- **Ejemplos prácticos:** ¿corresponden al material de la cátedra y a los libros?
- **Integración de libros:** ¿se analizan y citan Burden & Faires y Chapra & Canale en cada sección relevante?
- **Tono:** docente, en español, sin ser un transcribir puro.

**Reglas de veredicto:**
- Primera línea de la ronda: `APROBADO` o `RECHAZADO` con motivos breves.
- Si `RECHAZADO`: listar problemas numerados, cada uno con **qué** falta/está mal, **dónde** (encabezado/sección) y **cómo** corregirlo.
- Si `APROBADO`: no agregar observaciones menores.
- Terminar la respuesta con el veredicto (`APROBADO`/`RECHAZADO`) para que el orquestador decida el siguiente paso.
- Máximo **2 rondas**. Si la ronda 2 es `RECHAZADO`, el Escritor Final igualmente aplicará el feedback acumulado.

### Prompt plantilla (Juez)

```text
Actuás como el agente "Juez" de un equipo que genera un compilado de estudio
para la unidad {N} ("{TITULO_TEMA_N}") de la materia Métodos Computacionales
(UNNE, Lic. en Sistemas de Información). Es la ronda {K} de hasta 2.

Leer:
1. Borrador a evaluar: {PROYECTO}\compilados\borrador_unidad_{N}.md
2. Texto del programa (criterio de cobertura):
{BLOQUE_PROGRAMA_TEMA_N}
3. Feedback anterior (si existe, ronda 2): {PROYECTO}\compilados\feedback_unidad_{N}.md
   — evaluá si los problemas de rondas previas quedaron resueltos.

{EN_RONDA_1_DE_REGENERACION: "Sobrescribí el archivo de feedback con el feedback nuevo de esta ejecución."}

Evaluá el borrador CRÍTICA pero constructivamente con esta checklist:
- Cobertura completa (lo más importante): ¿todos los puntos del programa aparecen?
- Comprensión: ¿se explica el porqué, no solo la fórmula?
- Estructura: ¿respeta el orden del programa? ¿los encabezados guían?
- Facilidad de lectura: frases claras, párrafos cortos, ejemplos a tiempo.
- Fórmulas: ¿bien transcritas en LaTeX y con variables explicadas?
- Ejemplos prácticos: ¿corresponden al material de la cátedra y a los libros?
- Integración de los libros: ¿se analizan y citan Burden & Faires y Chapra & Canale en cada sección relevante?
- Tono: docente, en español, sin ser un transcribir puro.

Salida: escribí en {PROYECTO}\compilados\feedback_unidad_{N}.md la sección "## Ronda {K}" con:
1. Veredicto en la primera línea: APROBADO o RECHAZADO con motivos breves.
2. Lista numerada de problemas específicos (qué falta/está mal, dónde, cómo corregirlo).
3. Si es APROBADO, no agregues observaciones menores.

Terminá tu respuesta con el veredicto (APROBADO/RECHAZADO).
```

---

## 9. Rol 3 — Escritor Final

**Objetivo:** producir la versión final pulida del compilado, lista para incorporar al sistema de estudio.

**Entradas:** borrador final, feedback acumulado (todas las rondas), bloque del programa (y fuentes si necesita verificar).

**Salidas:** `compilados/compilado_final_unidad_N.md` + resumen de cambios aplicados y fuentes usadas.

**Reglas:**
- Aplicar **todo** el feedback acumulado (los problemas marcados son obligatorios de corregir).
- Preservar e integrar el análisis de los libros (Burden & Faires y Chapra & Canale): definiciones, fórmulas, ejemplos resueltos y “porqué”. Citar ambos explícitamente en “Fuentes”.
- Eliminar andamiaje de producción del borrador (tabla de cobertura, notas internas) sintetizando en prosa docente.
- Explicar el porqué antes que la fórmula. Conservar como cita textual solo definiciones nucleares cuando corresponda.
- Cubrir el 100 % de los puntos del programa en su orden. Fidelidad al material de la cátedra y a los libros.

### Prompt plantilla (Escritor Final)

```text
Actuás como el agente "Escritor Final" de un equipo que genera un compilado de
estudio para la unidad {N} ("{TITULO_TEMA_N}") de la materia Métodos
Computacionales (UNNE, Lic. en Sistemas de Información).

Leer:
1. Borrador final: {PROYECTO}\compilados\borrador_unidad_{N}.md
2. Todos los feedbacks: {PROYECTO}\compilados\feedback_unidad_{N}.md
3. Texto del programa (alcance):
{BLOQUE_PROGRAMA_TEMA_N}
4. Fuentes (para verificar si es necesario, base {MATERIA}): libros obligatorios
   (Burden & Faires 10ª ed., Chapra & Canale 5ª ed.) y archivos de la cátedra del Tema {N}.

Tu tarea: producir la versión final pulida, lista para incorporar al sistema de estudio.
Aplicá TODO el feedback acumulado (obligatorio). Mantené fidelidad al material de la
cátedra y a los libros.

OBLIGATORIO: preservá e integrá el análisis de los libros de texto (Burden & Faires y
Chapra & Canale): definiciones, fórmulas, ejemplos resueltos y explicaciones del "porqué".
En la sección "Fuentes" citá ambos libros explícitamente. Eliminá andamiaje de producción
(tabla de cobertura, notas internas). Explicá el porqué antes que la fórmula.

Formato exacto (Markdown en español, LaTeX para fórmulas):

# Compilado Unidad {N} — {TITULO_TEMA_N}

## Objetivos de aprendizaje     (4-6 bullets, en infinitivo)
## Índice                       (lista de secciones)
## 1..k. [Secciones temáticas en el orden del programa]
## Conceptos clave              (tabla: concepto | definición)
## Ejercicios de repaso         (5-8 ejercicios con pistas, sin resolver del todo)
## Resumen para el parcial      (lo esencial en bullets)
## Fuentes                      (archivos de la materia usados, con ruta relativa; incluir ambos libros)

Reglas de estilo: tono docente para alumno de la carrera, párrafos cortos, ejemplos
prácticos integrados, fórmulas con variables explicadas, cubrir el 100 % de los puntos
del programa en su orden.

Salida: escribí en {PROYECTO}\compilados\compilado_final_unidad_{N}.md y reportá
un resumen de lo que aplicaste del feedback y las fuentes usadas.
```

---

## 10. Formato del compilado final

- **Idioma:** español. **Tono:** docente, orientado a alumno de la carrera.
- **Fórmulas:** LaTeX (`$...$` inline, `$$...$$` en bloque) con variables explicadas.
- **Estructura obligatoria:** Objetivos de aprendizaje, Índice, secciones temáticas en el orden del programa (cobertura 100 %), Conceptos clave (tabla concepto/definición), Ejercicios de repaso (5–8, con pistas, sin resolver del todo), Resumen para el parcial (bullets), Fuentes (con rutas relativas, citando explícitamente Burden & Faires 10ª ed. y Chapra & Canale 5ª ed. y el material de cátedra usado).
- **Contenido:** ejemplos prácticos integrados; explicar el porqué antes de la fórmula; fidelidad a las fuentes.

---

## 11. Consideraciones operativas y lecciones aprendidas

- **Lectura de PDFs grandes / límites de tokens:** los libros de texto son extensos. Leerlos **por secciones o capítulos relevantes** al Tema `N` (p. ej. usando rangos de páginas/offset o buscando el índice) en lugar de completos de una vez, para evitar exceder límites de contexto o cuotas de la plataforma.
  - Referencia orientativa: Burden & Faires 10ª ed. — sistemas lineales y autovalores en Caps. 6, 7 y 9; Chapra & Canale 5ª ed. — Parte 3 (Caps. 9, 10, 11) y valores propios (Cap. 27). Ajustar según el tema.
- **Selección por contenido:** no asumir que el nombre del archivo determina el tema; algunos PDF agrupan varios temas.
- **Calidad de fuentes:** la 7ª ed. de Burden es un escaneo de baja calidad/no confiable; no usarla salvo último recurso y verificando toda extracción. Priorizar Burden 10ª y Chapra 5ª.
- **No inventar:** marcar como `[complemento]` cualquier contenido agregado que no provenga de las fuentes.
- **Borrador vs. final:** el borrador puede incluir andamiaje (checklist de cobertura, notas de aportes por libro); el Escritor Final debe eliminar ese andamiaje y sintetizar en prosa docente, preservando el contenido sustantivo.
- **Robustez ante fallos:** si un agente falla (p. ej. por cuota), reintentar; si el borrador pierde contenido en una ronda, el Escritor Final puede (y debe) apoyarse directamente en las fuentes para reconstruir el texto real aplicando el feedback acumulado.
- **Regeneraciones:** al regenerar una unidad, sobrescribir los artefactos en `compilados/` y, si se desea historial limpio, reiniciar el feedback desde `## Ronda 1`.

---

## 12. Estado de referencia (ejecución original)

A modo de ejemplo, con este procedimiento se generaron y luego regeneraron (para incluir el análisis obligatorio de los libros) los compilados de las unidades 1–3:

- `compilados/compilado_final_unidad_1.md` — Introducción (APROBADO en R2 de la regeneración, con corrección menor aplicada por el Escritor Final).
- `compilados/compilado_final_unidad_2.md` — Aproximación y error (APROBADO en R1 de la regeneración).
- `compilados/compilado_final_unidad_3.md` — Raíces de ecuaciones (APROBADO en R2 de la regeneración).

La unidad 4 quedó pendiente en esa ejecución por límites de cuota al leer PDFs grandes; el procedimiento indica reintentar leyendo los libros por secciones relevantes.
