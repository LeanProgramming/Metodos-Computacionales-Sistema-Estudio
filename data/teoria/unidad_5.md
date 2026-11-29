# Compilado Unidad 5 — Interpolación Numérica

## Objetivos de aprendizaje

- Comprender el problema general de la aproximación e interpolación funcional a partir de datos tabulados discretos, contrastando los polinomios de interpolación con los desarrollos en serie de Taylor y fundamentando el Teorema de Existencia y Unicidad del polinomio interpolador.
- Construir e interpretar tablas de diferencias finitas en mallas con valores equidistantes, reconociendo las propiedades algebraicas de los operadores de diferencias avanzadas ($\Delta$) y atrasadas ($\nabla$) y su vínculo con el grado del polinomio subyacente.
- Aplicar con criterio algorítmico las fórmulas de interpolación de Newton-Gregory ascendente y descendente, seleccionando la variante adecuada según la proximidad del punto a los extremos de la tabla para minimizar errores numéricos.
- Implementar la interpolación lineal y cuadrática como casos particulares de aproximación por tramos o segmentos parabólicos, evaluando el balance entre costo computacional, curvatura local y error de truncamiento.
- Formular y evaluar el polinomio interpolador de Lagrange para datos con espaciamiento no equidistante, comprendiendo la estructura de sus polinomios base, la cota del error de interpolación y sus limitaciones operativas al añadir nuevos nodos.
- Desarrollar la técnica de Interpolación Parabólica Progresiva, interpretando cómo la estructura incremental de sus coeficientes cuantifica directamente la precisión ganada y el error cometido en cada etapa.
- Resolver el problema de interpolación inversa mediante inversión de roles de variables y mediante métodos de búsqueda de raíces, evaluando la condición de monotonía estricta y seleccionando las fórmulas numéricas apropiadas.

---

## Índice

1. [El problema general](#1-el-problema-general)
   - 1.1 Planteo matemático y objetivos de la interpolación
   - 1.2 Justificación de los polinomios algebraicos (Weierstrass)
   - 1.3 Polinomios de Taylor frente a Polinomios de Interpolación
   - 1.4 Teorema de Existencia y Unicidad del polinomio interpolante
   - 1.5 Limitaciones prácticas: oscilaciones y Fenómeno de Runge
2. [Valores equidistantes](#2-valores-equidistantes)
   - 2.1 Muestreo uniforme y definición del paso $h$
   - 2.2 Transformación a la variable adimensional normalizada $u$
3. [Tablas de diferencias](#3-tablas-de-diferencias)
   - 3.1 Operadores de diferencias finitas y construcción tabular
   - 3.2 Propiedad fundamental: grado del polinomio y diferencias nulas
4. [Diferencias avanzadas y atrasadas](#4-diferencias-avanzadas-y-atrasadas)
   - 4.1 Operador diferencia hacia adelante ($\Delta$) y orientación en la tabla
   - 4.2 Operador diferencia hacia atrás ($\nabla$) y relación de reciprocidad
5. [Fórmulas de Newton-Gregory ascendente y descendente](#5-fórmulas-de-newton-gregory-ascendente-y-descendente)
   - 5.1 Fórmula de Newton-Gregory Ascendente: deducción y dominio de uso
   - 5.2 Fórmula de Newton-Gregory Descendente: deducción y extrapolación
   - 5.3 Ejemplo resuelto completo de cátedra (Ascendente y Descendente)
6. [Interpolación lineal y cuadrática](#6-interpolación-lineal-y-cuadrática)
   - 6.1 Interpolación lineal: formulación, pendiente y límites
   - 6.2 Interpolación cuadrática: corrección por concavidad
   - 6.3 Ejemplo comparativo: aproximación de $\ln(2)$
7. [Valores no equidistantes](#7-valores-no-equidistantes)
   - 7.1 Origen experimental y limitaciones de las diferencias finitas
   - 7.2 Necesidad de formulaciones nodales generales
8. [Fórmula de Lagrange](#8-fórmula-de-lagrange)
   - 8.1 Deducción mediante polinomios base y delta de Kronecker
   - 8.2 Forma de cálculo operativa de cátedra
   - 8.3 Teorema del error de interpolación de Lagrange
   - 8.4 Ventajas y desventajas algorítmicas frente a Newton
9. [Interpolación parabólica Progresiva](#9-interpolación-parabólica-progresiva)
   - 9.1 Fundamento e incrementalidad del método
   - 9.2 Deducción matemática y significado del error en los numeradores
   - 9.3 Ejemplo resuelto completo de cátedra paso a paso
10. [Problema inverso](#10-problema-inverso)
    - 10.1 Planteo conceptual de la interpolación inversa
    - 10.2 Métodos de resolución: inversión de variables frente a búsqueda de raíces
    - 10.3 Ejemplo resuelto completo de cátedra (Viscosidad del agua)
11. [Conceptos clave](#conceptos-clave)
12. [Ejercicios de repaso](#ejercicios-de-repaso)
13. [Resumen para el parcial](#resumen-para-el-parcial)
14. [Fuentes](#fuentes)

---

## 1. El problema general

### 1.1 Planteo matemático y objetivos de la interpolación
En ciencia aplicada, computación e ingeniería es muy común que una magnitud física o un fenómeno cuantitativo $y = f(x)$ no se conozca mediante una expresión analítica continua y cerrada, sino únicamente a través de una tabla discreta de $n+1$ mediciones o valores muestreados:
$$
(x_0, y_0), (x_1, y_1), (x_2, y_2), \dots, (x_n, y_n)
$$
donde $y_i = f(x_i)$ para cada $i = 0, 1, \dots, n$, asumiendo que todas las abscisas son distintas ($x_i \ne x_j$ si $i \ne j$).

**El problema general de la interpolación:** Consiste en determinar una función analítica simple, suave y de fácil evaluación computacional $\Phi(x)$ —denominada **función interpolante**— que coincida exactamente con los datos experimentales o tabulares en cada uno de los nodos dados:
$$
\Phi(x_i) = y_i, \quad \forall i = 0, 1, \dots, n
$$
Una vez hallada la función $\Phi(x)$, se cumplen tres funciones esenciales en el procesamiento numérico:
1. **Interpolación:** Estimar con alta precisión valores desconocidos de la función en puntos intermedios $x^*$ comprendidos dentro del intervalo abarcado por la tabla ($x_0 < x^* < x_n$).
2. **Extrapolación:** Estimar valores situados fuera de los límites de la tabla ($x^* < x_0$ o $x^* > x_n$), asumiendo que la tendencia del modelo se mantiene.
3. **Cálculo numérico derivado:** Proveer un modelo continuo sustituto para realizar derivación e integración numérica (Tema 6) sobre datos empíricos.

### 1.2 Justificación de los polinomios algebraicos (Weierstrass)
Aunque en principio podrían emplearse funciones exponenciales, racionales o trigonométricas, la clase universalmente adoptada en los métodos computacionales clásicos es la de los **polinomios algebraicos de grado $n$**:
$$
P_n(x) = a_n x^n + a_{n-1} x^{n-1} + \dots + a_1 x + a_0
$$
Las razones fundamentales (Burden & Faires, Cap. 3; Chapra & Canale, Cap. 18; cátedra UNNE) son:
- **Teorema de Aproximación de Weierstrass:** Establece que si $f(x)$ es una función continua definida en un intervalo cerrado $[a, b]$, entonces para cualquier tolerancia $\varepsilon > 0$, existe un polinomio algebraico $P(x)$ tal que $|f(x) - P(x)| < \varepsilon$ para todo $x \in [a, b]$. Esto garantiza teóricamente que cualquier función continua puede ser aproximada uniformemente por un polinomio con tanta precisión como se requiera.
- **Eficiencia algorítmica:** Los polinomios se evalúan rápidamente mediante esquemas óptimos como el algoritmo de Horner (estudiado en la Unidad 3), se derivan e integran de forma exacta y cerrada, y sus coeficientes se combinan mediante operaciones elementales de punto flotante sin recurrir a funciones trascendentes costosas.

### 1.3 Polinomios de Taylor frente a Polinomios de Interpolación
La cátedra de la UNNE y los textos de referencia contraponen de manera explícita estos dos enfoques de aproximación polinomial:
- **Polinomios de Taylor:** Concentran toda la información matemática en torno a un **único punto base** $x_0$. Exigen conocer el valor de la función y de sus derivadas sucesivas $f'(x_0), f''(x_0), \dots, f^{(n)}(x_0)$:
  $$
  P_n(x) = \sum_{k=0}^n \frac{f^{(k)}(x_0)}{k!} (x - x_0)^k
  $$
  *Limitación intrínseca:* Es una aproximación puramente **local**. Su precisión es extraordinaria en la vecindad inmediata de $x_0$, pero decrece aceleradamente a medida que $x$ se aleja del punto central. Además, en problemas reales de ingeniería basados en mediciones experimentales, las derivadas rara vez se conocen.
- **Polinomios de Interpolación:** Distribuyen los requerimientos de información a lo largo de **múltiples nodos discretos** $x_0, x_1, \dots, x_n$ distribuidos a lo ancho del intervalo. No requieren calcular ni conocer derivadas, sino únicamente los valores numéricos $y_i = f(x_i)$, logrando una aproximación equilibrada en todo el dominio analizado.

### 1.4 Teorema de Existencia y Unicidad del polinomio interpolante
Un principio rector de la teoría numérica (Burden & Faires, Teorema 3.2; cátedra UNNE) establece:
> *«Dados $n+1$ puntos distintos en el plano $(x_0, y_0), (x_1, y_1), \dots, (x_n, y_n)$ con $x_i \ne x_j$, existe uno y solo un polinomio $P_n(x)$ de grado menor o igual a $n$ que satisface las condiciones de interpolación $P_n(x_i) = y_i$ para todo $i = 0, 1, \dots, n$».*

**Fundamento algebraico:**  
Si existieran dos polinomios distintos $P_n(x)$ y $Q_n(x)$ de grado $\le n$ que pasaran exactamente por los mismos $n+1$ puntos, el polinomio diferencia:
$$
D(x) = P_n(x) - Q_n(x)
$$
sería un polinomio de grado menor o igual a $n$. Sin embargo, en cada uno de los $n+1$ puntos se cumple:
$$
D(x_i) = P_n(x_i) - Q_n(x_i) = y_i - y_i = 0, \quad \forall i = 0, 1, \dots, n
$$
Esto implicaría que $D(x)$ posee $n+1$ raíces distintas. Por el Teorema Fundamental del Álgebra, un polinomio de grado $\le n$ que posee $n+1$ ceros debe ser obligatoriamente el polinomio nulo:
$$
D(x) \equiv 0 \implies P_n(x) \equiv Q_n(x)
$$

**Conclusión pedagógica fundamental:**  
Las distintas fórmulas que se estudian en esta unidad (Newton-Gregory ascendente, Newton-Gregory descendente, Lagrange, Parabólica Progresiva) **no generan funciones diferentes**: todas representan algebraicamente el **mismo y único polinomio interpolador**. La diferencia radica en su estructura de cálculo, su eficiencia operativa y la facilidad para estimar el error o agregar puntos adicionales.

### 1.5 Limitaciones prácticas: oscilaciones y Fenómeno de Runge
**Chapra & Canale** (Sec. 18.6, donde se introducen los *splines* a partir de las oscilaciones de los polinomios de grado alto) y **Burden & Faires** (Sec. 3.1, tabla 3.1) advierten que aumentar ciegamente el grado $n$ del polinomio interpolador esperando mayor exactitud es un grave error de diseño computacional.
En mallas con puntos equidistantes, ajustar polinomios de grado elevado ($n \ge 8$) sobre funciones aparentemente suaves produce el **Fenómeno de Runge**: el polinomio desarrolla oscilaciones de gran amplitud cerca de los bordes del intervalo, divergiendo de la función real.
Por este motivo, en la práctica profesional se prefieren polinomios de grado bajo a moderado ($n = 1, 2, 3$) aplicados sobre subintervalos locales, o bien esquemas de interpolación segmentaria (*splines*).

*Fuente: cátedra `Tema 5 y 6`; Burden & Faires 10.ª ed., secc. 3.1 y tabla 3.1; Chapra & Canale 5.ª ed., secc. 18.6.*

---

## 2. Valores equidistantes

### 2.1 Muestreo uniforme y definición del paso $h$
El escenario más frecuente en tablas de datos de ingeniería y sistemas de información ocurre cuando la variable independiente $x$ se encuentra muestreada a intervalos regulares y constantes:
$$
x_{i+1} - x_i = h = \text{cte}, \quad \forall i = 0, 1, \dots, n-1
$$
donde $h > 0$ se denomina **paso de la tabla o intervalo de espaciamiento**.  
En estas condiciones, cualquier nodo $x_i$ se relaciona linealmente con el origen de la tabla $x_0$ mediante:
$$
x_i = x_0 + i \cdot h, \quad i = 0, 1, \dots, n
$$

### 2.2 Transformación a la variable adimensional normalizada $u$
La regularidad espacial permite simplificar drásticamente las fórmulas polinómicas mediante un cambio a una **variable adimensional o paramétrica $u$**:

1. **Con origen en la cabecera de la tabla $x_0$ (Fórmulas hacia adelante / ascendentes):**
   $$
   u = \frac{x - x_0}{h} \iff x = x_0 + u \cdot h
   $$
   - En el punto inicial: $x = x_0 \implies u = 0$.
   - En el primer intervalo: $x \in [x_0, x_1] \implies 0 \le u \le 1$.
   - Los factores espaciales se normalizan limpiamente:
     $$
     x - x_k = x_0 + u h - (x_0 + k h) = h(u - k)
     $$
2. **Con origen en el extremo final de la tabla $x_n$ (Fórmulas hacia atrás / descendentes):**
   $$
   u = \frac{x - x_n}{h} \iff x = x_n + u \cdot h
   $$
   - En el último punto: $x = x_n \implies u = 0$.
   - En el punto inmediatamente anterior: $x = x_{n-1} \implies u = -1$.
   - Para interpolar en el último tramo $[x_{n-1}, x_n]$, la variable toma valores negativos $-1 \le u \le 0$.

---

## 3. Tablas de diferencias

### 3.1 Operadores de diferencias finitas y construcción tabular
Para datos con espaciamiento uniforme $h$, el cálculo de interpolación se apoya en los operadores de **diferencias finitas**:

- **Operador Diferencia Hacia Adelante (Avanzada) $\Delta$:**
  $$
  \Delta y_i = y_{i+1} - y_i
  $$
- **Diferencias de orden superior:**  
  Se definen recursivamente aplicando el operador de forma sucesiva:
  $$
  \Delta^2 y_i = \Delta(\Delta y_i) = \Delta y_{i+1} - \Delta y_i = (y_{i+2} - y_{i+1}) - (y_{i+1} - y_i) = y_{i+2} - 2y_{i+1} + y_i
  $$
  En general, para el orden $k$:
  $$
  \Delta^k y_i = \Delta^{k-1} y_{i+1} - \Delta^{k-1} y_i
  $$

Las diferencias se disponen en una **tabla triangular de diferencias finitas**:

| $x$ | $y$ | $\Delta y$ | $\Delta^2 y$ | $\Delta^3 y$ | $\Delta^4 y$ |
|:---:|:---:|:---:|:---:|:---:|:---:|
| $x_0$ | $y_0$ | | | | |
| | | $\Delta y_0$ | | | |
| $x_1$ | $y_1$ | | $\Delta^2 y_0$ | | |
| | | $\Delta y_1$ | | $\Delta^3 y_0$ | |
| $x_2$ | $y_2$ | | $\Delta^2 y_1$ | | $\Delta^4 y_0$ |
| | | $\Delta y_2$ | | $\Delta^3 y_1$ | |
| $x_3$ | $y_3$ | | $\Delta^2 y_2$ | | |
| | | $\Delta y_3$ | | | |
| $x_4$ | $y_4$ | | | | |

### 3.2 Propiedad fundamental: grado del polinomio y diferencias nulas
Un teorema clásico del cálculo de diferencias finitas (cátedra UNNE; Burden & Faires; Chapra & Canale) establece:
> *«Si un conjunto de datos tabulados $(x_i, y_i)$ proviene de un polinomio algebraico de grado exactamente $m$, entonces sus diferencias finitas de orden $m$ son estrictamente constantes ($\Delta^m y_i = \text{cte} \ne 0$), y todas las diferencias de orden superior son idénticamente nulas: $\Delta^k y_i = 0$ para todo $k > m$».*

**Utilidad práctica en sistemas:** Al recibir una tabla empírica, el analista computacional construye las columnas de diferencias sucesivas. La columna en la cual los valores se estabilizan alrededor de una constante indica de forma directa el grado polinómico que mejor modela el fenómeno.

---

## 4. Diferencias avanzadas y atrasadas

### 4.1 Operador diferencia hacia adelante ($\Delta$) y orientación en la tabla
El operador diferencia hacia adelante (o avanzada) mira hacia los índices crecientes de la tabla:
$$
\Delta y_i = y_{i+1} - y_i
$$
En la disposición triangular, la secuencia de diferencias hacia adelante respecto al nodo inicial $x_0$ recorre la **diagonal descendente superior**:
$$
y_0 \longrightarrow \Delta y_0 \longrightarrow \Delta^2 y_0 \longrightarrow \Delta^3 y_0 \longrightarrow \dots \longrightarrow \Delta^n y_0
$$
Esta diagonal superior suministra los coeficientes directos de la fórmula de **Newton-Gregory Ascendente**.

### 4.2 Operador diferencia hacia atrás ($\nabla$) y relación de reciprocidad
El operador diferencia hacia atrás (o atrasada) se denota con el operador nabla $\nabla$ y mira hacia los índices decrecientes:
$$
\nabla y_i = y_i - y_{i-1}
$$
Para órdenes superiores:
$$
\nabla^k y_i = \nabla^{k-1} y_i - \nabla^{k-1} y_{i-1}
$$
**Vínculo numérico formal con $\Delta$:**  
Los operadores $\Delta$ y $\nabla$ representan exactamente las mismas restas algebraicas en la tabla, pero referenciadas desde vértices opuestos:
$$
\nabla y_i = \Delta y_{i-1}
$$
$$
\nabla^k y_n = \Delta^k y_{n-k}
$$
Respecto al último punto de la tabla $x_n$, las diferencias hacia atrás recorren la **diagonal ascendente inferior**:
$$
y_n \longleftarrow \nabla y_n \longleftarrow \nabla^2 y_n \longleftarrow \nabla^3 y_n \longleftarrow \dots \longleftarrow \nabla^n y_n
$$
Esta diagonal suministra los coeficientes para la fórmula de **Newton-Gregory Descendente**.

---

## 5. Fórmulas de Newton-Gregory ascendente y descendente

### 5.1 Fórmula de Newton-Gregory Ascendente: deducción y dominio de uso

#### Deducción analítica
Se plantea el polinomio interpolador en la base factorizada de Newton:
$$
P_n(x) = a_0 + a_1(x - x_0) + a_2(x - x_0)(x - x_1) + \dots + a_n(x - x_0)(x - x_1)\dots(x - x_{n-1})
$$
Imponiendo las condiciones de paso $P_n(x_i) = y_i$ para $x_i = x_0 + i \cdot h$:
- En $x = x_0$: $a_0 = y_0$.
- En $x = x_1$: $y_1 = y_0 + a_1 h \implies a_1 = \frac{y_1 - y_0}{h} = \frac{\Delta y_0}{1! \, h}$.
- En $x = x_2$: $y_2 = y_0 + \frac{\Delta y_0}{h}(2h) + a_2(2h)(h) \implies a_2 = \frac{\Delta^2 y_0}{2! \, h^2}$.
- Por inducción general para cualquier orden $k$:
  $$
  a_k = \frac{\Delta^k y_0}{k! \, h^k}
  $$

Sustituyendo estos coeficientes y expresando los productos espaciales en función de la variable normalizada $u = \frac{x - x_0}{h}$:
$$
\prod_{j=0}^{k-1} (x - x_j) = h^k u(u - 1)(u - 2)\dots(u - k + 1)
$$
Los factores $h^k$ en el numerador y denominador se simplifican exactamente, dando lugar a la **Fórmula de Newton-Gregory Ascendente**:
$$
P_n(x) = y_0 + u \Delta y_0 + \frac{u(u-1)}{2!} \Delta^2 y_0 + \frac{u(u-1)(u-2)}{3!} \Delta^3 y_0 + \dots + \frac{u(u-1)\dots(u-n+1)}{n!} \Delta^n y_0
$$
Empleando la notación compacta de coeficientes binomiales generalizados $\binom{u}{k} = \frac{u(u-1)\dots(u-k+1)}{k!}$:
$$
P_n(x) = \sum_{k=0}^n \binom{u}{k} \Delta^k y_0
$$

**Dominio de uso recomendado:**  
Esta fórmula se alimenta de los valores ubicados en la parte superior de la tabla de diferencias ($y_0, \Delta y_0, \Delta^2 y_0, \dots$). Por ende, es la fórmula matemáticamente óptima para interpolar puntos situados cerca del **inicio de la tabla** ($x \approx x_0$).

---

### 5.2 Fórmula de Newton-Gregory Descendente: deducción y extrapolación

#### Deducción analítica
Cuando el punto $x$ se encuentra cerca del final de la tabla ($x \approx x_n$), intentar aplicar la fórmula ascendente obligaría a extender la tabla hacia adelante con datos inexistentes.
Se toma como referencia el punto final $x_n$ y se define la variable $u = \frac{x - x_n}{h}$.  
Planteando el desarrollo hacia atrás con diferencias regresivas $\nabla^k y_n$:
$$
P_n(x) = y_n + u \nabla y_n + \frac{u(u+1)}{2!} \nabla^2 y_n + \frac{u(u+1)(u+2)}{3!} \nabla^3 y_n + \dots + \frac{u(u+1)\dots(u+n-1)}{n!} \nabla^n y_n
$$
O en forma de sumatoria:
$$
P_n(x) = \sum_{k=0}^n (-1)^k \binom{-u}{k} \nabla^k y_n
$$

**Dominio de uso recomendado:**  
Se emplea cuando el punto a evaluar se ubica en el **tramo final de los datos** ($x \approx x_n$) o cuando se desea realizar una **extrapolación hacia adelante** (para $x > x_n$, con $u > 0$).

---

### 5.3 Ejemplo resuelto completo de cátedra (Ascendente y Descendente)
Tomado del material oficial de resolución de trabajos prácticos de la cátedra UNNE (*Fórmulas de Newton Gregory.pdf*):
Dada la siguiente tabla de valores con espaciamiento uniforme $h = 0{,}3$:

| $i$ | $x_i$ | $y_i$ |
|:---:|:---:|:---:|
| 0 | 0,2 | 0,258 |
| 1 | 0,5 | 2,535 |
| 2 | 0,8 | 4,902 |
| 3 | 1,1 | 6,722 |
| 4 | 1,4 | 10,704 |

#### Construcción de la tabla de diferencias finitas:
- Diferencias de orden 1:  
  $\Delta y_0 = 2{,}535 - 0{,}258 = 2{,}277$  
  $\Delta y_1 = 4{,}902 - 2{,}535 = 2{,}367$  
  $\Delta y_2 = 6{,}722 - 4{,}902 = 1{,}820$  
  $\Delta y_3 = 10{,}704 - 6{,}722 = 3{,}982$
- Diferencias de orden 2:  
  $\Delta^2 y_0 = 2{,}367 - 2{,}277 = 0{,}090$  
  $\Delta^2 y_1 = 1{,}820 - 2{,}367 = -0{,}547$  
  $\Delta^2 y_2 = 3{,}982 - 1{,}820 = 2{,}162$
- Diferencias de orden 3:  
  $\Delta^3 y_0 = -0{,}547 - 0{,}090 = -0{,}637$  
  $\Delta^3 y_1 = 2{,}162 - (-0{,}547) = 2{,}709$
- Diferencias de orden 4:  
  $\Delta^4 y_0 = 2{,}709 - (-0{,}637) = 3{,}346$

Tabla estructurada:
$$
\begin{array}{cccccc}
x & y & \Delta y & \Delta^2 y & \Delta^3 y & \Delta^4 y \\
\hline
0{,}2 & \mathbf{0{,}258} & \mathbf{2{,}277} & \mathbf{0{,}090} & \mathbf{-0{,}637} & \mathbf{3{,}346} \\
0{,}5 & 2{,}535 & 2{,}367 & -0{,}547 & 2{,}709 & \\
0{,}8 & 4{,}902 & 1{,}820 & \mathbf{2{,}162} & & \\
1{,}1 & 6{,}722 & \mathbf{3{,}982} & & & \\
1{,}4 & \mathbf{10{,}704} & & & & \\
\end{array}
$$

#### Caso 1: Interpolar en $x = 0{,}35$ mediante Newton-Gregory Ascendente
Como $x = 0{,}35$ se encuentra cerca de $x_0 = 0{,}2$:
$$
u = \frac{x - x_0}{h} = \frac{0{,}35 - 0{,}2}{0{,}3} = \frac{0{,}15}{0{,}3} = 0{,}5
$$
Se toman los coeficientes de la diagonal superior:  
$y_0 = 0{,}258$, $\Delta y_0 = 2{,}277$, $\Delta^2 y_0 = 0{,}090$, $\Delta^3 y_0 = -0{,}637$, $\Delta^4 y_0 = 3{,}346$.

Evaluando término a término:
- $T_0 = 0{,}258$
- $T_1 = u \Delta y_0 = (0{,}5)(2{,}277) = 1{,}1385$
- $T_2 = \frac{u(u-1)}{2!} \Delta^2 y_0 = \frac{0{,}5(-0{,}5)}{2} (0{,}090) = -0{,}01125$
- $T_3 = \frac{u(u-1)(u-2)}{3!} \Delta^3 y_0 = \frac{0{,}5(-0{,}5)(-1{,}5)}{6} (-0{,}637) = -0{,}0398125$
- $T_4 = \frac{u(u-1)(u-2)(u-3)}{4!} \Delta^4 y_0 = \frac{0{,}5(-0{,}5)(-1{,}5)(-2{,}5)}{24} (3{,}346) = -0{,}130703125$

Sumando todos los aportes:
$$
P(0{,}35) = 0{,}258 + 1{,}1385 - 0{,}01125 - 0{,}0398125 - 0{,}130703125 = \mathbf{1{,}214734}
$$

#### Caso 2: Interpolar en $x = 1{,}37$ mediante Newton-Gregory Descendente
Como $x = 1{,}37$ se sitúa próximo al nodo final $x_n = 1{,}4$:
$$
u = \frac{x - x_n}{h} = \frac{1{,}37 - 1{,}4}{0{,}3} = \frac{-0{,}03}{0{,}3} = -0{,}1
$$
Se toman los coeficientes de la diagonal inferior:  
$y_n = 10{,}704$, $\nabla y_n = 3{,}982$, $\nabla^2 y_n = 2{,}162$, $\nabla^3 y_n = 2{,}709$, $\nabla^4 y_n = 3{,}346$.

Evaluando término a término:
- $T_0 = 10{,}704$
- $T_1 = u \nabla y_n = (-0{,}1)(3{,}982) = -0{,}3982$
- $T_2 = \frac{u(u+1)}{2!} \nabla^2 y_n = \frac{(-0{,}1)(0{,}9)}{2} (2{,}162) = -0{,}09729$
- $T_3 = \frac{u(u+1)(u+2)}{3!} \nabla^3 y_n = \frac{(-0{,}1)(0{,}9)(1{,}9)}{6} (2{,}709) = -0{,}0772065$
- $T_4 = \frac{u(u+1)(u+2)(u+3)}{4!} \nabla^4 y_n = \frac{(-0{,}1)(0{,}9)(1{,}9)(2{,}9)}{24} (3{,}346) = -0{,}0691367$

Sumando todos los aportes:
$$
P(1{,}37) = 10{,}704 - 0{,}3982 - 0{,}09729 - 0{,}0772065 - 0{,}0691367 = \mathbf{10{,}062167}
$$

---

## 6. Interpolación lineal y cuadrática

### 6.1 Interpolación lineal: formulación, pendiente y límites
La interpolación lineal es el método de aproximación más elemental y ampliamente utilizado: consiste en conectar dos puntos contiguos $(x_0, y_0)$ y $(x_1, y_1)$ mediante un segmento de recta.
Truncando la fórmula de Newton-Gregory en diferencias de primer orden:
$$
P_1(x) = y_0 + u \Delta y_0 = y_0 + \frac{x - x_0}{h} (y_1 - y_0) = y_0 + \frac{y_1 - y_0}{x_1 - x_0} (x - x_0)
$$
- **Pendiente de la recta secante:** $m = \frac{y_1 - y_0}{x_1 - x_0} = \frac{\Delta y_0}{h}$.
- **Ventaja operativa:** Mínimo costo de cómputo; ideal para tablas densas donde el espaciamiento $h$ es muy reducido.
- **Limitación técnica:** Asume que la función es prácticamente plana entre los dos puntos. Si la función real presenta fuerte curvatura, el error de truncamiento lineal se vuelve inaceptable.

### 6.2 Interpolación cuadrática: corrección por concavidad
Cuando la curvatura de los datos es apreciable, se seleccionan tres puntos consecutivos $(x_0, y_0), (x_1, y_1), (x_2, y_2)$ y se ajusta una parábola de segundo grado:
$$
P_2(x) = y_0 + u \Delta y_0 + \frac{u(u-1)}{2!} \Delta^2 y_0
$$
- El término $\frac{u(u-1)}{2} \Delta^2 y_0$ introduce la corrección cuadrática vinculada con la segunda derivada de la función.
- Modela adecuadamente máximos, mínimos y zonas de inflexión locales sin incurrir en las oscilaciones numéricas propias de órdenes superiores.

### 6.3 Ejemplo comparativo: aproximación de $\ln(2)$
Tomado de **Chapra & Canale** (Sec. 18.1) y diapositivas de la cátedra:
Se desea estimar el valor de $\ln(2)$ (cuyo valor analítico exacto es $\ln(2) \approx 0{,}693147$) a partir de puntos conocidos de la función logaritmo:
1. **Interpolación lineal entre $x_0 = 1$ ($\ln(1) = 0$) y $x_1 = 4$ ($\ln(4) \approx 1{,}386294$):**
   $$
   P_1(2) = 0 + \frac{1{,}386294 - 0}{4 - 1}(2 - 1) = \frac{1{,}386294}{3} = 0{,}462098
   $$
   Error relativo verdadero:
   $$
   \varepsilon_t = \left| \frac{0{,}693147 - 0{,}462098}{0{,}693147} \right| \times 100\% = 33{,}3\%
   $$
2. **Interpolación cuadrática incorporando $x_2 = 6$ ($\ln(6) \approx 1{,}791759$):**
   Ajustando la parábola que pasa por los tres puntos:
   $$
   P_2(2) \approx 0{,}565844 \implies \varepsilon_t \approx 18{,}4\%
   $$
El error se reduce prácticamente a la mitad al capturar la concavidad natural de la curva logarítmica.

*Fuente: Chapra & Canale 5.ª ed., ejemplo 18.1 (interpolación lineal y cuadrática de $\ln 2$) y cuadro 18.2; cátedra `1. Interpolación_Newton Gregory.pdf`.*

---

## 7. Valores no equidistantes

### 7.1 Origen experimental y limitaciones de las diferencias finitas
En la práctica profesional de sistemas e ingeniería, los datos rara vez provienen de mallas espaciadas uniformemente:
$$
h_i = x_{i+1} - x_i \ne \text{constante}
$$
Situaciones típicas incluyen mediciones con sensores de frecuencia variable, datos censales con años intercensales irregulares o registros experimentales con pérdida de muestras.
Bajo estas condiciones:
- No existe un paso único $h$.
- Las diferencias ordinarias $\Delta y_i = y_{i+1} - y_i$ pierden su proporcionalidad directa con las derivadas de la función, ya que no contemplan si la distancia entre abscisas fue pequeña o grande.
- **Inaplicabilidad:** Las fórmulas clásicas de Newton-Gregory **no pueden utilizarse**.

### 7.2 Necesidad de formulaciones nodales generales
Para interpolar sobre nodos con distribución arbitraria $x_0 < x_1 < \dots < x_n$, el análisis numérico desarrolló dos formulaciones matriciales y analíticas generales:
1. La **Fórmula de Lagrange** (Sección 8), que construye la solución como una combinación lineal de polinomios base normalizados.
2. La **Interpolación Parabólica Progresiva** (Sección 9), que construye el polinomio de forma incremental monitoreando el error etapa por etapa.

---

## 8. Fórmula de Lagrange

### 8.1 Deducción mediante polinomios base y delta de Kronecker
Sea un conjunto de $n+1$ puntos $(x_0, y_0), (x_1, y_1), \dots, (x_n, y_n)$ con abscisas arbitrarias distintas.
Se propone expresar el polinomio interpolador $P_n(x)$ como:
$$
P_n(x) = \sum_{k=0}^n y_k L_{n,k}(x) = y_0 L_{n,0}(x) + y_1 L_{n,1}(x) + \dots + y_n L_{n,n}(x)
$$
donde cada $L_{n,k}(x)$ es un polinomio de grado $n$ denominado **polinomio base o coeficiente de Lagrange**.

Para garantizar que $P_n(x_i) = y_i$ en cada nodo, los polinomios base deben satisfacer la **propiedad de la delta de Kronecker**:
$$
L_{n,k}(x_i) = \delta_{ki} = \begin{cases} 1 & \text{si } i = k \\ 0 & \text{si } i \ne k \end{cases}
$$
Para que $L_{n,k}(x)$ se anule en todos los nodos $x_j$ con $j \ne k$, debe contener como raíces a dichos puntos, lo que impone la estructura de producto en su numerador:
$$
\prod_{\substack{j=0 \\ j \ne k}}^n (x - x_j) = (x - x_0)\dots(x - x_{k-1})(x - x_{k+1})\dots(x - x_n)
$$
Para forzar que valga exactamente 1 cuando $x = x_k$, se divide por ese mismo producto evaluado en $x_k$:
$$
L_{n,k}(x) = \prod_{\substack{j=0 \\ j \ne k}}^n \frac{x - x_j}{x_k - x_j}
$$
Sustituyendo en la combinación lineal, se obtiene la **Fórmula de Lagrange**:
$$
P_n(x) = \sum_{k=0}^n y_k \left[ \prod_{\substack{j=0 \\ j \ne k}}^n \frac{x - x_j}{x_k - x_j} \right]
$$

### 8.2 Forma de cálculo operativa de cátedra
La cátedra UNNE resalta que para el cómputo manual y la programación eficiente resulta muy cómodo dividir ambos miembros de la ecuación por el producto total de factores lineales $\Pi(x) = \prod_{j=0}^n (x - x_j)$:
$$
\frac{P_n(x)}{\prod_{j=0}^n (x - x_j)} = \sum_{k=0}^n \frac{y_k}{(x - x_k) \prod_{\substack{j=0 \\ j \ne k}}^n (x_k - x_j)}
$$
Esta formulación evita la necesidad de expandir algebraicamente los numeradores y permite calcular el valor interpolado evaluando una sumatoria de términos numéricos simples en el punto de interés $x$.

### 8.3 Teorema del error de interpolación de Lagrange
Formalizado por **Burden & Faires** (Teorema 3.3):
Si $f \in C^{n+1}[a, b]$ y $x_0, x_1, \dots, x_n$ son puntos distintos en $[a, b]$, entonces para cualquier $x \in [a, b]$ existe un punto intermedio $\xi(x) \in (a, b)$ tal que el error de interpolación exacto es:
$$
E_n(x) = f(x) - P_n(x) = \frac{f^{(n+1)}(\xi(x))}{(n+1)!} \prod_{i=0}^n (x - x_i)
$$
- Esta relación muestra que el error depende directamente de la derivada $(n+1)$-ésima de la función y del producto de distancias nodales $\prod (x - x_i)$.
- Si la derivada está acotada por una constante $|f^{(n+1)}(\xi)| \le M$, se obtiene una **cota superior del error**:
  $$
  |f(x) - P_n(x)| \le \frac{M}{(n+1)!} \max_{x \in [a,b]} \left| \prod_{i=0}^n (x - x_i) \right|
  $$

*Fuente: Burden & Faires 10.ª ed., Teorema 3.3; cátedra `2. Lagrange y Parabólica progresiva.pdf` (ecs. 7.15-7.16).*

### 8.4 Ventajas y desventajas algorítmicas frente a Newton
- **Ventajas:**
  - Estructura conceptual sumamente compacta y elegante.
  - No requiere calcular tablas previas de diferencias finitas ni divididas.
  - Aplicable de forma inmediata a datos con espaciamiento totalmente irregular.
- **Desventajas:**
  - **Falta de adaptabilidad incremental:** Cada término $L_{n,k}(x)$ depende del grado total $n$ y del conjunto de todos los puntos. Si se añade un nuevo punto de medición $(x_{n+1}, y_{n+1})$, **se debe reiniciar todo el cálculo desde cero**, ya que cambian todos los numeradores y denominadores.
  - **No evalúa el error término a término:** No suministra información sobre cuánta precisión aporta cada punto sucesivo.

---

## 9. Interpolación parabólica Progresiva

### 9.1 Fundamento e incrementalidad del método
La Interpolación Parabólica Progresiva (desarrollada ampliamente en la cátedra UNNE y basada en la deducción progresiva de Newton) surge precisamente para superar la rigidez de Lagrange:
1. Permite construir el polinomio interpolador de forma **incremental y acumulativa**, de modo que al incorporar nuevos datos experimentales solo se agregan términos nuevos sin alterar los anteriores.
2. Cada nuevo término proporciona directamente una **medida del error cometido en la etapa previa**.

### 9.2 Deducción matemática y significado del error en los numeradores
Se propone la forma polinómica escalonada:
$$
P_n(x) = a_0 + a_1(x - x_0) + a_2(x - x_0)(x - x_1) + \dots + a_n(x - x_0)\dots(x - x_{n-1})
$$

#### Orden 0:
Se exige que pase por el punto $(x_0, y_0)$:
$$
P_0(x) = y_0 \implies a_0 = y_0
$$

#### Orden 1:
Se agrega el punto $(x_1, y_1)$ imponiendo que $P_1(x) = P_0(x) + a_1(x - x_0)$ pase por él:
$$
y_1 = P_0(x_1) + a_1(x_1 - x_0) \implies a_1 = \frac{y_1 - P_0(x_1)}{x_1 - x_0}
$$
**Propiedad cardinal (Cátedra UNNE):**  
El numerador de $a_1$, es decir:
$$
E_0(x_1) = y_1 - P_0(x_1) = y_1 - y_0
$$
representa **el error exacto que se comete al predecir el valor en $x_1$ utilizando el polinomio de orden cero $P_0$**.

#### Orden 2:
Se exige el paso por $(x_2, y_2)$ con $P_2(x) = P_1(x) + a_2(x - x_0)(x - x_1)$:
$$
y_2 = P_1(x_2) + a_2(x_2 - x_0)(x_2 - x_1) \implies a_2 = \frac{y_2 - P_1(x_2)}{(x_2 - x_0)(x_2 - x_1)}
$$
El numerador $y_2 - P_1(x_2)$ es el error residual que se cometería al aproximar en $x_2$ con el polinomio lineal $P_1$.

#### Orden general $r$:
Para cualquier orden $r \le n$:
$$
P_r(x) = P_{r-1}(x) + a_r \prod_{j=0}^{r-1} (x - x_j)
$$
con:
$$
a_r = \frac{y_r - P_{r-1}(x_r)}{\prod_{j=0}^{r-1} (x_r - x_j)}
$$
Los numeradores de los coeficientes indican sucesivamente la magnitud del error corregido en cada paso.

---

### 9.3 Ejemplo resuelto completo de cátedra paso a paso
Tomado de las presentaciones oficiales (*2. Lagrange y Parabólica progresiva.pdf*):
Dada la siguiente tabla experimental con valores no equidistantes:

| $i$ | $x_i$ | $y_i$ |
|:---:|:---:|:---:|
| 0 | 0 | 63 |
| 1 | 5 | 89 |
| 2 | 15 | 173 |
| 3 | 30 | 429 |
| 4 | 50 | 963 |

Se desea estimar el valor correspondiente a $x = 10$ evaluando la ganancia de precisión en cada etapa:

1. **Aproximación de orden cero ($P_0$):**
   - $a_0 = y_0 = 63$
   - $P_0(x) = 63$
   - En $x = 10$: $P_0(10) = \mathbf{63}$.
2. **Aproximación de orden uno ($P_1$):**
   - $a_1 = \frac{y_1 - P_0(x_1)}{x_1 - x_0} = \frac{89 - 63}{5 - 0} = \frac{26}{5} = 5{,}2$
   - $P_1(x) = 63 + 5{,}2 x$
   - En $x = 10$: $P_1(10) = 63 + 5{,}2(10) = 63 + 52 = \mathbf{115}$.
3. **Aproximación de orden dos ($P_2$):**
   - Evaluamos $P_1$ en $x_2 = 15$: $P_1(15) = 63 + 5{,}2(15) = 141$.
   - Numerador de error: $y_2 - P_1(x_2) = 173 - 141 = 32$.
   - Denominador: $(x_2 - x_0)(x_2 - x_1) = (15 - 0)(15 - 5) = 15 \times 10 = 150$.
   - $a_2 = \frac{32}{150} \approx 0{,}2133$ (la cátedra redondea a $0{,}21$).
   - $P_2(x) = 63 + 5{,}2 x + 0{,}21 x (x - 5)$
   - En $x = 10$: $P_2(10) = 115 + 0{,}21(10)(5) = 115 + 10{,}5 = \mathbf{125{,}5}$.
4. **Aproximación de orden tres ($P_3$):**
   - Evaluamos $P_2$ en $x_3 = 30$: $P_2(30) = 63 + 5{,}2(30) + 0{,}21(30)(25) = 63 + 156 + 157{,}5 = 376{,}5$.
   - Numerador de error: $y_3 - P_2(x_3) = 429 - 376{,}5 = 52{,}5$.
   - Denominador: $(30 - 0)(30 - 5)(30 - 15) = 30 \times 25 \times 15 = 11250$.
   - $a_3 = \frac{52{,}5}{11250} \approx 0{,}0047$.
   - $P_3(x) = P_2(x) + 0{,}0047 x (x - 5)(x - 15)$
   - En $x = 10$: $P_3(10) = 125{,}5 + 0{,}0047(10)(5)(-5) = 125{,}5 - 1{,}175 = \mathbf{124{,}325}$.

**Secuencia de refinamiento:**
$$
P_0(10) = 63 \longrightarrow P_1(10) = 115 \longrightarrow P_2(10) = 125{,}5 \longrightarrow P_3(10) = 124{,}325
$$
Los incrementos sucesivos ($+52 \to +10{,}5 \to -1{,}175$) reflejan la estabilización progresiva del cálculo.

---

## 10. Problema inverso

### 10.1 Planteo conceptual de la interpolación inversa
La interpolación directa busca la ordenada $y^*$ correspondiente a una abscisa conocida $x^*$.
**El problema inverso:** Consiste en determinar el valor desconocido de la variable independiente $x^*$ tal que la función tome un valor prefijado $y^*$:
$$
\text{Dado } y^*, \quad \text{encontrar } x^* \quad \text{tal que } f(x^*) = y^*
$$
Aparece constantemente en calibración de instrumentos, determinación de temperaturas críticas a partir de densidades medidas o cálculo del tiempo necesario para alcanzar un nivel de señal determinado.

### 10.2 Métodos de resolución: inversión de variables frente a búsqueda de raíces

#### Estrategia 1: Intercambio de variables en la tabla (Inversión directa)
- Se invierten los roles de las columnas en la tabla: se considera a $y$ como la variable independiente y a $x$ como la dependiente:
  $$
  x = f^{-1}(y) = g(y)
  $$
- **Condición matemática imperiosa:** La función $y = f(x)$ debe ser **estrictamente monótona** en el intervalo (estrictamente creciente o decreciente). Si no lo fuera, la correspondencia inversa no sería univaluada.
- **Método de cálculo:** Dado que los valores de $y$ casi nunca son equidistantes (incluso si los de $x$ lo eran), se debe aplicar obligatoriamente **Lagrange o Parabólica Progresiva** evaluando el polinomio en $y^*$.

#### Estrategia 2: Búsqueda de raíces sobre el polinomio directo (Chapra & Canale, Sec. 18.4)
- Se ajusta primero el polinomio interpolante estándar directo $P_n(x)$ a los datos originales $(x_i, y_i)$.
- Luego se plantea la ecuación:
  $$
  P_n(x) - y^* = 0
  $$
  y se resuelve para $x$ utilizando los métodos de raíces estudiados en la Unidad 3 (bisección, falsa posición o Newton-Raphson).
- **Ventaja:** Funciona incluso si la función no es estrictamente monótona en todo el dominio.

---

### 10.3 Ejemplo resuelto completo de cátedra (Viscosidad del agua)
Tomado del Trabajo Práctico N° 5 / Ejercicio resuelto oficial de cátedra (*Lagrange e Interpolación inversa.pdf*):
Se determina experimentalmente la viscosidad del agua $y$ a distintas temperaturas $x$:

| Temperatura $x$ (°C) | Viscosidad $y$ |
|:---:|:---:|
| 0 | 1,792 |
| 5 | 1,519 |
| 10 | 1,308 |
| 15 | 1,140 |

Se desea calcular a qué temperatura $x^*$ el agua presenta una viscosidad de $y^* = 1{,}702$ mediante interpolación inversa lineal y cuadrática.

#### 1. Interpolación inversa lineal:
El valor $y^* = 1{,}702$ está contenido entre $y_0 = 1{,}792$ ($x_0 = 0$) y $y_1 = 1{,}519$ ($x_1 = 5$).  
Intercambiando los roles de las variables:
$$
x(y) = x_0 + \frac{x_1 - x_0}{y_1 - y_0} (y - y_0)
$$
Sustituyendo los valores numéricos:
$$
x(1{,}702) = 0 + \frac{5 - 0}{1{,}519 - 1{,}792} (1{,}702 - 1{,}792) = \frac{5}{-0{,}273} (-0{,}090) = \frac{0{,}450}{0{,}273} \approx \mathbf{1{,}648 \text{ °C}}
$$

#### 2. Interpolación inversa cuadrática:
Se toman los tres primeros puntos $(y_0, x_0) = (1{,}792; 0)$, $(y_1, x_1) = (1{,}519; 5)$ y $(y_2, x_2) = (1{,}308; 10)$ y se aplica la fórmula de Lagrange tratando a $y$ como variable independiente:
$$
x(y) = x_0 \frac{(y - y_1)(y - y_2)}{(y_0 - y_1)(y_0 - y_2)} + x_1 \frac{(y - y_0)(y - y_2)}{(y_1 - y_0)(y_1 - y_2)} + x_2 \frac{(y - y_0)(y - y_1)}{(y_2 - y_0)(y_2 - y_1)}
$$
Dado que $x_0 = 0$, el primer término no aporta:
- **Segundo término (con $x_1 = 5$):**
  $$
  5 \cdot \frac{(1{,}702 - 1{,}792)(1{,}702 - 1{,}308)}{(1{,}519 - 1{,}792)(1{,}519 - 1{,}308)} = 5 \cdot \frac{(-0{,}090)(+0{,}394)}{(-0{,}273)(+0{,}211)} = 5 \cdot \frac{-0{,}035460}{-0{,}057603} = 5 \cdot (0{,}61559) = \mathbf{3{,}078}
  $$
- **Tercer término (con $x_2 = 10$):**
  $$
  10 \cdot \frac{(1{,}702 - 1{,}792)(1{,}702 - 1{,}519)}{(1{,}308 - 1{,}792)(1{,}308 - 1{,}519)} = 10 \cdot \frac{(-0{,}090)(+0{,}183)}{(-0{,}484)(-0{,}211)} = 10 \cdot \frac{-0{,}016470}{+0{,}102124} = 10 \cdot (-0{,}16127) = \mathbf{-1{,}613}
  $$

Sumando las contribuciones:
$$
x(1{,}702) = 0 + 3{,}078 - 1{,}613 = \mathbf{1{,}465 \text{ °C}}
$$
La inclusión del término cuadrático corrige la curvatura de la viscosidad, refinando la estimación lineal de $1{,}648 \text{ °C}$ a $1{,}465 \text{ °C}$.

---

## Conceptos clave

| Concepto | Definición y Significado Práctico |
|---|---|
| **Interpolación polinomial** | Determinación de un polinomio $P_n(x)$ de grado $\le n$ que coincide exactamente con los valores de una función en $n+1$ puntos de soporte ($P_n(x_i) = y_i$). |
| **Unicidad del polinomio interpolador** | Principio que garantiza que, para un conjunto dado de $n+1$ puntos distintos, existe un único polinomio de grado $\le n$. Todas las fórmulas (Newton, Lagrange, etc.) son representaciones algebraicas alternativas del mismo polinomio. |
| **Paso constante ($h$)** | Distancia uniforme $h = x_{i+1} - x_i$ en tablas con valores equidistantes. Permite definir la variable adimensional $u$. |
| **Variable adimensional ($u$)** | Parámetro normalizado $u = (x - x_0)/h$ (avance) o $u = (x - x_n)/h$ (retroceso) que simplifica las expresiones de cálculo en diferencias finitas. |
| **Diferencia hacia adelante ($\Delta$)** | Operador $\Delta y_i = y_{i+1} - y_i$. Genera la diagonal superior de la tabla de diferencias que alimenta la fórmula de Newton-Gregory Ascendente. |
| **Diferencia hacia atrás ($\nabla$)** | Operador $\nabla y_i = y_i - y_{i-1}$. Genera la diagonal inferior de la tabla que alimenta la fórmula de Newton-Gregory Descendente. |
| **Propiedad de grado polinómico** | Si los datos provienen de un polinomio de grado $m$, sus diferencias finitas de orden $m$ son constantes y las de orden superior son idénticamente nulas. |
| **Newton-Gregory Ascendente** | Fórmula de diferencias finitas hacia adelante adecuada para interpolar puntos situados cerca del inicio de una tabla equidistante. |
| **Newton-Gregory Descendente** | Fórmula de diferencias finitas hacia atrás adecuada para interpolar puntos próximos al final de la tabla o realizar extrapolaciones hacia adelante. |
| **Fórmula de Lagrange** | Método para valores no equidistantes basado en polinomios base $L_{n,k}(x)$ que cumplen la delta de Kronecker. Rígido ante el agregado de nuevos puntos. |
| **Cota del error de Lagrange** | Expresión $E_n(x) = \frac{f^{(n+1)}(\xi)}{(n+1)!} \prod (x - x_i)$ análoga al residuo de Taylor que acota el error cometido al interpolar. |
| **Interpolación Parabólica Progresiva** | Método incremental para nodos arbitrarios que añade términos término a término; los numeradores de sus coeficientes cuantifican el error de la etapa previa. |
| **Fenómeno de Runge** | Oscilaciones violentas y divergentes que surgen en los extremos de un intervalo cuando se ajustan polinomios de grado alto sobre nodos equidistantes. |
| **Interpolación inversa** | Problema de encontrar $x^*$ dado un valor deseado $y^* = f(x^*)$. Se resuelve invirtiendo los roles de las variables (exige monotonía estricta) o buscando raíces sobre $P_n(x) - y^* = 0$. |

---

## Ejercicios de repaso

### Ejercicio 1 (Diferencias finitas y detección de grado polinomial)
Dada la siguiente tabla con espaciamiento constante $h = 1$:

| $x$ | -1 | 0 | 1 | 2 | 3 | 4 |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| $y$ | 6 | 3 | 2 | 7 | 22 | 51 |

- **Consigna:**
  a) Construya la tabla completa de diferencias hacia adelante hasta la columna donde las diferencias se anulen o se vuelvan constantes.
  b) Deduzca el grado mínimo del polinomio exacto que generó los datos.
  c) Utilice la fórmula de Newton-Gregory Ascendente para obtener la expresión analítica canónica del polinomio $P(x)$.
- *Pista orientadora:* Calcule $\Delta y$, $\Delta^2 y$ y $\Delta^3 y$. Observará que $\Delta y = -3, -1, 5, 15, 29$; $\Delta^2 y = 2, 6, 10, 14$ y $\Delta^3 y = 4$ constante en toda la columna, lo que revela que la función es exactamente un polinomio cúbico de grado 3. Aplique la fórmula ascendente truncada en orden 3 con $u = \frac{x - (-1)}{1} = x + 1$ (coeficientes $a_0=6$, $a_1=-3$, $a_2=1$, $a_3=2/3$).

### Ejercicio 2 (Newton-Gregory Ascendente frente a Descendente)
A partir de la tabla del Ejercicio 1:
- **Consigna:**
  a) Interpole el valor correspondiente a $x = -0{,}4$ aplicando la fórmula de Newton-Gregory Ascendente.
  b) Interpole el valor correspondiente a $x = 3{,}7$ aplicando la fórmula de Newton-Gregory Descendente.
  c) Justifique por qué no sería conveniente intercambiar las fórmulas para esos dos puntos.
- *Pista orientadora:* Para $x = -0{,}4$, tome $x_0 = -1$ y halle $u = 0{,}6$ positivo, empleando la diagonal superior. Para $x = 3{,}7$, tome $x_n = 4$ y halle $u = -0{,}3$, empleando la diagonal inferior de diferencias atrasadas $\nabla^k y_4$. Intercambiar las fórmulas exigiría puntos fuera de la tabla o valores de $u$ excesivamente alejados de cero, aumentando el error de redondeo.

### Ejercicio 3 (Interpolación de Lagrange con nodos irregulares)
Se registran las siguientes presiones de vapor $P$ (en mm Hg) de un compuesto químico en función de la temperatura $T$ (en °C):

| $T$ (°C) | 10 | 25 | 50 | 80 |
|:---:|:---:|:---:|:---:|:---:|
| $P$ (mm Hg) | 9,2 | 23,8 | 92,5 | 355,1 |

- **Consigna:**
  a) Verifique que los datos no son equidistantes y justifique la elección del método de Lagrange.
  b) Construya los cuatro polinomios base de Lagrange $L_{3,k}(T)$ y estime la presión de vapor a $T = 40 \text{ °C}$.
  c) Si se agrega a la tabla la medición experimental $(T=65 \text{ °C}, P=187{,}5 \text{ mm Hg})$, explique qué modificaciones deben realizarse en el cálculo.
- *Pista orientadora:* Calcule cada $L_{3,k}(40)$ multiplicando los factores $\frac{40 - T_j}{T_k - T_j}$ para $j \ne k$. Para la parte (c), recuerde la desventaja principal de Lagrange: al agregar un quinto nodo, el grado sube a 4 y todos los denominadores cambian, requiriendo rehacer íntegramente los polinomios base.

### Ejercicio 4 (Interpolación Parabólica Progresiva y control de error)
Utilizando la tabla del Ejercicio 3:
- **Consigna:**
  a) Aplique el algoritmo de Interpolación Parabólica Progresiva para estimar $P(40)$ incorporando los puntos uno a uno.
  b) Escriba explícitamente los polinomios $P_0(T), P_1(T), P_2(T)$ y $P_3(T)$.
  c) Indique la magnitud del error residual registrado en el numerador de cada coeficiente $a_k$.
- *Pista orientadora:* Comience con $a_0 = 9{,}2$. Para $a_1$, evalúe $\frac{23{,}8 - 9{,}2}{25 - 10} = \frac{14{,}6}{15} \approx 0{,}9733$. Para cada etapa sucesiva $k$, evalúe el polinomio anterior $P_{k-1}$ en el nuevo nodo $T_k$, reste de $y_k$ para obtener el numerador del error y divida por el producto de distancias a los nodos precedentes.

### Ejercicio 5 (Interpolación inversa y monotonía)
Dada la tabla del censo de población (en miles de habitantes):

| Año ($x$) | 1950 | 1960 | 1970 | 1980 |
|:---:|:---:|:---:|:---:|:---:|
| Población ($y$) | 151,3 | 179,3 | 203,3 | 226,5 |

- **Consigna:**
  a) Verifique que la población es estrictamente creciente con los años, justificando la validez de la interpolación inversa por intercambio de variables.
  b) Mediante interpolación inversa cuadrática (tomando los años 1960, 1970 y 1980), determine en qué año la población alcanzó los 190 millones de habitantes ($y^* = 190{,}0$).
  c) Resuelva el mismo problema planteando el polinomio de interpolación directa $P_2(x)$ y aplicando el método de la bisección sobre $P_2(x) - 190 = 0$. Compare los resultados.
- *Pista orientadora:* En la parte (b), asigne $y$ como variable independiente evaluando Lagrange en $y^* = 190$. Compruebe que el año resultante se ubica coherentemente entre 1960 y 1970 (aproximadamente 1964). En la parte (c), compruebe que ambos enfoques convergen al mismo valor.

### Ejercicio 6 (Acotación analítica del error de Lagrange)
Se interpola la función $f(x) = \sin(x)$ en el intervalo $[0, \pi/2]$ utilizando cuatro nodos equidistantes: $x_0 = 0, x_1 = \pi/6, x_2 = \pi/3, x_3 = \pi/2$.
- **Consigna:**
  a) Formule la expresión analítica del error de interpolación de Lagrange $E_3(x)$.
  b) Halle una cota superior estricta del error absoluto $|f(x) - P_3(x)|$ válido para cualquier punto en el intervalo $[0, \pi/2]$.
- *Pista orientadora:* La derivada cuarta es $f^{(4)}(x) = \sin(x)$, cuya cota máxima en $[0, \pi/2]$ es $M = 1$. Aplique el Teorema 3.3 de Burden & Faires: $|E_3(x)| \le \frac{1}{4!} \max |x(x - \pi/6)(x - \pi/3)(x - \pi/2)|$.

---

## Resumen para el parcial

- **Problema general de interpolación:**
  - Determinar un polinomio $P_n(x)$ de grado $\le n$ que verifique $P_n(x_i) = y_i$ en $n+1$ puntos distintos.
  - Teorema de Existencia y Unicidad: El polinomio interpolador es **único**; las distintas fórmulas son solo representaciones algebraicas alternativas adaptadas a diferentes tipos de datos.
  - Weierstrass garantiza que los polinomios aproximan cualquier función continua; sin embargo, en mallas equidistantes con grado alto surge el **Fenómeno de Runge** (oscilaciones espurias en los bordes).
- **Valores equidistantes ($h = \text{cte}$):**
  - Variable normalizada hacia adelante: $u = \frac{x - x_0}{h}$ ($u = 0$ en $x_0$).
  - Variable normalizada hacia atrás: $u = \frac{x - x_n}{h}$ ($u = 0$ en $x_n$, valores negativos en el tramo final).
- **Tablas de diferencias finitas:**
  - Avanzadas: $\Delta y_i = y_{i+1} - y_i$. Atrasadas: $\nabla y_i = y_i - y_{i-1}$.
  - Relación: $\nabla^k y_n = \Delta^k y_{n-k}$.
  - Si los datos provienen de un polinomio de grado $m$, sus diferencias de orden $m$ son constantes y las de orden $> m$ son cero.
- **Fórmulas de Newton-Gregory:**
  - **Ascendente:** $P_n(x) = y_0 + u \Delta y_0 + \frac{u(u-1)}{2!} \Delta^2 y_0 + \dots + \frac{u(u-1)\dots(u-n+1)}{n!} \Delta^n y_0$.
    *Uso:* Puntos cerca del inicio de la tabla ($x \approx x_0$).
  - **Descendente:** $P_n(x) = y_n + u \nabla y_n + \frac{u(u+1)}{2!} \nabla^2 y_n + \dots + \frac{u(u+1)\dots(u+n-1)}{n!} \nabla^n y_n$.
    *Uso:* Puntos cerca del final de la tabla ($x \approx x_n$) o extrapolación posterior.
- **Interpolación lineal y cuadrática:**
  - Lineal ($n=1$): Segmento de recta secante, costo mínimo, ignora la curvatura.
  - Cuadrática ($n=2$): Parábola, incorpora corrección por concavidad mediante $\Delta^2 y_0$.
- **Valores no equidistantes:**
  - Cuando $h_i \ne \text{cte}$, las fórmulas de Newton-Gregory no son aplicables; se recurre a Lagrange o Parabólica Progresiva.
- **Fórmula de Lagrange:**
  - $P_n(x) = \sum_{k=0}^n y_k L_{n,k}(x)$ con $L_{n,k}(x) = \prod_{j \ne k} \frac{x - x_j}{x_k - x_j}$.
  - Cumple la delta de Kronecker: $L_{n,k}(x_i) = \delta_{ki}$.
  - Error de Lagrange: $E_n(x) = \frac{f^{(n+1)}(\xi)}{(n+1)!} \prod_{i=0}^n (x - x_i)$.
  - *Desventaja:* No es incremental; agregar un nodo exige recalcular todos los polinomios base.
- **Interpolación Parabólica Progresiva:**
  - Estructura escalonada: $P_r(x) = P_{r-1}(x) + a_r \prod_{j=0}^{r-1} (x - x_j)$.
  - Coeficientes: $a_r = \frac{y_r - P_{r-1}(x_r)}{\prod_{j=0}^{r-1} (x_r - x_j)}$.
  - El numerador $y_r - P_{r-1}(x_r)$ cuantifica directamente el error cometido en la etapa anterior.
  - Permite agregar puntos de manera incremental preservando los términos previos.
- **Problema inverso (Interpolación inversa):**
  - Dado $y^*$, hallar $x^*$ tal que $f(x^*) = y^*$.
  - Método 1: Invertir variables $(y_i, x_i)$ y aplicar Lagrange o Parabólica Progresiva (requiere que $f$ sea estrictamente monótona).
  - Método 2: Ajustar polinomio directo $P_n(x)$ y resolver $P_n(x) - y^* = 0$ con métodos de raíces (bisección, Newton-Raphson).

---

## Fuentes

### Material bibliográfico de referencia obligatoria
- **Burden, R. L., & Faires, J. D. (2017).** *Análisis Numérico* (10ª ed.). Cengage Learning.
  - Ruta relativa: `Material Bibliografico\analisis-numerico-burden-faires-10ed.pdf`
  - *Aportes analizados:*
    - Capítulo 3: Interpolación y aproximación polinomial.
      - Sec. 3.1: Interpolación y el polinomio de Lagrange (Teorema 3.1 de Weierstrass, Teorema 3.2 de existencia y unicidad, Teorema 3.3 de error de interpolación; tabla 3.1 sobre el fracaso de los polinomios de grado alto).
      - Sec. 3.2: Aproximación de datos y método de Neville.
      - Sec. 3.3: Diferencias divididas (algoritmo de diferencias divididas, especialización hacia adelante y hacia atrás para valores equidistantes, operadores $\Delta$ y $\nabla$, coeficientes binomiales).
- **Chapra, S. C., & Canale, R. P. (2007).** *Métodos Numéricos para Ingenieros* (5ª ed.). McGraw-Hill.
  - Ruta relativa: `Material Bibliografico\Métodos Numéricos para Ingenieros 5ta edición.pdf`
  - *Aportes analizados:*
    - Capítulo 18: Interpolación.
      - Sec. 18.1: Polinomios de interpolación con diferencias divididas de Newton (Interpolación lineal, cuadrática y general; diferencias hacia adelante con paso constante).
      - Sec. 18.2: Polinomios de interpolación de Lagrange (Formulación algorítmica, ventajas y desventajas frente a Newton).
      - Sec. 18.3: Coeficientes de un polinomio de interpolación.
      - Sec. 18.4: Interpolación inversa (Comparación entre intercambio de variables y búsqueda de raíces sobre polinomios directos).
      - Sec. 18.5: Comentarios adicionales (datos igualmente espaciados, cuadro 18.2 y extrapolación).
      - Sec. 18.6: Interpolación mediante trazadores (*splines*): oscilaciones de los polinomios de grado alto y alternativa segmentaria.

### Material de la cátedra Métodos Computacionales (UNNE)
- **Presentaciones teóricas de clases:**
  - `Presentaciones de las clases\Tema 5 y 6\1. Interpolación_Newton Gregory.pdf` (El problema general, Taylor vs Interpolación, valores equidistantes, tablas de diferencias, fórmulas de Newton-Gregory ascendente y descendente, interpolación lineal y cuadrática).
  - `Presentaciones de las clases\Tema 5 y 6\2. Lagrange y Parabólica progresiva.pdf` (Valores no equidistantes, fórmula de Lagrange, interpolación parabólica progresiva con control de error en numeradores, interpolación inversa).
- **Ejercicios resueltos oficiales:**
  - `Ejercicios Resueltos\Ejercicios resueltos T5 y T6\Fórmulas de Newton Gregory.pdf` (Resolución paso a paso de Newton-Gregory ascendente para $x=0{,}35$ y descendente para $x=1{,}37$ con tabla de diferencias de orden 4).
  - `Ejercicios Resueltos\Ejercicios resueltos T5 y T6\Lagrange e Interpolación inversa.pdf` (Interpolación inversa lineal y cuadrática para el problema experimental de viscosidad del agua).
- **Guías de trabajos prácticos:**
  - `Prácticos\Tema 5 y 6\TP_5.pdf` (Guía oficial de trabajos prácticos de la cátedra para el Tema 5: problemas de censos de población, densidades de sodio y funciones trigonométricas).

> **Nota metodológica:** al igual que en la Unidad 7, la edición 7.ª de Burden & Faires incluida en el material es un escaneo de baja calidad; toda la numeración de secciones y ejemplos citada aquí proviene de la 10.ª ed. de Burden & Faires y de la 5.ª ed. de Chapra & Canale. La función de Runge $1/(1+25x^2)$ que aparece en el borrador es un **[complemento]** clásico, no una fórmula literal de esas ediciones.
