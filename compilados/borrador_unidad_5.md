# Borrador de Trabajo — Unidad 5: Interpolación Numérica

**Materia:** Métodos Computacionales / Métodos Numéricos  
**Carrera:** Licenciatura en Sistemas de Información (UNNE)  
**Rol del agente:** Investigador (Ronda 1)  
**Objetivo:** Recopilar, analizar y estructurar de manera exhaustiva todo el material disponible para el Tema 5, integrando el programa analítico de la cátedra, las presentaciones teóricas, las guías de trabajos prácticos, los ejercicios resueltos oficiales y el análisis crítico obligatorio de los libros de texto de referencia: *Burden & Faires (Análisis Numérico, 10ª edición)* y *Chapra & Canale (Métodos Numéricos para Ingenieros, 5ª edición)*.

---

## Alcance Oficial del Programa (Fuente de Verdad)

```text
Tema 5. INTERPOLACIÓN NUMÉRICA
El problema general. Valores equidistantes. 
Tablas de diferencias. Diferencias avanzadas y atrasadas. 
Fórmulas de Newton-Gregory ascendente y descendente. Interpolación lineal y cuadrática. Valores no equidistantes. 
Fórmula de Lagrange. Interpolación parabólica Progresiva. 
Problema inverso.
```

---

## 1. El problema general de la interpolación numérica

### 1.1 Definición, planteo y contexto de aplicación
En ciencia, ingeniería y sistemas de información es sumamente habitual enfrentarse a una función desconocida o excesivamente compleja $f(x)$ de la cual solo se dispone de un conjunto finito y discreto de $n+1$ puntos o valores tabulados:
$$
(x_0, y_0), (x_1, y_1), (x_2, y_2), \dots, (x_n, y_n)
$$
donde $y_i = f(x_i)$ para cada $i = 0, 1, \dots, n$, con todas las abscisas distintas entre sí ($x_i \ne x_j$ si $i \ne j$).

**El problema general de la interpolación:** Consiste en determinar una función sencilla, tratable analíticamente y computable de forma eficiente $\Phi(x)$ —denominada **función interpolante**— que coincida exactamente con los datos conocidos en cada uno de los nodos o puntos de apoyo:
$$
\Phi(x_i) = y_i, \quad \forall i = 0, 1, \dots, n
$$
Una vez obtenida $\Phi(x)$, se la utiliza para:
1. **Interpolar:** Estimar el valor aproximado de la función en puntos intermedios $x^*$ situados dentro del intervalo cubierto por los datos ($x_0 < x^* < x_n$).
2. **Extrapolar:** Estimar valores fuera del rango cubierto por los datos ($x^* < x_0$ o $x^* > x_n$), aunque esta práctica conlleva un riesgo de error sensiblemente mayor.
3. **Diferenciación e integración numérica:** Servir de base analítica para derivar e integrar funciones conocidas únicamente mediante tablas empíricas (Tema 6).

### 1.2 Por qué se eligen polinomios (Aproximación polinomial)
Aunque teóricamente se podrían utilizar funciones trigonométricas, exponenciales o racionales, la clase de funciones elegida por excelencia en métodos computacionales clásicos es la de los **polinomios algebraicos**:
$$
P_n(x) = a_n x^n + a_{n-1} x^{n-1} + \dots + a_1 x + a_0
$$
Las razones fundamentales (Burden & Faires, Cap. 3; Chapra & Canale, Cap. 18; Cátedra UNNE) son:
- **Teorema de Aproximación de Weierstrass:** Si $f(x)$ es continua en un intervalo cerrado $[a, b]$, para cualquier $\varepsilon > 0$ existe un polinomio $P(x)$ tal que $|f(x) - P(x)| < \varepsilon$ para todo $x \in [a, b]$. Los polinomios pueden aproximar cualquier función continua tan fielmente como se desee.
- **Sencillez algorítmica:** Los polinomios se evalúan, suman, multiplican, derivan e integran de manera directa y exacta mediante operaciones aritméticas elementales (sumas y multiplicaciones), siendo ideales para la implementación en computadoras.

### 1.3 Polinomios de Taylor frente a Polinomios de Interpolación
La cátedra de la UNNE y Burden & Faires realizan una comparación crítica inicial entre los polinomios de Taylor y los de interpolación:
- **Polinomios de Taylor:** Construyen una aproximación en torno a un **único punto base** $x_0$, requiriendo el conocimiento del valor de la función y de todas sus derivadas sucesivas en ese único punto:
  $$
  P_n(x) = \sum_{k=0}^n \frac{f^{(k)}(x_0)}{k!} (x - x_0)^k
  $$
  *Limitación:* Es una aproximación puramente **local**. Solo es muy precisa en una vecindad estrecha de $x_0$ y pierde exactitud rápidamente a medida que $x$ se aleja. Además, en datos tabulados o experimentales, las derivadas rara vez se conocen.
- **Polinomios de Interpolación:** Distribuyen la información a lo largo de **múltiples puntos** $x_0, x_1, \dots, x_n$ repartidos en todo el intervalo $[a, b]$. No exigen conocer derivadas, sino únicamente los valores de la función $y_i = f(x_i)$, logrando un ajuste equilibrado en todo el dominio analizado.

### 1.4 Teorema de Existencia y Unicidad del Polinomio Interpolador
Un resultado matemático nuclear (Burden & Faires, Teorema 3.2; Cátedra UNNE) establece:
> *«Dados $n+1$ puntos distintos $(x_0, y_0), (x_1, y_1), \dots, (x_n, y_n)$ con $x_i \ne x_j$, existe uno y solo un polinomio $P_n(x)$ de grado menor o igual a $n$ que satisface las condiciones de interpolación: $P_n(x_i) = y_i$ para todo $i = 0, 1, \dots, n$».*

**Demostración conceptual:**  
Si existieran dos polinomios distintos $P_n(x)$ y $Q_n(x)$ de grado $\le n$ que pasaran por los $n+1$ puntos, su diferencia $D(x) = P_n(x) - Q_n(x)$ sería un polinomio de grado a lo sumo $n$.  
Sin embargo, en cada nodo:
$$
D(x_i) = P_n(x_i) - Q_n(x_i) = y_i - y_i = 0, \quad \forall i = 0, 1, \dots, n
$$
Por lo tanto, $D(x)$ tendría al menos $n+1$ raíces distintas. Por el Teorema Fundamental del Álgebra, la única forma de que un polinomio de grado $\le n$ tenga $n+1$ raíces es que sea el polinomio idénticamente nulo: $D(x) \equiv 0 \implies P_n(x) \equiv Q_n(x)$.

**Corolario esencial para el alumno:** Las diversas fórmulas de interpolación que se estudiarán en esta unidad (Newton-Gregory ascendente, Newton-Gregory descendente, Lagrange, Parabólica Progresiva) son **distintas representaciones algebraicas del mismísimo polinomio único**. Si se desarrollan y simplifican algebraicamente los términos, todas conducen exactamente al mismo polinomio canónico. La diferencia radica exclusivamente en su conveniencia operativa, costo computacional y adaptación a los datos disponibles.

### 1.5 Limitaciones: Fenómeno de Runge y polinomios de grado alto
**Chapra & Canale** (Sec. 18.6, donde se motivan los *splines* por las oscilaciones de los polinomios de grado alto) y **Burden & Faires** (Sec. 3.1, tabla 3.1) advierten que aumentar indefinidamente el grado $n$ del polinomio interpolador no siempre mejora la aproximación global. Para nodos equidistantes, funciones suaves como la función de Runge **[complemento]**:
$$
f(x) = \frac{1}{1 + 25 x^2}, \quad x \in [-1, 1]
$$
presentan oscilaciones violentas y divergentes cerca de los extremos del intervalo cuando $n$ crece. Por ello, en la práctica profesional se prefieren polinomios de grado bajo a moderado ($n = 1, 2, 3$) o interpolación segmentaria (*splines*).

---

## 2. Valores equidistantes

### 2.1 Concepto y definición del espaciamiento constante
En muchas aplicaciones prácticas —como registros automáticos de sensores a intervalos regulares de tiempo, censos decenales, o muestreos espaciales uniformes— los valores de la variable independiente se encuentran separados por una distancia constante $h > 0$:
$$
x_{i+1} - x_i = h = \text{cte}, \quad \forall i = 0, 1, \dots, n-1
$$
donde $h$ se denomina **paso, intervalo de muestreo o espaciamiento de la tabla**.
Cualquier punto de la malla puede expresarse analíticamente respecto al punto base $x_0$ como:
$$
x_i = x_0 + i \cdot h, \quad i = 0, 1, \dots, n
$$

### 2.2 Transformación a la variable adimensional $u$
Cuando los puntos son equidistantes, es sumamente ventajoso introducir un cambio de variable que normaliza la escala espacial y adimensionaliza el problema.
Para un punto cualquiera $x$ en el que se desea interpolar:
1. **Respecto al origen de la tabla $x_0$ (utilizado en diferencias hacia adelante / ascendente):**
   $$
   u = \frac{x - x_0}{h} \iff x = x_0 + u \cdot h
   $$
   - Si $x = x_0 \implies u = 0$.
   - Si $x = x_1 \implies u = 1$.
   - Para interpolar entre $x_0$ y $x_1$, la variable auxiliar $u$ varía continuamente en el intervalo $0 < u < 1$.
2. **Respecto al final de la tabla $x_n$ (utilizado en diferencias hacia atrás / descendente):**
   $$
   u = \frac{x - x_n}{h} \iff x = x_n + u \cdot h
   $$
   - Si $x = x_n \implies u = 0$.
   - Si $x = x_{n-1} \implies u = -1$.
   - Para interpolar cerca del final de la tabla, $u$ toma valores negativos cercanos a 0 (por ejemplo, $u = -0{,}1$).

---

## 3. Tablas de diferencias

### 3.1 Operadores de diferencias finitas y construcción
Para trabajar con datos tabulados equidistantes, el cálculo numérico define operadores lineales sobre la secuencia de ordenadas $y_i = f(x_i)$:

1. **Operador Diferencia Hacia Adelante (Avanzada) $\Delta$:**
   - Diferencia de primer orden:
     $$
     \Delta y_i = y_{i+1} - y_i
     $$
   - Diferencia de segundo orden (diferencia de las diferencias de primer orden):
     $$
     \Delta^2 y_i = \Delta(\Delta y_i) = \Delta y_{i+1} - \Delta y_i = (y_{i+2} - y_{i+1}) - (y_{i+1} - y_i) = y_{i+2} - 2y_{i+1} + y_i
     $$
   - Diferencia de orden $k$ en general:
     $$
     \Delta^k y_i = \Delta^{k-1} y_{i+1} - \Delta^{k-1} y_i
     $$

2. **Propiedad binomial del operador de desplazamiento $E$:**
   Definiendo el operador de desplazamiento $E y_i = y_{i+1}$, se observa que $\Delta = E - I$. En consecuencia:
   $$
   \Delta^n y_0 = (E - I)^n y_0 = \sum_{k=0}^n (-1)^{n-k} \binom{n}{k} y_k
   $$
   lo que vincula directamente las diferencias finitas con los coeficientes binomiales de Newton.

### 3.2 Estructura y disposición de la tabla de diferencias
Las diferencias finitas se organizan en forma tabular triangular:

| $x$ | $y$ | $\Delta y$ | $\Delta^2 y$ | $\Delta^3 y$ | $\Delta^4 y$ |
|:---:|:---:|:---:|:---:|:---:|:---:|
| $x_0$ | $y_0$ | | | | |
| | | $\Delta y_0 = y_1 - y_0$ | | | |
| $x_1$ | $y_1$ | | $\Delta^2 y_0 = \Delta y_1 - \Delta y_0$ | | |
| | | $\Delta y_1 = y_2 - y_1$ | | $\Delta^3 y_0 = \Delta^2 y_1 - \Delta^2 y_0$ | |
| $x_2$ | $y_2$ | | $\Delta^2 y_1 = \Delta y_2 - \Delta y_1$ | | $\Delta^4 y_0 = \Delta^3 y_1 - \Delta^3 y_0$ |
| | | $\Delta y_2 = y_3 - y_2$ | | $\Delta^3 y_1 = \Delta^2 y_2 - \Delta^2 y_1$ | |
| $x_3$ | $y_3$ | | $\Delta^2 y_2 = \Delta y_3 - \Delta y_2$ | | |
| | | $\Delta y_3 = y_4 - y_3$ | | | |
| $x_4$ | $y_4$ | | | | |

### 3.3 Propiedad fundamental de las diferencias de un polinomio
Un teorema matemático fundamental (cátedra; Burden & Faires; Chapra & Canale) establece:
> *«Si una tabla de datos proviene exactamente de un polinomio algebraico de grado $m$, sus diferencias finitas de orden $m$ son estrictamente constantes ($\Delta^m y_i = \text{cte}$ para todo $i$), y todas las diferencias de orden superior a $m$ son idénticamente nulas: $\Delta^k y_i = 0$ para todo $k > m$».*

**Consecuencia práctica para el analista:** La tabla de diferencias permite identificar el grado subyacente de la función empírica observando en qué columna los valores se vuelven constantes (o fluctúan únicamente por el ruido de medición).

---

## 4. Diferencias avanzadas y atrasadas

### 4.1 Diferencias avanzadas (Hacia adelante / Progresivas)
Como se definió en la sección anterior, las diferencias avanzadas se orientan hacia el futuro de la tabla:
$$
\Delta y_i = y_{i+1} - y_i, \qquad \Delta^k y_i = \Delta^{k-1} y_{i+1} - \Delta^{k-1} y_i
$$
En la tabla de diferencias, forman una diagonal descendente hacia la derecha que parte desde $y_0$:
$$
y_0 \longrightarrow \Delta y_0 \longrightarrow \Delta^2 y_0 \longrightarrow \Delta^3 y_0 \longrightarrow \dots
$$
Estos son precisamente los coeficientes que alimentan la **Fórmula de Newton-Gregory Ascendente**.

### 4.2 Diferencias atrasadas (Hacia atrás / Regresivas)
El operador diferencia hacia atrás se denota mediante el símbolo nabla $\nabla$:
- Diferencia hacia atrás de primer orden:
  $$
  \nabla y_i = y_i - y_{i-1}
  $$
- Diferencia hacia atrás de segundo orden:
  $$
  \nabla^2 y_i = \nabla y_i - \nabla y_{i-1} = (y_i - y_{i-1}) - (y_{i-1} - y_{i-2}) = y_i - 2y_{i-1} + y_{i-2}
  $$
- Diferencia hacia atrás de orden $k$:
  $$
  \nabla^k y_i = \nabla^{k-1} y_i - \nabla^{k-1} y_{i-1}
  $$

### 4.3 Equivalencia numérica entre $\Delta$ y $\nabla$
Es crítico comprender que los operadores $\Delta$ y $\nabla$ representan las **mismas restas numéricas**, pero indexadas respecto a nodos de referencia distintos:
$$
\nabla y_i = \Delta y_{i-1}
$$
$$
\nabla^2 y_i = \Delta^2 y_{i-2}
$$
$$
\nabla^k y_n = \Delta^k y_{n-k}
$$
En la tabla de diferencias, las diferencias atrasadas respecto al último nodo $x_n$ forman la diagonal ascendente que termina en $y_n$:
$$
y_n \longleftarrow \nabla y_n \longleftarrow \nabla^2 y_n \longleftarrow \nabla^3 y_n \longleftarrow \dots
$$
Estos valores son los coeficientes directos de la **Fórmula de Newton-Gregory Descendente**.

---

## 5. Fórmulas de Newton-Gregory ascendente y descendente

### 5.1 Fórmula de Newton-Gregory Ascendente (Hacia adelante)

#### Deducción matemática
Se busca el polinomio interpolante $P_n(x)$ que pasa por los $n+1$ puntos equidistantes $(x_0, y_0), \dots, (x_n, y_n)$ con paso $h$.
Se propone la forma polinómica factorizada de Newton:
$$
P_n(x) = a_0 + a_1(x - x_0) + a_2(x - x_0)(x - x_1) + \dots + a_n(x - x_0)(x - x_1)\dots(x - x_{n-1})
$$
Imponiendo que $P_n(x_i) = y_i$:
- Para $x = x_0$: $P_n(x_0) = a_0 = y_0$.
- Para $x = x_1 = x_0 + h$: $y_1 = a_0 + a_1(h) \implies a_1 = \frac{y_1 - y_0}{h} = \frac{\Delta y_0}{1! h}$.
- Para $x = x_2 = x_0 + 2h$: $y_2 = y_0 + \frac{\Delta y_0}{h}(2h) + a_2(2h)(h) \implies a_2 = \frac{\Delta^2 y_0}{2! h^2}$.
- Por inducción completa:
  $$
  a_k = \frac{\Delta^k y_0}{k! \, h^k}
  $$

Sustituyendo los coeficientes $a_k$ y utilizando la variable normalizada $u = \frac{x - x_0}{h}$, los productos de factores se transforman:
$$
(x - x_0) = u \cdot h
$$
$$
(x - x_0)(x - x_1) = u h (u h - h) = h^2 u(u - 1)
$$
$$
(x - x_0)(x - x_1)\dots(x - x_{k-1}) = h^k u(u - 1)(u - 2)\dots(u - k + 1)
$$
Los términos $h^k$ en el numerador y denominador se cancelan exactamente, obteniéndose la célebre **Fórmula de Newton-Gregory Ascendente**:
$$
P_n(x) = y_0 + u \Delta y_0 + \frac{u(u-1)}{2!} \Delta^2 y_0 + \frac{u(u-1)(u-2)}{3!} \Delta^3 y_0 + \dots + \frac{u(u-1)\dots(u-n+1)}{n!} \Delta^n y_0
$$
Empleando la notación de coeficientes binomiales generalizados $\binom{u}{k} = \frac{u(u-1)\dots(u-k+1)}{k!}$:
$$
P_n(x) = \sum_{k=0}^n \binom{u}{k} \Delta^k y_0
$$

#### Dominio de aplicación óptimo
Esta fórmula utiliza los valores de la **cabecera (inicio)** de la tabla: $y_0, \Delta y_0, \Delta^2 y_0, \dots$. Por lo tanto, es la fórmula recomendada para interpolar valores de $x$ cercanos al inicio de la tabla ($x \approx x_0$).

---

### 5.2 Fórmula de Newton-Gregory Descendente (Hacia atrás)

#### Deducción matemática
Cuando el punto $x$ en el que se desea interpolar se encuentra ubicado cerca del **final de la tabla** ($x \approx x_n$), utilizar la fórmula ascendente resultaría ineficiente o imposible (ya que las diferencias hacia adelante sobrepasarían el límite inferior de la tabla).
Se toma como referencia el punto final $x_n$ y se plantea la variable auxiliar:
$$
u = \frac{x - x_n}{h} \iff x = x_n + u \cdot h
$$
Planteando el polinomio en términos de diferencias atrasadas $\nabla^k y_n$:
$$
P_n(x) = y_n + u \nabla y_n + \frac{u(u+1)}{2!} \nabla^2 y_n + \frac{u(u+1)(u+2)}{3!} \nabla^3 y_n + \dots + \frac{u(u+1)\dots(u+n-1)}{n!} \nabla^n y_n
$$
O en términos de coeficientes binomiales:
$$
P_n(x) = \sum_{k=0}^n (-1)^k \binom{-u}{k} \nabla^k y_n
$$

#### Dominio de aplicación óptimo
Se utiliza cuando $x$ está en la proximidad del extremo final de los datos ($x \approx x_n$) o cuando se desea realizar una **extrapolación hacia adelante** inmediatamente posterior al último punto tabulado.

---

### 5.3 Ejemplo resuelto de cátedra (Newton-Gregory Ascendente y Descendente)
Tomado del archivo oficial de trabajos resueltos de la cátedra UNNE (*Fórmulas de Newton Gregory.pdf*):
Dada la tabla de valores equidistantes con paso $h = 0{,}3$:

| $i$ | $x_i$ | $y_i = f(x_i)$ |
|:---:|:---:|:---:|
| 0 | 0,2 | 0,258 |
| 1 | 0,5 | 2,535 |
| 2 | 0,8 | 4,902 |
| 3 | 1,1 | 6,722 |
| 4 | 1,4 | 10,704 |

#### Construcción de la tabla de diferencias avanzadas:
- **Columna $\Delta y$:**
  - $\Delta y_0 = 2{,}535 - 0{,}258 = 2{,}277$
  - $\Delta y_1 = 4{,}902 - 2{,}535 = 2{,}367$
  - $\Delta y_2 = 6{,}722 - 4{,}902 = 1{,}820$
  - $\Delta y_3 = 10{,}704 - 6{,}722 = 3{,}982$
- **Columna $\Delta^2 y$:**
  - $\Delta^2 y_0 = 2{,}367 - 2{,}277 = 0{,}090$
  - $\Delta^2 y_1 = 1{,}820 - 2{,}367 = -0{,}547$
  - $\Delta^2 y_2 = 3{,}982 - 1{,}820 = 2{,}162$
- **Columna $\Delta^3 y$:**
  - $\Delta^3 y_0 = -0{,}547 - 0{,}090 = -0{,}637$
  - $\Delta^3 y_1 = 2{,}162 - (-0{,}547) = 2{,}709$
- **Columna $\Delta^4 y$:**
  - $\Delta^4 y_0 = 2{,}709 - (-0{,}637) = 3{,}346$

Tabla completa de diferencias:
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

#### Caso a): Interpolación con Newton-Gregory Ascendente para $x = 0{,}35$
Como $x = 0{,}35$ se encuentra cerca del inicio ($x_0 = 0{,}2$):
$$
u = \frac{x - x_0}{h} = \frac{0{,}35 - 0{,}2}{0{,}3} = \frac{0{,}15}{0{,}3} = 0{,}5
$$
Fórmula ascendente de orden 4:
$$
P(0{,}35) = y_0 + u \Delta y_0 + \frac{u(u-1)}{2!} \Delta^2 y_0 + \frac{u(u-1)(u-2)}{3!} \Delta^3 y_0 + \frac{u(u-1)(u-2)(u-3)}{4!} \Delta^4 y_0
$$
Sustituyendo los coeficientes de la diagonal superior:
- Término 0: $0{,}258$
- Término 1: $(0{,}5)(2{,}277) = 1{,}1385$
- Término 2: $\frac{0{,}5(0{,}5 - 1)}{2} (0{,}090) = \frac{-0{,}25}{2} (0{,}090) = -0{,}01125$
- Término 3: $\frac{0{,}5(-0{,}5)(-1{,}5)}{6} (-0{,}637) = \frac{0{,}375}{6} (-0{,}637) = -0{,}0398125$
- Término 4: $\frac{0{,}5(-0{,}5)(-1{,}5)(-2{,}5)}{24} (3{,}346) = \frac{-0{,}9375}{24} (3{,}346) = -0{,}130703125$

Sumando todos los términos:
$$
P(0{,}35) = 0{,}258 + 1{,}1385 - 0{,}01125 - 0{,}0398125 - 0{,}130703125 = \mathbf{1{,}214734375}
$$

#### Caso b): Interpolación con Newton-Gregory Descendente para $x = 1{,}37$
Como $x = 1{,}37$ está cerca del final ($x_n = 1{,}4$):
$$
u = \frac{x - x_n}{h} = \frac{1{,}37 - 1{,}4}{0{,}3} = \frac{-0{,}03}{0{,}3} = -0{,}1
$$
Los coeficientes de la diagonal inferior son:  
$y_n = 10{,}704$, $\nabla y_n = \Delta y_3 = 3{,}982$, $\nabla^2 y_n = \Delta^2 y_2 = 2{,}162$, $\nabla^3 y_n = \Delta^3 y_1 = 2{,}709$, $\nabla^4 y_n = \Delta^4 y_0 = 3{,}346$.

Fórmula descendente de orden 4:
$$
P(1{,}37) = y_n + u \nabla y_n + \frac{u(u+1)}{2!} \nabla^2 y_n + \frac{u(u+1)(u+2)}{3!} \nabla^3 y_n + \frac{u(u+1)(u+2)(u+3)}{4!} \nabla^4 y_n
$$
Evaluando con $u = -0{,}1$:
- Término 0: $10{,}704$
- Término 1: $(-0{,}1)(3{,}982) = -0{,}3982$
- Término 2: $\frac{(-0{,}1)(0{,}9)}{2} (2{,}162) = -0{,}045(2{,}162) = -0{,}09729$
- Término 3: $\frac{(-0{,}1)(0{,}9)(1{,}9)}{6} (2{,}709) = \frac{-0{,}171}{6} (2{,}709) = -0{,}0772065$
- Término 4: $\frac{(-0{,}1)(0{,}9)(1{,}9)(2{,}9)}{24} (3{,}346) = \frac{-0{,}4959}{24} (3{,}346) = -0{,}0691367$

Sumando los términos:
$$
P(1{,}37) = 10{,}704 - 0{,}3982 - 0{,}09729 - 0{,}0772065 - 0{,}0691367 = \mathbf{10{,}0621668}
$$
Resultado coincidente de manera exacta con el ejercicio resuelto de la cátedra UNNE.

---

## 6. Interpolación lineal y cuadrática

### 6.1 Interpolación lineal
La interpolación lineal es el caso más elemental: consiste en unir dos puntos contiguos $(x_0, y_0)$ y $(x_1, y_1)$ mediante un segmento de recta.
Truncando la fórmula de Newton-Gregory en diferencias de primer orden:
$$
P_1(x) = y_0 + u \Delta y_0 = y_0 + \frac{x - x_0}{h} (y_1 - y_0) = y_0 + \frac{y_1 - y_0}{x_1 - x_0} (x - x_0)
$$
- **Pendiente de la recta:** $m = \frac{y_1 - y_0}{x_1 - x_0} = \frac{\Delta y_0}{h}$.
- **Costo computacional:** Mínimo (2 restas, 1 división, 1 multiplicación y 1 suma).
- **Limitación:** Asume comportamiento estrictamente lineal. Si la curvatura real de la función es pronunciada o $h$ es grande, el error de truncamiento lineal resulta significativo.

### 6.2 Interpolación cuadrática (Parabólica)
Si los datos presentan curvatura evidente, se toman tres puntos consecutivos $(x_0, y_0), (x_1, y_1), (x_2, y_2)$ y se ajusta una parábola de segundo grado:
$$
P_2(x) = y_0 + u \Delta y_0 + \frac{u(u-1)}{2!} \Delta^2 y_0
$$
- Incorpora la aceleración o concavidad local mediante la diferencia de segundo orden $\Delta^2 y_0$.
- Reduce sustancialmente el error respecto a la aproximación lineal sin introducir las oscilaciones numéricas de polinomios de orden elevado.

### 6.3 Ejemplo comparativo (Chapra & Canale, Cap. 18; Cátedra UNNE)
Aproximación de $\ln(2)$ a partir de valores tabulados de la función $f(x) = \ln(x)$:
- Valor exacto: $\ln(2) \approx 0{,}693147$.
1. **Interpolación lineal entre $x_0 = 1$ ($\ln(1) = 0$) y $x_1 = 4$ ($\ln(4) \approx 1{,}386294$):**
   $$
   P_1(2) = 0 + \frac{1{,}386294 - 0}{4 - 1}(2 - 1) = \frac{1{,}386294}{3} = 0{,}462098
   $$
   Error relativo porcentual: $\varepsilon_t = \left|\frac{0{,}693147 - 0{,}462098}{0{,}693147}\right| \times 100\% \approx 33{,}3\%$.
2. **Interpolación cuadrática incorporando $x_2 = 6$ ($\ln(6) \approx 1{,}791759$):**
   Al ajustar la parábola de segundo grado, la estimación mejora drásticamente a $P_2(2) \approx 0{,}565844$, reduciendo el error relativo a la mitad.

---

## 7. Valores no equidistantes

### 7.1 Origen práctico de los datos no equidistantes
En experimentos de laboratorio, mediciones meteorológicas con pérdida de datos, cinemática de vehículos con muestreos por eventos o datos censales históricos, los valores de $x$ casi nunca presentan espaciamiento uniforme:
$$
h_i = x_{i+1} - x_i \ne \text{cte}
$$
En este contexto:
- No existe un paso único $h$.
- Las diferencias ordinarias $\Delta y_i$ ya no reflejan fielmente las derivadas de la función, pues no ponderan la distancia entre las abscisas.
- **Consecuencia metodológica:** Las fórmulas de Newton-Gregory **no pueden aplicarse**. Se requieren fórmulas generales diseñadas específicamente para nodos con espaciamiento arbitrario.

Las dos herramientas canónicas estudiadas en la cátedra son:
1. La **Fórmula de Lagrange** (Sección 8).
2. La **Interpolación Parabólica Progresiva** (Sección 9), emparentada con las diferencias divididas de Newton.

---

## 8. Fórmula de Lagrange

### 8.1 Deducción a partir de los polinomios base
Sea un conjunto de $n+1$ puntos $(x_0, y_0), (x_1, y_1), \dots, (x_n, y_n)$ con abscisas arbitrarias distintas.
Se propone expresar el polinomio interpolador $P_n(x)$ como una combinación lineal ponderada de las ordenadas conocidas $y_k$:
$$
P_n(x) = \sum_{k=0}^n y_k L_{n,k}(x) = y_0 L_{n,0}(x) + y_1 L_{n,1}(x) + \dots + y_n L_{n,n}(x)
$$
donde cada $L_{n,k}(x)$ es un polinomio de grado $n$ denominado **polinomio base o coeficiente fundamental de Lagrange**.

Para satisfacer la condición $P_n(x_i) = y_i$ para todo $i = 0, \dots, n$, los polinomios base deben cumplir la **propiedad de la delta de Kronecker**:
$$
L_{n,k}(x_i) = \delta_{ki} = \begin{cases} 1 & \text{si } i = k \\ 0 & \text{si } i \ne k \end{cases}
$$

Para que $L_{n,k}(x)$ se anule en todos los nodos $x_j$ excepto en $x_k$, debe contener en su numerador el producto de los factores lineales $(x - x_j)$ para todo $j \ne k$:
$$
\text{Numerador} = \prod_{\substack{j=0 \\ j \ne k}}^n (x - x_j) = (x - x_0)\dots(x - x_{k-1})(x - x_{k+1})\dots(x - x_n)
$$
Para que valga exactamente 1 cuando $x = x_k$, se normaliza dividiendo por ese mismo producto evaluado en $x_k$:
$$
L_{n,k}(x) = \prod_{\substack{j=0 \\ j \ne k}}^n \frac{x - x_j}{x_k - x_j}
$$
Sustituyendo en la combinación lineal, se obtiene la **Fórmula de Lagrange**:
$$
P_n(x) = \sum_{k=0}^n y_k \left[ \prod_{\substack{j=0 \\ j \ne k}}^n \frac{x - x_j}{x_k - x_j} \right]
$$

### 8.2 Forma de cálculo alternativa (Presentación de cátedra UNNE)
La cátedra destaca que en aplicaciones manuales o computacionales es sumamente cómodo dividir ambos miembros por el producto total $\Pi(x) = (x - x_0)(x - x_1)\dots(x - x_n)$:
$$
\frac{P_n(x)}{\prod_{j=0}^n (x - x_j)} = \sum_{k=0}^n \frac{y_k}{(x - x_k) \prod_{\substack{j=0 \\ j \ne k}}^n (x_k - x_j)}
$$
Esta formulación evita expandir simbólicamente los polinomios del numerador y reduce el cálculo numérico a sumas de productos escalares evaluados en el punto específico $x$.

### 8.3 Teorema del error de interpolación de Lagrange (Burden & Faires, Sec. 3.1)
Un aporte teórico fundamental formalizado por **Burden & Faires** (Teorema 3.3) es la expresión analítica exacta del error de truncamiento cometido al interpolar mediante Lagrange:
Si $f \in C^{n+1}[a, b]$ y $x_0, x_1, \dots, x_n$ son puntos distintos en $[a, b]$, entonces para cada $x \in [a, b]$ existe un número $\xi(x) \in (a, b)$ tal que:
$$
f(x) - P_n(x) = \frac{f^{(n+1)}(\xi(x))}{(n+1)!} \prod_{i=0}^n (x - x_i)
$$
- Esta fórmula guarda una analogía perfecta con el término del residuo de Taylor, pero sustituyendo $(x - x_0)^{n+1}$ por el polinomio nodal $\prod (x - x_i)$.
- Si la derivada $(n+1)$-ésima está acotada por una constante $M$, el error queda acotado por:
  $$
  |f(x) - P_n(x)| \le \frac{\max_{\xi} |f^{(n+1)}(\xi)|}{(n+1)!} \left| \prod_{i=0}^n (x - x_i) \right|
  $$

### 8.4 Ventajas y desventajas de la fórmula de Lagrange
- **Ventajas:**
  - Estructura matemática sumamente estética y transparente.
  - No requiere que los puntos sean equidistantes ni exige construir tablas previas de diferencias.
  - Muy fácil de codificar en algoritmos simples para un grado $n$ prefijado.
- **Desventajas críticas (Cátedra UNNE; Chapra & Canale):**
  - **Falta de adaptabilidad dinámica:** Todos los polinomios base $L_{n,k}(x)$ dependen del grado total $n$ y del conjunto completo de nodos. Si se agrega un nuevo dato experimental $(x_{n+1}, y_{n+1})$, **se debe rehacer el cálculo íntegramente desde el principio**, ya que todos los denominadores y numeradores cambian.
  - **Evaluación opaca del error:** No permite conocer término a término cuánto aporta cada nuevo punto a la precisión del cálculo.

---

## 9. Interpolación parabólica progresiva

### 9.1 Fundamento teórico y objetivo del método
La interpolación parabólica progresiva (desarrollada exhaustivamente en la cátedra UNNE y emparentada con la formulación en diferencias divididas de Newton) se diseñó expresamente para resolver las dos grandes deficiencias de Lagrange:
1. Permitir incorporar nuevos puntos de datos sucesivamente sin descartar los cálculos previos.
2. Proporcionar **término a término una estimación directa de la precisión ganada y del error cometido** hasta ese momento.

### 9.2 Deducción matemática recursiva
Se adopta la forma polinómica escalonada de Newton:
$$
P_n(x) = a_0 + a_1(x - x_0) + a_2(x - x_0)(x - x_1) + \dots + a_n(x - x_0)\dots(x - x_{n-1})
$$

#### Orden 0:
Se exige que pase por el primer punto $(x_0, y_0)$:
$$
P_0(x) = y_0 \implies a_0 = y_0
$$

#### Orden 1:
Se agrega el punto $(x_1, y_1)$ y se impone que el polinomio lineal $P_1(x) = P_0(x) + a_1(x - x_0)$ pase por él:
$$
y_1 = P_0(x_1) + a_1(x_1 - x_0) \implies a_1 = \frac{y_1 - P_0(x_1)}{x_1 - x_0}
$$
**Observación fundamental de la cátedra:**  
El numerador de $a_1$, es decir:
$$
E_0(x_1) = y_1 - P_0(x_1) = y_1 - y_0
$$
representa **el error exacto que se habría cometido si se utilizara el polinomio de orden cero $P_0$ para predecir el valor en $x_1$**.

#### Orden 2:
Se exige que pase además por $(x_2, y_2)$ con $P_2(x) = P_1(x) + a_2(x - x_0)(x - x_1)$:
$$
y_2 = P_1(x_2) + a_2(x_2 - x_0)(x_2 - x_1) \implies a_2 = \frac{y_2 - P_1(x_2)}{(x_2 - x_0)(x_2 - x_1)}
$$
Nuevamente, el numerador $y_2 - P_1(x_2)$ es el error cometido al estimar $x_2$ mediante el polinomio de orden uno $P_1$.

#### Orden general $r$:
De forma recursiva, para cualquier orden $r \le n$:
$$
P_r(x) = P_{r-1}(x) + a_r \prod_{j=0}^{r-1} (x - x_j)
$$
con coeficientes calculados mediante:
$$
a_r = \frac{y_r - P_{r-1}(x_r)}{\prod_{j=0}^{r-1} (x_r - x_j)}
$$
El numerador indica, etapa por etapa, la magnitud del error residual corregido por el nuevo término.

### 9.3 Comparación estructural: Lagrange frente a Parabólica Progresiva
La cátedra sintetiza la comparación en dos contrastes mayores:
1. **Grado de los términos:** En Lagrange, todos los términos tienen simultáneamente el grado máximo $n$. En la Parabólica Progresiva, los términos crecen progresivamente en grado ($0, 1, 2, \dots, n$).
2. **Evaluación y refinamiento del error:** En Lagrange, si se requiere mayor precisión agregando un nodo, hay que reiniciar todo el cómputo. En la Parabólica Progresiva, simplemente se añade un nuevo término proporcional a $a_{n+1} \prod_{j=0}^n (x - x_j)$, preservando íntegramente los términos ya calculados.

### 9.4 Ejemplo resuelto de cátedra (Interpolación Parabólica Progresiva)
Tomado de las diapositivas oficiales de la clase (*2. Lagrange y Parabólica progresiva.pdf*):
Dada la tabla de datos no equidistantes:

| $i$ | $x_i$ | $y_i$ |
|:---:|:---:|:---:|
| 0 | 0 | 63 |
| 1 | 5 | 89 |
| 2 | 15 | 173 |
| 3 | 30 | 429 |
| 4 | 50 | 963 |

Se pide calcular el valor correspondiente a $x = 10$ indicando la precisión lograda en cada etapa:

1. **Etapa 0 (Orden cero):**
   - $a_0 = y_0 = 63$
   - $P_0(x) = 63$
   - Evaluación en $x = 10$: $P_0(10) = \mathbf{63}$.
2. **Etapa 1 (Orden uno):**
   - $a_1 = \frac{y_1 - P_0(x_1)}{x_1 - x_0} = \frac{89 - 63}{5 - 0} = \frac{26}{5} = 5{,}2$
   - $P_1(x) = 63 + 5{,}2 x$
   - Evaluación en $x = 10$: $P_1(10) = 63 + 5{,}2(10) = 63 + 52 = \mathbf{115}$.
3. **Etapa 2 (Orden dos):**
   - Evaluamos $P_1$ en $x_2 = 15$: $P_1(15) = 63 + 5{,}2(15) = 63 + 78 = 141$.
   - Numerador de error: $y_2 - P_1(x_2) = 173 - 141 = 32$.
   - Denominador: $(x_2 - x_0)(x_2 - x_1) = (15 - 0)(15 - 5) = 15 \times 10 = 150$.
   - $a_2 = \frac{32}{150} \approx 0{,}2133$ (la cátedra redondea a $0{,}21$).
   - $P_2(x) = 63 + 5{,}2 x + 0{,}21 x (x - 5)$
   - Evaluación en $x = 10$:  
     $P_2(10) = 115 + 0{,}21(10)(10 - 5) = 115 + 0{,}21(50) = 115 + 10{,}5 = \mathbf{125{,}5}$.
4. **Etapa 3 (Orden tres):**
   - Evaluamos $P_2$ en $x_3 = 30$: $P_2(30) = 63 + 5{,}2(30) + 0{,}21(30)(25) = 63 + 156 + 157{,}5 = 376{,}5$.
   - Numerador de error: $y_3 - P_2(x_3) = 429 - 376{,}5 = 52{,}5$.
   - Denominador: $(30 - 0)(30 - 5)(30 - 15) = 30 \times 25 \times 15 = 11250$.
   - $a_3 = \frac{52{,}5}{11250} \approx 0{,}004667$ (la cátedra redondea a $0{,}0047$).
   - $P_3(x) = P_2(x) + 0{,}0047 x (x - 5)(x - 15)$
   - Evaluación en $x = 10$:  
     $P_3(10) = 125{,}5 + 0{,}0047(10)(5)(-5) = 125{,}5 - 1{,}175 = \mathbf{124{,}325}$.

**Evolución progresiva de la aproximación:**
$$
P_0(10) = 63 \longrightarrow P_1(10) = 115 \longrightarrow P_2(10) = 125{,}5 \longrightarrow P_3(10) = 124{,}325
$$
Se visualiza cómo los aportes se van reduciendo ($+52 \to +10{,}5 \to -1{,}175$), reflejando la convergencia hacia el valor estabilizado.

---

## 10. Problema inverso (Interpolación inversa)

### 10.1 Planteo conceptual del problema
La interpolación directa resuelve el problema de encontrar el valor de la función dependiente $y^* = f(x^*)$ dado un valor conocido de la variable independiente $x^*$.
**El problema inverso:** Consiste en determinar el valor desconocido de la variable independiente $x^*$ correspondiente a un valor prefijado de la función dependiente $y^*$:
$$
\text{Dado } y^*, \quad \text{hallar } x^* \quad \text{tal que } f(x^*) = y^*
$$

### 10.2 Estrategias de resolución
Existen dos métodos numéricos principales para resolver este problema:

#### Método 1: Inversión de roles de variables (Intercambio en la tabla)
- **Procedimiento:** Se intercambian los papeles de las columnas $x$ e $y$ en la tabla de datos, tratando a $x$ como la variable dependiente y a $y$ como la variable independiente:
  $$
  x = f^{-1}(y) = g(y)
  $$
- **Condición matemática necesaria:** La función $y = f(x)$ debe ser **estrictamente monótona** (creciente o decreciente) en el intervalo analizado. Si la función no fuera monótona, existirían múltiples valores de $x$ para un mismo $y$, haciendo que la relación inversa no sea una función univaluada.
- **Fórmula a utilizar:** Como los valores de $y$ casi nunca son equidistantes (aun cuando los $x$ originales lo fueran), **es obligatorio utilizar métodos para datos no equidistantes**: Lagrange o Interpolación Parabólica Progresiva aplicados directamente sobre los pares $(y_i, x_i)$ evaluados en $y^*$.

#### Método 2: Búsqueda de raíces sobre el polinomio directo (Chapra & Canale, Sec. 18.4)
- **Procedimiento:** Se construye primero el polinomio de interpolación directa habitual $P_n(x) \approx f(x)$ utilizando los métodos estándar (Newton-Gregory o Lagrange).
- Luego se plantea la ecuación:
  $$
  P_n(x) - y^* = 0
  $$
  y se resuelve para $x$ utilizando los métodos de búsqueda de raíces estudiados en la Unidad 3 (bisección, falsa posición o Newton-Raphson).
- **Ventaja:** No exige que la función sea estrictamente monótona en todo el intervalo, permitiendo identificar físicamente todas las raíces reales que alcanzan el valor $y^*$.

### 10.3 Ejemplo resuelto de cátedra (Interpolación Inversa)
Tomado del Trabajo Práctico N° 5 / Ejercicio resuelto de cátedra:
Se mide experimentalmente la viscosidad del agua $y$ en función de la temperatura $x$:

| Temperatura $x$ (°C) | Viscosidad $y$ |
|:---:|:---:|
| 0 | 1,792 |
| 5 | 1,519 |
| 10 | 1,308 |
| 15 | 1,140 |

Se desea determinar a qué temperatura $x^*$ el agua alcanza una viscosidad de $y^* = 1{,}702$ mediante interpolación inversa lineal y cuadrática.

#### 1. Interpolación inversa lineal:
El valor $y^* = 1{,}702$ se encuentra comprendido entre $y_0 = 1{,}792$ ($x_0 = 0$) y $y_1 = 1{,}519$ ($x_1 = 5$).
Aplicando la fórmula lineal intercambiando variables:
$$
x(y) = x_0 + \frac{x_1 - x_0}{y_1 - y_0} (y - y_0)
$$
Sustituyendo los datos:
$$
x(1{,}702) = 0 + \frac{5 - 0}{1{,}519 - 1{,}792} (1{,}702 - 1{,}792) = \frac{5}{-0{,}273} (-0{,}090) = \frac{0{,}450}{0{,}273} \approx \mathbf{1{,}648 \text{ °C}}
$$

#### 2. Interpolación inversa cuadrática:
Se toman los tres primeros puntos $(y_0, x_0) = (1{,}792; 0)$, $(y_1, x_1) = (1{,}519; 5)$ y $(y_2, x_2) = (1{,}308; 10)$ y se aplica la fórmula de Lagrange o Parabólica Progresiva tratando a $y$ como variable independiente:
$$
x(y) = x_0 \frac{(y - y_1)(y - y_2)}{(y_0 - y_1)(y_0 - y_2)} + x_1 \frac{(y - y_0)(y - y_2)}{(y_1 - y_0)(y_1 - y_2)} + x_2 \frac{(y - y_0)(y - y_1)}{(y_2 - y_0)(y_2 - y_1)}
$$
Dado que $x_0 = 0$, el primer término se anula:
- Término 1:
  $$
  5 \cdot \frac{(1{,}702 - 1{,}792)(1{,}702 - 1{,}308)}{(1{,}519 - 1{,}792)(1{,}519 - 1{,}308)} = 5 \cdot \frac{(-0{,}090)(0{,}394)}{(-0{,}273)(0{,}211)} = 5 \cdot \frac{-0{,}03546}{0{,}057603} = 5 \cdot (-0{,}6156) \approx -3{,}078 \text{ (con signos de denominador)}
  $$
  Evaluando con precisión los signos:
  - $(y_1 - y_0) = -0{,}273$
  - $(y_1 - y_2) = +0{,}211$
  - Denominador $= (-0{,}273)(+0{,}211) = -0{,}057603$
  - Numerador $= (-0{,}090)(+0{,}394) = -0{,}035460$
  - Cociente $= \frac{-0{,}035460}{-0{,}057603} = +0{,}61559$
  - Contribución: $5 \times 0{,}61559 = \mathbf{3{,}078}$
- Término 2:
  - $(y_2 - y_0) = 1{,}308 - 1{,}792 = -0{,}484$
  - $(y_2 - y_1) = 1{,}308 - 1{,}519 = -0{,}211$
  - Denominador $= (-0{,}484)(-0{,}211) = +0{,}102124$
  - Numerador $= (1{,}702 - 1{,}792)(1{,}702 - 1{,}519) = (-0{,}090)(+0{,}183) = -0{,}016470$
  - Cociente $= \frac{-0{,}016470}{+0{,}102124} = -0{,}16127$
  - Contribución: $10 \times (-0{,}16127) = \mathbf{-1{,}613}$

Sumando las contribuciones:
$$
x(1{,}702) = 0 + 3{,}078 - 1{,}613 = \mathbf{1{,}465 \text{ °C}}
$$
Se aprecia cómo el refinamiento cuadrático corrige la curvatura de la viscosidad frente a la aproximación lineal ($1{,}648 \text{ °C} \to 1{,}465 \text{ °C}$).

---

## 11. Cobertura del programa (Tabla de control exhaustiva)

| Punto del programa | Estado | Aporte de cátedra (presentaciones, ejercicios, TP) | Aporte de Burden & Faires (10ª ed.) | Aporte de Chapra & Canale (5ª ed.) |
|---|---|---|---|---|
| **El problema general.** | Cubierto | Definición formal de interpolante $\Phi(x_i)=y_i$. Comparación con Taylor (aproximación global multivariable vs local univariable). Teorema de unicidad del polinomio interpolador. Limitaciones y oscilaciones. | Teorema de Weierstrass. Existencia y unicidad formal (Teorema 3.2). Estudio analítico de polinomios de interpolación como aproximadores continuos (Sec. 3.1). | Motivación aplicada en ingeniería. Comparación de ajuste de curvas (regresión vs interpolación). Fenómeno de Runge en órdenes altos (Cap. 18, Sec. 18.6). |
| **Valores equidistantes.** | Cubierto | Definición de paso constante $h = x_{i+1}-x_i$. Transformación a variable adimensional $u = (x-x_0)/h$ para avance y $u = (x-x_n)/h$ para retroceso. | Formulación en diferencias hacia adelante y hacia atrás. Simplificación del producto de términos lineales a factoriales continuos (Sec. 3.3). | Representación gráfica en ingeniería. Uso de variables adimensionales normalizadas en tablas de diferencias (Sec. 18.1). |
| **Tablas de diferencias.** | Cubierto | Definición recursiva de diferencias de orden $k$. Propiedad de anulación para polinomios de grado $m$. Construcción tabular triangular detallada. | Operadores formales de cálculo en diferencias finitas. Vínculo con el operador desplazamiento $E$ y coeficientes binomiales (Sec. 3.3). | Construcción algorítmica de matrices de diferencias hacia adelante. Propiedades computacionales (Sec. 18.1). |
| **Diferencias avanzadas y atrasadas.** | Cubierto | Definiciones $\Delta y_i = y_{i+1}-y_i$ y $\nabla y_i = y_i - y_{i-1}$. Equivalencia de magnitudes $\nabla^k y_n = \Delta^k y_{n-k}$. Orientación en diagonales de la tabla. | Operadores $\Delta$ y $\nabla$. Expresión de diferencias en términos de valores nodales (Sec. 3.3). | Diferenciación práctica de la dirección de búsqueda según la cercanía a los bordes de la tabla (Sec. 18.1). |
| **Fórmulas de Newton-Gregory ascendente y descendente.** | Cubierto | Deducción formal completa a partir de coeficientes $a_k$. Expresiones en términos de $u$ y coeficientes binomiales. Ejemplos completos de la cátedra para $x=0{,}35$ y $x=1{,}37$. | Deducción algorítmica y forma estándar de Newton hacia adelante y hacia atrás con diferencias finitas (Sec. 3.3). | Fórmulas de Newton con diferencias finitas para datos con espaciamiento constante (Sec. 18.1). |
| **Interpolación lineal y cuadrática.** | Cubierto | Truncamiento a primer y segundo orden. Interpretación geométrica de rectas y parábolas secantes. Ejemplo de estimación de $\ln(2)$ con análisis de error. | Polinomios lineales y cuadráticos de Lagrange/Newton. Cotas de error analíticas correspondientes (Sec. 3.1). | Desarrollo detallado de interpolación lineal y cuadrática de Newton con ejemplos de ingeniería (Sec. 18.1.1, 18.1.2). |
| **Valores no equidistantes.** | Cubierto | Origen experimental. Inaplicabilidad de fórmulas de paso constante $h$. Justificación de la necesidad de métodos para nodos arbitrarios. | Planteo general de interpolación en nodos arbitrarios $x_0 < x_1 < \dots < x_n$ (Sec. 3.1, 3.3). | Análisis de datos experimentales de laboratorio con muestreo irregular (Cap. 18). |
| **Fórmula de Lagrange.** | Cubierto | Deducción a partir de polinomios base $L_{n,k}(x)$ y delta de Kronecker $\delta_{ki}$. Forma de cálculo alternativa dividiendo por $\prod(x-x_j)$. Ventajas y desventajas. | Deducción rigurosa y Teorema del error de interpolación de Lagrange (Teorema 3.3). Acotación de derivadas (Sec. 3.1). | Formulación algorítmica de Lagrange, comparación con Newton y análisis de costo computacional (Sec. 18.2). |
| **Interpolación parabólica Progresiva.** | Cubierto | Deducción recursiva $P_r(x) = P_{r-1}(x) + a_r \prod(x-x_j)$. Interpretación del numerador como error cometido en la etapa previa. Ejemplo resuelto completo de cátedra ($x=10$). | Marco teórico equivalente de diferencias divididas de Newton con construcción incremental término a término (Sec. 3.3). | Enfoque incremental de polinomios de Newton: cómo añadir términos de orden superior sin recalcular términos previos (Sec. 18.1.3). |
| **Problema inverso.** | Cubierto | Planteo $f(x^*)=y^*$. Método 1: intercambio de variables $(y_i, x_i)$ y condición de monotonía. Método 2: búsqueda de raíces sobre $P_n(x)-y^*=0$. Ejemplo de viscosidad de cátedra. | Tratamiento implícito mediante inversión de funciones y búsqueda de ceros de polinomios interpolantes (Cap. 2 y 3). | Sección dedicada: Interpolación inversa (Sec. 18.4), contrastando la inversión de variables frente a métodos de raíces. |

---

## 12. Fuentes consultadas y analizadas

1. **Cátedra Métodos Computacionales (UNNE):**
   - `Presentaciones de las clases\Tema 5 y 6\1. Interpolación_Newton Gregory.pdf` (El problema general, Taylor vs Interpolación, valores equidistantes, tablas de diferencias, fórmulas de Newton-Gregory ascendente y descendente, interpolación lineal y cuadrática).
   - `Presentaciones de las clases\Tema 5 y 6\2. Lagrange y Parabólica progresiva.pdf` (Valores no equidistantes, fórmula de Lagrange, interpolación parabólica progresiva con análisis de errores término a término, interpolación inversa).
   - `Ejercicios Resueltos\Ejercicios resueltos T5 y T6\Fórmulas de Newton Gregory.pdf` (Resolución paso a paso de Newton-Gregory ascendente para $x=0{,}35$ y descendente para $x=1{,}37$ con tabla de diferencias de orden 4).
   - `Ejercicios Resueltos\Ejercicios resueltos T5 y T6\Lagrange e Interpolación inversa.pdf` (Interpolación inversa lineal y cuadrática para el problema de viscosidad del agua).
   - `Prácticos\Tema 5 y 6\TP_5.pdf` (Guía oficial de trabajos prácticos de la cátedra para el Tema 5).
2. **Libros de texto de referencia obligatoria:**
   - **Burden, R. L., & Faires, J. D. (2017).** *Análisis Numérico* (10ª ed.). Cengage Learning.
     - Capítulo 3: Interpolación y aproximación polinomial.
       - Sec. 3.1: Interpolación y el polinomio de Lagrange (Deducción, Teorema 3.2 de existencia y unicidad, Teorema 3.3 de error de interpolación).
       - Sec. 3.2: Aproximación de datos y método de Neville.
       - Sec. 3.3: Diferencias divididas (algoritmo de diferencias divididas, especialización hacia adelante y hacia atrás para valores equidistantes, operadores $\Delta$ y $\nabla$).
   - **Chapra, S. C., & Canale, R. P. (2007).** *Métodos Numéricos para Ingenieros* (5ª ed.). McGraw-Hill.
     - Capítulo 18: Interpolación.
       - Sec. 18.1: Polinomios de interpolación con diferencias divididas de Newton (Interpolación lineal, cuadrática y general; diferencias hacia adelante con paso constante).
       - Sec. 18.2: Polinomios de interpolación de Lagrange (Formulación, ventajas y desventajas).
       - Sec. 18.4: Interpolación inversa (Intercambio de variables vs búsqueda de raíces).
       - Sec. 18.3: Coeficientes de un polinomio de interpolación.
       - Sec. 18.5: Comentarios adicionales (datos igualmente espaciados y extrapolación).
       - Sec. 18.6: Interpolación mediante trazadores (*splines*) y oscilaciones de polinomios de grado alto.
