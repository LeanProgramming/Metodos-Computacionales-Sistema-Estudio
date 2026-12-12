# Feedback — Unidad 1: INTRODUCCIÓN

## Ronda 1

**RECHAZADO** — La cobertura de los 11 puntos del programa es completa y la integración de Burden & Faires y Chapra & Canale es buena en cada sección, pero tres puntos quedan apenas esbozados (Optimización, recursión y los cuatro métodos de §9) y el documento conserva andamiaje de producción que debe limpiarse en la versión final.

1. **Optimización casi vacía.** *Qué falta:* §6 contiene solo dos líneas (definición de la etapa 3 y la nota de Chapra sobre diseño), sin explicar qué se optimiza, por qué ni cómo; el programa lo lista como punto independiente. *Dónde:* §6 "Optimización". *Cómo corregir:* desarrollar 4–6 líneas con material ya citado en el propio borrador: (a) simplificar la expresión del modelo antes de codificar (p. ej. de (1.8) a (1.9) en el paracaidista); (b) idealizar/descartar términos insignificantes (ya mencionado en §5 con la 2ª ley de Newton); (c) el compromiso exactitud ↔ número de cálculos (§2 y §11) como decisión de optimización del tamaño de paso; (d) optimizar el procesamiento (estructura del algoritmo, evitar cálculos redundantes). Cerrar con un ejemplo corto.

2. **Recursión con un solo ejemplo.** *Qué falta:* §10 solo define recursión y da el factorial; no hay Fibonacci recursivo ni comparación con la iterativa. *Dónde:* §10 "Procesos iterativos y recursivos" (subsección recursivos). *Cómo corregir:* añadir Fibonacci recursivo con caso base y caso recursivo ($F_0$, $F_1$, $F_n = F_{n-1} + F_{n-2}$), contrastarlo con la versión iterativa que ya está en §8 (intercambio `a`, `b`, `c`), y cerrar con una comparación explícita iteración vs. recursión: costo, cuándo conviene cada una y papel del caso base para que el algoritmo tenga "final cierto" (enlace con §8).

3. **Los cuatro métodos de §9 se explican por definición, no por ejemplo.** *Qué falta:* enumeración, tanteos, discretización y simulación son citas casi literales de la cátedra; no se dice cuándo conviene elegir uno u otro. *Dónde:* §9 "Métodos de enumeración, tanteos, discretización y simulación". *Cómo corregir:* para cada método, además de la definición: (i) un micro-ejemplo de 3–5 líneas (enumeración: PERT/camino crítico en una red mínima; tanteo: barrido para separar las raíces de $x^4 - x - 3 = 0$; discretización: la diferencia finita de §2 con un $\Delta t$ concreto del paracaidista; simulación: Montecarlo con números aleatorios) y (ii) una frase de "cuándo se usa / qué lo distingue del anterior".

4. **Tono y andamiaje de producción.** *Qué está mal:* el borrador mantiene la tabla "Cobertura del programa", la sección "Aportes de los libros" y "Material faltante / parcial", útiles para el equipo pero no para el alumno. *Dónde:* encabezado y final del documento. *Cómo corregir:* dejar anotado para el Escritor final que sintetice en prosa docente en español, conservando como cita textual solo las definiciones nucleales (métodos numéricos, algoritmo, modelo, convergencia), eliminando la tabla de cobertura y las notas de producción, y explicando el porqué antes que la fórmula.

**Veredicto: RECHAZADO**

## Ronda 2

**APROBADO** — Los cuatro problemas de la ronda 1 quedaron resueltos: §6 ahora desarrolla optimización en cuatro sub-puntos con ejemplo; §10 incluye Fibonacci recursivo y la comparación iteración vs. recursión; §9 incorpora micro-ejemplos y la frase "cuándo se usa / qué lo distingue" para cada método; y existe una nota explícita para el Escritor final sobre la limpieza del andamiaje de producción. La cobertura de los 11 puntos del programa es completa, la integración de Burden & Faires y Chapra & Canale es buena y la estructura es clara.

Problemas menores restantes:

1. **Fórmula duplicada en §6(a).** *Dónde:* §6 "Optimización", sub-punto (a). *Qué está mal:* se afirma que el modelo (1.8) $\frac{dv}{dt}=g-\frac{c}{m}v$ "se puede reescribir como (1.9)" con la misma expresión $\frac{dv}{dt}=g-\frac{c}{m}v$, por lo que no se muestra ninguna simplificación real. *Cómo corregir:* o bien mostrar la simplificación efectiva (p. ej. agrupar $k=c/m$ y escribir $\frac{dv}{dt}=g-kv$) o eliminar la referencia a (1.8)/(1.9) y dejar solo el ejemplo de precalcular $k=c/m$ del párrafo siguiente.

**Veredicto: APROBADO**

## Revisión puntual del compilado final — TEMA 1-1

La nota final del borrador refleja el apunte (págs. 1–4). Quedan dos correcciones para el Escritor:

1. **§§10–11:** $|x_{n+1}-x_n|<\varepsilon$ permite detener el cálculo, pero por sí solo no garantiza que el error respecto de la solución sea menor que $\varepsilon$. Conservar la definición formal de §11: para todo $\varepsilon>0$, desde cierto índice en adelante se cumple $|x_k-v|<\varepsilon$. Sustituir «en cada paso, aproximaciones mejores»: la convergencia no exige que el error disminuya en cada paso.
2. **Fuentes y menciones del apunte:** citar *TEMA I: Introducción* (`Apuntes/TEMA 1-1.pdf`) a nombre de **Florencia Lanari Zubiaur**, que firma las cuatro páginas. Distinguir ese apunte de las clases de la cátedra.
