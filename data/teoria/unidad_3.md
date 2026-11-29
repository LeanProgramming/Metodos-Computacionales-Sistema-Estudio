# Compilado Unidad 3 — Raíces de ecuaciones

## Objetivos de aprendizaje

- Comprender por qué numerosas ecuaciones algebraicas y trascendentes requieren métodos numéricos para hallar sus raíces y cómo se relaciona esto con el teorema de Ruffini-Abel.
- Aplicar criterios de acotación y análisis del comportamiento de una ecuación para localizar y delimitar intervalos donde pueden existir raíces.
- Determinar intervalos de acotación y separar raíces en subintervalos que contengan una única solución, reduciendo el riesgo de omitir o confundir raíces.
- Seleccionar y aplicar métodos de aproximación (tanteos, bisección, interpolación lineal, Newton-Raphson e iteración de punto fijo) según las hipótesis, ventajas y limitaciones de cada uno.
- Analizar el orden de convergencia, las condiciones de validez y las cotas o criterios de error de los métodos iterativos estudiados.
- Utilizar la aceleración \(\Delta^2\) de Aitken (y reconocer su vínculo con Steffensen) para mejorar sucesiones linealmente convergentes cuando corresponde.

## Índice

1. [Teorema de Ruffini-Abel](#1-teorema-de-ruffini-abel)
2. [Acotación de raíces](#2-acotación-de-raíces)
3. [Comportamiento de las ecuaciones](#3-comportamiento-de-las-ecuaciones)
4. [Intervalo de acotación de las raíces](#4-intervalo-de-acotación-de-las-raíces)
5. [Intervalos de separación](#5-intervalos-de-separación)
6. [Aproximación de las raíces](#6-aproximación-de-las-raíces)
7. [Método de tanteos](#7-método-de-tanteos)
8. [Método del intervalo medio (bisección)](#8-método-del-intervalo-medio-bisección)
9. [Método de interpolación lineal (Regula Falsi)](#9-método-de-interpolación-lineal-regula-falsi)
10. [Método de Newton-Raphson](#10-método-de-newton-raphson)
11. [Método de iteración (punto fijo)](#11-método-de-iteración-punto-fijo)
12. [Teoría general de la iteración](#12-teoría-general-de-la-iteración)
13. [Aceleración de la convergencia por el método \(\Delta^2\) de Aitken](#13-aceleración-de-la-convergencia-por-el-método-delta2-de-aitken)
14. [Condiciones de convergencia y error de los diferentes métodos](#14-condiciones-de-convergencia-y-error-de-los-diferentes-métodos)
15. [Conceptos clave](#conceptos-clave)
16. [Ejercicios de repaso](#ejercicios-de-repaso)
17. [Resumen para el parcial](#resumen-para-el-parcial)
18. [Fuentes](#fuentes)

---

## 1. Teorema de Ruffini-Abel

### El problema de hallar raíces

Dada una función real \(f(x)\), el problema central de la unidad es encontrar valores \(x = r\) tales que
\[
f(r)=0.
\]
A esos valores se los denomina **raíces** o **ceros** de la función o de la ecuación. Este problema aparece en ciencias, ingeniería y sistemas de información al modelar fenómenos físicos, económicos o geométricos. Muchas ecuaciones no lineales —algebraicas de grado alto o trascendentes— no admiten una solución exacta cerrada, por lo que se vuelve necesario un procedimiento sistemático: localizar, separar y aproximar raíces con una precisión prefijada (cátedra; Burden & Faires, Cap. 2; Chapra & Canale, Caps. 5–6).

Las etapas generales para resolver \(f(x)=0\) son: (1) acotación de las raíces, (2) análisis del comportamiento de la ecuación, (3) determinación del intervalo de acotación, (4) separación de las raíces y (5) aproximación numérica.

### Articulación del punto del programa

El teorema de Ruffini-Abel reúne dos ideas que explican tanto una herramienta de trabajo con polinomios como la necesidad de los métodos aproximados:

1. **Ruffini (división sintética / esquema de Horner-Ruffini):** permite dividir eficientemente un polinomio por \((x-x_0)\), evaluar \(P(x_0)\) y apoyar la evaluación de derivadas y la deflación de raíces. Es una herramienta operativa clave cuando se aproximan ceros de polinomios.
2. **Abel-Ruffini [complemento, formulación teórica general]:** establece que no existe una fórmula general por radicales para resolver ecuaciones polinómicas generales de grado \(n \ge 5\). Esto no impide resolver casos particulares ni aproximar raíces, pero justifica por qué, en grados altos y en ecuaciones trascendentes, se recurre a métodos numéricos.

### Aporte de Ruffini-Horner y evaluación eficiente de polinomios

Para trabajar con polinomios dentro de algoritmos numéricos conviene evaluarlos con el menor costo posible y, si se usa Newton, obtener también la derivada de forma eficiente. **Burden & Faires** (Sec. 2.6, Teorema 2.19, *Método de Horner*, equivalente a la división sintética atribuida también a Ruffini) formaliza este procedimiento. Dado
\[
P(x)=a_n x^n + a_{n-1}x^{n-1}+\cdots+a_1 x + a_0,
\]
se define \(b_n=a_n\) y
\[
b_k = a_k + b_{k+1}x_0, \quad k=n-1,n-2,\ldots,1,0,
\]
de modo que \(b_0=P(x_0)\). Además, si
\[
Q(x)=b_n x^{n-1}+b_{n-1}x^{n-2}+\cdots+b_2 x + b_1,
\]
entonces
\[
P(x)=(x-x_0)Q(x)+b_0.
\]
Como consecuencia práctica, \(P'(x_0)=Q(x_0)\), lo que permite evaluar \(P(x_n)\) y \(P'(x_n)\) en el método de Newton para polinomios con costo reducido (del orden de \(n\) multiplicaciones y \(n\) sumas por evaluación). Burden vincula este esquema con la **deflación**: si \(\hat{x}_1\) es una raíz aproximada, \(P(x)\approx (x-\hat{x}_1)Q_1(x)\) y se pueden buscar raíces de \(Q_1\); no obstante, advierte que la deflación puede acumular error y recomienda refinar las raíces aproximadas usando el polinomio original.

**Chapra & Canale** (Caps. 5–7), desde un enfoque aplicado y algorítmico, refuerza la necesidad de métodos numéricos implementables para raíces de ecuaciones y polinomios cuando no se dispone de una solución cerrada simple o conveniente. Aunque en los extractos revisados no se presenta un desarrollo textual equivalente y denominado “Horner/Ruffini” como teorema formal, su tratamiento práctico complementa el uso de evaluación eficiente y procedimientos iterativos en polinomios.

### Por qué se necesitan métodos aproximados

La cátedra señala que para ecuaciones algebraicas de grado mayor que 4 no existen métodos exactos generales y que para las trascendentes tampoco hay un procedimiento general; por ello se emplean métodos aproximados de acotación, separación y aproximación. **Burden & Faires** refuerza esta necesidad con el estudio algorítmico de ceros de polinomios (estructura de ceros, Horner, deflación) y, en general, con algoritmos iterativos con control de error. **Chapra & Canale** aporta la motivación aplicada: en problemas de ingeniería es habitual obtener aproximaciones útiles mediante métodos gráficos, cerrados y abiertos. En síntesis, Ruffini-Horner responde al **cómo** trabajar eficientemente con polinomios, mientras que Abel-Ruffini **[complemento]** ayuda a comprender el **por qué** no basta con buscar fórmulas generales por radicales.

---

## 2. Acotación de raíces

Antes de aplicar una fórmula o un algoritmo iterativo, conviene delimitar dónde pueden estar las raíces; de lo contrario, se corre el riesgo de buscar a ciegas u omitir soluciones. Por eso, el primer paso es acotar.

La cátedra define la acotación como el proceso de «determinar un conjunto o región que contenga las raíces que interesan». En la práctica inicial, este conjunto suele expresarse como un intervalo donde puedan encontrarse dichas raíces.

### Alcance según el tipo de ecuación

- **Ecuaciones algebraicas (polinomiales):** admiten procedimientos más sistemáticos para estimar la cantidad y ubicación posible de raíces, como el análisis de signos, reglas como la de Descartes y el estudio del comportamiento del polinomio.
- **Ecuaciones trascendentes:** no existe un procedimiento general único; el estudio debe realizarse caso a caso, combinando análisis matemático, gráfico y exploración numérica.

### Herramientas de acotación y localización

- **Cátedra:** se apoya en el análisis del comportamiento de la función (signos, continuidad, monotonía), la evaluación en puntos y los tanteos o búsquedas para detectar cambios de signo. En polinomios, la **regla de los signos de Descartes** permite estimar la cantidad posible de raíces reales positivas y negativas.
  - *Ejemplo (cátedra, Ejercicio resuelto 1 / TP3):* para \(f(x)=-2.75x^3+18x^2-21x-12\), los signos de \(f(x)\) son \(-,+,-,-\) (dos cambios), lo que indica 2 o 0 raíces reales positivas; \(f(-x)=2.75x^3+18x^2+21x-12\) presenta signos \(+,+,+,-\) (un cambio), lo que indica 1 raíz real negativa.
- **Chapra & Canale (Cap. 5):** proponen los **métodos gráficos** para visualizar cruces con el eje \(x\), comprender el comportamiento de la función y obtener aproximaciones iniciales, y los complementan con **búsquedas por incrementos** para localizar intervalos con cambio de signo. Destacan la importancia de entender el comportamiento físico/matemático del problema antes de iterar.
- **Burden & Faires:** aportan el marco teórico que respalda la localización inicial mediante continuidad y cambio de signo (Teorema del Valor Intermedio, Sec. 2.1) y, para polinomios (Sec. 2.6), herramientas de análisis y manipulación como Horner, deflación y propiedades estructurales de los ceros. En los extractos analizados no se desarrollan en detalle cotas clásicas explícitas de todas las raíces (por ejemplo, Cauchy), más allá de estos aportes generales.

**Integración:** la cátedra establece el objetivo y los criterios básicos; Chapra aporta técnicas prácticas de localización gráfica e incremental; Burden aporta fundamentación teórica y herramientas específicas para polinomios y métodos con garantías.

---

## 3. Comportamiento de las ecuaciones

Conocer cómo se comporta \(f(x)\) en un intervalo permite anticipar cuántas raíces puede haber, si son únicas y qué métodos serán más adecuados. La cátedra (Presentación Tema 3, Parte I), para \(f\) continua en \((a,b)\), sistematiza los siguientes casos:

- **(I) Cambio de signo:** si \(f(a)\) y \(f(b)\) tienen signos distintos, \(f\) se anula al menos una vez en \((a,b)\) y, en general, un número impar de veces.
- **(II) Igual signo:** si \(f(a)\) y \(f(b)\) tienen igual signo, o bien \(f\) se anula un número par de veces en \((a,b)\), o bien no tiene ninguna raíz.
- **(III) Monotonía:** si \(f\) es monótona (por ejemplo, \(f'(x)\) mantiene signo constante) en \((a,b)\), entonces: si \(\operatorname{sgn} f(a)\neq \operatorname{sgn} f(b)\), hay una sola raíz en el intervalo; si los signos son iguales, no hay ninguna raíz.
- **(IV) Relación con \(f'\):** entre cada par de raíces consecutivas de \(f'(x)\), \(f\) es monótona y, por tanto, puede tener una sola raíz o ninguna.
- **Casos especiales:** aparecen raíces múltiples (tangencia al eje, por ejemplo \(f(a_i)=f'(a_i)=0\)) y otras particularidades del comportamiento local.

### Aporte de los libros

- **Burden & Faires:** formaliza la base teórica con el **Teorema del Valor Intermedio** (Sec. 2.1): si \(f\in C[a,b]\) y \(f(a)f(b)<0\), existe \(p\in(a,b)\) con \(f(p)=0\). Este resultado sustenta los métodos cerrados. Además, distingue ceros simples y múltiples (Secs. 2.4 y 2.6), señalando que la multiplicidad afecta la velocidad de convergencia de Newton, y presenta propiedades estructurales de polinomios (Teorema Fundamental del Álgebra, número de ceros y ceros complejos conjugados para coeficientes reales).
- **Chapra & Canale (Cap. 5):** ilustran gráficamente los casos generales y las excepciones: puede haber un número impar de raíces con cambio de signo, o cero/número par sin cambio de signo; advierten sobre raíces múltiples por tangencia y sobre funciones discontinuas, donde los criterios de cambio de signo deben aplicarse con cuidado.

**Integración:** la cátedra ofrece el esquema conceptual; Burden lo formaliza con teoremas y consecuencias para la convergencia; Chapra lo vincula con la interpretación gráfica y las situaciones problemáticas en la práctica.

---

## 4. Intervalo de acotación de las raíces

Una vez analizado dónde podrían estar las raíces, es necesario fijar explícitamente el dominio de trabajo. De ese dominio saldrán los subintervalos que luego se refinarán.

La cátedra (Parte I) define el **intervalo de acotación** como «el intervalo abierto determinado durante la etapa de acotación que contiene a todas las raíces que pudieran interesar para el problema».

- **Para qué se usa:** proporciona el dominio inicial de búsqueda donde se aplicarán los criterios de comportamiento y, posteriormente, la separación en subintervalos y la aproximación numérica.
- **Diferencia respecto de la acotación:** la *acotación* es el proceso o análisis para delimitar dónde pueden estar las raíces; el *intervalo de acotación* es el resultado concreto de ese proceso (el intervalo elegido) sobre el cual se continúa el trabajo.

### Cómo se determina en la práctica

- **Cátedra:** se define a partir del estudio del comportamiento de la ecuación, la evaluación en puntos convenientes, reglas aplicables (por ejemplo, Descartes en polinomios) y tanteos o búsquedas que indiquen zonas con posibles raíces. Se selecciona un intervalo que incluya todas las raíces de interés para no omitir soluciones.
- **Chapra & Canale:** sugieren combinar **gráficas** y **búsquedas por incrementos** desde un extremo del intervalo de interés para identificar cambios de signo y fijar extremos iniciales que encierren raíces.
- **Burden & Faires:** en métodos cerrados como bisección, el punto de partida es un intervalo \([a,b]\) con \(f\) continua y \(f(a)f(b)<0\); elegir un intervalo inicial adecuado (y lo más pequeño posible, en lo práctico) facilita garantizar la existencia de al menos una raíz y acotar el error.

*Ejemplo de aplicación (cátedra, Ejercicio resuelto 1 / TP3):* tras analizar signos y aplicar Descartes a \(f(x)=-2.75x^3+18x^2-21x-12\), se exploran valores y se detecta un cambio de signo entre \(x=2\) y \(x=2.5\) para una raíz positiva, lo que permite definir un intervalo concreto de trabajo dentro del dominio de interés.

---

## 5. Intervalos de separación

Un intervalo de acotación puede contener varias raíces; para aproximarlas con seguridad conviene aislarlas. Por eso se realiza la separación.

La cátedra (Parte I) define la separación como una partición del intervalo de acotación tal que en cada subintervalo cerrado se encuentre **una y solamente una** raíz. Separar adecuadamente evita omitir raíces, confundir raíces cercanas o tratar inadecuadamente raíces múltiples.

### Criterios y herramientas

- **Cambio de signo (Bolzano / Teorema del Valor Intermedio):** si \(f\) es continua y \(f(a)f(b)<0\), existe al menos una raíz en \((a,b)\) (cátedra; Burden & Faires, Sec. 2.1; Chapra & Canale, Cap. 5).
- **Monotonía y derivadas:** si \(f'\) no cambia de signo en un subintervalo (o entre raíces consecutivas de \(f'\)), \(f\) es monótona y puede haber a lo sumo una raíz (cátedra). El análisis de derivadas también fundamenta condiciones favorables de convergencia en métodos como Newton.
- **Método de tanteos / búsquedas incrementales:** la evaluación sistemática con paso \(\Delta x\) permite detectar subintervalos con cambio de signo (cátedra; Chapra & Canale, Sec. 5.4).
- **Regla de Descartes:** orienta la cantidad posible de raíces reales positivas y negativas en polinomios (cátedra).

**Chapra & Canale** recomiendan búsquedas con pasos suficientemente pequeños, advirtiendo que incrementos grandes pueden pasar por alto raíces cercanas o pares de raíces, que las raíces múltiples pueden no detectarse por cambio de signo y que conviene analizar \(f'(x)\) para identificar extremos asociados a posibles raíces múltiples. **Burden & Faires** refuerzan la necesidad de intervalos que cumplan continuidad y cambio de signo para los métodos cerrados y destacan la relación entre localización, unicidad y comportamiento de la función y sus derivadas.

---

## 6. Aproximación de las raíces

Una vez localizadas y separadas las raíces, el objetivo es obtener valores numéricos con una precisión preestablecida mediante algoritmos iterativos aplicables, en general, tanto a ecuaciones algebraicas como trascendentes.

### Notación de errores y tolerancias

Para comparar métodos y criterios de paro se utiliza la siguiente notación (consistente con la cátedra y los libros):

- \(E\) o \(TOL\): tolerancia o cota de error prefijada.
- \(E_{t,i}\): error verdadero en la iteración \(i\), definido como \(E_{t,i}=x_r-x_i\) (o \(p-x_i\)) cuando se conoce o se conceptualiza la raíz verdadera \(x_r\) o \(p\).
- \(\varepsilon_a\): error aproximado (absoluto o relativo porcentual, según el contexto y la fuente).
- \(\varepsilon_s\): criterio de tolerancia porcentual para la terminación.
- \(x_i, x_{i+1}\) o \(p_n, p_{n+1}\): aproximaciones sucesivas de la raíz.

Los métodos de aproximación que desarrolla la unidad son: tanteos, intervalo medio (bisección), interpolación lineal (regula falsi), Newton-Raphson e iteración de punto fijo. Cada uno se basa en una idea distinta para mejorar la aproximación y, por ello, presenta condiciones, velocidad y confiabilidad de error diferentes.

---

## 7. Método de tanteos

Cuando no se dispone aún de una buena aproximación, una estrategia básica es explorar valores de \(f(x)\) de manera sistemática hasta detectar un cambio de signo que indique el cruce por una raíz.

- **Idea (cátedra, Parte I):** evaluar \(f(x)\) en valores sucesivos de \(x\) hasta observar un cambio de signo. Luego se puede refinar volviendo al último valor antes del cambio y repitiendo el proceso con incrementos \(\Delta x\) cada vez menores.
- **Requisitos y precauciones:** conviene haber realizado acotación y separación previas y elegir \(\Delta x\) adecuadamente para no omitir raíces próximas o múltiples.
- **Criterios de detención:** por diferencia entre aproximaciones, \(|x_i-x_{i-1}| \le E\), o por valor de la función, \(|f(x_i)| \le E\).
- **Valor práctico:** es un procedimiento simple pero laborioso en forma manual; resulta útil con computadoras como técnica de localización y aproximación básica, aunque no es, por sí solo, de alta eficiencia o precisión.

**Aporte de los libros.** **Chapra & Canale** (Sec. 5.4) formalizan esta idea como **búsquedas por incrementos**, una estrategia sistemática para detectar subintervalos con cambio de signo y generar valores iniciales para métodos más eficientes, advirtiendo sobre el tamaño del incremento. **Burden & Faires** no lo desarrollan con el nombre de “método de tanteos”, pero su enfoque algorítmico para encontrar intervalos válidos de inicio para bisección responde a la misma necesidad de localización.

*Ejemplo (cátedra, Ejercicio resuelto 1):* para \(f(x)=-2.75x^3+18x^2-21x-12\), con \(\Delta x=0.5\), se observa \(f(2)=-4\) y \(f(2.5)=5.03125\), por lo que existe una raíz en \([2,\,2.5]\).

---

## 8. Método del intervalo medio (bisección)

Para garantizar la convergencia cuando ya se dispone de un intervalo con cambio de signo, el método de bisección reduce sistemáticamente ese intervalo a la mitad conservando siempre la subregión donde la raíz permanece encerrada.

### Fundamento y algoritmo

- **Cátedra (Parte I):** es un método de búsqueda incremental en el que el intervalo se divide siempre a la mitad. Si \(f\) cambia de signo en \([a,b]\), se evalúa en el punto medio y se conserva el subintervalo donde persiste el cambio de signo.
- **Burden & Faires (Sec. 2.1):** el método se basa en el Teorema del Valor Intermedio. Si \(f\in C[a,b]\) y \(f(a)f(b)<0\), se construye una sucesión de intervalos \([a_n,b_n]\) que contienen una raíz \(p\). El punto medio es
  \[
  p_n = a_n + \frac{b_n-a_n}{2}=\frac{a_n+b_n}{2}.
  \]
  **Regla de selección:** si \(f(p_n)=0\), se halló la raíz; si \(f(a_n)\) y \(f(p_n)\) tienen signos opuestos, \(a_{n+1}=a_n, b_{n+1}=p_n\); en caso contrario, \(a_{n+1}=p_n, b_{n+1}=b_n\).
- **Chapra & Canale (Sec. 5.2):** presentan el método como robusto porque utiliza solo el **signo** de la función (no sus magnitudes), aunque esto puede hacerlo relativamente lento.

### Convergencia, error y criterios de paro

Sea \([a,b]=[a_1,b_1]\) el intervalo inicial con \(f(a)f(b)<0\) y \(f\in C[a,b]\).

- **Longitud del intervalo tras \(n\) iteraciones/bisecciones:** \(b_n-a_n = \frac{b-a}{2^{n-1}}\) (según la convención de numeración de intervalos). En formulaciones prácticas también se expresa como \(\Delta x_n = \Delta x_0/2^n\) tras \(n\) bisecciones.
- **Cota del error de la aproximación \(p_n\) respecto de la raíz \(p\):**
  \[
  |p_n-p| \le \frac{b_n-a_n}{2} = \frac{b-a}{2^n}, \qquad n\ge 1,
  \]
  según **Burden & Faires (Teorema 2.1)**. El error absoluto del punto medio está acotado por el **semiancho** del intervalo actual.
- **Número de iteraciones para una tolerancia absoluta \(E_{a,d}\) (Chapra & Canale):** si \(\Delta x^0=b-a\),
  \[
  n = \log_2\!\left(\frac{\Delta x^0}{E_{a,d}}\right)=\frac{\log(\Delta x^0/E_{a,d})}{\log 2}.
  \]
  La cátedra presenta una estimación equivalente para garantizar \(E < (b-a)/2^n\).
- **Error aproximado relativo porcentual (Chapra):**
  \[
  \varepsilon_a = \left|\frac{x_r^{\text{nuevo}}-x_r^{\text{anterior}}}{x_r^{\text{nuevo}}}\right|100\%.
  \]
  Para bisección también puede estimarse con los extremos actuales: \(\varepsilon_a = \left|\frac{x_u-x_l}{x_u+x_l}\right|100\%\). Como la raíz verdadera permanece dentro del intervalo, el criterio basado en el semiancho/error de bisección es confiable como cota del error verdadero.
- **Criterios de paro (Burden):** detener cuando \(|p_N-p_{N-1}|<TOL\), o \(\frac{|p_N-p_{N-1}|}{|p_N|}<TOL\) (\(p_N\neq 0\)), o \(|f(p_N)|<TOL\), o al alcanzar un número máximo de iteraciones \(N_0\).

**Convergencia:** es garantizada si \(f\) es continua y \(f(a)f(b)<0\). La reducción sistemática del intervalo produce convergencia segura, aunque puede ser lenta.

### Ejemplos de los libros

- **Chapra & Canale (Ejemplos 5.3 y 5.4, Sec. 5.2):** determinan el coeficiente de arrastre \(c\) de un paracaidista resolviendo
  \[
  f(c)=\frac{9.8\,(68.1)}{c}\left(1-e^{-(c/68.1)10}\right)-40=0.
  \]
  Con intervalo inicial \([12,16]\), la bisección produce aproximaciones \(14\), \(15\), \(14.5\), \(14.75\), \(14.875\), \(14.8125\), etc. (raíz verdadera aproximada \(14.7802\)). Los errores aproximados \(\varepsilon_a\) evolucionan (6.67%, 3.448%, 1.695%, 0.840%, 0.422%) hasta cumplir \(\varepsilon_s=0.5\%\). *Enseñanza:* la bisección es robusta y el encierro del intervalo proporciona un criterio de error confiable, aunque la convergencia no sea rápida.
- **Burden & Faires (Ejemplo 1, Sec. 2.1):** para \(f(x)=x^3+4x^2-10=0\) en \([1,2]\), con \(f(1)=-5\) y \(f(2)=14\), se obtiene \(p_1=1.5\), \(p_2=1.25\), \(p_3=1.375\), etc., hasta \(p_{13}=1.365112305\) con cota \(|p-p_{13}| < 0.000122070\). El Ejemplo 2 muestra que para precisión \(10^{-3}\) se requieren 10 iteraciones. *Enseñanza:* aplicación directa del TVI y uso de la cota teórica \(|p_n-p|\le (b-a)/2^n\) para estimar iteraciones.

---

## 9. Método de interpolación lineal (Regula Falsi)

El método de bisección ignora cuánto valen \(f(a)\) y \(f(b)\), solo usa sus signos. La interpolación lineal aprovecha además la magnitud de los valores para trazar una secante entre los extremos y, en muchos casos, aproximarse más rápido a la raíz, aunque esto introduce riesgos propios.

### Fundamento y fórmula

- **Cátedra (Parte II):** dados dos puntos \((x_1,f(x_1))\) y \((x_2,f(x_2))\) con \(f(x_1)f(x_2)<0\), se traza la recta secante entre ellos y se toma su intersección con el eje \(x\) como nueva aproximación:
  \[
  y-y_1=\frac{y_2-y_1}{x_2-x_1}(x-x_1), \quad y=0 \implies x_3=\frac{x_1 f(x_2)-x_2 f(x_1)}{f(x_2)-f(x_1)}.
  \]
  Se conserva el subintervalo donde persiste el cambio de signo y se repite el proceso.
- **Chapra & Canale (Sec. 5.3):** derivan la misma fórmula (por semejanza de triángulos), usualmente escrita como
  \[
  x_r = x_u - \frac{f(x_u)(x_l-x_u)}{f(x_l)-f(x_u)}.
  \]
  Es un método **cerrado** (de encierro), porque mantiene un intervalo \([x_l,x_u]\) con cambio de signo.

### Convergencia, error y precauciones

- **Convergencia por encierro:** si \(f\) es continua en \([x_l,x_u]\) y \(f(x_l)f(x_u)<0\), el método genera aproximaciones dentro de un subintervalo que contiene una raíz.
- **Condiciones que influyen en la velocidad/comportamiento:** además del cambio de signo, la cátedra señala que suelen requerirse \(f'(x)\neq 0\) y monotonía de \(f\) en el intervalo para un comportamiento convergente adecuado. La forma (curvatura) de la función también influye.
- **Chapra & Canale (Sec. 5.3):** aunque con frecuencia converge más rápido que bisección, puede volverse muy lento en funciones con fuerte curvatura debido a la **unilateralidad/estancamiento** (uno de los extremos permanece fijo durante varias iteraciones). En estos casos, el error aproximado \(\varepsilon_a\) puede disminuir poco o resultar **poco confiable** como indicador del acercamiento real a la raíz, porque el intervalo no se reduce simétricamente como en bisección. Para mitigar el problema proponen la **falsa posición modificada**, que detecta el estancamiento y divide a la mitad el valor de la función en el extremo que queda fijo.
- **Criterios de paro:** pueden usarse \(|x_r^{\text{nuevo}}-x_r^{\text{anterior}}|\), \(\varepsilon_a<\varepsilon_s\) o \(|f(x_r)|<TOL\), pero conviene verificar el residuo \(f(x_r)\) y ser cauteloso ante posible estancamiento.

**Aporte de Burden & Faires:** en el Cap. 2 el énfasis principal está en bisección, punto fijo, Newton y secante (método abierto), más que en un desarrollo detallado de regula falsi; no obstante, su marco de métodos de encierro y comparación de robustez es coherente con el análisis de este método.

### Ejemplos

- **Chapra & Canale (Ejemplo 5.6, Sec. 5.3.1):** para \(f(x)=x^{10}-1\) en \([0,1.3]\), bisección reduce el error verdadero de manera eficiente (tras 5 iteraciones, error verdadero < 2%), mientras que la falsa posición converge muy lentamente por la curvatura de la función: tras 5 iteraciones el error verdadero sigue siendo del orden del 59% y se observa que \(\varepsilon_a\) resulta engañoso frente al error verdadero. *Enseñanza:* la falsa posición no siempre supera a bisección; la forma de la función puede causar estancamiento y conviene considerar la falsa posición modificada.
- **Cátedra (Ejercicio resuelto 2):** para \(f(x)=2x^3-6x^2+7x-2\), se separa la menor raíz en \([-2.5,-2]\) y se aproxima por regula falsi con \(E<10^{-3}\), obteniendo \(x\approx -2.191747\). *Enseñanza:* aplicación práctica del método cerrado con actualización del extremo según el signo y control de la precisión pedida.

---

## 10. Método de Newton-Raphson

Cuando se dispone de una buena aproximación inicial y de la derivada de la función, es posible usar información local (la pendiente) para acercarse muy rápidamente a la raíz. Esa es la idea de Newton-Raphson.

### Fundamento y fórmula

- **Idea geométrica (cátedra; Chapra & Canale):** desde una aproximación \(x_n\), se traza la tangente a \(y=f(x)\) en \((x_n,f(x_n))\); su intersección con el eje \(x\) define la siguiente aproximación:
  \[
  x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}, \qquad f'(x_n)\neq 0.
  \]
- **Deducción por Taylor (Chapra & Canale; Burden & Faires):** aproximando \(f\) por su linealización alrededor de \(x_n\),
  \[
  0 \approx f(x_n)+f'(x_n)(x_{n+1}-x_n),
  \]
  se obtiene la misma fórmula. Burden lo interpreta como una iteración funcional \(p_n=g(p_{n-1})\) con \(g(x)=x-f(x)/f'(x)\).

### Condiciones de convergencia

- **Cátedra (Observación de Fourier, Parte II):** para \(f\in C^2\) en \((a,b)\), monótona y dos veces continuamente derivable, si se cumple: (1) \(f(a)f(b)<0\), (2) \(f'(x)\neq 0\) para todo \(x\in(a,b)\) y (3) \(f(x_0)f''(x_0)>0\) para el extremo/aproximación inicial \(x_0\) elegido, entonces, tomando \(x_0\) adecuado, Newton-Raphson converge a la única raíz \(r\) en el intervalo. La elección del punto inicial es determinante.
- **Burden & Faires (Teorema 2.6, Sec. 2.3):** si \(f\in C^2[a,b]\), existe \(p\in(a,b)\) con \(f(p)=0\) y \(f'(p)\neq 0\), entonces existe \(\delta>0\) tal que Newton genera una sucesión que converge a \(p\) para todo \(p_0\in[p-\delta,p+\delta]\). Es una condición de convergencia **local**.
- **Chapra & Canale (Sec. 6.2):** no hay garantía general de convergencia para cualquier \(x_0\). Pueden aparecer dificultades por puntos de inflexión cercanos a la raíz, oscilaciones alrededor de extremos locales, pendientes cercanas a cero (\(f'(x)\approx 0\)) que envían la iteración lejos, o raíces múltiples.

### Error, orden de convergencia y casos especiales

- **Chapra & Canale (Ejemplo 6.4):** si el método converge a una raíz simple,
  \[
  E_{t,i+1} \approx -\frac{f''(x_r)}{2f'(x_r)}E_{t,i}^2,
  \]
  lo que indica **convergencia cuadrática** (el número de cifras significativas correctas tiende aproximadamente a duplicarse en cada iteración), siempre que \(f'(x_r)\neq 0\) y las derivadas sean adecuadas.
- **Burden & Faires (Sec. 2.4):** formalizan la convergencia cuadrática para raíces simples. Si la raíz es múltiple, la convergencia del Newton estándar se degrada (lineal); proponen el **método modificado de Newton**
  \[
  g(x)=x-\frac{f(x)f'(x)}{[f'(x)]^2 - f(x)f''(x)},
  \]
  que restaura convergencia cuadrática en presencia de multiplicidad, a costa de evaluar \(f''\).
- **Cátedra:** utiliza criterios de paro como \(|x_{n+1}-x_n|\le E\) o \(|f(x_n)|\le E\) y destaca la rapidez del método cuando las condiciones son favorables.

### Ejemplos

- **Chapra & Canale (Ejemplos 6.3 y 6.4, Sec. 6.2):** para \(f(x)=e^{-x}-x\), con \(x_0=0\) y \(f'(x)=-e^{-x}-1\), Newton produce \(x_1=0.5\), \(x_2=0.566311003\), \(x_3=0.567143165\), \(x_4=0.567143290\) (raíz verdadera \(0.56714329\ldots\)). El análisis de error confirma la convergencia cuadrática. *Enseñanza:* alta velocidad cerca de una raíz simple y verificación teórico-numérica del orden cuadrático.
- **Burden & Faires (Secs. 2.3–2.4):** en la ecuación \(x^3+4x^2-10=0\) (\(p_0=1.5\), raíz \(1.36523001\ldots\)), Newton alcanza la solución con pocas iteraciones, mostrando que la eficiencia depende de la regularidad de \(f\), de que la raíz sea simple y de una buena aproximación inicial.
- **Cátedra (Parte II):** aproximación de \(\sqrt{2}\) como raíz de \(f(x)=x^2-2\), con
  \[
  x_{n+1}=x_n-\frac{x_n^2-2}{2x_n}=\frac{x_n}{2}+\frac{1}{x_n},
  \]
  que converge muy rápidamente. *Enseñanza:* Newton aprovecha la derivada para acelerar notablemente la aproximación.

---

## 11. Método de iteración (punto fijo)

Otra forma de aproximar raíces es reescribir la ecuación \(f(x)=0\) en una forma equivalente \(x=g(x)\) y generar valores sucesivos aplicando repetidamente \(g\). El éxito de esta estrategia depende críticamente de cómo se elija \(g(x)\).

### Planteamiento

- **Cátedra (Parte III):** se reescribe \(f(x)=0\) como \(f_1(x)=f_2(x)\) o, más usualmente, como
  \[
  x=g(x).
  \]
  Dado \(x_0\), se genera la sucesión \(x_1=g(x_0),\; x_2=g(x_1),\; \ldots,\; x_{n+1}=g(x_n)\). Un punto fijo \(r\) satisface \(r=g(r)\). Gráficamente, corresponde a la intersección de \(y=x\) con \(y=g(x)\).
- **Burden & Faires (Sec. 2.2):** los problemas de búsqueda de raíces y de punto fijo son equivalentes mediante transformaciones apropiadas (por ejemplo, \(g(x)=x-f(x)\), \(g(x)=x+cf(x)\) o reordenamientos algebraicos).
- **Chapra & Canale (Sec. 6.1):** presentan la iteración simple de punto fijo (sustitución sucesiva) \(x_{i+1}=g(x_i)\), con análisis gráfico y estimación del error aproximado \(\varepsilon_a=|(x_{i+1}-x_i)/x_{i+1}|100\%\).

### Condiciones de convergencia y error

- **Cátedra:** si en un entorno de la raíz se verifica una relación favorable entre pendientes (por ejemplo, \(|f_1'(x)|<|f_2'(x)|\) en la forma \(f_1=f_2\), o condiciones equivalentes sobre \(g\)), el proceso converge. La interpretación gráfica distingue comportamientos tipo **escalera** y **espiral**.
- **Chapra & Canale (Sec. 6.1.1):** la convergencia depende de \(|g'(x)|\) en la región de interés: si \(|g'(x)|<1\), el método converge; si \(|g'(x)|>1\), diverge. El signo de \(g'(x)\) indica el comportamiento (monótono si \(g'(x)>0\), oscilatorio si \(g'(x)<0\)).
- **Burden & Faires (Teoremas 2.3 y 2.4, Sec. 2.2):**
  - *Existencia/unicidad:* si \(g\in C[a,b]\) y \(g(x)\in[a,b]\) para todo \(x\in[a,b]\), existe al menos un punto fijo en \([a,b]\). Si además \(g'\) existe en \((a,b)\) y existe \(0<k<1\) con \(|g'(x)|\le k\), el punto fijo es único.
  - *Convergencia y cotas:* para \(p_0\in[a,b]\), la sucesión \(p_n=g(p_{n-1})\) converge al punto fijo único \(p\) y
    \[
    |p_n-p| \le k^n \max\{p_0-a,\; b-p_0\}, \qquad |p_n-p| \le \frac{k^n}{1-k}|p_1-p_0|, \quad n\ge 1.
    \]
- **Orden:** cuando converge y \(g'(p)\neq 0\), la iteración de punto fijo es, en general, **lineal**.

### Ejemplos

- **Chapra & Canale (Ejemplo 6.1, Sec. 6.1):** para \(f(x)=e^{-x}-x=0\), con la reescritura \(x_{i+1}=e^{-x_i}\) y \(x_0=0\), la sucesión \(1.0, 0.367879, 0.692201, 0.500473,\ldots\) converge linealmente a \(0.56714329\). *Enseñanza:* una elección adecuada de \(g(x)\) puede converger, pero la velocidad suele ser lineal y depende de \(|g'(x)|\).
- **Burden & Faires (Ilustración Sec. 2.2, Tabla 2.2):** para \(x^3+4x^2-10=0\) (raíz \(1.365230013\)) con \(p_0=1.5\), distintas reescrituras producen comportamientos muy diferentes: algunas divergen, otras no son válidas en reales y otras convergen. En particular, \(g_4(x)=\sqrt{10/(4+x)}\) genera una sucesión convergente. *Enseñanza:* la convergencia no depende solo de la ecuación original, sino críticamente de la forma de \(g(x)\) y de que se verifiquen las hipótesis de punto fijo.

---

## 12. Teoría general de la iteración

Los métodos anteriores pueden verse como casos particulares de un esquema iterativo general. Analizar ese esquema permite entender por qué algunos métodos convergen lentamente y otros muy rápido.

**Cátedra (Presentación Tema 3, Parte III):** para resolver \(f(x)=0\) se considera una fórmula recursiva
\[
x_{n+1}=\phi(x_n),
\]
con aproximación inicial \(x_0\) de la raíz \(r\), donde \(\phi(r)=r\). Definiendo errores \(E_k=x_k-r\), se busca que \(|E_k| > |E_{k+1}| > \cdots \to 0\). A partir de \(r+E_{n+1}=\phi(r+E_n)\) y la expansión de Taylor de \(\phi\) alrededor de \(r\), se obtiene
\[
E_{n+1}=E_n\,\phi'(r)+\frac{E_n^2}{2!}\phi''(r)+\frac{E_n^3}{3!}\phi'''(r)+\cdots
\]

### Orden de convergencia

- **Primer orden (lineal):** si \(\phi'(r)\neq 0\), entonces \(E_{n+1}\approx E_n\,\phi'(r)\). La condición de convergencia local es \(|\phi'(r)|<1\) y el error se reduce aproximadamente en proporción al error anterior.
- **Segundo orden (cuadrático):** si \(\phi'(r)=0\) y \(\phi''(r)\neq 0\), entonces \(E_{n+1}\approx \frac{1}{2}\phi''(r)E_n^2\). La convergencia es mucho más rápida (duplicación aproximada de cifras correctas), bajo condiciones de regularidad y un \(E_0\) suficientemente pequeño.
- **Tercer orden (cúbico):** si \(\phi'(r)=0\), \(\phi''(r)=0\) y \(\phi'''(r)\neq 0\), entonces \(E_{n+1}\approx \frac{1}{3!}\phi'''(r)E_n^3\). Es poco frecuente en la práctica por el costo de evaluar derivadas de orden superior.

**Burden & Faires (Definición 2.7 y Sec. 2.4)** formalizan el orden de convergencia: \(\{p_n\}\to p\) con orden \(\alpha\) y constante asintótica \(\lambda>0\) si
\[
\lim_{n\to\infty}\frac{|p_{n+1}-p|}{|p_n-p|^\alpha}=\lambda.
\]
Casos típicos: \(\alpha=1\) con \(0<\lambda<1\) (lineal) y \(\alpha=2\) (cuadrática). Demuestran que la iteración de punto fijo con \(g'(p)\neq 0\) es lineal y que, bajo condiciones adecuadas con \(g'(p)=0\), puede ser al menos cuadrática. **Chapra & Canale** vinculan esta teoría con el comportamiento práctico de los métodos abiertos: \(|g'(x)|\) explica la convergencia lineal del punto fijo y el análisis por Taylor explica la convergencia cuadrática de Newton.

### Newton como iteración de segundo orden

Newton-Raphson se interpreta como una elección \(\phi(x)=x-f(x)/f'(x)\) tal que, para una raíz simple, \(\phi'(r)=0\), lo que explica su convergencia cuadrática (cátedra; Burden & Faires).

### Extensión de cátedra: método de Newton de segundo orden

La cátedra (Parte III), a partir de una aproximación de Taylor con más términos, presenta la fórmula
\[
x_{n+1}=x_n - \frac{f(x_n)}{f'(x_n)-\frac{f''(x_n)f(x_n)}{2f'(x_n)}}.
\]
Su ventaja es una convergencia muy rápida con pocas iteraciones; su limitación es el costo y la necesidad de evaluar \(f''\) con una expresión sencilla y estable. **Alcance en los libros:** Burden & Faires desarrollan Newton estándar, orden de convergencia y variantes como el Newton modificado para raíces múltiples, pero en los extractos analizados no se presenta esta fórmula específica; Chapra & Canale se centran en Newton clásico y su análisis, sin desarrollar esta extensión. Se incluye por fidelidad al material de cátedra como extensión no identificada de forma equivalente en los extractos revisados.

---

## 13. Aceleración de la convergencia por el método \(\Delta^2\) de Aitken

Cuando un método iterativo converge linealmente, puede ser lento. El proceso \(\Delta^2\) de Aitken permite construir, a partir de términos de la sucesión, una nueva estimación que suele aproximarse más rápido a la raíz.

### Proceso \(\Delta^2\) de Aitken

- **Objetivo (cátedra):** acelerar la convergencia de sucesiones generadas por métodos iterativos de **primer orden** (convergencia lineal).
- **Idea:** dadas tres aproximaciones sucesivas \(x_{n-1}, x_n, x_{n+1}\) con errores aproximadamente en progresión geométrica,
  \[
  \frac{E_{n+1}}{E_n}\approx \frac{E_n}{E_{n-1}} \quad \Longleftrightarrow \quad \frac{x_{n+1}-r}{x_n-r}\approx \frac{x_n-r}{x_{n-1}-r},
  \]
  se obtiene una aproximación mejorada de \(r\):
  \[
  r \approx x_{n+1}-\frac{(x_{n+1}-x_n)^2}{x_{n+1}-2x_n+x_{n-1}}.
  \]
- **Notación en diferencias hacia adelante (Burden & Faires, Sec. 2.5):** con \(\Delta p_n=p_{n+1}-p_n\) y \(\Delta^2 p_n=p_{n+2}-2p_{n+1}+p_n\),
  \[
  \hat{p}_n = p_n - \frac{(\Delta p_n)^2}{\Delta^2 p_n}.
  \]
- **Resultado (Burden & Faires, Teorema 2.14):** si \(\{p_n\}\) converge linealmente a \(p\), entonces \(\{\hat{p}_n\}\) converge a \(p\) más rápido en el sentido
  \[
  \lim_{n\to\infty}\frac{\hat{p}_n-p}{p_n-p}=0.
  \]

**Procedimiento práctico (cátedra):** generar una terna con el método base, aplicar Aitken para obtener una mejor aproximación y, si no se alcanza la precisión deseada, usar ese valor como nuevo punto de partida y repetir.

*Ejemplo (cátedra, Presentación Tema 3 Parte III):* para \(e^x-x^2-3=0\) en \((1,2)\), con la reescritura convergente \(x=\ln(x^2+3)\) y \(x_0=1\), se obtienen \(x_1=1.38629\) y \(x_2=1.59367\). Aplicando Aitken resulta \(x_3=1.83405\); iterando desde este valor se obtienen \(x_4=1.85062\), \(x_5=1.86016\) y una nueva aplicación de Aitken conduce a \(x_6=1.87311\), aproximación aceptada de la raíz. *Enseñanza:* Aitken acelera una sucesión linealmente convergente con pocas aplicaciones.

### Método de Steffensen

**Burden & Faires** (Sec. 2.5, Algoritmo 2.6) combinan punto fijo con Aitken reiniciando la iteración en el valor acelerado. A partir de \(p_0^{(i)}\), se calcula \(p_1^{(i)}=g(p_0^{(i)})\), \(p_2^{(i)}=g(p_1^{(i)})\) y
\[
p_0^{(i+1)} = p_0^{(i)} - \frac{\left(p_1^{(i)}-p_0^{(i)}\right)^2}{p_2^{(i)}-2p_1^{(i)}+p_0^{(i)}}.
\]
Bajo condiciones adecuadas (\(g(p)=p\), \(g'(p)\neq 1\), \(g\in C^3\) en un entorno de \(p\), Teorema 2.15), Steffensen proporciona **convergencia cuadrática** sin evaluar derivadas.

*Ejemplo (Burden & Faires, Ilustración Sec. 2.5):* para \(x^3+4x^2-10=0\) con \(g(x)=\sqrt{10/(x+4)}\) y \(p_0=1.5\), se obtienen \(p_1^{(0)}=1.348399725\), \(p_2^{(0)}=1.367376372\), \(p_0^{(1)}=1.365265224\), \(p_1^{(1)}=1.365225534\), \(p_2^{(1)}=1.365230583\) y \(p_0^{(2)}=1.365230013\) (exacto hasta el noveno decimal). *Enseñanza:* la aceleración puede alcanzar precisión comparable a métodos rápidos sin cálculo explícito de derivadas.

**Aporte de Chapra & Canale:** en los extractos analizados de Caps. 5–6 no se identificó un desarrollo explícito de Aitken ni de Steffensen; la mejora de convergencia se aborda principalmente mediante la elección del método y el análisis de su comportamiento (criterio \(|g'|<1\), convergencia cuadrática de Newton, falsa posición modificada). Esta diferencia de cobertura se registra explícitamente.

---

## 14. Condiciones de convergencia y error de los diferentes métodos

Elegir un método no depende solo de su fórmula, sino de sus hipótesis, de la calidad del intervalo o valor inicial y de cómo se controla el error. La siguiente síntesis compara los métodos estudiados.

**Notación:** \(E\), \(TOL\) (tolerancias); \(E_{t,i}\) (error verdadero en la iteración \(i\)); \(\varepsilon_a\) (error aproximado, absoluto o relativo porcentual según contexto); \(\varepsilon_s\) (tolerancia porcentual de paro); \(x_i, p_n\) (aproximaciones sucesivas); \(x_r, p\) (raíz verdadera).

| Método | Tipo | Condiciones principales de convergencia | Comportamiento del error / orden | Criterios de paro y observaciones |
|---|---|---|---|---|
| **Tanteos / búsqueda incremental** | Localización / aproximación básica | Paso \(\Delta x\) adecuado; preferible tras acotación y separación; detección de cambio de signo si \(f\) es continua | Depende del paso; no es de alta eficiencia por sí solo | \(|x_i-x_{i-1}|\le E\) o \(|f(x_i)|\le E\). Riesgo de omitir raíces si \(\Delta x\) es grande |
| **Bisección / intervalo medio** | Cerrado | \(f\in C[a,b]\), \(f(a)f(b)<0\) (TVI/Bolzano) | Convergencia garantizada. Cota: \(|p_n-p|\le (b-a)/2^n\); reducción del intervalo a la mitad; lenta pero segura | \(|p_n-p_{n-1}|<TOL\), \(|b_n-a_n|/2\le TOL\), \(\varepsilon_a<\varepsilon_s\), \(|f(p_n)|<TOL\) o máximo \(N_0\). Iteraciones: \(n\ge \log_2(\Delta x^0/TOL)\) |
| **Interpolación lineal / Regula Falsi** | Cerrado | Encierro si \(f\) es continua y \(f(x_l)f(x_u)<0\). Monotonía (\(f'\neq 0\)) y curvatura influyen en velocidad/estancamiento | A menudo más rápida que bisección, pero puede estancarse por unilateralidad; el error real puede disminuir poco | \(|x_r^{\text{nuevo}}-x_r^{\text{ant}}|\), \(\varepsilon_a<\varepsilon_s\) o \(|f(x_r)|<TOL\). **Precaución:** \(\varepsilon_a\) puede ser poco confiable si hay estancamiento; verificar residuo y considerar falsa posición modificada |
| **Newton-Raphson** | Abierto | Local: \(f\in C^2\), \(f'(p)\neq 0\), \(p_0\) suficientemente cercano (Burden). Fourier/cátedra: \(f(a)f(b)<0\), \(f'\neq 0\) en \((a,b)\), \(f(x_0)f''(x_0)>0\). Sin garantía general para cualquier \(x_0\) | Raíz simple: **cuadrático**, \(E_{t,i+1}\approx -\frac{f''(x_r)}{2f'(x_r)}E_{t,i}^2\). Puede divergir o fallar si \(f'(x_i)\approx 0\). En raíces múltiples se degrada; Newton modificado restaura convergencia cuadrática | \(|x_{i+1}-x_i|<TOL\), \(\varepsilon_a<\varepsilon_s\), \(|f(x_i)|<TOL\) o máximo \(N_0\). Verificar \(f(x_{i+1})\) y comportamiento |
| **Iteración / punto fijo** | Abierto | Existencia/unicidad y convergencia si \(g\in C[a,b]\), \(g([a,b])\subseteq[a,b]\) y \(|g'(x)|\le k<1\) (Burden). Criterio práctico: \(|g'(x)|<1\) (cátedra, Chapra) | **Lineal** si \(g'(p)\neq 0\): \(E_{n+1}\approx g'(p)E_n\). Cotas: \(|p_n-p|\le \frac{k^n}{1-k}|p_1-p_0|\). Escalera/espiral según signo de \(g'\) | \(|x_{n+1}-x_n|<TOL\), \(\varepsilon_a<\varepsilon_s\), \(|f(x_{n+1})|<TOL\). La elección de \(g(x)\) es crítica |
| **Newton de 2º orden (extensión de cátedra)** | Abierto | \(f,f',f''\) disponibles y regulares; \(f'(x_n)\neq 0\) y denominador no nulo; entorno inicial favorable | Convergencia de orden superior al Newton estándar (según formulación de cátedra) | Criterios análogos a Newton. Mayor costo por evaluar \(f''\); usar cuando sea justificable |
| **Aitken \(\Delta^2\)** | Aceleración | Sucesión base con convergencia lineal; denominador \(\Delta^2 p_n \neq 0\) | Acelera respecto de la sucesión original: \((\hat{p}_n-p)/(p_n-p)\to 0\) | Verificar precisión del valor acelerado y/o residuo \(|f(\hat{p}_n)|\) |
| **Steffensen** | Aceleración / punto fijo | \(g(p)=p\), \(g'(p)\neq 1\), \(g\in C^3\) en entorno (Burden) | **Cuadrática** bajo hipótesis, sin evaluar derivadas explícitamente | \(|p_0^{(i+1)}-p_0^{(i)}|<TOL\) o residuo; cuidar denominadores nulos |

**Conclusiones comparativas:**
- **Métodos cerrados (bisección, regula falsi):** priorizan robustez cuando se dispone de un intervalo válido; bisección ofrece cotas de error muy claras, mientras que regula falsi puede ser más rápida pero sensible al estancamiento.
- **Métodos abiertos (Newton, punto fijo):** pueden ser muy eficientes con buenas condiciones iniciales y adecuada elección de \(g\) o de \(f'\), pero no garantizan convergencia global.
- **Teoría y aceleración:** la teoría general de la iteración explica el orden de convergencia; Aitken y Steffensen permiten mejorar sucesiones lineales (cátedra y Burden & Faires), con cobertura distinta entre los libros.
- **Práctica recomendada (Chapra & Canale y cátedra):** combinar análisis gráfico, verificación de hipótesis, control de iteraciones y comprobación del residuo \(f(x)\approx 0\).

---

## Conceptos clave

| Concepto | Definición |
|---|---|
| Raíz o cero | Valor \(r\) tal que \(f(r)=0\). |
| Acotación de raíces | Proceso de determinar un conjunto o región que contenga las raíces que interesan. |
| Intervalo de acotación | Intervalo (resultado de la acotación) que contiene todas las raíces de interés para iniciar la búsqueda. |
| Separación de raíces | Partición del intervalo de acotación en subintervalos tales que en cada uno se encuentre una y solamente una raíz. |
| Método cerrado (de encierro) | Método que parte de un intervalo con cambio de signo y mantiene la raíz encerrada en subintervalos sucesivos (p. ej., bisección, regula falsi). |
| Método abierto | Método que parte de una o más aproximaciones iniciales sin exigir encierro garantizado en cada paso (p. ej., Newton-Raphson, punto fijo). |
| Punto fijo | Valor \(r\) que satisface \(r=g(r)\) en una reescritura \(x=g(x)\) de la ecuación \(f(x)=0\). |
| Orden de convergencia | Medida de la velocidad con que el error disminuye: lineal (\(\alpha=1\)), cuadrático (\(\alpha=2\)), etc., según \(\lim_{n\to\infty}|p_{n+1}-p|/|p_n-p|^\alpha=\lambda\). |
| Convergencia lineal | Convergencia en la que el error se reduce aproximadamente en proporción al error anterior (\(E_{n+1}\approx C\,E_n\), con \(|C|<1\)). |
| Convergencia cuadrática | Convergencia en la que el error es aproximadamente proporcional al cuadrado del error anterior (\(E_{n+1}\approx C\,E_n^2\)). |
| Aceleración \(\Delta^2\) de Aitken | Técnica que, a partir de tres términos de una sucesión linealmente convergente, construye una estimación que converge más rápido a la raíz. |
| Deflación | Procedimiento para, conocida una raíz aproximada de un polinomio, reducir su grado mediante división (p. ej. con Horner) y buscar las raíces restantes en el polinomio cociente. |

## Ejercicios de repaso

1. **Ruffini-Abel y motivación numérica.** Explicá por qué el teorema de Abel-Ruffini (en su formulación general) y las limitaciones para ecuaciones trascendentes justifican el uso de métodos numéricos.  
   *Pista:* relacioná la ausencia de fórmulas generales por radicales para grado \(\ge 5\) con la necesidad de localizar, separar y aproximar raíces.

2. **Acotación, comportamiento e intervalo de acotación.** Para un polinomio \(P(x)\) dado, aplicá la regla de Descartes para estimar la cantidad de raíces reales positivas y negativas, evaluá \(P(x)\) en algunos enteros para detectar cambios de signo y proponé un intervalo de acotación razonable.  
   *Pista:* distinguí el proceso de acotación del intervalo de acotación resultante; usá criterios de continuidad y monotonía para justificar la existencia de raíces.

3. **Bisección y control de error.** Dada \(f(x)\) continua con \(f(1)<0\) y \(f(2)>0\), calculá las primeras tres aproximaciones por bisección y estimá cuántas iteraciones se necesitan para garantizar \(|p_n-p|<10^{-3}\).  
   *Pista:* usá \(p_n=(a_n+b_n)/2\), la regla de selección del subintervalo y la cota \(|p_n-p|\le (b-a)/2^n\).

4. **Regula falsi y estancamiento.** Aplicá dos o tres iteraciones de interpolación lineal a una función con fuerte curvatura en el intervalo dado (por ejemplo, \(f(x)=x^{10}-1\) en \([0,1.3]\)) y compará cualitativamente con bisección.  
   *Pista:* observá si uno de los extremos queda fijo, cómo evoluciona \(\varepsilon_a\) y por qué puede no reflejar bien el error verdadero.

5. **Newton-Raphson.** Aproximá una raíz de \(f(x)=0\) (por ejemplo \(f(x)=e^{-x}-x\) o \(f(x)=x^2-2\)) desde un \(x_0\) adecuado, realizando tres iteraciones y verificando la disminución de \(|f(x_n)|\).  
   *Pista:* aplicá \(x_{n+1}=x_n-f(x_n)/f'(x_n)\); revisá que \(f'(x_n)\neq 0\) y comentá por qué la elección de \(x_0\) influye en la convergencia.

6. **Iteración de punto fijo y elección de \(g(x)\).** Reescribí \(x^3+4x^2-10=0\) de al menos dos formas \(x=g(x)\) y analizá cuál puede converger cerca de la raíz usando el criterio \(|g'(x)|<1\).  
   *Pista:* compará con el ejemplo de Burden & Faires donde \(g_4(x)=\sqrt{10/(4+x)}\) converge, mientras otras reescrituras divergen o no son válidas.

7. **Aitken \(\Delta^2\).** Dada una sucesión linealmente convergente generada por \(x_{n+1}=g(x_n)\) (por ejemplo \(x=\ln(x^2+3)\) con \(x_0=1\)), calculá \(x_1, x_2\) y aplicá una vez la fórmula de Aitken.  
   *Pista:* usá \(\hat{x}=x_2-\frac{(x_2-x_1)^2}{x_2-2x_1+x_0}\) y verificá si el valor acelerado está más cerca de la raíz que los términos originales.

## Resumen para el parcial

- El problema \(f(r)=0\) no siempre tiene solución cerrada; Ruffini-Horner ayuda a trabajar eficientemente con polinomios y Abel-Ruffini (formulación general) explica por qué se necesitan métodos numéricos, especialmente para grados \(\ge 5\) y ecuaciones trascendentes.
- El procedimiento típico es: **acotar** raíces, analizar su **comportamiento**, fijar el **intervalo de acotación**, **separar** raíces y luego **aproximar** con un método adecuado.
- **Comportamiento y localización:** el cambio de signo (TVI) garantiza al menos una raíz si \(f\) es continua; la monotonía y el análisis de \(f'\) ayudan a asegurar unicidad; en polinomios, la regla de Descartes orienta la cantidad de raíces reales.
- **Métodos cerrados:** bisección es robusta y garantiza convergencia con cota \(|p_n-p|\le (b-a)/2^n\); regula falsi usa encierro pero puede estancarse y hacer poco confiable \(\varepsilon_a\) en casos de fuerte curvatura.
- **Métodos abiertos:** Newton-Raphson puede ser muy rápido (cuadrático en raíces simples, \(E_{t,i+1}\approx -\frac{f''(x_r)}{2f'(x_r)}E_{t,i}^2\)) pero depende fuertemente de \(x_0\) y de que \(f'(x)\neq 0\); la iteración de punto fijo converge si \(|g'(x)|<1\) y suele ser lineal.
- **Teoría general:** en \(x_{n+1}=\phi(x_n)\), el orden depende de las derivadas de \(\phi\) en la raíz (\(\phi'(r)\neq 0\) lineal, \(\phi'(r)=0\) cuadrático, etc.).
- **Aceleración:** Aitken \(\Delta^2\) mejora sucesiones linealmente convergentes; Steffensen (Burden & Faires) combina punto fijo y Aitken y puede lograr convergencia cuadrática sin derivadas bajo hipótesis adecuadas.
- **Criterio práctico:** verificar siempre hipótesis, controlar iteraciones, no confiar ciegamente en un solo indicador de error y comprobar el residuo \(|f(x_n)|\).

## Fuentes

Fuentes de la materia utilizadas (rutas relativas a `Métodos Computacionales/`):

- `Presentaciones de las clases/Tema 3 y 4/Tema 3_Parte 1.pdf`
- `Presentaciones de las clases/Tema 3 y 4/Tema 3_Parte 2.pdf`
- `Presentaciones de las clases/Tema 3 y 4/Tema 3_Parte 3.pdf`
- `Material Bibliografico/Tema 3 y 4/Método de bisección y Método de interpolación lineal.pdf`
- `Prácticos/Tema 3 y 4/TP 3.pdf`
- `Prácticos/Tema 3 y 4/TP3 - Resolución.docx`
- `Parciales/Tema 3_Primer Parcial.pdf`
- `Ejercicios Resueltos/Ejercicios resueltos T3 y T4/` (material de apoyo para verificación de ejercicios y procedimientos)

Libros de texto analizados e integrados en el compilado (citados explícitamente):

- **Richard L. Burden, J. Douglas Faires, Annette M. Burden.** *Análisis Numérico*, 10ª edición. Cengage Learning. Archivo: `Material Bibliografico/analisis-numerico-burden-faires-10ed.pdf` (Cap. 2: bisección, punto fijo, Newton, error y orden de convergencia, Aitken/Steffensen, ceros de polinomios y método de Horner).
- **Steven C. Chapra, Raymond P. Canale.** *Métodos Numéricos para Ingenieros*, 5ª edición. McGraw-Hill. Archivo: `Material Bibliografico/Métodos Numéricos para Ingenieros 5ta edición.pdf` (Caps. 5–6: métodos gráficos y búsquedas incrementales, bisección, falsa posición, iteración simple de punto fijo, Newton-Raphson, análisis práctico de convergencia y error).

Consulta complementaria sin aporte verificable por extracción: `Material Bibliografico/analisis-numerico-richard-l-burden-7ma.pdf`.
