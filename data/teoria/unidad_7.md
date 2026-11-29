# Compilado Unidad 7 — Integración numérica de ecuaciones diferenciales ordinarias

## Objetivos de aprendizaje

Al terminar la unidad el estudiante debe ser capaz de:

1. Reconocer un **problema de valor inicial** (PVI) y explicar por qué ciertos métodos **no empiezan por sí mismos**.
2. Generar los valores de arranque necesarios con series de Taylor, Euler modificado o Runge-Kutta de orden 4.
3. Derivar, escribir y aplicar el **método de Milne** de predicción y corrección.
4. Estimar y controlar el **error** del predictor-corrector, usando la diferencia entre predicción y corrección.
5. Distinguir **estabilidad**, **estabilidad absoluta** y **estabilidad relativa**, y explicar la inestabilidad característica de Milne.
6. Conocer el corrector de **Hamming** y sus modificadores como alternativa estable.
7. Elegir un método (Euler, RK4, Milne, Adams, Hamming) según longitud del intervalo, precisión requerida y costo.

---

## Índice

1. [Planteo del problema](#1-planteo-del-problema)
2. [Métodos que empiezan por sí mismos: el arranque](#2-métodos-que-empiezan-por-sí-mismos-el-arranque)
3. [Métodos que no empiezan por sí mismos](#3-métodos-que-no-empiezan-por-sí-mismos)
4. [Método de Milne: predicción y corrección](#4-método-de-milne-predicción-y-corrección)
5. [Error del método](#5-error-del-método)
6. [Estabilidad y estabilidad relativa](#6-estabilidad-y-estabilidad-relativa)
7. [Hamming y otros predictor-corrector](#7-hamming-y-otros-predictor-corrector)
8. [Criterios de selección del método](#8-criterios-de-selección-del-método)
9. [Conceptos clave](#conceptos-clave)
10. [Ejercicios de repaso](#ejercicios-de-repaso)
11. [Resumen para el parcial](#resumen-para-el-parcial)
12. [Fuentes](#fuentes)

---

## 1. Planteo del problema

Se busca resolver una ecuación diferencial ordinaria de primer orden

$$
y'=f(x,y), \qquad y(x_0)=y_0,
$$

en un intervalo $x_0\le x\le x_N$, dividido en pasos de tamaño $h$. Se conocen la función $f$, la condición inicial y la malla $x_i=x_0+ih$; se quiere la sucesión $y_i\approx y(x_i)$.

La cátedra (EDO I) justifica el abordaje numérico con las mismas tres situaciones de integración: no existe primitiva elemental, la primitiva es demasiado complicada o la función sólo se conoce en forma tabulada. En estos casos se reemplaza la curva solución por un polinomio (o por pendientes calculadas en puntos de la malla) y se avanza paso a paso.

Dos ideas ordenan todo el tema:

- **Métodos de un paso**: para calcular $y_{i+1}$ basta $y_i$ (y evaluaciones de $f$ dentro del paso). Euler, Euler modificado y Runge-Kutta son de este tipo.
- **Métodos multipaso**: para calcular $y_{i+1}$ se necesitan varios valores anteriores $y_i,y_{i-1},y_{i-2},\dots$ y sus derivadas $y'_j=f(x_j,y_j)$. Aquí aparecen los **métodos que no empiezan por sí mismos**.

> **Vocabulario de examen.** “Que no empiezan por sí mismos” significa que el método no puede generar los primeros valores a partir de la condición inicial: hay que **arrancar** con otro método.

---

## 2. Métodos que empiezan por sí mismos: el arranque

### 2.1 Series de Taylor

Si $y$ es suficientemente derivable,

$$
y(x_i+h)=y(x_i)+h\,y'(x_i)+\frac{h^2}{2!}y''(x_i)+\cdots+\frac{h^n}{n!}y^{(n)}(x_i)+O(h^{n+1}).
$$

Las derivadas se obtienen derivando $y'=f(x,y)$. Para $y'=x+y$ en $(0,0)$:

$$
y'(0)=0, \qquad y''(0)=1, \qquad y^{(k)}(0)=1 \ (k\ge 2),
$$

y con $h=0{,}3$ se obtiene $y(0{,}3)\approx0{,}050$, $y(0{,}6)\approx0{,}222$ y $y(0{,}9)\approx0{,}560$. Estos tres puntos, junto con el inicial, ya permiten arrancar Milne.

### 2.2 Euler y Euler modificado

Euler es el polinomio de Taylor de orden 1:

$$
y_{i+1}=y_i+h\,f(x_i,y_i), \qquad E_{\mathrm{trunc}}=\frac{h^2}{2}y''(\xi).
$$

El **Euler modificado** es el predictor-corrector más simple y **sí empieza por sí mismo**:

$$
P(y_{i+1})=y_i+h\,f(x_i,y_i),
$$

$$
C(y_{i+1})=y_i+\frac{h}{2}\bigl[f(x_i,y_i)+f(x_{i+1},P(y_{i+1}))\bigr].
$$

Se itera el corrector hasta que dos valores consecutivos difieran menos que la tolerancia $E$. Es el trapecio aplicado a $y'=\frac{dy}{dx}$:

$$
y_{i+1}=y_i+\int_{x_i}^{x_{i+1}}f(x,y)\,dx\approx y_i+\frac{h}{2}(f_i+f_{i+1}).
$$

### 2.3 Runge-Kutta (RK4) como arranque

La forma general de un método de Runge-Kutta de $n$ etapas es

$$
y_{i+1}=y_i+a_1k_1+a_2k_2+\dots+a_nk_n,
$$

donde $k_j$ son pendientes evaluadas en puntos intermedios. Las versiones de la cátedra son:

**RK2:**

$$
k_1=h\,f(x_i,y_i), \qquad k_2=h\,f(x_i+h,y_i+k_1),
$$

$$
y_{i+1}=y_i+\frac{1}{2}(k_1+k_2), \qquad E=O(h^3)\ \text{por paso}.
$$

**RK3:**

$$
y_{i+1}=y_i+\frac{1}{6}(k_1+4k_2+k_3).
$$

**RK4 (clásico):**

$$
k_1=h\,f(x_i,y_i),
$$

$$
k_2=h\,f\left(x_i+\frac{h}{2},y_i+\frac{k_1}{2}\right),
$$

$$
k_3=h\,f\left(x_i+\frac{h}{2},y_i+\frac{k_2}{2}\right),
$$

$$
k_4=h\,f(x_i+h,y_i+k_3),
$$

$$
y_{i+1}=y_i+\frac{1}{6}(k_1+2k_2+2k_3+k_4), \qquad E=O(h^5)\ \text{por paso}.
$$

RK4 es la elección habitual para **arrancar** un método multipaso: con 4 evaluaciones por paso genera los tres puntos extra que necesita Milne, sin requerir derivadas de orden superior.

*Fuente: cátedra `EDO II` (ecs. 9.10-9.27) y ejercicio resuelto 2; Burden & Faires 10.ª ed., secc. 5.5 y algoritmo 5.1; Chapra & Canale 5.ª ed., cuadro 25.1 y ejemplo 25.8.*

**Ejemplo de arranque (ejercicio resuelto 2025).** Para $y'=\dfrac{6x^2}{y}$, $y(4)=16$ y $h=0{,}1$, RK4 produce:

| $x$ | $y$ (RK4) | $y'=\dfrac{6x^2}{y}$ |
|---|---|---|
| $4{,}0$ | $16$ | $6$ |
| $4{,}1$ | $16{,}60373$ | $6{,}07453$ |
| $4{,}2$ | $17{,}21487$ | $6{,}14817$ |
| $4{,}3$ | $17{,}83333$ | $6{,}22093$ |

La solución exacta es $y=2x\sqrt{x}$; en $x=4{,}3$ vale $17{,}83333956$, de modo que el error de RK4 es del orden de $10^{-6}$.

---

## 3. Métodos que no empiezan por sí mismos

Un método multipaso aproxima la solución en $x_{i+1}$ integrando un polinomio interpolador que pasa por **varias** pendientes ya conocidas:

$$
y_{i+1}=y_{i-m+1}+\int_{x_{i-m+1}}^{x_{i+1}} P(t)\,dt.
$$

Si el polinomio se apoya en $m$ franjas, se necesitan $m$ pendientes previas y, por lo tanto, $m$ valores de $y$ previos. Milne usa $m=4$ franjas y requiere **cuatro puntos iniciales**: $y_0,y_1,y_2,y_3$ (además de sus derivadas $y'_0,\dots,y'_3$).

La consecuencia práctica es un **esquema de dos fases**:

1. **Arranque:** generar $y_1,y_2,y_3$ con Taylor, Euler modificado o RK4.
2. **Avance multipaso:** aplicar predictor y corrector en cada paso siguiente.

Otra consecuencia es conceptual: el error ya no se mide sólo por paso, sino que se **arrastra**; por eso la estabilidad es tan importante como el orden.

*Fuente: cátedra `EDO III`; Burden & Faires 10.ª ed., secc. 5.6 y algoritmo 5.4 (arranque con RK4 de orden 4); Chapra & Canale 5.ª ed., secc. 26.1-26.2 (Heun sin autoinicio). Chapra señala que todo método multipaso es predictor-corrector, pero no todo predictor-corrector es multipaso.*

---

## 4. Método de Milne: predicción y corrección

### 4.1 Derivación del predictor

Se integra $y'$ desde $x_{i-3}$ hasta $x_{i+1}$ (cuatro franjas de ancho $h$) y se reemplaza $y'$ por un polinomio de segundo grado ajustado en $x_{i-2},x_{i-1},x_i$. Es una regla de **Newton-Cotes abierta** de tres puntos:

$$
\int_{x_{i-3}}^{x_{i+1}}P(t)\,dt=\frac{4h}{3}\bigl[2y'_i-y'_{i-1}+2y'_{i-2}\bigr].
$$

De aquí sale el **predictor de Milne**:

$$
P(y_{i+1})=y_{i-3}+\frac{4h}{3}\bigl[2y'_i-y'_{i-1}+2y'_{i-2}\bigr].
\tag{10.5}
$$

Es de orden 4: su error local es proporcional a $h^5$.

### 4.2 Derivación del corrector

Una vez predicho $y_{i+1}$, se calcula

$$
P(y'_{i+1})=f\bigl(x_{i+1},P(y_{i+1})\bigr)
$$

y se aplica **Simpson 1/3** entre $x_{i-1}$ y $x_{i+1}$ (dos franjas):

$$
C(y_{i+1})=y_{i-1}+\frac{h}{3}\bigl[y'_{i-1}+4y'_i+P(y'_{i+1})\bigr].
\tag{10.6}
$$

El valor corregido se puede volver a usar como nueva predicción:

$$
P(y'_{i+1})\leftarrow f\bigl(x_{i+1},C(y_{i+1})\bigr),
$$

y se repite hasta que $|C_{j+1}-C_j|<E$. En la práctica suelen bastar una o dos correcciones por paso.

### 4.3 Algoritmo completo

1. Elegir $h$ y la tolerancia $E$.
2. Arranque: calcular $y_1,y_2,y_3$ con Taylor/RK4 y tabular $y'_0,\dots,y'_3$.
3. Para $i=3,4,\dots,N-1$:
   1. Predecir $P(y_{i+1})$ con (10.5).
   2. Evaluar $P(y'_{i+1})=f(x_{i+1},P(y_{i+1}))$.
   3. Corregir $C(y_{i+1})$ con (10.6).
   4. Si hace falta, reevaluar y corregir de nuevo hasta convergencia.
   5. Aceptar $y_{i+1}=C(y_{i+1})$ y avanzar.

### 4.4 Ejemplo de cátedra: $y'=x+y$

PVI $y'=x+y$, $y(0)=0$, intervalo $(0;2{,}4)$, $h=0{,}3$, tolerancia $E<0{,}001$ (EDO III, ejemplo 10.1). Los valores de arranque por Taylor son:

| $x$ | $y$ | $y'=x+y$ |
|---|---|---|
| $0{,}0$ | $0$ | $0$ |
| $0{,}3$ | $0{,}050$ | $0{,}350$ |
| $0{,}6$ | $0{,}222$ | $0{,}822$ |
| $0{,}9$ | $0{,}560$ | $1{,}460$ |

Con esos cuatro puntos se aplica Milne. Por ejemplo, en $x=1{,}2$:

$$
P(y_{1,2})=y_0+\frac{4(0{,}3)}{3}\bigl[2(1{,}460)-0{,}822+2(0{,}350)\bigr]=1{,}119,
$$

$$
P(y'_{1,2})=1{,}2+1{,}119=2{,}319,
$$

$$
C(y_{1,2})=y_{0{,}6}+\frac{0{,}3}{3}\bigl[0{,}822+4(1{,}460)+2{,}319\bigr]=1{,}119.
$$

La tabla completa de la cátedra es:

| $x$ | $P(y)$ | $P(y')$ | $C(y)$ | $C(y')$ | $C(y)$ iterado |
|---|---|---|---|---|---|
| $1{,}2$ | $1{,}119$ | $2{,}319$ | $1{,}119$ | $2{,}319$ | $1{,}119$ |
| $1{,}5$ | $1{,}979$ | $3{,}479$ | $1{,}982$ | $3{,}482$ | $1{,}981$ |
| $1{,}8$ | $3{,}248$ | $5{,}048$ | $3{,}249$ | $5{,}049$ | $3{,}249$ |
| $2{,}1$ | $5{,}062$ | $7{,}162$ | $5{,}066$ | $7{,}166$ | $5{,}066$ |
| $2{,}4$ | $7{,}618$ | $10{,}018$ | $7{,}622$ | $10{,}019$ | $7{,}623$ |

La última columna es el valor aceptado tras iterar el corrector hasta $|C_{j+1}-C_j|<E=0{,}001$. La pequeña diferencia entre predicción y corrección indica que el paso $h=0{,}3$ es adecuado.

### 4.5 Ejemplo 2025: $y'=\dfrac{6x^2}{y}$, arranque RK4 + Milne

Con la tabla de la sección 2.3, el predictor en $x=4{,}4$ es

$$
P(y_{4,4})=16+\frac{4(0{,}1)}{3}\bigl[2(6{,}22093)-6{,}14817+2(6{,}07453)\bigr]=18{,}45903,
$$

$$
P(y'_{4,4})=\frac{6(4{,}4)^2}{18{,}45903}=6{,}29285,
$$

y el corrector

$$
C(y_{4,4})=17{,}21487+\frac{0{,}1}{3}\bigl[6{,}14817+4(6{,}22093)+6{,}29285\bigr]=18{,}45902.
$$

La solución exacta en $x=4{,}4$ es $2(4{,}4)\sqrt{4{,}4}=18{,}45903573$: el error es $\approx1{,}6\times10^{-5}$. Predicción y corrección coinciden en cinco decimales, señal de que ya no hace falta iterar.

### 4.6 Generalización de Milne (6 franjas)

El mismo esquema se extiende a seis franjas (cátedra, ecs. 10.8-10.10), con orden 6:

$$
P(y_{i+1})=y_{i-5}+\frac{3h}{10}\bigl[11y'_{i-4}-14y'_{i-3}+26y'_{i-2}-14y'_{i-1}+11y'_i\bigr],
$$

$$
C(y_{i+1})=y_{i-3}+\frac{2h}{45}\bigl[7y'_{i-3}+32y'_{i-2}+12y'_{i-1}+32y'_i+7P(y'_{i+1})\bigr],
$$

$$
E\le-\frac{8}{945}h^7f^{(VII)}(\theta),\qquad x_{i-5}<\theta<x_{i-2}.
$$

Requiere seis puntos iniciales: gana precisión, pero cuesta más evaluaciones y es más delicado en estabilidad.

*Fuente: cátedra `EDO III`, ecs. 10.5-10.10; Burden & Faires 10.ª ed., ec. 5.41; Chapra & Canale 5.ª ed., ecs. 26.40-26.41 y ejemplo 26.5.*

---

## 5. Error del método

### 5.1 Error local y error global

El **error local por paso** es el que se comete al avanzar un paso suponiendo que el valor inicial del paso es exacto. Para Milne:

$$
E_{\mathrm{local}}\le-\frac{1}{90}h^5 f^{(IV)}(\theta), \qquad x_{i-3}<\theta<x_{i-1}.
\tag{10.7}
$$

Para el **predictor**, Burden da $\tau_{\mathrm{pred}}=\frac{14}{45}h^4y^{(5)}(\xi)$; para el corrector, $\tau=-\frac{h^4}{90}y^{(5)}(\xi)$. Su $\tau$ está dividido por $h$, mientras que la cátedra y Chapra escriben el error **en valor de $y$**, con $h^5$. Como $f^{(IV)}=y^{(5)}$, las tres notaciones son equivalentes.

El **error global** (o acumulado) es la diferencia entre $y_i$ y $y(x_i)$ después de muchos pasos. Es del orden de $h^4$ para Milne y depende también de la estabilidad del método: un esquema inestable puede amplificar un error local pequeño hasta hacerlo dominante.

### 5.2 La diferencia predictor-corrector como estimador

Como predictor y corrector tienen errores de signos opuestos y coeficientes distintos, su diferencia es una excelente **estimación en marcha** del error:

$$
D_i=C(y_{i+1})-P(y_{i+1}).
$$

Si $|D_i|$ crece de forma sostenida, hay que reducir $h$. Chapra & Canale proponen además corregir ambos valores con los **modificadores de Milne**:

$$
E_P=\frac{28}{29}\bigl(y_{i}^{m}-y_{i}^{0}\bigr), \qquad
E_C=-\frac{1}{29}\bigl(y_{i+1}^{m}-y_{i+1}^{0}\bigr),
$$

donde $y^0$ es la predicción y $y^m$ la corrección iterada. El valor modificado resulta

$$
y_{i+1}\approx C(y_{i+1})+E_C.
$$

Esto permite mejorar el resultado sin hacer otra evaluación de $f$.

### 5.3 Orden y costo

| Método | Orden (error global) | Evaluaciones de $f$ por paso | Empieza solo |
|---|---|---|---|
| Euler | $O(h)$ | 1 | Sí |
| Euler modificado | $O(h^2)$ | 2 (iterando) | Sí |
| RK4 | $O(h^4)$ | 4 | Sí |
| Milne (predictor + corrector) | $O(h^4)$ | 2 | No |
| Adams-Bashforth 4 / Adams-Moulton 3 | $O(h^4)$ | 2 | No |
| Hamming | $O(h^4)$ | 2 | No |

Milne y Adams logran precisión de cuarto orden con la mitad de evaluaciones que RK4; por eso son atractivos cuando $f$ es costosa (sistemas grandes).

### 5.4 Error de redondeo

Al disminuir $h$ baja el error de truncamiento, pero aumenta el número de pasos y con él el error de redondeo acumulado. Existe un tamaño de paso óptimo, del mismo tipo que en diferenciación:

$$
e(h)\lesssim \frac{\varepsilon}{h}+C h^p,
$$

con $\varepsilon$ la precisión de máquina. En la hoja de parcial se pide comparar Euler y Euler modificado en $y'=6x^2/y$: en $x=4{,}4$ el valor exacto es $18{,}45903573$, Euler da $18{,}44514$ (error $1{,}3896\times10^{-2}$) y Euler modificado $18{,}45902$ (error $1{,}573\times10^{-5}$).

---

## 6. Estabilidad y estabilidad relativa

### 6.1 Definición intuitiva

Un método es **estable** si un pequeño error introducido en un paso no crece descontroladamente en los pasos siguientes. Para el problema de prueba

$$
y'=\lambda y, \qquad \lambda\in\mathbb{R},
$$

la solución exacta decae si $\lambda<0$ y crece si $\lambda>0$. El método debe reproducir ese comportamiento: si $\lambda<0$, la perturbación también debe decrecer.

### 6.2 Condición de raíz

Al linealizar un método multipaso se obtiene una ecuación característica $P(\lambda)=0$. La **condición de raíz** exige que todas las raíces cumplan $|\lambda_j|\le 1$ y que las raíces con $|\lambda_j|=1$ sean simples.

- Milne: $P(\lambda)=\lambda^4-1$, raíces $1,-1,i,-i$. Cumple la condición, pero las raíces $-1,i,-i$ están **sobre** el círculo unitario: es sólo **débilmente estable**.
- Adams-Bashforth de 4 pasos: $P(\lambda)=\lambda^4-\lambda^3=\lambda^3(\lambda-1)$, raíces $1,0,0,0$: es **fuertemente estable**.

La raíz $-1$ de Milne explica la oscilación de signo del error observada en los ejemplos.

### 6.3 Estabilidad absoluta

Se estudia con $y'=\lambda y$ y se define $z=h\lambda$. El método es absolutamente estable en $z$ si las soluciones numéricas tienden a cero cuando la solución exacta tiende a cero. El conjunto de esos $z$ es la **región de estabilidad absoluta**.

En términos de $f_y=\partial f/\partial y$ (la cátedra lo escribe $f_y$ o $fy$):

- si $f_y<0$, la solución decae; se necesita que el error también decaya;
- si $f_y>0$, la solución crece; basta con que el error crezca **más despacio** que la solución.

La cátedra da, para el corrector de Hamming, las cotas

$$
h<\frac{0{,}75}{|f_y|}\quad (f_y<0), \qquad
h<\frac{0{,}4}{f_y}\quad (f_y>0).
\tag{10.21--10.22}
$$

> **Nota.** La presentación imprime $0{,}75/f_y$ (ec. 10.21); como allí $f_y<0$, esa expresión daría $h<0$. Se escribe $|f_y|$ para que la cota tenga sentido; en el parcial puede citarse la ecuación 10.21 tal como aparece en los slides y aclarar el valor absoluto. Para el Hamming modificado la cota análoga es $h<0{,}65/|f_y|$ si $f_y<0$. **[complemento]**

### 6.4 Estabilidad relativa

La estabilidad absoluta mira el error en valor absoluto; la **estabilidad relativa** mira la relación error/solución. Es independiente de la anterior:

- Para $y=Ae^{x}$ ($f_y>0$) con error $E=Be^{mx}$, se exige $m<1$: el error crece más lentamente que la solución.
- Para $y=Ae^{-x}$ ($f_y<0$) con error $E=Be^{-mx}$, se exige $m>1$: el error decae más rápido que la solución.

> **Trampa de examen.** Un método puede ser absolutamente estable y sin embargo ser relativamente inestable: si la solución tiende a cero más rápido que el error, el error relativo explota aunque el error absoluto esté acotado.

**Ejemplo de Burden & Faires.** Para $y'=-6y+6$, $y(0)=2$, $h=0{,}1$, en $t=1$ el valor exacto es $1{,}0024788$:

| Método | $w(1)$ | Error absoluto |
|---|---|---|
| Adams de 4 pasos | $1{,}0709304$ | $6{,}845\times10^{-2}$ |
| Milne | $1{,}6450917$ | $6{,}426\times10^{-1}$ |

Milne falla aunque su orden es el mismo: la inestabilidad de la raíz $-1$ amplifica la perturbación.

**Ejemplo de Chapra & Canale (ejemplo 26.7).** Para $y'=-y$, $y(0)=1$, $h=0{,}5$, integrando hasta $x=10$, el error relativo de Milne crece hasta $2831\%$ con oscilación de signo, mientras que Adams crece lentamente. Es la demostración numérica de que “más orden” no implica “más estabilidad”.

*Fuente: cátedra `EDO III`, definiciones 10.1-10.2 y ecs. 10.11-10.22; Burden & Faires 10.ª ed., condición de raíz, ejemplos 4-5 y tabla 5.21; Chapra & Canale 5.ª ed., ejemplo 26.7 y figs. 26.10-26.11.*

### 6.5 El caso de los datos ruidosos

Igual que en derivación numérica, la estabilidad se degrada si los datos de arranque tienen ruido: un error de $10^{-6}$ en $y_3$ se propaga a todos los pasos siguientes. Por eso se recomienda:

- arrancar con RK4 y verificar los primeros valores contra una solución analítica cuando se conozca;
- evitar $h$ excesivamente pequeños (más pasos = más redondeo);
- vigilar $D_i=C-P$; si crece, reducir $h$ o cambiar de método.

---

## 7. Hamming y otros predictor-corrector

### 7.1 Predicción y corrección de Hamming

Hamming conserva el **predictor de Milne** pero cambia el corrector por uno estable, construido para que las raíces parásitas queden dentro del círculo unitario:

$$
C(y_{i+1})=\frac{1}{8}\Bigl\{9y_i-y_{i-2}+3h\bigl[P(y'_{i+1})+2y'_i-y'_{i-1}\bigr]\Bigr\}.
\tag{10.20}
$$

Sus coeficientes son

$$
a_i=\frac{9}{8}, \qquad a_{i-1}=0, \qquad a_{i-2}=-\frac{1}{8},
$$

$$
b_{i+1}=\frac{3}{8}, \qquad b_i=\frac{3}{4}, \qquad b_{i-1}=-\frac{3}{8}.
$$

El error local es del orden de $h^5$ (Chapra lo escribe $E_c=\frac{1}{40}h^5f^{(4)}(\xi)$) y las cotas de estabilidad ya vistas son $h<0{,}75/|f_y|$ si $f_y<0$ y $h<0{,}4/f_y$ si $f_y>0$. En la versión modificada, $h<0{,}65/|f_y|$ si $f_y<0$.

### 7.2 Hamming modificado

Se corrige la predicción con el último residuo conocido y luego se aplica el corrector:

$$
M=P-\frac{112}{121}\bigl[P(y_i)-C(y_i)\bigr],
\tag{10.23}
$$

$$
F=C-\frac{9}{121}\bigl[P-C\bigr].
\tag{10.25}
$$

Los factores $112/121$ y $9/121$ se obtienen de hacer que los términos de error de predictor y corrector se cancelen entre sí. Es la versión recomendada para intervalos muy largos.

### 7.3 Adams-Bashforth / Adams-Moulton

Otra familia clásica de predictor-corrector usa el polinomio de Newton hacia atrás. El par de orden 4 más citado en Burden & Faires es:

**Predictor (Adams-Bashforth de 4 pasos):**

$$
w_{i+1}^{(p)}=w_i+\frac{h}{24}\bigl[55f_i-59f_{i-1}+37f_{i-2}-9f_{i-3}\bigr].
$$

**Corrector (Adams-Moulton de 3 pasos):**

$$
w_{i+1}=w_i+\frac{h}{24}\bigl[9f(t_{i+1},w_{i+1}^{(p)})+19f_i-5f_{i-1}+f_{i-2}\bigr].
$$

Sus errores locales son

$$
E_{AB}=\frac{251}{720}y^{(5)}h^5, \qquad
E_{AM}=-\frac{19}{720}y^{(5)}h^5,
$$

y la diferencia $C-P$ es del orden de $h^5y^{(5)}$, lo que de nuevo sirve como estimador del error. Chapra & Canale (ecs. 26.46-26.47) deducen de estos coeficientes los modificadores $E_P=\frac{251}{270}(y_i^m-y_i^0)$ y $E_C=-\frac{19}{270}(y_{i+1}^m-y_{i+1}^0)$. A diferencia de Milne, Adams es fuertemente estable.

**Ejemplo Burden (secc. 5.6, tabla 5.14).** Para $y'=y-t^2+1$, $y(0)=0{,}5$, $h=0{,}2$, con arranque RK4 se obtiene $w_4=2{,}1272056$ en $t=0{,}8$ (exacto $2{,}1272295$). En $t=1$ el predictor da $w_5^{(p)}=2{,}6409314$ y el corrector $w_5=2{,}6408286$ (exacto $2{,}6408591$). El número $2{,}1272892$ que aparece en el texto de Burden es la aproximación de RK4 en $t=0{,}8$, usada dentro del corrector; no es el predictor.

---

## 8. Criterios de selección del método

La tabla PT7.3 de Chapra & Canale resume la decisión:

| Situación | Método recomendado | Razón |
|---|---|---|
| Intervalo corto, pocos pasos | Euler o Euler modificado | Simplicidad, bajo costo de implementación |
| Se quiere precisión sin programar multipaso | RK4 | Un paso, orden 4, no necesita arranque |
| Muchos pasos y $f$ costosa | Milne o Adams | Sólo 2 evaluaciones de $f$ por paso |
| Intervalo muy largo o $f_y<0$ fuerte | Hamming | Corrector estable |
| Se necesita control interno de error | Cualquier predictor-corrector | $C-P$ da una estimación sin costo extra |

**Regla práctica de la cátedra:** si $h$ es pequeño y el intervalo es corto, casi cualquier método funciona; los problemas aparecen en intervalos largos, donde la estabilidad pesa más que el orden.

*Fuente: cátedra `EDO III`, diapositivas de selección del método; Chapra & Canale 5.ª ed., tabla PT7.3 «Comparación de las características de métodos alternativos para la solución numérica de EDO».*

---

## Conceptos clave

| Concepto | Definición |
|---|---|
| PVI | EDO $y'=f(x,y)$ con condición $y(x_0)=y_0$. |
| Método de un paso | $y_{i+1}$ depende sólo de $y_i$ y de $f$ dentro del paso. |
| Método multipaso | $y_{i+1}$ depende de varios valores anteriores. |
| No empieza por sí mismo | Requiere arranque externo (Taylor, Euler modificado, RK4). |
| Predictor | Fórmula explícita que estima $y_{i+1}$ con datos ya conocidos. |
| Corrector | Fórmula implícita que refina la predicción usando $f(x_{i+1},P)$. |
| Error local | Error cometido en un paso suponiendo exacto el punto de partida. |
| Error global | Error acumulado hasta el punto $x_i$. |
| Estabilidad absoluta | La perturbación decae cuando la solución exacta decae. |
| Estabilidad relativa | El error decae o crece más despacio que la solución. |
| Condición de raíz | $|\lambda_j|\le 1$ y raíces unitarias simples. |
| Milne | Predictor de Newton-Cotes abierta + corrector de Simpson 1/3. |
| Hamming | Predictor de Milne + corrector estable con coeficientes $9/8,-1/8,3/8,3/4,-3/8$. |
| Modificador | Corrección adicional basada en $C-P$ que mejora el orden sin evaluar $f$. |

---

## Ejercicios de repaso

1. Explique con sus palabras por qué Milne necesita cuatro valores iniciales y cómo los obtendría con RK4.
2. Deduzca el predictor de Milne integrando el polinomio de Lagrange en $x_{i-2},x_{i-1},x_i$ sobre $[x_{i-3},x_{i+1}]$.
3. Para $y'=x+y$, $y(0)=0$, $h=0{,}3$, verifique a mano el primer paso de la tabla de la sección 4.4.
4. Para $y'=\dfrac{6x^2}{y}$, $y(4)=16$, $h=0{,}1$, calcule $P(y_{4,4})$ y $C(y_{4,4})$ y compare con $2x\sqrt{x}$.
5. ¿Por qué un error pequeño en $y_3$ afecta a todos los pasos posteriores de Milne?
6. Calcule las raíces de $\lambda^4-1$ y explique la diferencia entre estabilidad débil y fuerte.
7. Para $y=Ae^{-x}$ con error $E=Be^{-mx}$, ¿qué condición sobre $m$ garantiza estabilidad relativa?
8. Escriba el corrector de Hamming y sus coeficientes; indique las cotas de $h$ según el signo de $f_y$.
9. Compare Milne y Adams para $y'=-6y+6$, $y(0)=2$, $h=0{,}1$, usando la tabla de la sección 6.4.
10. ¿Cuándo conviene usar RK4 en lugar de Milne aunque RK4 haga cuatro evaluaciones de $f$ por paso?

---

## Resumen para el parcial

- **Arranque:** Euler modificado y RK4 empiezan solos; Milne, Adams y Hamming no.
- **Milne:**
  $$P(y_{i+1})=y_{i-3}+\frac{4h}{3}(2y'_i-y'_{i-1}+2y'_{i-2}),$$
  $$C(y_{i+1})=y_{i-1}+\frac{h}{3}\bigl(y'_{i-1}+4y'_i+P(y'_{i+1})\bigr).$$
- **Error:** $E_{\mathrm{local}}\le-\frac{1}{90}h^5f^{(IV)}(\theta)$; estimador $D=C-P$; modificadores $\frac{28}{29}$ y $-\frac{1}{29}$.
- **Estabilidad:** condición de raíz $|\lambda|\le1$; Milne tiene raíces $1,-1,i,-i$ y es débilmente estable; Adams es fuertemente estable; Hamming es la alternativa estable.
- **Estabilidad relativa:** con $f_y<0$ el error debe decrecer más rápido que la solución ($m>1$ en $e^{-mx}$); con $f_y>0$, más despacio ($m<1$ en $e^{mx}$).
- **Selección:** intervalo corto → Euler/RK4; muchos pasos y $f$ costosa → Milne/Adams; intervalo largo o $f_y<0$ → Hamming.

---

## Fuentes

- **Programa 2025**, Tema 7: “Integración numérica de ecuaciones diferenciales ordinarias. Métodos que no empiezan por sí mismos. Método de Milne. Ecuaciones de predicción y corrección. Error. Estabilidad y estabilidad relativa los métodos.”
- **Cátedra:** `Presentaciones de las clases/Tema 7/EDO I.pdf`, `EDO II.pdf`, `EDO III.pdf` (ecuaciones 10.1–10.25, ejemplo 10.1, definiciones de estabilidad y selección de método).
- **Cátedra:** `Ejercicios Resueltos/Ejercicios resueltos T7/1. Método de Euler y modificado de Euler.pdf`, `2. Métodos de RK.pdf`, `3. Método de Milne.pdf`, `4. Método de Milne.pdf`.
- **Cátedra:** `Prácticos/Tema 7/TP 7.pdf`, `Guias de laboratorio/Guía de laboratorio 7-2025.pdf`, `Hoja de fórmulas.pdf`.
- **Burden & Faires**, *Análisis Numérico*, 10.ª ed., secciones 5.6–5.10: predictor-corrector, Adams-Bashforth/Moulton, Milne, análisis de estabilidad (tablas 5.13 y 5.21).
- **Chapra & Canale**, *Métodos Numéricos para Ingenieros*, 5.ª ed., capítulos 25–26 y epílogo PT7: Milne, modificadores de error, Hamming y tabla comparativa PT7.3.
- **Códigos:** `Códigos/Laboratorio7/` (subcarpetas `Laboratorio7_Punto_1` a `Laboratorio7_Punto_3`: Euler, Euler modificado y Runge-Kutta usados como arranque).

> **Nota metodológica:** la edición 7.ª de Burden & Faires incluida en el material es un escaneo de baja calidad, por lo que las fórmulas, ejemplos y números de sección citados aquí provienen de la 10.ª ed. de Burden & Faires y de la 5.ª ed. de Chapra & Canale. Las ecuaciones de la cátedra se citan con su numeración original (9.x para Runge-Kutta, 10.x para Milne, estabilidad y Hamming).
