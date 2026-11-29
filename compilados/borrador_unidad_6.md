# Unidad 6 — Diferenciación e integración numérica

> **Borrador de estudio (Investigador).** Fuente de verdad del alcance: programa de la asignatura,
> bloque «Tema 6». Materiales analizados: presentaciones de cátedra de Derivación numérica,
> Integración numérica y Fórmulas de Simpson; TP 6; Ejercicios resueltos T5-T6; Hoja de fórmulas
> del 2.º parcial; Burden & Faires 10.ª ed. (Cap. 4); Chapra & Canale 5.ª ed. (Caps. 21, 22 y 23).
> Lo que se agregó como apoyo y no figura literalmente en esos materiales se marca **[complemento]**.

---

## 0. Mapa de la unidad

El tema se organiza en dos bloques que comparten una misma idea: **reemplazar la función por un
polinomio que pasa por los datos y operar sobre ese polinomio**.

| Bloque | Operación sobre el polinomio | Resultado |
|---|---|---|
| Diferenciación | derivar el polinomio de interpolación | fórmulas en diferencias (Newton-Gregory) |
| Integración | integrar el polinomio de interpolación | fórmulas de Newton-Cotes (trapecio, Simpson 1/3, Simpson 3/8) |

Dos ideas transversales que la cátedra y los libros remarcan:

1. **Error de truncamiento:** se reduce al disminuir $h$ o al usar más puntos (orden superior).
2. **Error de redondeo:** al disminuir demasiado $h$, la resta de valores casi iguales amplifica
   la precisión finita de la máquina. En derivación numérica existe un tamaño de paso óptimo.

---

## Índice

1. Objetivos de la unidad (alcance del programa)
2. Diferenciación numérica
   - 2.1. Idea de base
   - 2.2. Fórmulas de tres y cinco puntos
   - 2.3. Error: truncamiento vs. redondeo
   - 2.4. Extrapolación de Richardson
3. Integración numérica (fórmulas de Newton-Cotes)
   - 3.1. Fórmula de los trapecios
   - 3.2. Fórmulas de Romberg
   - 3.3. Fórmula de Simpson 1/3
   - 3.4. Regla de los tres octavos de Simpson
   - 3.5. Métodos combinados
   - 3.6. Newton-Cotes: cerradas y abiertas
4. Conceptos clave (glosario)
5. Ejercicios de repaso
6. Resumen para el parcial
7. Fuentes

---

## 1. Objetivos de la unidad (alcance del programa)

Según el programa de la asignatura, el Tema 6 comprende:

### Diferenciación numérica
- Diferenciación y derivación a partir de las fórmulas de interpolación de Newton-Gregory.
- Estimación de los errores cometidos.

### Integración numérica
- Fórmula de los trapecios.
- Fórmulas de Romberg.
- Fórmula de Simpson.
- Regla de los tres octavos de Simpson.

Competencias del TP 6 (texto de la cátedra): «Aplicar los métodos numéricos para el cálculo de
derivadas e integrales empleando las fórmulas de Newton-Gregory, trapecios, Romberg y Simpson.
Estimar el error cometido en cada caso e interpretar su significado.»

---

## 2. Diferenciación numérica

### 2.1. Idea de base

Se conoce $f$ en puntos igualmente espaciados $x_i = x_0 + i h$. Se construye el polinomio de
Newton-Gregory hacia adelante:

$$
P(x)=f_0+u\,\Delta f_0+\frac{u(u-1)}{2!}\,\Delta^2 f_0+\frac{u(u-1)(u-2)}{3!}\,\Delta^3 f_0+\cdots,
\qquad u=\frac{x-x_0}{h}
$$

Derivando respecto de $x$ y recordando que $\dfrac{du}{dx}=\dfrac1h$:

$$
f'(x)\approx P'(x)=\frac1h\left[\Delta f_0+\frac{2u-1}{2}\Delta^2 f_0+
\frac{3u^2-6u+2}{6}\Delta^3 f_0+\cdots\right]
$$

En $x=x_0$ ($u=0$) se obtiene la **fórmula de diferencias hacia adelante**:

$$
f'(x_0)\approx \frac{f_1-f_0}{h}
$$

En $x=x_n$ se obtiene la **fórmula hacia atrás**:

$$
f'(x_n)\approx \frac{f_n-f_{n-1}}{h}
$$

Para un punto interior $x_i$ conviene centrar el polinomio en $x_i$ y derivar en $u=0$, lo que
produce la **fórmula centrada**:

$$
f'(x_i)\approx\frac{f_{i+1}-f_{i-1}}{2h}
$$

*Fuente: presentación «3. Derivación numérica»; Burden & Faires, secc. 4.1; Chapra & Canale,
secc. 23.1.*

### 2.2. Fórmulas de tres y cinco puntos

Derivando más términos del polinomio interpolante (o usando expansiones de Taylor, como hace
Burden) se obtienen las fórmulas más usadas. Todas son **exactas para polinomios de grado
inferior al número de puntos menos uno**.

#### Tres puntos

Hacia adelante (**Burden**, ec. 4.4):

$$
f'(x_0)=\frac{-3f_0+4f_1-f_2}{2h}-\frac{h^2}{3}f^{(3)}(\xi),\qquad \xi\in(x_0,x_2)
$$

Hacia atrás (**Burden**, ec. 4.5):

$$
f'(x_n)=\frac{3f_n-4f_{n-1}+f_{n-2}}{2h}+\frac{h^2}{3}f^{(3)}(\xi)
$$

Centrada (**Burden**, ec. 4.6):

$$
f'(x_i)=\frac{f_{i+1}-f_{i-1}}{2h}-\frac{h^2}{6}f^{(3)}(\xi)
$$

#### Cinco puntos

Centrada (**Burden**, ec. 4.7):

$$
f'(x_i)=\frac{f_{i-2}-8f_{i-1}+8f_{i+1}-f_{i+2}}{12h}+\frac{h^4}{30}f^{(5)}(\xi)
$$

Hacia adelante y hacia atrás (**Chapra**, ec. 23.4; también Burden, ecs. 4.8 y 4.9):

$$
f'(x_0)=\frac{-25f_0+48f_1-36f_2+16f_3-3f_4}{12h}+O(h^4)
$$

$$
f'(x_n)=\frac{3f_{n-4}-16f_{n-3}+36f_{n-2}-48f_{n-1}+25f_n}{12h}+O(h^4)
$$

Chapra & Canale sistematiza estas fórmulas con pesos coeficientes derivados de la interpolación
de Lagrange de alta exactitud y remarca que, para igual $h$, la formulación centrada es más
precisa que la simple o la de tres puntos hacia adelante/atrás.

#### Segunda derivada

Hacia adelante (**Burden**, ec. 4.10):

$$
f''(x_0)=\frac{2f_0-5f_1+4f_2-f_3}{h^2}-h f^{(3)}(\xi)
$$

Centrada (**Burden**, ec. 4.11; **Chapra**, ec. 23.7):

$$
f''(x_i)=\frac{f_{i+1}-2f_i+f_{i-1}}{h^2}-\frac{h^2}{12}f^{(4)}(\xi)
$$

Hacia atrás (**Burden**, ec. 4.12):

$$
f''(x_n)=\frac{-f_{n-3}+4f_{n-2}-5f_{n-1}+2f_n}{h^2}+h f^{(3)}(\xi)
$$

### 2.3. Error: truncamiento vs. redondeo

La cátedra y Burden insisten en la misma advertencia: disminuir $h$ no siempre mejora el
resultado. El error total es la suma de:

- **Error de truncamiento:** $O(h^p)$ (por ejemplo, $O(h^2)$ en la centrada de tres puntos).
  Disminuye al reducir $h$.
- **Error de redondeo:** si los valores de $f$ tienen error $\varepsilon$, la división por $h$
  (o por $h^2$) amplifica ese error como $\varepsilon/h$ (o $\varepsilon/h^2$). Crece al reducir $h$.

Por tanto existe un $h$ óptimo que equilibra ambos efectos. Burden lo resume así: «cuando $h$ se
hace pequeño, el error de redondeo se vuelve dominante y la aproximación puede tornarse errónea».

**Ejemplo de la cátedra (presentación de Derivación numérica).** Para $f(x)=e^x$ en $x=1$, con
arredondamiento a 5 cifras y $x=0.9,1,1.1$, la fórmula centrada produce un resultado que no
mejora al seguir achicando el paso: aparece la inestabilidad por cancelación catastrófica.

### 2.4. Extrapolación de Richardson

Si una aproximación $N(h)$ tiene error $O(h^p)$, se puede combinar dos cálculos con pasos $h$ y
$h/2$ para cancelar el término principal del error. Burden enuncia el procedimiento general:

$$
N_j(h)=N_{j-1}\!\left(\frac h2\right)+
\frac{N_{j-1}(h/2)-N_{j-1}(h)}{4^{\,j}-1},
\qquad j=2,3,\ldots
$$

**Caso usual ($p=2$), variante de Chapra (ec. 23.8):**

$$
D(h/2)+\frac{D(h/2)-D(h)}{4-1}=\frac{4D(h/2)-D(h)}{3}
$$

donde $D$ es una diferenciación centrada. El resultado tiene error $O(h^4)$.

**Ejemplo 23.2 de Chapra & Canale.** Con la misma función del ejemplo 23.1 se estima $f'(0.5)$
usando $h_1=0.5$ y $h_2=0.25$:

$$
D(0.5)=\frac{0.2-1.2}{1}=-1.0,\qquad e_t=-9.6\%
$$

$$
D(0.25)=\frac{0.6363281-1.103516}{0.5}=-0.934375,\qquad e_t=-2.4\%
$$

$$
D_{\text{Richardson}}=\frac{4(-0.934375)-(-1.0)}{3}=-0.9125
$$

que coincide con el valor verdadero $-0.9125$. Es una demostración clara de cómo Richardson
cancela el $O(h^2)$ y eleva el orden a $O(h^4)$.

*Fuente: Burden, secc. 4.1 ( Richardson para diferenciación) y Chapra, secc. 23.1.*

---

## 3. Integración numérica (fórmulas de Newton-Cotes)

Integrar un polinomio interpolante de grado $m$ sobre $[a,b]$ produce una **fórmula cerrada de
Newton-Cotes**. Las usadas en la unidad son:

| Fórmula | Grado del polinomio | Expresión | Error |
|---|---|---|---|
| Trapecio | 1 | $\dfrac h2(f_0+f_1)$ | $-\dfrac{(b-a)^3}{12}f''(\xi)$ |
| Simpson 1/3 | 2 | $\dfrac h3(f_0+4f_1+f_2)$ | $-\dfrac{(b-a)^5}{2880}f^{(4)}(\xi)$ |
| Simpson 3/8 | 3 | $\dfrac{3h}{8}(f_0+3f_1+3f_2+f_3)$ | $-\dfrac{(b-a)^5}{6480}f^{(4)}(\xi)$ |

*Fuente: presentaciones «4. Integración numérica» y «5. Fórmulas de Simpson»; Burden, secc. 4.4;
Chapra, ec. 21.5 y cuadros 21.2-21.4.*

### 3.1. Fórmula de los trapecios

**Aplicación simple** sobre $[a,b]$, con $h=b-a$:

$$
\int_a^b f(x)\,dx\approx \frac h2\bigl[f(a)+f(b)\bigr],
\qquad E_t=-\frac{(b-a)^3}{12}f''(\xi)
$$

Es exacta para polinomios de grado $\le 1$ (rectas).

**Aplicación múltiple (compuesta).** Se divide $[a,b]$ en $n$ subintervalos de ancho
$h=(b-a)/n$, $x_j=a+jh$:

$$
\int_a^b f(x)\,dx\approx \frac h2\left[f(x_0)+2\sum_{j=1}^{n-1}f(x_j)+f(x_n)\right]
$$

Con $f\in C^2[a,b]$, **Burden** (teorema 4.5) da la forma del error:

$$
\int_a^b f(x)\,dx=\frac h2\left[f(a)+2\sum_{j=1}^{n-1}f(x_j)+f(b)\right]
-\frac{(b-a)}{12}h^2 f''(\mu),\qquad \mu\in(a,b)
$$

**Chapra** (ecs. 21.10 y 21.11) escribe el mismo resultado promediando las segundas derivadas:

$$
E_t=-\frac{(b-a)^3}{12n^2}\overline{f''}\qquad\Longrightarrow\qquad O(h^2)
$$

y destaca que duplicar $n$ reduce el error aproximadamente en un factor 4.

### 3.2. Fórmulas de Romberg

Romberg aplica **extrapolación de Richardson a la regla compuesta del trapecio**. La clave es
que el error del trapecio compuesto tiene expansión en potencias pares de $h$:

$$
I=I(h)+a_1 h^2+a_2 h^4+a_3 h^6+\cdots
$$

Al calcular con $h$ y $h/2$ se elimina el término $h^2$. Repetiendo el procedimiento se genera
una tabla triangular:

$$
R_{i,1}=T\bigl(h/2^{i-1}\bigr),\qquad
R_{i,j}=R_{i,j-1}+\frac{R_{i,j-1}-R_{i-1,j-1}}{4^{j-1}-1}
$$

(En Burden, algoritmo 4.2, el índice $j$ del enunciado general se corresponde con $4^j-1$ al
partir de $j=1$ en la columna 2.)

Las combinaciones que aparecen en la presentación de cátedra son las tres primeras columnas:

$$
\text{Col. 2:}\quad \frac{4\,I(h/2)-I(h)}{3}
$$

$$
\text{Col. 3:}\quad \frac{16\,I_m-I_l}{15}
$$

$$
\text{Col. 4:}\quad \frac{64\,I_m-I_l}{63}
$$

donde $I_m$ es la entrada de la columna anterior situada **debajo** (paso más fino) e $I_l$ la de
la misma fila (paso el doble de grande). Los órdenes de error por columna son
$O(h^2),\,O(h^4),\,O(h^6),\,O(h^8)$. La tabla se llena **por filas**: primero toda la columna 1
(trapecios cada vez más finos) y luego las columnas sucesivas (algoritmo 4.2 de Burden); en la
figura 22.3 de Chapra los mismos valores se muestran en forma triangular superior.

**Ejemplo clásico de cátedra y de Chapra (ejemplo 22.1).**

$$
f(x)=0.2+25x-200x^2+675x^3-900x^4+400x^5,\qquad [0,0.8],\qquad I_{\text{exacta}}=1.640533
$$

| Fila (segmentos) | Trapecio $O(h^2)$ | $O(h^4)$ | $O(h^6)$ | $O(h^8)$ |
|---|---|---|---|---|
| 1 ($n=1$) | 0.172800 | 1.367467 | 1.640533 | 1.640533 |
| 2 ($n=2$) | 1.068800 | 1.623467 | 1.640533 |  |
| 3 ($n=4$) | 1.484800 | 1.639467 |  |  |
| 4 ($n=8$) | 1.600800 |  |  |  |

Fuente: presentación «4. Integración numérica» y Chapra & Canale, figura 22.3. Los valores de la
tabla coinciden en ambos materiales.

### 3.3. Fórmula de Simpson 1/3

Se integra el polinomio de segundo grado que pasa por $x_0$, $x_1=x_0+h$ y $x_2=x_0+2h$:

$$
\int_{x_0}^{x_2} f(x)\,dx\approx \frac h3\left[f(x_0)+4f(x_1)+f(x_2)\right]
$$

En formato de Chapra (ec. 21.15), con $b-a=2h$:

$$
I\approx (b-a)\,\frac{f(x_0)+4f(x_1)+f(x_2)}{6}
$$

(el punto medio pesa $4/6=2/3$ y los extremos $1/6$ cada uno).

Error para una aplicación simple:

$$
E_t=-\frac{(b-a)^5}{2880}f^{(4)}(\xi)=-\frac{h^5}{90}f^{(4)}(\xi),\qquad O(h^4)
$$

Es exacta para polinomios de grado $\le 3$.

**Simpson compuesto (1/3).** Con $n$ par de subintervalos:

$$
\int_a^b f(x)\,dx\approx \frac h3\left[f(x_0)+4\sum_{\text{í impares}}f(x_i)
+2\sum_{\text{í pares},\,i\ne 0,n}f(x_i)+f(x_n)\right]
$$

Error global: $O(h^4)$ (Chapra, ecs. 21.18 y 21.19; Burden, corolario 4.2).

### 3.4. Regla de los tres octavos de Simpson

Se integra el polinomio cúbico que pasa por cuatro puntos consecutivos:

$$
\int_{x_0}^{x_3} f(x)\,dx\approx \frac{3h}{8}\left[f(x_0)+3f(x_1)+3f(x_2)+f(x_3)\right]
$$

Error (Burden, ec. 4.27; Chapra, ec. 21.21):

$$
E_t=-\frac{3h^5}{80}f^{(4)}(\xi)=-\frac{(b-a)^5}{6480}f^{(4)}(\xi),
\qquad h=\frac{b-a}{3},\qquad O(h^4)
$$

Requiere que el número de segmentos sea múltiplo de 3.

### 3.5. Métodos combinados

Cuando el número de segmentos no es par ni múltiplo de 3, la cátedra y Chapra (fig. 21.12)
proponen combinar reglas: aplicar Simpson 1/3 a los primeros segmentos pares y Simpson 3/8 a
los últimos tres. Así se conserva $O(h^4)$ en todo el intervalo.

**Ejemplo combinado (cátedra, presentación «5. Fórmulas de Simpson», figs. 21.12 de Chapra y
ejemplo 21.6).** Para la misma función polinómica de Romberg en $[0,0.8]$ con 5 segmentos
($h=0.16$), se aplica Simpson 1/3 a los **dos primeros** segmentos y Simpson 3/8 a los **tres
últimos**:

$$
f(0)=0.2,\; f(0.16)=1.296919,\; f(0.32)=1.743393,\; f(0.48)=3.186015,\;
f(0.64)=3.181929,\; f(0.80)=0.232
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

El resultado **no** es exacto: Simpson 1/3 y 3/8 son exactas hasta grado 3, mientras que el
integrando es de grado 5. La combinación se usa porque el número de segmentos es impar y no
encaja ni en la exigencia de $n$ par (1/3) ni en la de $n$ múltiplo de 3 (3/8), manteniendo
$O(h^4)$ en todo el intervalo.

### 3.6. Newton-Cotes: cerradas y abiertas

Burden & Faires ubica estas reglas en el marco general de Newton-Cotes:

- **Cerradas:** usan los extremos del intervalo (trapecio, Simpson 1/3, Simpson 3/8, regla de
  Boole).
- **Abiertas:** no usan los extremos; útiles cuando $f$ no está definida en ellos. Burden cita
  la regla del punto medio $\int_a^b f\approx (b-a)f\!\left(\frac{a+b}{2}\right)$ y la regla abierta
  de dos puntos $\int_a^b f\approx \frac{b-a}{2}\left[f\!\left(a+\frac h3\right)+f\!\left(b-\frac h3\right)\right]$.

Chapra presenta la misma familia en el capítulo 21 y muestra que todas las fórmulas cerradas se
escriben como «ancho × altura promedio» (ec. 21.5).

---

## 4. Conceptos clave (glosario)

| Concepto | Definición operativa |
|---|---|
| **Diferencia hacia adelante** | $\Delta f_i=f_{i+1}-f_i$. Base de las fórmulas de diferenciación en el extremo izquierdo. |
| **Diferencia hacia atrás** | $\nabla f_i=f_i-f_{i-1}$. Base de las fórmulas en el extremo derecho. |
| **Diferencia centrada** | $\delta f_i=f_{i+1}-f_{i-1}$. Mejor precisión para el mismo $h$. |
| **Newton-Gregory** | Polinomio interpolante en diferencias hacia adelante; al derivarlo se obtienen las fórmulas de diferenciación. |
| **Newton-Cotes** | Familia de reglas de integración que integran el polinomio interpolante. |
| **Error de truncamiento** | Parte del error debida a la aproximación del polinomio; se expresa como $O(h^p)$. |
| **Error de redondeo** | Parte del error debida a la aritmética finita; crece al achicar $h$ en diferenciación. |
| **Extrapolación de Richardson** | Combinación de dos estimaciones con $h$ y $h/2$ para cancelar el término principal del error. |
| **Romberg** | Richardson aplicado al trapecio compuesto; tabla triangular con órdenes $O(h^2),O(h^4),O(h^6),\ldots$ |
| **Simpson 1/3** | Regla de Newton-Cotes de grado 2; ponderación $1-4-1$; requiere $n$ par. |
| **Simpson 3/8** | Regla de Newton-Cotes de grado 3; ponderación $1-3-3-1$; requiere $n$ múltiplo de 3. |
| **Trapecio compuesto** | Suma de trapecios simples; error $O(h^2)$. |

---

## 5. Ejercicios de repaso

### Diferenciación

**E1.** Usando la interpolación de Newton-Gregory, derive la fórmula centrada
$f'(x_i)\approx \dfrac{f_{i+1}-f_{i-1}}{2h}$ y escriba su error de truncamiento.

**E2.** Con $f(x)=\ln x$, $x_0=1.8$, $h=0.1$, aproxime $f'(1.8)$ con:
(a) diferencia hacia adelante de 3 puntos, (b) diferencia centrada de 3 puntos,
(c) diferencia centrada de 5 puntos. Compare con el valor exacto $1/1.8$.
*Tomado del ejercicio 1 de la práctica de derivación de la cátedra.*

**E3.** Explique por qué en diferenciación numérica disminuir $h$ por debajo de cierto valor
empeora el resultado. ¿Qué tipo de error domina en ese régimen?

**E4.** Aplique extrapolación de Richardson a dos estimaciones centradas de $f'(0.5)$:
$D(0.5)=-1.0$ y $D(0.25)=-0.934375$. Escriba el orden del resultado.

### Integración

**E5.** Calcule $\displaystyle\int_0^{0.8}(0.2+25x-200x^2+675x^3-900x^4+400x^5)\,dx$ con el
trapecio simple y con el trapecio compuesto de $n=4$. Compare con $1.640533$.

**E6.** Complete la tabla de Romberg para el integrando del ejercicio E5 con $n=1,2,4,8$ y
verifique que la última columna da $1.640533$.

**E7.** Aproxime $\displaystyle\int_0^{\pi/2}\sin x\,dx$ con Simpson 1/3 usando $n=4$ y estime el
error con la cota $-\dfrac{(b-a)^5}{2880}\max|f^{(4)}|$.

**E8.** Aproxime $\displaystyle\int_0^{3} e^{-x^2}dx$ con Simpson 3/8 ($n=3$) y con un esquema
combinado de 5 subintervalos. Justifique la combinación elegida.

**E9.** Indique cuántos subintervalos exige cada regla y justifique: trapecio compuesto,
Simpson 1/3 compuesto, Simpson 3/8 compuesto, Romberg.

---

## 6. Resumen para el parcial

1. **Derivar = interpolar + derivar.** Newton-Gregory genera las diferencias hacia
   adelante/atrás/centradas; la centrada de 3 puntos es $O(h^2)$ y la de 5 puntos $O(h^4)$.
2. **La segunda derivada centrada** es $\dfrac{f_{i+1}-2f_i+f_{i-1}}{h^2}$, con error $O(h^2)$.
3. **En diferenciación, $h$ pequeño no es sinónimo de precisión:** truncamiento baja con $h$,
   redondeo sube como $1/h$ (o $1/h^2$ para la segunda derivada).
4. **Richardson:** $\dfrac{4D(h/2)-D(h)}{3}$ transforma un esquema $O(h^2)$ en $O(h^4)$.
5. **Integrar = interpolar + integrar.** Trapecio = grado 1, Simpson 1/3 = grado 2,
   Simpson 3/8 = grado 3.
6. **Trapecio compuesto:** $\dfrac h2\left[f_0+2\sum_{1}^{n-1}f_j+f_n\right]$, error
   $-\dfrac{(b-a)}{12}h^2 f''(\mu)=O(h^2)$.
7. **Romberg:** $R_{i,j}=R_{i,j-1}+\dfrac{R_{i,j-1}-R_{i-1,j-1}}{4^{j-1}-1}$; tabla con
   columnas $O(h^2),O(h^4),O(h^6),O(h^8)$. Para el polinomio de la cátedra converge a
   $1.640533$.
8. **Simpson 1/3:** $\dfrac h3(f_0+4f_1+f_2)$, error $-\dfrac{(b-a)^5}{2880}f^{(4)}(\xi)$;
   compuesto exige $n$ par.
9. **Simpson 3/8:** $\dfrac{3h}{8}(f_0+3f_1+3f_2+f_3)$; exige $n$ múltiplo de 3; se combina
   con 1/3 cuando el número de segmentos no encaja en ninguno de los dos casos.
10. **Regla práctica:** si el integrando es polinómico de grado $\le 3$, Simpson 1/3 y 3/8 son
    exactos; si tiene derivadas cuartas grandes, conviene subdividir antes que subir el orden.

---

## 7. Fuentes

1. **Programa de Métodos Computacionales 2025** — bloque «Tema 6» (define el alcance).
2. **Presentaciones de cátedra (Tema 5 y 6):**
   - `3. Derivación numérica.pdf` — Newton-Gregory, fórmulas de diferencia y error.
   - `4. Integración numérica.pdf` — trapecio, Romberg/Richardson, ejemplo polinómico.
   - `5. Fórmulas de Simpson.pdf` — Simpson 1/3, 3/8 y métodos combinados.
3. **TP 6** (`Prácticos/Tema 5 y 6/TP_6.pdf`) — competencias y consignas.
4. **Ejercicios resueltos T5-T6** (`Métodos de integración.pdf`) — apoyo de cálculo.
5. **Hoja de fórmulas del 2.º parcial** — recordatorio de fórmulas de derivación e integración.
6. **Burden, R. L. & Faires, J. D.**, *Análisis Numérico*, 10.ª ed., Capítulo 4 «Diferenciación
   numérica e integración»: secc. 4.1 (diferenciación y Richardson), 4.4 (Newton-Cotes y
   trapecio compuesto) y 4.5 (integración de Romberg).
7. **Chapra, S. C. & Canale, R. P.**, *Métodos Numéricos para Ingenieros*, 5.ª ed., Parte 6:
   cap. 21 «Fórmulas de integración de Newton-Cotes», cap. 22 «Integración numérica de
   ecuaciones» (Romberg) y cap. 23 «Diferenciación numérica» (fórmulas de alta exactitud y
   Richardson).

*Nota metodológica:* la edición 7.ª de Burden & Faires disponible en el material es un escaneo de
baja calidad, por lo que **no se usó como fuente de ecuaciones**; toda la terminología y las
ecuaciones verificadas provienen de la 10.ª ed. y de Chapra & Canale 5.ª ed.
