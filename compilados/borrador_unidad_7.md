# Borrador de estudio — Unidad 7: Integración numérica de EDOs

> **Borrador del Investigador.** Fuente de verdad del alcance: bloque «Tema 7» del programa 2025.
> Materiales analizados: presentaciones `EDO I.pdf`, `EDO II.pdf`, `EDO III.pdf`; TP 7; guía de
> laboratorio 7; hoja de fórmulas; ejercicios resueltos T7 (Euler, RK, Milne 3 y 4); Burden &
> Faires 10.ª ed. (Cap. 5, secc. 5.1-5.10) y Chapra & Canale 5.ª ed. (Caps. 25-26 y epílogo PT7).
> Lo que se agregó como apoyo y no figura literalmente en esos materiales se marca **[complemento]**.

---

## Programa (texto literal)

> **Tema 7. INTEGRACIÓN NUMÉRICA DE ECUACIONES DIFERENCIALES ORDINARIAS**
> Métodos que no empiezan por sí mismos. Método de Milne. Ecuaciones de predicción y corrección.
> Error. Estabilidad y estabilidad relativa los métodos.

---

## 0. Mapa de fuentes y organización

| Fuente | Aporte principal |
|---|---|
| Cátedra `EDO I` | PVI, Euler, Euler modificado, error por paso, ejercicio $y'=6x^2/y$. |
| Cátedra `EDO II` | Runge-Kutta (RK1, RK2, RK3, RK4) y error $O(h^{n+1})$. |
| Cátedra `EDO III` | Milne (ecs. 10.5-10.7), estabilidad/relativa, Hamming (ecs. 10.15-10.25), selección de método. |
| Ejercicios resueltos T7 | Tablas numéricas de Euler, Euler modificado, RK4 y Milne para $y'=6x^2/y$. |
| TP 7 / Guía 7 / Hoja de fórmulas | Competencias, consignas y fórmulas de arranque, Milne y Hamming. |
| **Burden 10.ª ed.** | Cap. 5: consistencia, convergencia, estabilidad (teorema 5.20), Adams-Bashforth/Moulton, Milne-Simpson, condición de raíz y ejemplos 5.21. |
| **Chapra 5.ª ed.** | Caps. 25-26: series de Taylor, Heun, RK, predictor-corrector, Milne y modificadores, Hamming, inestabilidad ($y'=-y$), tabla comparativa PT7.3. |

Idea ordenadora: **un método de un paso** usa sólo $y_i$; un **multipaso** usa $y_i,y_{i-1},\dots$ y sus pendientes. Los multipasos «no empiezan por sí mismos».

---

## 1. Planteo del problema (PVI)

Se resuelve

$$
y'=f(x,y),\qquad y(x_0)=y_0,
$$

en $x_0\le x\le x_N$, con malla $x_i=x_0+ih$. Se busca $y_i\approx y(x_i)$.

La cátedra (EDO I) justifica el abordaje numérico igual que en integración: no hay primitiva elemental, es demasiado complicada o la función sólo se conoce tabulada.

- **Aporte Burden:** define el problema de valor inicial, consistencia (def. 5.18), convergencia (def. 5.19) y estabilidad (teorema 5.20): para métodos de un paso, convergente $\iff$ consistente, y si $\tau(h)=O(h^n)$ entonces el error global también es $O(h^n)$.
- **Aporte Chapra:** cap. 25 introduce Euler como «nuevo valor = valor anterior + pendiente × h» (ec. 25.10) y desarrollo de Taylor de orden superior (ec. 25.11).

---

## 2. Métodos que empiezan por sí mismos (arranque)

### 2.1 Series de Taylor

$$
y(x_i+h)=y(x_i)+h y'(x_i)+\frac{h^2}{2!}y''(x_i)+\cdots+\frac{h^n}{n!}y^{(n)}(x_i)+O(h^{n+1})
$$

Para $y'=x+y$, $y(0)=0$: $y'(0)=0$, $y''(0)=1$, $y^{(k)}(0)=1$ para $k\ge2$. Con $h=0{,}3$:
$y(0{,}3)\approx0{,}050$, $y(0{,}6)\approx0{,}222$, $y(0{,}9)\approx0{,}560$ (EDO III, ejemplo 10.1). Estos tres puntos más el inicial permiten arrancar Milne.

- **Aporte Chapra:** ec. 25.11 y ejemplo 25.1 desarrollan la misma idea y muestran que reducir $h$ baja el error de truncamiento pero aumenta el de redondeo.

### 2.2 Euler y Euler modificado

Euler (Taylor de orden 1):

$$
y_{i+1}=y_i+h f(x_i,y_i),\qquad E_{\text{paso}}\le \frac{h^2}{2}y''(\xi)
$$

Euler modificado (Heun iterado), predictor-corrector que **sí empieza solo**:

$$
P(y_{i+1})=y_i+h f(x_i,y_i),
$$

$$
C(y_{i+1})=y_i+\frac h2\bigl[f(x_i,y_i)+f(x_{i+1},P(y_{i+1}))\bigr]
$$

Es la regla del trapecio aplicada a $y'$. Se itera hasta $|C_{j+1}-C_j|<E$. Error por paso $O(h^3)$.

**Ejercicio resuelto de cátedra.** $y'=6x^2/y$, $y(4)=16$, $h=0{,}1$: en $x=4{,}4$, Euler da $18{,}44514$ y Euler modificado $18{,}45901$ ($18{,}45902$ en la tabla comparativa); valor exacto $y=2x\sqrt{x}=18{,}45903573$.

- **Aporte Burden:** ejemplos 5.1-5.3 y tablas 5.6-5.7 comparan Euler y Euler modificado; teorema 5.9 da la cota de error global.
- **Aporte Chapra:** ecs. 25.12-25.18 presentan Heun como predictor-corrector de un paso y su criterio de terminación (ec. 25.17).

### 2.3 Runge-Kutta

Forma general (cátedra EDO II, ec. 9.10; Chapra ec. 25.28):

$$
y_{i+1}=y_i+a_1k_1+\cdots+a_nk_n
$$

RK2 (Heun sin iterar):

$$
k_1=h f(x_i,y_i),\quad k_2=h f(x_i+h,y_i+k_1),\quad y_{i+1}=y_i+\tfrac12(k_1+k_2),\quad E=O(h^3)
$$

RK3:

$$
y_{i+1}=y_i+\tfrac16(k_1+4k_2+k_3)
$$

RK4 clásico:

$$
k_1=h f(x_i,y_i),\quad
k_2=h f\!\left(x_i+\tfrac h2,y_i+\tfrac{k_1}{2}\right),\quad
k_3=h f\!\left(x_i+\tfrac h2,y_i+\tfrac{k_2}{2}\right),\quad
k_4=h f(x_i+h,y_i+k_3)
$$

$$
y_{i+1}=y_i+\tfrac16(k_1+2k_2+2k_3+k_4),\qquad E=O(h^5)\ \text{por paso}
$$

**Ejercicio resuelto 2025.** Para $y'=6x^2/y$, $y(4)=16$, $h=0{,}1$, RK4 da:

| $x$ | $y$ (RK4) | $y'=6x^2/y$ |
|---|---|---|
| 4,0 | 16 | 6 |
| 4,1 | 16,60373 | 6,07453 |
| 4,2 | 17,21487 | 6,14817 |
| 4,3 | 17,83333 | 6,22093 |

En $x=4{,}3$, exacto $17{,}83333956$: error del orden $10^{-6}$.

- **Aporte Burden:** secc. 5.5 y algoritmo 5.1 (RK4); tabla 5.10 compara evaluaciones por paso.
- **Aporte Chapra:** cuadro 25.1 deduce RK2 igualando coeficientes de Taylor; ejemplo 25.8 y figura 25.16 comparan órdenes RK.

---

## 3. Métodos que no empiezan por sí mismos

Un multipaso integra un polinomio interpolador apoyado en $m$ pendientes ya conocidas:

$$
y_{i+1}=y_{i-m+1}+\int_{x_{i-m+1}}^{x_{i+1}}P(t)\,dt
$$

Milne usa $m=4$ franjas y necesita **cuatro puntos iniciales** $y_0,y_1,y_2,y_3$ y sus derivadas. Esquema: (1) arranque con Taylor/Euler modificado/RK4; (2) avance predictor-corrector. El error se **arrastra**, por lo que la estabilidad pesa tanto como el orden.

- **Aporte Burden:** secc. 5.6 explica que los métodos explícitos e implícitos multipaso requieren valores iniciales generados por un método de un paso de cuarto orden (RK4), algoritmo 5.4.
- **Aporte Chapra:** secc. 26.1-26.2 introduce Heun sin autoinicio y pasa a Milne/Adams; destaca que todo método multipaso es predictor-corrector, pero no todo predictor-corrector es multipaso (Heun es de un paso).

---

## 4. Método de Milne: ecuaciones de predicción y corrección

### 4.1 Predictor

Integradora sobre $[x_{i-3},x_{i+1}]$ (cuatro franjas) con polinomio de Newton-Cotes **abierto** de tres puntos en $x_{i-2},x_{i-1},x_i$:

$$
P(y_{i+1})=y_{i-3}+\frac{4h}{3}\bigl[2y'_i-y'_{i-1}+2y'_{i-2}\bigr]
\tag{10.5}
$$

Error local (en valor de $y$): $\frac{14}{45}h^5 y^{(5)}(\xi)$ (Chapra, tabla 21.4; Burden lo da como $\tau=\frac{14}{45}h^4y^{(5)}$ por definir $\tau$ dividido por $h$).

### 4.2 Corrector

Se evalúa $P(y'_{i+1})=f(x_{i+1},P(y_{i+1}))$ y se aplica Simpson 1/3 en $[x_{i-1},x_{i+1}]$:

$$
C(y_{i+1})=y_{i-1}+\frac h3\bigl[y'_{i-1}+4y'_i+P(y'_{i+1})\bigr]
\tag{10.6}
$$

Error local: $E\le-\frac{1}{90}h^5 f^{(IV)}(\theta)$, con $x_{i-3}<\theta<x_{i-1}$ (cátedra ec. 10.7; Chapra, tabla 21.2; Burden, ecs. 5.29, que escribe $\tau=-h^4y^{(5)}/90$ porque divide por $h$). Como $f^{(IV)}=y^{(5)}$, las tres notaciones coinciden.

Se itera el corrector hasta $|C_{j+1}-C_j|<E$.

- **Aporte Burden:** ec. 5.41 y comentario: Milne-Simpson tiene error local menor que Adams, pero problema de redondeo/estabilidad (secc. 5.10).
- **Aporte Chapra:** ecs. 26.40-26.41 y ejemplo 26.5 ($y'=4e^{0.8x}-0.5y$, convergencia a $6{,}204855$).

### 4.3 Ejemplo de cátedra (EDO III, ejemplo 10.1)

$y'=x+y$, $y(0)=0$, $h=0{,}3$, $E<0{,}001$. Arranque por Taylor:

| $x$ | $y$ | $y'=x+y$ |
|---|---|---|
| 0,0 | 0 | 0 |
| 0,3 | 0,050 | 0,350 |
| 0,6 | 0,222 | 0,822 |
| 0,9 | 0,560 | 1,460 |

Primer paso en $x=1{,}2$:

$$
P(y_{1,2})=0+\frac{4(0{,}3)}{3}[2(1{,}460)-0{,}822+2(0{,}350)]=1{,}119
$$

$$
P(y'_{1,2})=1{,}2+1{,}119=2{,}319
$$

$$
C(y_{1,2})=0{,}222+\frac{0{,}3}{3}[0{,}822+4(1{,}460)+2{,}319]=1{,}119
$$

Tabla de la cátedra (incluye la columna final tras iterar el corrector):

| $x$ | $P(y)$ | $P(y')$ | $C(y)$ | $C(y')$ | $C(y)$ iterado |
|---|---|---|---|---|---|
| 1,2 | 1,119 | 2,319 | 1,119 | 2,319 | 1,119 |
| 1,5 | 1,979 | 3,479 | 1,982 | 3,482 | 1,981 |
| 1,8 | 3,248 | 5,048 | 3,249 | 5,049 | 3,249 |
| 2,1 | 5,062 | 7,162 | 5,066 | 7,166 | 5,066 |
| 2,4 | 7,618 | 10,018 | 7,622 | 10,019 | 7,623 |

### 4.4 Ejemplo 2025 (arranque RK4 + Milne)

Con la tabla de RK4 de 2.3, en $x=4{,}4$:

$$
P=16+\frac{4(0{,}1)}{3}[2(6{,}22093)-6{,}14817+2(6{,}07453)]=18{,}45903
$$

$$
P(y')=\frac{6(4{,}4)^2}{18{,}45903}=6{,}29285
$$

$$
C=17{,}21487+\frac{0{,}1}{3}[6{,}14817+4(6{,}22093)+6{,}29285]=18{,}45902
$$

Exacto $18{,}45903573$; error $\approx1{,}6\times10^{-5}$.

### 4.5 Generalización de Milne (6 franjas)

La cátedra extiende la idea a seis franjas (ecs. 10.8-10.10), con orden 6:

$$
P(y_{i+1})=y_{i-5}+\frac{3h}{10}\bigl[11y'_{i-4}-14y'_{i-3}+26y'_{i-2}-14y'_{i-1}+11y'_i\bigr],
$$

$$
C(y_{i+1})=y_{i-3}+\frac{2h}{45}\bigl[7y'_{i-3}+32y'_{i-2}+12y'_{i-1}+32y'_i+7P(y'_{i+1})\bigr],
$$

$$
E\le-\frac{8}{945}h^7f^{(VII)}(\theta),\qquad x_{i-5}<\theta<x_{i-2}.
$$

Requiere seis puntos iniciales; es más preciso, pero más costoso y más delicado en estabilidad.

---

## 5. Error

### 5.1 Local, global y acumulado

- Local por paso (Milne): $E\le-\frac{1}{90}h^5 f^{(IV)}(\theta)$, $x_{i-3}<\theta<x_{i-1}$ (cátedra ec. 10.7).
- Global: $O(h^4)$; además depende de la estabilidad.
- Fuentes: redondeo (crece con el número de pasos), truncamiento (función de $h^n$) y error inherente de los datos iniciales (EDO III, «Análisis del error»).

### 5.2 Estimador $C-P$ y modificadores

Como predictor y corrector tienen coeficientes de error distintos, $D_i=C-P$ estima el error en marcha. Si $|D_i|$ crece, reducir $h$.

Modificadores de Milne (Chapra ecs. 26.42-26.43):

$$
E_P=\frac{28}{29}(y^{m}-y^{0}),\qquad E_C=-\frac{1}{29}(y^{m}_{i+1}-y^{0}_{i+1})
$$

### 5.3 Orden y costo

| Método | Orden global | Evaluaciones de $f$/paso | Empieza solo |
|---|---|---|---|
| Euler | $O(h)$ | 1 | Sí |
| Euler modificado | $O(h^2)$ | 2 (iterando) | Sí |
| RK4 | $O(h^4)$ | 4 | Sí |
| Milne | $O(h^4)$ | 2 | No |
| Adams-B/M | $O(h^4)$ | 2 | No |
| Hamming | $O(h^4)$ | 2 | No |

- **Aporte Burden:** teorema 5.20(iii) y tablas 5.13-5.14.
- **Aporte Chapra:** tabla PT7.3 y ecs. 26.42-26.47; la diferencia de coeficientes explica por qué Milne es más exacto que Adams por paso.

---

## 6. Estabilidad y estabilidad relativa

### 6.1 Condición de raíz

Al linealizar un multipaso se obtiene $P(\lambda)=0$. Condición de raíz: $|\lambda_j|\le1$ y las raíces con $|\lambda_j|=1$ simples.

- Burden, ejemplo 4: Milne $P(\lambda)=\lambda^4-1$, raíces $1,-1,i,-i$: cumple la condición pero es **débilmente estable** (varias raíces en el círculo unitario). Adams-Bashforth $P(\lambda)=\lambda^4-\lambda^3=\lambda^3(\lambda-1)$: **fuertemente estable**.
- La raíz $-1$ explica la oscilación de signo del error.

### 6.2 Estabilidad (absoluta)

Con $y'=\lambda y$, $z=h\lambda$: un método es absolutamente estable si la perturbación decae cuando la solución exacta decae. Burden, ejemplo 5 / tabla 5.21, para $y'=-6y+6$, $y(0)=2$, $h=0{,}1$, en $t=1$: Adams $1{,}0709304$ (error $6{,}845\times10^{-2}$), Milne $1{,}6450917$ (error $6{,}426\times10^{-1}$).

Chapra, ejemplo 26.7: para $y'=-y$, $y(0)=1$, $h=0{,}5$, hasta $x=10$, el error relativo de Milne llega a $2831\%$ con oscilación de signo; Adams crece lentamente. Conclusión: mayor orden no implica mayor estabilidad.

### 6.3 Estabilidad relativa (cátedra EDO III)

Si $f_y>0$: $y=Ae^x$, error $E=Be^{mx}$; se exige $m<1$ (el error crece más despacio que la solución).

Si $f_y<0$: $y=Ae^{-x}$, error $E=Be^{-mx}$; se exige $m>1$ (el error decae más rápido que la solución).

Los conceptos son independientes: un método puede ser absolutamente estable y relativamente inestable.

### 6.4 Cotas de Hamming (cátedra)

$$
h<\frac{0{,}75}{|f_y|}\ (f_y<0),\qquad h<\frac{0{,}4}{f_y}\ (f_y>0)
$$

Hamming modificado: $h<0{,}65/|f_y|$ si $f_y<0$; $h<0{,}4/f_y$ si $f_y>0$. **[complemento]** La cátedra escribe $0{,}75/f_y$ con $f_y<0$; se usa $|f_y|$ para que la cota tenga sentido.

---

## 7. Hamming y Adams (alternativas estables)

### 7.1 Hamming

Conserva el predictor de Milne y cambia el corrector (ec. 10.20):

$$
C(y_{i+1})=\frac18\{9y_i-y_{i-2}+3h[P(y'_{i+1})+2y'_i-y'_{i-1}]\}
$$

Coeficientes: $a_i=9/8$, $a_{i-1}=0$, $a_{i-2}=-1/8$; $b_{i+1}=3/8$, $b_i=3/4$, $b_{i-1}=-3/8$. Error local $O(h^5)$; Chapra (ec. 26.47) da $E_c=\frac{1}{40}h^5f^{(4)}(\xi)$, coherente con la cátedra.

Modificado (hoja de fórmulas y EDO III):

$$
M(y_{i+1})=P(y_{i+1})-\frac{112}{121}[P(y_i)-C(y_i)]
$$

$$
F(y_{i+1})=C(y_{i+1})-\frac{9}{121}[P(y_{i+1})-C(y_{i+1})]
$$

Chapra (ecs. 26.48-26.49) presenta los mismos denominadores $121$ con otra convención de notación y signos; en el parcial conviene citar literalmente las ecuaciones (10.23) y (10.25) de la cátedra, que son las que reproduce la hoja de fórmulas.

- **Aporte Chapra:** secc. 26.2, ejemplo 26.7 y figs. 26.10-26.11 muestran que Hamming corrige la inestabilidad del corrector de Milne.

### 7.2 Adams-Bashforth / Adams-Moulton (Burden, secc. 5.6; Chapra, ecs. 26.44-26.47)

Predictor AB4:

$$
w^{(p)}_{i+1}=w_i+\frac h{24}[55f_i-59f_{i-1}+37f_{i-2}-9f_{i-3}]
$$

Corrector AM3 (Burden) / AM4 (Chapra):

$$
w_{i+1}=w_i+\frac h{24}[9f(t_{i+1},w^{(p)}_{i+1})+19f_i-5f_{i-1}+f_{i-2}]
$$

Errores locales: $E_{AB}=\frac{251}{720}y^{(5)}h^5$, $E_{AM}=-\frac{19}{720}y^{(5)}h^5$. Adams es fuertemente estable.

**Ejemplo Burden.** $y'=y-t^2+1$, $y(0)=0{,}5$, $h=0{,}2$, arranque RK4: $w^{(p)}_4=2{,}1272892$, $w_4=2{,}1272056$; en $t=1$, $2{,}6408591$.

---

## 8. Selección de método (cátedra EDO III + PT7.3 de Chapra)

| Situación | Método recomendado | Razón |
|---|---|---|
| Intervalo corto | Euler / Euler modificado | Simplicidad; la estabilidad casi no opera |
| Intervalo intermedio | Euler modificado / RK3 | Equilibrio error-acumulación y costo |
| Gran número de pasos | Milne / Adams | 2 evaluaciones de $f$, $O(h^4)$ |
| Intervalo muy largo | Hamming | Corrector estable |
| Se quiere control interno de error | Cualquier predictor-corrector | $C-P$ da el estimador |

Regla práctica: con $h$ pequeño y intervalo corto casi cualquier método funciona; en intervalos largos la estabilidad pesa más que el orden.

---

## Cobertura del programa

| Punto del programa | Estado | Dónde | Aporte de Burden | Aporte de Chapra |
|---|---|---|---|---|
| Métodos que no empiezan por sí mismos | Cubierto | §3 | Secc. 5.6, arranque con RK4, algoritmo 5.4 | Secc. 26.1-26.2, Heun sin autoinicio |
| Método de Milne | Cubierto | §4 | Ec. 5.41, error $\frac{14}{45}h^4y^{(5)}$ (τ) | Ecs. 26.40-26.41, ejemplo 26.5 |
| Ecuaciones de predicción y corrección | Cubierto | §2.2, §4.2, §7 | Adams indicador-corrector, algoritmo 5.4 | Heun, Milne, Adams, Hamming |
| Error | Cubierto | §5 | Teorema 5.20, tablas 5.13-5.14 | Modificadores 26.42-26.47, análisis PT7 |
| Estabilidad | Cubierto | §6.1-6.2 | Condición de raíz, ej. 4 y 5, tabla 5.21 | Ejemplo 26.7, $y'=-y$, error 2831% |
| Estabilidad relativa de los métodos | Cubierto | §6.3-6.4 | Teorema 5.20 (estabilidad de datos) | PT7 / concepto de error relativo |
| (Contenido extra de cátedra) Hamming | Cubierto | §7.1 | No en Burden 10.ª ed. | Secc. 26.2, ecs. 26.48-26.49 |

**Faltó / débil:** no hay carpeta `Codigos/Laboratorio7/` descomprimida; la guía de laboratorio 7 sí está. Algunas ecuaciones de las presentaciones son imágenes y se reconstruyeron con la hoja de fórmulas y los libros.
