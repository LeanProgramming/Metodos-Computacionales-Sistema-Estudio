# Unidad 6 — Diferenciación e integración numérica

> **Compilado final de estudio.** Métodos Computacionales — Lic. en Sistemas de Información (UNNE).
> Alcance: bloque «Tema 6» del programa de la asignatura.
> Fuentes analizadas: presentaciones de cátedra (Tema 5 y 6), TP 6, ejercicios resueltos T5-T6,
> hoja de fórmulas del 2.º parcial, Burden & Faires 10.ª ed. (Cap. 4) y Chapra & Canale 5.ª ed.
> (Caps. 21, 22 y 23). Lo que se agregó como apoyo y no figura literalmente en esos materiales se
> marca **[complemento]**.

---

## Índice

1. [Objetivos de la unidad](#1-objetivos-de-la-unidad)
2. [Diferenciación numérica](#2-diferenciación-numérica)
   - 2.1. Idea de base: derivar el polinomio de Newton-Gregory
   - 2.2. Fórmulas de tres y cinco puntos
   - 2.3. Error: truncamiento vs. redondeo
   - 2.4. Extrapolación de Richardson
3. [Integración numérica](#3-integración-numérica)
   - 3.1. Fórmula de los trapecios
   - 3.2. Fórmulas de Romberg
   - 3.3. Fórmula de Simpson 1/3
   - 3.4. Regla de los tres octavos de Simpson
   - 3.5. Métodos combinados
   - 3.6. Newton-Cotes: fórmulas cerradas y abiertas
4. [Conceptos clave](#4-conceptos-clave)
5. [Ejercicios de repaso](#5-ejercicios-de-repaso)
6. [Resumen para el parcial](#6-resumen-para-el-parcial)
7. [Fuentes](#7-fuentes)

---

## 1. Objetivos de la unidad

Según el programa de la asignatura, el **Tema 6** comprende:

**Diferenciación numérica**
- Diferenciación y derivación a partir de las fórmulas de interpolación de Newton-Gregory.
- Estimación de los errores cometidos.

**Integración numérica**
- Fórmula de los trapecios.
- Fórmulas de Romberg.
- Fórmula de Simpson.
- Regla de los tres octavos de Simpson.

Competencias del TP 6: aplicar los métodos para calcular derivadas e integrales mediante
Newton-Gregory, trapecios, Romberg y Simpson; estimar el error cometido e interpretar su
significado.

### Idea unificadora

Los dos bloques parten del mismo principio: **reemplazar la función por un polinomio que pasa
por los datos y operar sobre ese polinomio**.

| Bloque | Operación sobre el polinomio | Resultado |
|---|---|---|
| Diferenciación | derivar el polinomio interpolante | fórmulas en diferencias (Newton-Gregory) |
| Integración | integrar el polinomio interpolante | fórmulas de Newton-Cotes (trapecio, Simpson 1/3, Simpson 3/8) |

Dos ideas transversales: (i) el **error de truncamiento** baja al disminuir $h$ o al usar más
puntos; (ii) el **error de redondeo** crece al disminuir demasiado $h$, por lo que en
diferenciación existe un tamaño de paso óptimo.

---

## 2. Diferenciación numérica

### 2.1. Idea de base: derivar el polinomio de Newton-Gregory

Se conoce $f$ en puntos igualmente espaciados $x_i=x_0+ih$. El polinomio de Newton-Gregory hacia
adelante es

$$
P(x)=f_0+u\,\Delta f_0+\frac{u(u-1)}{2!}\,\Delta^2 f_0+\frac{u(u-1)(u-2)}{3!}\,\Delta^3 f_0+\cdots,
\qquad u=\frac{x-x_0}{h}
$$

Como $\dfrac{du}{dx}=\dfrac1h$, derivando respecto de $x$:

$$
f'(x)\approx P'(x)=\frac1h\left[\Delta f_0+\frac{2u-1}{2}\Delta^2 f_0+
\frac{3u^2-6u+2}{6}\Delta^3 f_0+\cdots\right]
$$

- En $x=x_0$ ($u=0$): $\;f'(x_0)\approx\dfrac{\Delta f_0}{h}=\dfrac{f_1-f_0}{h}$
  (diferencia hacia adelante de dos puntos).
- Tomando un término más se obtiene la diferencia hacia adelante de tres puntos:
  $\;\Delta f_0-\tfrac12\Delta^2 f_0=\dfrac{-3f_0+4f_1-f_2}{2}$ (ver 2.2).
- En el extremo derecho se usa el polinomio hacia atrás:
  $\;f'(x_n)\approx\dfrac{\nabla f_n}{h}=\dfrac{f_n-f_{n-1}}{h}$.
- Para un punto interior conviene centrar el polinomio en $x_i$; resulta la diferencia centrada:

$$
f'(x_i)\approx\frac{f_{i+1}-f_{i-1}}{2h}
$$

*Fuente: presentación «3. Derivación numérica»; Burden & Faires, secc. 4.1; Chapra & Canale,
cap. 23.*

### 2.2. Fórmulas de tres y cinco puntos

Las fórmulas con $m$ puntos son exactas para polinomios de grado **≤ $m-1$**. En los términos de
error, $\xi$ es un punto del intervalo considerado.

#### Tres puntos

Hacia adelante (Burden, ec. 4.4):

$$
f'(x_0)=\frac{-3f_0+4f_1-f_2}{2h}-\frac{h^2}{3}f^{(3)}(\xi),\qquad \xi\in(x_0,x_2)
$$

Hacia atrás (Burden, ec. 4.5):

$$
f'(x_n)=\frac{3f_n-4f_{n-1}+f_{n-2}}{2h}+\frac{h^2}{3}f^{(3)}(\xi)
$$

Centrada (Burden, ec. 4.6):

$$
f'(x_i)=\frac{f_{i+1}-f_{i-1}}{2h}-\frac{h^2}{6}f^{(3)}(\xi)
$$

#### Cinco puntos

Centrada (Burden, ec. 4.7):

$$
f'(x_i)=\frac{f_{i-2}-8f_{i-1}+8f_{i+1}-f_{i+2}}{12h}+\frac{h^4}{30}f^{(5)}(\xi)
$$

Hacia adelante (Burden ecs. 4.8-4.9; Chapra ec. 23.4):

$$
f'(x_0)=\frac{-25f_0+48f_1-36f_2+16f_3-3f_4}{12h}+O(h^4)
$$

$$
f'(x_n)=\frac{3f_{n-4}-16f_{n-3}+36f_{n-2}-48f_{n-1}+25f_n}{12h}+O(h^4)
$$

#### Segunda derivada

Hacia adelante (Burden, ec. 4.10):

$$
f''(x_0)=\frac{2f_0-5f_1+4f_2-f_3}{h^2}-h\,f^{(3)}(\xi)
$$

Centrada (Burden, ec. 4.11; Chapra, ec. 23.7):

$$
f''(x_i)=\frac{f_{i+1}-2f_i+f_{i-1}}{h^2}-\frac{h^2}{12}f^{(4)}(\xi)
$$

Hacia atrás (Burden, ec. 4.12):

$$
f''(x_n)=\frac{-f_{n-3}+4f_{n-2}-5f_{n-1}+2f_n}{h^2}+h\,f^{(3)}(\xi)
$$

Para igual $h$, la formulación centrada es más precisa que la simple o la de tres puntos hacia
adelante/atrás: el término principal de su error es $O(h^2)$ frente a $O(h)$ de la diferencia
simple.

### 2.3. Error: truncamiento vs. redondeo

El error observado es la suma de dos efectos opuestos:

- **Error de truncamiento:** $O(h^p)$; disminuye al achicar $h$. En la centrada de tres puntos es
  $-\frac{h^2}{6}f^{(3)}(\xi)$; en la de cinco puntos es $O(h^4)$.
- **Error de redondeo:** si los valores tabulados tienen error $\varepsilon$, al dividir por $h$
  se amplifica como $\varepsilon/h$ (y como $\varepsilon/h^2$ para la segunda derivada). Crece al
  achicar $h$.

Por tanto existe un $h$ óptimo. Burden lo resume: cuando $h$ se hace muy pequeño, el error de
redondeo domina y la aproximación puede volverse errónea. La presentación de cátedra lo ilustra
con $f(x)=e^x$ en $x=1$: al seguir reduciendo el paso aparece cancelación catastrófica en lugar
de mayor precisión.

### 2.4. Extrapolación de Richardson

Si una aproximación $N(h)$ tiene error principal $O(h^p)$, se combinan dos cálculos con pasos $h$
y $h/2$ para cancelarlo. Burden enuncia el esquema recursivo general:

$$
N_j(h)=N_{j-1}\!\left(\frac h2\right)+
\frac{N_{j-1}(h/2)-N_{j-1}(h)}{4^{\,j}-1},\qquad j=2,3,\ldots
$$

**Caso usual ($p=2$), Chapra ec. 23.8**, aplicado a diferenciación centrada $D$:

$$
D_{\text{mej}}(h/2)=D(h/2)+\frac{D(h/2)-D(h)}{4-1}
=\frac{4D(h/2)-D(h)}{3}=O(h^4)
$$

**Ejemplo 23.2 de Chapra & Canale.** Se estima $f'(0.5)$ con $h_1=0.5$ y $h_2=0.25$:

$$
D(0.5)=\frac{0.2-1.2}{1}=-1.0\quad(e_t=-9.6\%)
$$

$$
D(0.25)=\frac{0.6363281-1.103516}{0.5}=-0.934375\quad(e_t=-2.4\%)
$$

$$
D_{\text{Richardson}}=\frac{4(-0.934375)-(-1.0)}{3}=-0.9125
$$

coincidiendo con el valor verdadero $-0.9125$. Richardson cancela el $O(h^2)$ y eleva el orden a
$O(h^4)$.

---

## 3. Integración numérica

Integrar el polinomio interpolante de grado $m$ sobre $[a,b]$ da una **fórmula cerrada de
Newton-Cotes**. Las de la unidad son:

| Fórmula | Grado | Expresión (aplicación simple) | Error | Restricción |
|---|---|---|---|---|
| Trapecio | 1 | $\dfrac h2(f_0+f_1)$ | $-\dfrac{h^3}{12}f''(\xi)=-\dfrac{(b-a)^3}{12}f''(\xi)$ | — |
| Simpson 1/3 | 2 | $\dfrac h3(f_0+4f_1+f_2)$ | $-\dfrac{h^5}{90}f^{(4)}(\xi)=-\dfrac{(b-a)^5}{2880}f^{(4)}(\xi)$ | $n$ par (compuesta) |
| Simpson 3/8 | 3 | $\dfrac{3h}{8}(f_0+3f_1+3f_2+f_3)$ | $-\dfrac{3h^5}{80}f^{(4)}(\xi)=-\dfrac{(b-a)^5}{6480}f^{(4)}(\xi)$ | $n$ múltiplo de 3 |

*Fuente: presentaciones «4. Integración numérica» y «5. Fórmulas de Simpson»; Burden, secc. 4.4
(ecs. 4.25-4.27); Chapra, ec. 21.5 y cuadros 21.2-21.4.*

### 3.1. Fórmula de los trapecios

**Aplicación simple** ($h=b-a$):

$$
\int_a^b f(x)\,dx\approx\frac h2\bigl[f(a)+f(b)\bigr],\qquad
E_t=-\frac{(b-a)^3}{12}f''(\xi)
$$

Exacta para polinomios de grado ≤ 1 (rectas).

**Aplicación compuesta.** sea $h=\dfrac{b-a}{n}$, $x_j=a+jh$:

$$
\int_a^b f(x)\,dx\approx
\frac h2\left[f(x_0)+2\sum_{j=1}^{n-1}f(x_j)+f(x_n)\right]
$$

Burden (teorema 4.5), para $f\in C^2[a,b]$:

$$
\int_a^b f(x)\,dx=
\frac h2\left[f(a)+2\sum_{j=1}^{n-1}f(x_j)+f(b)\right]
-\frac{(b-a)}{12}h^2 f''(\mu),\qquad \mu\in(a,b)
$$

Chapra (ecs. 21.10-21.11) escribe $E_t=-\dfrac{(b-a)^3}{12n^2}\overline{f''}$, es decir
$O(h^2)$: duplicar $n$ reduce el error aproximadamente en un factor 4.

### 3.2. Fórmulas de Romberg

Romberg aplica **extrapolación de Richardson al trapecio compuesto**. El error del trapecio tiene
expansión en potencias pares de $h$:

$$
I=I(h)+a_1h^2+a_2h^4+a_3h^6+\cdots
$$

Al combinar estimaciones con $h$ y $h/2$ se cancela sucesivamente $h^2$, $h^4$, $h^6$, etc. La
tabla triangular se define por

$$
R_{i,1}=T\!\left(\frac{h}{2^{i-1}}\right),\qquad
R_{i,j}=R_{i,j-1}+\frac{R_{i,j-1}-R_{i-1,j-1}}{4^{\,j-1}-1},\quad 2\le j\le i
$$

La tabla se llena **por filas** (algoritmo 4.2 de Burden): primero la columna 1
completa y después las columnas sucesivas.

En la presentación de cátedra y en Chapra (fig. 22.3) los mismos números se acomodan en forma
**triangular superior**: la primera fila reúne la mejor estimación de cada orden. En ese arreglo,
si $I_m$ es la entrada de la columna anterior situada **debajo** (calculada con el paso más fino)
e $I_l$ la de la misma fila (paso el doble de grande), las combinaciones son:

$$
\text{Col. 2:}\quad \frac{4I_m-I_l}{3}=\frac{4I(h/2)-I(h)}{3}
\qquad
\text{Col. 3:}\quad \frac{16I_m-I_l}{15}
\qquad
\text{Col. 4:}\quad \frac{64I_m-I_l}{63}
$$

Órdenes por columna: $O(h^2),\,O(h^4),\,O(h^6),\,O(h^8)$.

**Ejemplo clásico (cátedra y Chapra, ejemplo 22.1):**

$$
f(x)=0.2+25x-200x^2+675x^3-900x^4+400x^5,\quad
[0,0.8],\quad I_{\text{exacta}}=1.640533
$$

| Fila | $O(h^2)$ | $O(h^4)$ | $O(h^6)$ | $O(h^8)$ |
|---|---|---|---|---|
| 1 ($n=1$) | 0.172800 | 1.367467 | 1.640533 | 1.640533 |
| 2 ($n=2$) | 1.068800 | 1.623467 | 1.640533 | — |
| 3 ($n=4$) | 1.484800 | 1.639467 | — | — |
| 4 ($n=8$) | 1.600800 | — | — | — |

### 3.3. Fórmula de Simpson 1/3

Se integra el polinomio de segundo grado que pasa por $x_0$, $x_1=x_0+h$ y $x_2=x_0+2h$:

$$
\int_{x_0}^{x_2} f(x)\,dx\approx\frac h3\bigl[f(x_0)+4f(x_1)+f(x_2)\bigr]
$$

Chapra (ec. 21.15), con $b-a=2h$:

$$
I\approx(b-a)\,\frac{f(x_0)+4f(x_1)+f(x_2)}{6}
$$

(punto medio con peso $2/3$; extremos con peso $1/6$ cada uno). Error:

$$
E_t=-\frac{(b-a)^5}{2880}f^{(4)}(\xi)=-\frac{h^5}{90}f^{(4)}(\xi)=O(h^4)
$$

Es exacta para polinomios de grado ≤ 3.

**Compuesta** ($n$ par):

$$
\int_a^b f(x)\,dx\approx\frac h3\left[
f(x_0)+4\!\!\sum_{i\ \text{impar}}\!f(x_i)
+2\!\!\sum_{\substack{i\ \text{par}\\ i\ne 0,n}}\!f(x_i)+f(x_n)\right]
$$

Error global (Chapra, ec. 21.19): $E_a=-\dfrac{(b-a)^5}{180n^4}\overline{f^{(4)}}$, es decir
$O(h^4)$. Los puntos impares son puntos medios de cada doblete (peso 4); los pares son
compartidos por dos aplicaciones (peso 2).

*Ejemplo 21.5 de Chapra:* para el polinomio de Romberg con $n=4$ ($h=0.2$), $I=1.623467$,
$e_t=1.04\%$.

### 3.4. Regla de los tres octavos de Simpson

Se integra el polinomio cúbico que pasa por cuatro puntos consecutivos:

$$
\int_{x_0}^{x_3} f(x)\,dx\approx\frac{3h}{8}
\bigl[f(x_0)+3f(x_1)+3f(x_2)+f(x_3)\bigr],\qquad h=\frac{b-a}{3}
$$

Error (Burden, ec. 4.27; Chapra, ec. 21.21):

$$
E_t=-\frac{3h^5}{80}f^{(4)}(\xi)=-\frac{(b-a)^5}{6480}f^{(4)}(\xi)=O(h^4)
$$

Requiere que el número de segmentos sea múltiplo de 3. A igual $h$, el denominador 6480 frente a
2880 la hace algo más exacta que Simpson 1/3, pero se prefiere 1/3 porque logra el mismo orden
con tres puntos en lugar de cuatro.

### 3.5. Métodos combinados

Si el número de segmentos es impar y no es múltiplo de 3, se aplica Simpson 1/3 a los primeros
segmentos pares y Simpson 3/8 a los últimos tres (cátedra, presentación «5. Fórmulas de Simpson»;
Chapra, fig. 21.12 y ejemplo 21.6). Así se mantiene $O(h^4)$ en todo el intervalo.

**Ejemplo 21.6 de Chapra.** Mismo polinomio de Romberg en $[0,0.8]$ con 5 segmentos ($h=0.16$):

$$
\begin{aligned}
f(0)&=0.2,& f(0.16)&=1.296919,& f(0.32)&=1.743393,\\
f(0.48)&=3.186015,& f(0.64)&=3.181929,& f(0.80)&=0.232
\end{aligned}
$$

$$
I_{1/3}=0.32\,\frac{0.2+4(1.296919)+1.743393}{6}=0.3803237
$$

$$
I_{3/8}=0.48\,\frac{1.743393+3(3.186015+3.181929)+0.232}{8}=1.264754
$$

$$
I=0.3803237+1.264754=1.645077,\qquad E_t=1.640533-1.645077=-0.004544\;(-0.28\%)
$$

El resultado no es exacto: el integrando es de grado 5 y las reglas de Simpson son exactas solo
hasta grado 3. La combinación se elige por la paridad del número de segmentos, no por exactitud
polinómica.

### 3.6. Newton-Cotes: fórmulas cerradas y abiertas

- **Cerradas:** incluyen los extremos del intervalo como nodos (trapecio, Simpson 1/3, Simpson
  3/8, regla de Boole). Todas se escriben como «ancho × altura promedio» (Chapra, ec. 21.5).
- **Abiertas:** no usan los extremos; sirven cuando $f$ no está definida en ellos. Burden cita la
  regla del punto medio $\displaystyle\int_a^b f\approx(b-a)f\!\left(\frac{a+b}{2}\right)$ y la
  regla abierta de dos puntos
  $\displaystyle\int_a^b f\approx\frac{b-a}{2}\left[f\!\left(a+\frac h3\right)+f\!\left(b-\frac h3\right)\right]$,
  con $h=(b-a)/3$.

Burden destaca además que, para $n$ par, las fórmulas cerradas tienen grado de precisión $n+1$
(mientras que el polinomio interpolante es de grado a lo sumo $n$): por eso Simpson 1/3 ($n=2$) es
exacta hasta grado 3.

---

## 4. Conceptos clave

| Concepto | Definición operativa |
|---|---|
| **Diferencia hacia adelante** | $\Delta f_i=f_{i+1}-f_i$. Fórmulas en el extremo izquierdo. |
| **Diferencia hacia atrás** | $\nabla f_i=f_i-f_{i-1}$. Fórmulas en el extremo derecho. |
| **Diferencia centrada** | $\delta f_i=f_{i+1}-f_{i-1}$. Mayor precisión para igual $h$. |
| **Newton-Gregory** | Polinomio interpolante en diferencias; al derivarlo surgen las fórmulas de diferenciación. |
| **Newton-Cotes** | Familia de reglas de integración obtenidas al integrar el polinomio interpolante. |
| **Error de truncamiento** | Parte del error debida a la aproximación; se expresa como $O(h^p)$. |
| **Error de redondeo** | Parte del error debida a la aritmética finita; crece al achicar $h$ en diferenciación. |
| **Extrapolación de Richardson** | Combinación de estimaciones con $h$ y $h/2$ para cancelar el término principal del error. |
| **Romberg** | Richardson aplicado al trapecio compuesto; tabla con órdenes $O(h^2),O(h^4),O(h^6),\ldots$ |
| **Simpson 1/3** | Newton-Cotes de grado 2, pesos $1-4-1$, exige $n$ par. |
| **Simpson 3/8** | Newton-Cotes de grado 3, pesos $1-3-3-1$, exige $n$ múltiplo de 3. |
| **Trapecio compuesto** | Suma de trapecios simples, error $O(h^2)$. |

---

## 5. Ejercicios de repaso

### Diferenciación

**E1.** Partiendo del polinomio de Newton-Gregory, demuestre
$f'(x_i)\approx\dfrac{f_{i+1}-f_{i-1}}{2h}$ y escriba su error de truncamiento.

**E2.** Con $f(x)=\ln x$, $x_0=1.8$, $h=0.1$, aproxime $f'(1.8)$ mediante: (a) diferencia hacia
adelante de tres puntos, (b) diferencia centrada de tres puntos, (c) diferencia centrada de cinco
puntos. Compare con el valor exacto $1/1.8$. *(Práctica de derivación de la cátedra.)*

**E3.** Explique por qué, en diferenciación numérica, disminuir $h$ por debajo de cierto valor
empeora el resultado. ¿Qué error domina en ese régimen?

**E4.** Aplique Richardson a $D(0.5)=-1.0$ y $D(0.25)=-0.934375$. Escriba el orden del resultado
y comprobación con el valor verdadero $-0.9125$.

### Integración

**E5.** Calcule la integral del polinomio de Romberg en $[0,0.8]$ con el trapecio simple y con el
trapecio compuesto de $n=4$. Compare con $1.640533$.

**E6.** Complete la tabla de Romberg del polinomio anterior para $n=1,2,4,8$ y verifique la
columna $O(h^8)$.

**E7.** Aproxime $\displaystyle\int_0^{\pi/2}\sin x\,dx$ con Simpson 1/3 ($n=4$) y estime el error
con la cota $-\dfrac{(b-a)^5}{2880}\max|f^{(4)}|$.

**E8.** Aproxime $\displaystyle\int_0^3 e^{-x^2}dx$ con Simpson 3/8 ($n=3$) y con un esquema
combinado de 5 subintervalos. Justifique la combinación elegida.

**E9.** Indique cuántos subintervalos exige cada método — trapecio compuesto, Simpson 1/3,
Simpson 3/8, Romberg — y justifique brevemente.

---

## 6. Resumen para el parcial

1. **Derivar = interpolar + derivar.** Newton-Gregory genera las diferencias hacia
   adelante/atrás/centradas. La centrada de tres puntos es $O(h^2)$ y la de cinco puntos $O(h^4)$.
2. **Segunda derivada centrada:** $\dfrac{f_{i+1}-2f_i+f_{i-1}}{h^2}$, error $O(h^2)$.
3. **$h$ pequeño no es sinónimo de precisión:** el truncamiento baja con $h$, el redondeo sube como
   $1/h$ (o $1/h^2$ en la segunda derivada).
4. **Richardson:** $\dfrac{4D(h/2)-D(h)}{3}$ convierte un esquema $O(h^2)$ en $O(h^4)$.
5. **Integrar = interpolar + integrar.** Trapecio = grado 1; Simpson 1/3 = grado 2;
   Simpson 3/8 = grado 3.
6. **Trapecio compuesto:** $\dfrac h2\left[f_0+2\sum_{1}^{n-1}f_j+f_n\right]$, error
   $-\dfrac{(b-a)}{12}h^2f''(\mu)=O(h^2)$.
7. **Romberg:** $R_{i,j}=R_{i,j-1}+\dfrac{R_{i,j-1}-R_{i-1,j-1}}{4^{j-1}-1}$; tabla triangular
   con columnas $O(h^2),O(h^4),O(h^6),O(h^8)$. Para el polinomio de la cátedra converge a
   $1.640533$.
8. **Simpson 1/3:** $\dfrac h3(f_0+4f_1+f_2)$, error $-\dfrac{(b-a)^5}{2880}f^{(4)}(\xi)$;
   compuesto exige $n$ par.
9. **Simpson 3/8:** $\dfrac{3h}{8}(f_0+3f_1+3f_2+f_3)$, error
   $-\dfrac{(b-a)^5}{6480}f^{(4)}(\xi)$; exige $n$ múltiplo de 3. Si el número de segmentos no
   encaja, se combina 1/3 (primera parte) con 3/8 (últimos tres).
10. **Regla práctica:** si el integrando es polinómico de grado ≤ 3, las reglas de Simpson son
    exactas; si tiene derivadas cuartas grandes, conviene subdividir antes que subir el orden.

---

## 7. Fuentes

1. **Programa de Métodos Computacionales 2025** — bloque «Tema 6» (define el alcance).
2. **Presentaciones de cátedra (Tema 5 y 6):**
   - `3. Derivación numérica.pdf` — Newton-Gregory, fórmulas de diferenciación, error.
   - `4. Integración numérica.pdf` — trapecio, Romberg/Richardson, ejemplo polinómico.
   - `5. Fórmulas de Simpson.pdf` — Simpson 1/3, 3/8 y métodos combinados.
3. **TP 6** (`Prácticos/Tema 5 y 6/TP_6.pdf`) — competencias y consignas.
4. **Ejercicios resueltos T5-T6** (`Métodos de integración.pdf`) — apoyo de cálculo.
5. **Hoja de fórmulas del 2.º parcial** — recordatorio de fórmulas de derivación e integración.
6. **Burden, R. L. & Faires, J. D.**, *Análisis Numérico*, 10.ª ed., Cap. 4 «Diferenciación
   numérica e integración»: secc. 4.1 (diferenciación y Richardson), 4.4 (Newton-Cotes y
   trapecio compuesto) y 4.5 (integración de Romberg).
7. **Chapra, S. C. & Canale, R. P.**, *Métodos Numéricos para Ingenieros*, 5.ª ed., Parte 6:
   cap. 21 «Fórmulas de integración de Newton-Cotes», cap. 22 «Integración numérica» (Romberg) y
   cap. 23 «Diferenciación numérica» (fórmulas de alta exactitud y Richardson).

> **Nota metodológica:** la edición 7.ª de Burden & Faires incluida en el material es un escaneo
> de baja calidad y **no se utilizó como fuente de ecuaciones**. Todas las fórmulas verificadas
> provienen de la 10.ª ed. de Burden & Faires y de la 5.ª ed. de Chapra & Canale; los ejemplos
> numéricos se contrastaron con las presentaciones y los ejercicios de la cátedra.
