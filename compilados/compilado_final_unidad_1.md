# Compilado Unidad 1 — Introducción

## Objetivos de aprendizaje

- Reconocer los métodos numéricos como herramienta para resolver problemas que la matemática pura no resuelve de forma práctica.
- Distinguir métodos exactos (analíticos) de aproximados (numéricos y gráficos) y sus compromisos.
- Describir las cuatro etapas de resolución de un problema y la clasificación de modelos aproximados.
- Explicar los conceptos de análisis, modelo y optimización dentro del proceso computacional.
- Identificar los tipos de algoritmos (directos, indirectos, infinitos) y sus propiedades.
- Diferenciar los métodos de enumeración, tanteos, discretización y simulación, con sus casos de uso.
- Comprender los procesos iterativos y recursivos, y el concepto de convergencia.

## Índice

1. Los métodos numéricos como herramienta
2. Métodos exactos y aproximados
3. La forma de resolución de los problemas
4. Análisis
5. Modelos
6. Optimización
7. Procesamiento
8. Tipos de algoritmos
9. Métodos de enumeración, tanteos, discretización y simulación
10. Procesos iterativos y recursivos
11. Algoritmos y convergencia
- Conceptos clave
- Ejercicios de repaso
- Resumen para el parcial
- Fuentes

## 1. Los métodos numéricos como herramienta

**Definición (cátedra, Clase 1):** "Los métodos numéricos o computacionales son técnicas mediante las cuales es posible formular problemas matemáticos de tal forma que puedan resolverse utilizando operaciones aritméticas" (Chapra y Canale).

Los métodos numéricos pertenecen a la **matemática aplicada**: permiten buscar una aproximación con la precisión requerida cuando una solución exacta no está disponible o no resulta práctica (apunte TEMA 1, p. 1).

Se recurre a métodos numéricos cuando:

1. La matemática pura no provee un método analítico deductivo capaz de resolver el problema.
2. Existe un método analítico (exacto) pero su aplicación es tan compleja o extensa que resulta poco práctico.
3. Por las características del problema es necesario resolverlo con computadoras.

**Modelación matemática (Chapra & Canale, cap. 1):** un modelo matemático es una formulación o ecuación que expresa las características esenciales de un sistema físico o proceso en términos matemáticos:

$$\text{variable dependiente} = f(\text{variables independientes}, \text{parámetros}, \text{funciones de fuerza})$$

La variable dependiente refleja el comportamiento o estado del sistema; las independientes son dimensiones (tiempo, espacio); los parámetros reflejan propiedades o composición; las funciones de fuerza son influencias externas.

**Burden & Faires (cap. 1):** los métodos numéricos se apoyan en el análisis de error, la representación de números de máquina y los algoritmos; el texto ilustra con polinomios de Taylor y cotas de error.

**Ejemplo numérico (cátedra/Chapra):** caída libre del paracaidista. Modelo:

$$\frac{dv}{dt}=g-\frac{c}{m}v$$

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

**Cuatro etapas (cátedra, Clase 1/2; apunte TEMA 1):**

1. **Estudio y formulación precisa del problema.** Conocer el fenómeno, las variables y parámetros que intervienen y las relaciones que los ligan. Un conocimiento insuficiente o erróneo produce **errores de abstracción**.
2. **Desarrollo de un modelo.** Para formular analíticamente los problemas se usan abstracciones de la realidad (modelos). Un problema no posee un único modelo: puede haber muchos según los parámetros considerados, el tipo de ecuaciones y la precisión deseada; además hay que definir en qué campo de las matemáticas se situará su expresión formal.
3. **Validación y optimización del modelo.** Comprobar si el modelo describe realmente el fenómeno, su grado de precisión y complejidad; también validar las muestras artificiales que se usarán en el procesamiento. La optimización reduce el modelo a una forma más simple para un procesamiento más rápido.
4. **Codificación y procesamiento.** La mayoría de los modelos matemáticos no son directamente procesables; por eso se codifican en un lenguaje de programación comprensible por el ordenador y luego se ejecutan.

**Clasificación de los modelos aproximados (cátedra):**

- Gráficos
- Numéricos: enumeración, tanteos, discretización, simulación, iterativos (y recursivos).

**Métodos gráficos:** permiten obtener un resultado mediante un dibujo a escala. La lectura es rápida, pero su precisión es limitada. Las escalas pueden ser decimales, logarítmicas o mixtas. Por ejemplo, $y=cx^n$ se representa como una recta si ambos ejes son logarítmicos y $x,c>0$. Los gráficos que permiten resolver el problema mediante la lectura de escalas se denominan **ábacos o nomogramas**.

## 4. Análisis

**¿Qué incógnita se busca?** El apunte LSI (Tema 1, pp. 2–3) distingue problemas que pueden partir de datos parecidos, pero requieren operaciones distintas: hallar una raíz es encontrar un valor que satisfaga una ecuación; resolver un sistema lineal exige que los valores satisfagan **todas** sus ecuaciones a la vez. Si se dispone de una tabla, interpolar estima un valor entre los datos, mientras que integrar aproxima la acumulación representada por el área con signo bajo la curva.

El **análisis de sensibilidad** pregunta cómo cambia la respuesta del modelo cuando cambian las condiciones. En el modelo del paracaidista de §1, por ejemplo, se puede mantener la masa y comparar las velocidades que predice el modelo para distintos coeficientes de resistencia. La computadora permite repetir el cálculo bajo cada condición.

**Chapra:** el análisis teórico junto al empirismo; el modelo matemático permite predicción. Se analizan sensibilidad, no lineal vs. lineal, grandes vs. pequeños sistemas, no ideal vs. ideal, diseño (problema inverso).

**Leyes de conservación (Chapra):**

$$\text{Cambio} = \text{incremento} - \text{decremento}$$

Estado estacionario: $\text{incremento}=\text{decremento}$. Ejemplos: flujo de fluido, balance de masa, momentum, carga, energía.

**TP1 (cátedra):** ejemplo de balance de agua para estado estacionario: bebida = pérdidas − ganancias (resultado 3.3 L/día).

## 5. Modelos

**Definición (cátedra/Chapra):** "abstracción de un fenómeno real que se emplea para comprensión, predicción y control con cierto grado de aproximación". Modelos matemáticos: desde una relación algebraica hasta sistemas de ecuaciones diferenciales.

El apunte distingue el fenómeno del modelo: el fenómeno es lo que se estudia; el modelo matemático expresa mediante **ecuaciones y decisiones lógicas** las relaciones entre las variables y los parámetros elegidos.

**Newton:** $F=ma$; $a=F/m$. Características típicas: describe un proceso natural, es idealización/simplificación, conduce a resultados reproducibles y predictivos.

**Burden:** los polinomios de Taylor como modelo de aproximación:

$$f(x)=P_n(x)+R_n(x),\quad R_n(x)=\frac{f^{(n+1)}(\xi)}{(n+1)!}(x-x_0)^{n+1}$$

## 6. Optimización

**Cátedra (Clase 1):** optimización = reducir el modelo a una forma más simple o breve mediante reglas y procedimientos matemáticos y de programación para un mejor y más rápido procesamiento, tras validar el modelo.

**Chapra (Tabla 1.2):** diseño = determinar parámetros dado el comportamiento requerido (problema inverso); los métodos numéricos lo facilitan.

**Qué se optimiza y cómo (cátedra + Chapra + §2/§5):**

- **(a) Simplificar la expresión del modelo antes de codificar:** en el paracaidista, la solución exacta $v=\frac{gm}{c}(1-e^{-(c/m)t})$ se puede reescribir agrupando $k=c/m$:
  $$v=\frac{g}{k}\left(1-e^{-kt}\right),\quad k=\frac{c}{m}$$
  lo que reduce operaciones por paso.
- **(b) Idealizar/descartar términos insignificantes:** a partir de la 2ª ley de Newton ($F=ma$), se desprecian fuerzas de segundo orden (resistencia del aire en régimen lineal, efectos térmicos) para obtener un modelo manejable sin perder precisión relevante.
- **(c) Compromiso exactitud ↔ número de cálculos:** el tamaño de paso $\Delta t$ (§2 diferencia finita, §11) es una decisión de optimización: pasos más pequeños mejoran la exactitud pero aumentan el costo computacional.
- **(d) Optimizar el procesamiento:** estructura del algoritmo, evitar cálculos redundantes (precalcular constantes como $c/m$, reutilizar valores intermedios, elegir estructuras de datos adecuadas).

**Ejemplo corto:** en el método de Euler del paracaidista, calcular $k=c/m$ una sola vez y usar $v_{i+1}=v_i+(g-k\,v_i)\Delta t$ en lugar de recalcular $c/m$ en cada iteración.

## 7. Procesamiento

El apunte LSI (Tema 1, pp. 5–6) distingue tres tareas: **diseñar** la secuencia de operaciones, **codificarla** en un lenguaje y **ejecutar y verificar** el programa. El pseudocódigo pertenece al diseño: especifica qué entra, qué pasos se siguen y qué debe salir, sin depender de un lenguaje particular. Verificar la ejecución del programa y validar que el modelo describa el fenómeno (§3) responden a preguntas distintas.

**Cátedra:** codificación del modelo en un lenguaje de programación y ejecución. Herramientas: MATLAB, Mathematica, Excel, Scilab, Octave, bibliotecas (Numerical Recipes), Java, C, C++.

**Burden:** algoritmos en pseudocódigo; programas en Fortran, Pascal, C, Java, Maple, Matlab, Mathematica.

## 8. Tipos de algoritmos

**Definición (cátedra; apunte TEMA 1):** un **algoritmo** es un conjunto de instrucciones sobre un determinado proceso que, generalmente, es la forma de llegar a la solución de algún problema matemático. Se lo define también como "procedimiento que describe de manera inambigua una sucesión finita de pasos en orden específico"; su objetivo es implementar un procedimiento numérico.

**Propiedades de un algoritmo (cátedra; apunte TEMA 1):**

1. **Matemáticamente cuantificables o lógicamente ejecutables.** Como resultado deben dar un número decimal o, si son lógicas, posibilitar una opción alternativa.
2. **Orden estricto.** Se especifica en qué orden calcular. Con números aproximados, cambiar el agrupamiento de operaciones puede cambiar la precisión del resultado.
3. **Libres de ambigüedad.** Las decisiones lógicas y las operaciones aritméticas deben estar unívocamente definidas.
4. **Final cierto.** Los algoritmos de longitud infinita deben detenerse por algún criterio (por ejemplo, la precisión deseada).

**Clasificación (cátedra; apunte TEMA 1):**

- **Directos:** resultado final tras un número fijo y determinado de pasos conocidos y bien definidos (ej.: resolver $ax+b=0$). Se denomina **paso elemental** al constituido por alguna de las operaciones simples $(+,-,\times,/)$ o de comparación $(>,=,<)$. Las operaciones más complejas pueden resolverse mediante pasos elementales, expresándolas como desarrollos en serie de Taylor.
- **Indirectos:** número de pasos desconocido de antemano; partes repetidas.
- **Infinitos:** el procedimiento teórico no tiene un último paso que entregue la solución. En la práctica se devuelve una aproximación intermedia mediante un criterio de parada, por ejemplo el de §10.

**Pseudocódigo:** entrada/salida, pasos numerados, indentación, punto (.) termina paso, punto y coma (;) separa tareas. Ejemplo (TP1): algoritmos Sumatoria, SumaPares, Fibonacci, BALANCE_AGUA, CalcularE, Pi.

**Representación (Clase 2):** diagrama de flujo, pseudocódigo, lenguaje natural, fórmulas matemáticas.

## 9. Métodos de enumeración, tanteos, discretización y simulación

**Enumeración (cátedra):** problemas combinatorios con bajo número de soluciones; estudio sistemático y exhaustivo; subconjunto importante = crítico (ej.: PERT/camino crítico).

En la programación por camino crítico se descompone un proyecto en tareas elementales y se representan sus dependencias mediante una **red orientada**. Se comparan las duraciones de los caminos que van del inicio al fin: las tareas del camino de mayor duración son críticas para el plazo del proyecto (*apunte final metodos*, p. 3; LSI, Tema 1, p. 8).

- *Micro-ejemplo (PERT):* red mínima de 3 actividades (A→B→C) con duraciones 2, 3, 4; se enumeran todos los caminos (A-B-C = 9) y se elige el de duración máxima como crítico.
- *Cuándo se usa / qué lo distingue:* cuando el espacio de soluciones es finito y pequeño; a diferencia de tanteos, no busca raíces sino el óptimo combinatorio.

**Tanteos (cátedra):** ensayos programados y sistemáticos con computadora; resuelven ecuaciones algebraicas, trascendentes, diferenciales; barrido de superficies.

- *Micro-ejemplo (raíces):* para $x^4-x-3=0$, barrer $x\in[0,3]$ con paso 0.1; detectar cambios de signo de $f(x)$ para separar raíces (en este caso, entre 1.4 y 1.5).
- *Cuándo se usa / qué lo distingue:* cuando no hay fórmula analítica; a diferencia de enumeración, explora un continuo discretizado.

**Discretización (cátedra):** reemplaza variables continuas por valores discretos; funciones por poligonales de segmentos finitos (ej.: integrales por trapecios, diferencias finitas).

- *Micro-ejemplo (paracaidista):* con $\Delta t=2$ s en la diferencia finita de §2, $v_{i+1}=v_i+(g-\frac{c}{m}v_i)\cdot 2$.
- *Cuándo se usa / qué lo distingue:* cuando se aproxima un problema continuo por uno discreto; base de Euler, trapecios, etc.

**Simulación (cátedra):** procedimiento artificial que imita un estado real; surge el método de Monte Carlo con números aleatorios/pseudoaleatorios.

- *Micro-ejemplo (Montecarlo):* estimar $\pi$ generando $N$ puntos aleatorios en el cuadrado $[-1,1]^2$; contar los que caen en el círculo unitario; $\pi\approx 4\cdot(\text{aciertos}/N)$.
- *Cuándo se usa / qué lo distingue:* cuando el sistema es estocástico o demasiado complejo para modelo determinista; a diferencia de discretización, usa aleatoriedad.

**Burden:** incluye simulación estadística entre aplicaciones.

## 10. Procesos iterativos y recursivos

**Iterativos (apunte TEMA 1, p. 4):** se elige un valor inicial y se aplica la misma regla al resultado de cada paso. Si la sucesión converge a la solución, sus términos permiten aproximarla. Etapas:

1. Definir solución mediante función $x=f(x)$ aplicable a solución aproximada.
2. Elegir $x_0$: puede provenir de una **medición**, de una **estimación** o de una elección arbitraria. Aplicar la regla a ese valor para obtener $x_1$ (*apunte final metodos*, p. 3).
3. Usar resultado para re-aplicar sistemáticamente.
4. Detener cuando la diferencia absoluta entre dos aproximaciones sucesivas sea menor que la tolerancia elegida:
   $$|x_{n+1}-x_n| < \varepsilon.$$

Cada repetición del procesamiento del modelo se denomina **paso** y el resultado obtenido en cada paso, **aproximación**.

Sucesión: $x_0 \to x_1=f(x_0) \to x_2=f(x_1) \to \cdots \to x_{n+1}=f(x_n)$.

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

**Convergencia (apunte TEMA 1, p. 4):** las aproximaciones convergen a la solución si, a partir de cierto paso, permanecen tan cerca de ella como se desee. El **grado de convergencia** describe la rapidez con que se acercan.

**Problema general (apunte):** se necesita un parámetro evaluador de la medida del error de cualquier aproximación, de modo que las aproximaciones se acerquen a la verdadera solución tanto como se quiera.

**Definición formal (cátedra):** dada una respuesta correcta $v$ y aproximaciones $x_1,\dots,x_k$, si para todo $\varepsilon>0$ arbitrario existe $d=d(\varepsilon)$ tal que para todo $k>d$:

$$|x_k - v| < \varepsilon$$

entonces la sucesión tiende al límite $v$ cuando $k\to\infty$. Los procesos que generan tales sucesiones se denominan **convergentes**.

En §10 se compara $x_{n+1}$ con $x_n$ para decidir cuándo detener el cálculo. Aquí se compara $x_k$ con **la solución** $v$. Una diferencia pequeña entre dos pasos no demuestra por sí sola que el error respecto de $v$ sea pequeño.

**Burden (cap. 1.3):** analiza tasa de convergencia, orden de convergencia, convergencia cuadrática del método de Newton, aceleración de Aitken/Steffensen.

**Aceleración de Aitken (TP1/parcial):** usada para acelerar convergencia en iteración; error de estimación $\varepsilon<10^{-3}$.

## Conceptos clave

| Concepto | Definición |
|---|---|
| Métodos numéricos | Técnicas para formular problemas matemáticos resolubles con operaciones aritméticas. |
| Modelo matemático | Formulación/ecuación que expresa características esenciales de un sistema en términos matemáticos. |
| Método exacto | Solución analítica precisa provista por la matemática pura. |
| Método aproximado | Solución numérica o gráfica con grado de aproximación deseado. |
| Optimización | Reducir el modelo a forma más simple/breve para mejor y más rápido procesamiento. |
| Algoritmo | Procedimiento que describe inambiguamente una sucesión finita de pasos en orden específico. |
| Enumeración | Estudio sistemático y exhaustivo de problemas combinatorios con pocas soluciones. |
| Tanteos | Ensayos programados y sistemáticos para resolver ecuaciones sin fórmula analítica. |
| Discretización | Reemplazo de variables continuas por valores discretos. |
| Simulación | Procedimiento artificial que imita un estado real (Monte Carlo). |
| Iteración | Reaplicación sistemática de $x=f(x)$ hasta tolerancia. |
| Recursión | Definición de una función en términos de sí misma. |
| Convergencia a la solución | Las aproximaciones tienden al valor buscado; el error absoluto tiende a cero. |

## Ejercicios de repaso

1. **Clasificación de problemas.** Dado el problema "calcular la raíz de $x^3-2x-5=0$", ¿usarías método exacto o aproximado? Justificá con los criterios de §1.
   - Pista: no existe fórmula simple para cúbicas generales; pensá en tanteos.

2. **Diferencia finita.** Aproximá $dv/dt$ en $t=0$ para el paracaidista con $v(0)=0$, $v(2)=18.5$, usando $\Delta t=2$ s. Compará con el valor exacto $g-\frac{c}{m}v(0)=g$.
   - Pista: usá la fórmula de §2.

3. **Etapas de resolución.** Ordená las cuatro etapas de §3 para el caso "diseñar un puente peatonal". Identificá cuál etapa corresponde a optimización.
   - Pista: la optimización ocurre tras validar el modelo.

4. **Modelo y leyes de conservación.** Planteá un balance de masa para un tanque con entrada 5 L/min y salida 3 L/min. ¿En qué estado está el sistema?
   - Pista: aplicá Cambio = incremento − decremento.

5. **Optimización.** En el paracaidista, ¿por qué precalcular $k=c/m$ mejora el procesamiento? Calculá la solución exacta para $t=2$ con $g=9.8$, $m=68.1$, $c=12.5$ usando $v=\frac{g}{k}(1-e^{-kt})$.
   - Pista: $k=c/m\approx 0.1836$.

6. **Enumeración vs. tanteos.** Para encontrar el camino crítico de un proyecto con 4 actividades, ¿qué método elegís? Para resolver $x^4-x-3=0$, ¿cuál?
   - Pista: finito/pequeño vs. continuo.

7. **Iteración vs. recursión.** Escribí el pseudocódigo iterativo de Fibonacci hasta $n=10$ y compará el número de operaciones con la versión recursiva ingenua.
   - Pista: $O(n)$ vs. $O(2^n)$.

8. **Convergencia.** Dada la sucesión $x_k=1/k$ que aproxima $v=0$, verificá la definición formal de convergencia para $\varepsilon=0.01$.
   - Pista: encontrá $d$ tal que $1/k<0.01$.

## Resumen para el parcial

- Métodos numéricos = técnicas para formular problemas resolubles con operaciones aritméticas (Chapra).
- Se usan cuando no hay método analítico, es muy complejo, o se necesita computadora.
- Exactos (analíticos) vs. aproximados (numéricos/gráficos).
- Cuatro etapas: formulación → modelo → validación/optimización → codificación/procesamiento.
- Modelos aproximados: gráficos, numéricos (enumeración, tanteos, discretización, simulación, iterativos/recursivos).
- Análisis: leyes de conservación, sensibilidad, diseño (problema inverso).
- Modelo: abstracción del fenómeno real; Taylor como modelo de aproximación.
- Optimización: simplificar expresión, idealizar, compromiso exactitud/costo, optimizar procesamiento.
- Procesamiento: codificación en lenguajes (C, Java, MATLAB, etc.).
- Distinguir diseño del algoritmo (pseudocódigo), codificación y ejecución con verificación. En el análisis de sensibilidad se repite el cálculo variando las condiciones.
- Algoritmo: procedimiento inambiguo de pasos finitos; directo/indirecto/infinito; propiedades.
- Enumeración (PERT), tanteos (raíces), discretización (Euler), simulación (Monte Carlo).
- Iteración: $x=f(x)$ hasta tolerancia. Recursión: caso base + caso recursivo (Fibonacci).
- Convergencia: $|x_k-v|<\varepsilon$ para $k>d$; grado = velocidad.

## Fuentes

- Programa de la materia Métodos Computacionales (UNNE, Lic. en Sistemas de Información), Tema 1.
- `Material Bibliografico\Tema 1 y 2\Tema 1.pdf`
- `Presentaciones de las clases\Tema 1 y 2\Clase 1_Tema 1.pdf`
- `Presentaciones de las clases\Tema 1 y 2\Clase 2_Tema 1.pdf`
- `Apuntes\TEMA 1-1.pdf`, Florencia Lanari Zubiaur, «Tema I: Introducción». Fuente de esta ampliación: formulación y validación (p. 1), algoritmos y pasos elementales (p. 2), elección del modelo y métodos gráficos (p. 3), iteración y convergencia (p. 4).
- `Apuntes\apunte final metodos.pdf`, «Resumen Tema 1», pp. 1–4: etapas de resolución, red de tareas críticas, elección de la aproximación inicial y parada programada.
- `Apuntes\LSI-Métodos Computacionales-Apuntes Final.docx` y su versión PDF del mismo nombre, «Tema 1. Introducción»: tipos de problemas y análisis de sensibilidad (pp. 2–3 del PDF), diseño y verificación (pp. 5–6) y camino crítico (p. 8).
- `Material Bibliografico\analisis-numerico-burden-faires-10ed.pdf` (Burden & Faires, 10a ed., cap. 1: análisis de error, números de máquina, Taylor, algoritmos, convergencia, software)
- `Material Bibliografico\Métodos Numéricos para Ingenieros 5ta edición.pdf` (Chapra & Canale, 5a ed., cap. 1: modelación matemática, leyes de conservación, método de Euler, aplicaciones de ingeniería)
- `Prácticos\Tema 1 y 2\TP 1.pdf`
- `Prácticos\Tema 1 y 2\TP1 - Resolución.docx`
- `Parciales\Tema 1_Primer Parcial.pdf`
