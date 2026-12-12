# Borrador de compilado — Unidad 1: INTRODUCCIÓN

> Fuente de verdad del alcance: programa de la materia. Material recopilado de la cátedra (presentaciones Clase 1/2, Tema 1.pdf, TP1, parcial) y de los libros de texto Burden & Faires 10a ed. y Chapra & Canale 5a ed.

## 1. Los métodos numéricos como herramienta

**Definición (cátedra, Clase 1):** Los métodos numéricos o computacionales son técnicas mediante las cuales es posible formular problemas matemáticos de tal forma que puedan resolverse utilizando operaciones aritméticas (Chapra y Canale).

**Fundamentos del uso (cátedra):** se recurre a métodos numéricos cuando:
1. La matemática pura no provee método analítico deductivo capaz de resolver el problema.
2. Existe un método analítico (exacto) pero su aplicación es tan compleja/extensa que resulta poco práctico.
3. Por las características del problema es necesario resolverlo con computadoras.

**Chapra & Canale (cap. 1):** un modelo matemático se define como una formulación o ecuación que expresa las características esenciales de un sistema físico o proceso en términos matemáticos:
$$\text{variable dependiente} = f(\text{variables independientes}, \text{parámetros}, \text{funciones de fuerza})$$
La variable dependiente refleja el comportamiento/estado del sistema; las independientes son dimensiones (tiempo, espacio); los parámetros reflejan propiedades/composición; las funciones de fuerza son influencias externas.

**Burden & Faires (cap. 1):** los métodos numéricos se apoyan en el análisis de error, representación de números de máquina y algoritmos; el texto ilustra con polinomios de Taylor y cotas de error.

**Ejemplo numérico (cátedra/Chapra):** caída libre del paracaidista. Modelo:
$$\frac{dv}{dt}=g-\frac{c}{m}v \quad (1.9)$$
Solución analítica exacta:
$$v(t)=\frac{gm}{c}\left(1-e^{-(c/m)t}\right)$$
Solución numérica (Método de Euler):
$$v_{i+1}=v_i+\left[g-\frac{c}{m}v_i\right](t_{i+1}-t_i)$$

## 2. Métodos exactos y aproximados

- **Métodos exactos (analíticos):** provistos por la matemática pura; dan la solución precisa (ej.: integración, álgebra).
- **Métodos aproximados:** numéricos y gráficos; alcanzan en la práctica el grado de aproximación deseado satisfaciendo condiciones particulares.
- **Aproximación en diferencia finita (Chapra):**
$$\frac{dv}{dt}\approx \frac{v(t_{i+1})-v(t_i)}{t_{i+1}-t_i}$$

**Burden:** distingue soluciones exactas de aproximadas y enfatiza la necesidad de cotas de error y análisis de estabilidad.

## 3. La forma de resolución de los problemas

**Cuatro etapas (cátedra, Clase 1/2):**
1. Estudio y formulación precisa del problema.
2. Desarrollo de un modelo.
3. Validación del modelo y análisis de optimización.
4. Codificación del modelo en un lenguaje de programación y procesamiento.

**Clasificación de los modelos aproximados (cátedra):**
- Gráficos
- Numéricos: enumeración, tanteos, discretización, simulación, iterativos (y recursivos).

**Métodos gráficos:** dibujos a escala; rápidos pero de poca precisión (ej.: $y=cx^n$ es recta en gráfico logarítmico).

## 4. Análisis

**Chapra:** el análisis teórico junto al empirismo; el modelo matemático permite predicción. Se analizan sensibilidad, no lineal vs lineal, grandes vs pequeños sistemas, no ideal vs ideal, diseño (problema inverso).

**Leyes de conservación (Chapra):**
$$\text{Cambio} = \text{incremento} - \text{decremento}$$
Estado estacionario: $\text{incremento}=\text{decremento}$. Ej.: flujo de fluido, balance de masa, momentum, carga, energía.

**TP1 (cátedra):** ejemplo de balance de agua para estado estacionario: bebida = pérdidas − ganancias (resultado 3.3 L/día).

## 5. Modelos

**Definición (cátedra/Chapra):** abstracción de un fenómeno real que se emplea para comprensión, predicción y control con cierto grado de aproximación. Modelos matemáticos: desde una relación algebraica hasta sistemas de ecuaciones diferenciales.

**Newton:** $F=ma$; $a=F/m$. Características típicas: describe proceso natural, es idealización/simplificación, conduce a resultados reproducibles y predictivos.

**Burden:** los polinomios de Taylor como modelo de aproximación:
$$f(x)=P_n(x)+R_n(x),\quad R_n(x)=\frac{f^{(n+1)}(\xi)}{(n+1)!}(x-x_0)^{n+1}$$

## 6. Optimización

**Cátedra (Clase 1):** optimización = reducir el modelo a una forma más simple/breve mediante reglas y procedimientos matemáticos y de programación para mejor y más rápido procesamiento, tras validar el modelo.

**Chapra (Tabla 1.2):** diseño = determinar parámetros dado el comportamiento requerido (problema inverso); los métodos numéricos lo facilitan.

**Qué se optimiza y cómo (cátedra + Chapra + §2/§5):**
- **(a) Simplificar la expresión del modelo antes de codificar:** en el paracaidista, el modelo (1.8) $\frac{dv}{dt}=g-\frac{c}{m}v$ se puede reescribir como (1.9) $\frac{dv}{dt}=g-\frac{c}{m}v$ agrupando parámetros equivalentes, reduciendo operaciones por paso.
- **(b) Idealizar/descartar términos insignificantes:** a partir de la 2ª ley de Newton ($F=ma$), se desprecian fuerzas de segundo orden (resistencia del aire en régimen lineal, efectos térmicos) para obtener un modelo manejable sin perder precisión relevante.
- **(c) Compromiso exactitud ↔ número de cálculos:** el tamaño de paso $\Delta t$ (§2 diferencia finita, §11) es una decisión de optimización: pasos más pequeños mejoran la exactitud pero aumentan el costo computacional.
- **(d) Optimizar el procesamiento:** estructura del algoritmo, evitar cálculos redundantes (precalcular constantes como $c/m$, reutilizar valores intermedios, elegir estructuras de datos adecuadas).

**Ejemplo corto:** en el método de Euler del paracaidista, calcular $k=c/m$ una sola vez y usar $v_{i+1}=v_i+(g-k\,v_i)\Delta t$ en lugar de recalcular $c/m$ en cada iteración.

## 7. Procesamiento

**Cátedra:** codificación del modelo en un lenguaje de programación y ejecución. Herramientas: MATLAB, Mathematica, Excel, Scilab, Octave, bibliotecas (Numerical Recipes). Java, C, C++.

**Burden:** algoritmos en pseudocódigo; programas en Fortran, Pascal, C, Java, Maple, Matlab, Mathematica.

## 8. Tipos de algoritmos

**Definición (cátedra):** procedimiento que describe de manera inambigua una sucesión finita de pasos en orden específico; objetivo implementar un procedimiento numérico.

**Propiedades de un algoritmo (cátedra):**
1. Conjunto de instrucciones matemáticamente cuantificables o lógicamente ejecutables.
2. Orden estricto.
3. Decisiones y operaciones libres de ambigüedad.
4. Final cierto.

**Clasificación (cátedra):**
- **Directos:** resultado final tras número fijo y determinado de pasos (ej.: resolver $ax+b=0$).
- **Indirectos:** número de pasos desconocido de antemano; partes repetidas.
- **Infinitos:** resultado final nunca alcanzado; producen aproximaciones intermedias cada vez más precisas; útiles si convergen.

**Pseudocódigo:** entrada/salida, pasos numerados, indentación, punto (.) termina paso, punto y coma (;) separa tareas. Ejemplo (TP1): algoritmos Sumatoria, SumaPares, Fibonacci, BALANCE_AGUA, CalcularE, Pi.

**Representación (Clase 2):** diagrama de flujo, pseudocódigo, lenguaje natural, fórmulas matemáticas.

## 9. Métodos de enumeración, tanteos, discretización y simulación

**Enumeración (cátedra):** problemas combinatorios con bajo número de soluciones; estudio sistemático y exhaustivo; subconjunto importante = crítico (ej.: PERT/camino crítico).
- *Micro-ejemplo (PERT):* red mínima de 3 actividades (A→B→C) con duraciones 2, 3, 4; se enumeran todos los caminos (A-B-C = 9) y se elige el de duración máxima como crítico.
- *Cuándo se usa / qué lo distingue:* cuando el espacio de soluciones es finito y pequeño; a diferencia de tanteos, no busca raíces sino el óptimo combinatorio.

**Tanteos (cátedra):** ensayos programados y sistemáticos con computadora; resuelven ecuaciones algebraicas, trascendentes, diferenciales; barrido de superficies.
- *Micro-ejemplo (raíces):* para $x^4-x-3=0$, barrer $x\in[0,3]$ con paso 0.1; detectar cambios de signo de $f(x)$ para separar raíces (ej.: entre 1.3 y 1.4).
- *Cuándo se usa / qué lo distingue:* cuando no hay fórmula analítica; a diferencia de enumeración, explora un continuo discretizado.

**Discretización (cátedra):** reemplaza variables continuas por valores discretos; funciones por poligonales de segmentos finitos (ej.: integrales por trapecios, diferencias finitas).
- *Micro-ejemplo (paracaidista):* con $\Delta t=2$ s en la diferencia finita de §2, $v_{i+1}=v_i+(g-\frac{c}{m}v_i)\cdot 2$.
- *Cuándo se usa / qué lo distingue:* cuando se aproxima un problema continuo por uno discreto; base de Euler, trapecios, etc.

**Simulación (cátedra):** procedimiento artificial que imita un estado real; surge el método de Monte Carlo con números aleatorios/pseudoaleatorios.
- *Micro-ejemplo (Montecarlo):* estimar $\pi$ generando $N$ puntos aleatorios en el cuadrado $[-1,1]^2$; contar los que caen en el círculo unitario; $\pi\approx 4\cdot(\text{aciertos}/N)$.
- *Cuándo se usa / qué lo distingue:* cuando el sistema es estocástico o demasiado complejo para modelo determinista; a diferencia de discretización, usa aleatoriedad.

**Burden:** incluye simulación estadística entre aplicaciones.

## 10. Procesos iterativos y recursivos

**Iterativos (cátedra):** etapas:
1. Definir solución mediante función $x=f(x)$ aplicable a solución aproximada.
2. Aplicar a solución inicial razonable/arbitraria.
3. Usar resultado para re-aplicar sistemáticamente.
4. Detener cuando diferencia entre soluciones sucesivas ≤ tolerancia previamente fijada.

Sucesión: $x_0 \to x_1=f(x_0) \to x_2=f(x_1) \to \cdots \to x_{k+1}=f(x_k)$.

**Recursión (cátedra):** técnica de definir una función en términos de sí misma. Ej.: factorial $n! = n(n-1)!$, $0!=1$.

**Fibonacci recursivo (cátedra/TP1):**
- Caso base: $F_0=0$, $F_1=1$.
- Caso recursivo: $F_n=F_{n-1}+F_{n-2}$ para $n\ge 2$.

**Contraste con la versión iterativa (§8, TP1 intercambio `a`,`b`,`c`):** la iterativa acumula en un bucle con variables `a=F_{i-1}`, `b=F_i`, `c=a+b`, avanzando hasta $n$; la recursiva se llama a sí misma hasta alcanzar los casos base.

**Iteración vs. recursión (enlace con §8):**
- *Costo:* la recursión ingenua de Fibonacci tiene costo exponencial $O(2^n)$ por recomputar subproblemas; la iterativa es $O(n)$ tiempo y $O(1)$ espacio.
- *Cuándo conviene:* iteración para cálculos repetitivos con estado acumulado; recursión cuando el problema tiene estructura naturalmente auto-similar (árboles, divide y vencerás) o mejora claridad.
- *Papel del caso base:* garantiza el "final cierto" (propiedad de algoritmo §8): sin casos base, la recursión no termina.

**TP1 (cátedra):** serie de $e$ y $\pi$ (Leibniz) como procesos iterativos; error acotado por primer término omitido en series alternantes.

## 11. Algoritmos y convergencia

**Convergencia (cátedra):** grado de discrepancia entre solución aproximada y real. Grado de convergencia: velocidad de aproximación.

**Definición formal (cátedra):** dada una respuesta correcta $v$ y aproximaciones $x_1,\dots,x_k$, si para todo $\varepsilon>0$ arbitrario existe $d=d(\varepsilon)$ tal que para todo $k>d$:
$$|x_k - v| < \varepsilon$$
entonces la sucesión tiende al límite $v$ cuando $k\to\infty$. Los procesos que generan tales sucesiones se denominan **convergentes**.

**Burden (cap. 1.3):** analiza tasa de convergencia, orden de convergencia, convergencia cuadrática del método de Newton, aceleración de Aitken/Steffensen.

**Aceleración de Aitken (TP1/parcial):** usada para acelerar convergencia en iteración; error de estimación $\varepsilon<10^{-3}$.

## Nota para el Escritor final

Sintetizar en prosa docente en español. Conservar como cita textual solo las definiciones nucleales: métodos numéricos, algoritmo, modelo y convergencia. Eliminar la tabla de cobertura y las notas de producción. Explicar el porqué antes que la fórmula. Integrar los micro-ejemplos y la comparación iteración/recursión de forma fluida.

## Cobertura del programa

- Los métodos numéricos como herramienta: **cubierto** (cátedra + Chapra cap.1 + Burden cap.1).
- Métodos exactos y aproximados: **cubierto** (cátedra + Chapra + Burden).
- La forma de resolución de los problemas, algunos ejemplos simples: **cubierto** (cátedra Clase 1/2 + Chapra paracaidista + TP1).
- Análisis: **cubierto** (cátedra + Chapra leyes de conservación/sensibilidad).
- Modelos: **cubierto** (cátedra + Chapra ec. 1.1 + Burden Taylor).
- Optimización: **cubierto** (cátedra + Chapra diseño + Burden software) — desarrollado con 4 sub-puntos y ejemplo.
- Procesamiento: **cubierto** (cátedra + Burden software).
- Tipos de algoritmos: **cubierto** (cátedra Clase 1/2 + TP1).
- Métodos de enumeración, tanteos, discretización y simulación: **cubierto** (cátedra + Burden simulación) — con micro-ejemplos.
- Procesos iterativos y recursivos: **cubierto** (cátedra + TP1 series + Fibonacci recursivo/iterativo).
- Algoritmos y convergencia: **cubierto** (cátedra + Burden cap. 1.3 + Aitken).

**Aportes de los libros:**
- Burden & Faires 10ed: análisis de error, números de máquina, Taylor, algoritmos/convergencia, software.
- Chapra & Canale 5ed: modelación matemática, leyes de conservación, método de Euler, aplicaciones de ingeniería.

**Material faltante / parcial:** los libros son extensos; se extrajeron las secciones del capítulo 1 relevantes. No se incluyeron ejercicios completos de los libros (marcados como [complemento] si se agregan). Algunas fórmulas de los PDFs de cátedra con notación dañada se transcribieron en LaTeX según interpretación.

### Nota de actualización — `../Apuntes/TEMA 1-1.pdf`

El relevamiento también incluye `apunte final metodos.pdf` («Resumen Tema 1», pp. 1–4) y `LSI-Métodos Computacionales-Apuntes Final` (DOCX y PDF, «Tema 1. Introducción»). El primero explica la construcción de la red de tareas y el origen de $x_0$; el segundo distingue los tipos de problemas, el análisis de sensibilidad y las etapas de diseño, implementación y verificación. Los detalles por página que siguen corresponden a `TEMA 1-1.pdf`.

- **Pág. 1 — Del problema al modelo.** Una relación mal identificada entre variables puede introducir un error de abstracción antes del cálculo. Validar exige contrastar el modelo con el fenómeno y comprobar las muestras artificiales; optimizar consiste en simplificar el modelo para acelerar su procesamiento.
- **Pág. 2 — Algoritmos.** En un algoritmo directo se conoce de antemano el número de pasos; en uno indirecto, no. Un proceso infinito solo ofrece aproximaciones intermedias, de modo que se necesita un criterio de parada para usarlo en la práctica. Al operar con números aproximados, el orden de las operaciones puede afectar la precisión.
- **Pág. 3 — Elección del método.** Un nomograma permite leer rápidamente un resultado en escalas, con precisión limitada. La enumeración examina todas las alternativas o se concentra en un subconjunto crítico; el tanteo ensaya valores y la discretización puede sustituir una curva por un número finito de segmentos.
- **Pág. 4 — Simulación, iteración y convergencia.** La simulación puede usar números pseudoaleatorios para imitar el fenómeno. Al iterar $x_i=f(x_{i-1})$, la prueba $|x_i-x_{i-1}|<E$ compara dos aproximaciones y sirve para detener el cálculo. La convergencia a la solución $v$ exige algo distinto: para todo $E>0$, a partir de cierto índice se cumple $|x_k-v|<E$ para todo $k$ posterior. El grado de convergencia describe la rapidez de ese acercamiento.
