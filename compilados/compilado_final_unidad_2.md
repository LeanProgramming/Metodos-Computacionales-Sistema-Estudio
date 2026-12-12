# Compilado Unidad 2 — Aproximación y error

## Objetivos de aprendizaje

- Distinguir entre exactitud y precisión, e interpretar el papel de las cifras significativas en los resultados numéricos.
- Definir el error y sus medidas (absoluto, relativo, porcentual), clasificando sus fuentes: abstracción, inherencia, truncamiento y redondeo.
- Explicar por qué el procesamiento infinito es imposible en la práctica y cómo el truncamiento de series (como la de Taylor/Maclaurin) controla el error de aproximación.
- Describir la representación en punto flotante y los tipos de redondeo, analizando su impacto en operaciones aritméticas y problemas típicos (cancelación, dispersión, overflow/underflow).
- Calcular cotas de error y estimar errores en operaciones aritméticas básicas (suma, resta, producto y cociente).
- Analizar la estabilidad y el condicionamiento de métodos y problemas mediante la propagación del error, el número de condición y el error total.

## Índice

1. [Exactitud y precisión](#1-exactitud-y-precisión)
2. [Definición de error. Fuentes y tipos de errores](#2-definición-de-error-fuentes-y-tipos-de-errores)
3. [Imposibilidad de procesamiento infinito (truncamiento)](#3-imposibilidad-de-procesamiento-infinito-truncamiento)
4. [Falta de exactitud en las operaciones aritméticas (redondeo). Tipos de redondeo](#4-falta-de-exactitud-en-las-operaciones-aritméticas-redondeo-tipos-de-redondeo)
5. [Cotas. Errores en las operaciones aritméticas](#5-cotas-errores-en-las-operaciones-aritméticas)
6. [Estabilidad en los métodos numéricos](#6-estabilidad-en-los-métodos-numéricos)
7. [Error total. Propagación de los errores](#7-error-total-propagación-de-los-errores)
8. [Conceptos clave](#conceptos-clave)
9. [Ejercicios de repaso](#ejercicios-de-repaso)
10. [Resumen para el parcial](#resumen-para-el-parcial)
11. [Fuentes](#fuentes)

## 1. Exactitud y precisión

Cuando medimos o calculamos, rara vez obtenemos el valor verdadero: los resultados pueden estar sistemáticamente desviados, ser muy dispersos, o ambas cosas. Distinguir estos comportamientos es esencial para interpretar la calidad de un resultado numérico.

- **Exactitud**: qué tan cercano está el valor calculado o medido al valor verdadero. Si las mediciones se desvían sistemáticamente en un sentido, hay **sesgo**. Por ejemplo, una balanza descalibrada que siempre marca $2$ kg de más es inexacta, aunque sus mediciones sean muy parecidas entre sí.
- **Precisión**: qué tan cercanos se encuentran entre sí diversos valores calculados o medidos. Una falta de precisión implica **incertidumbre** o dispersión. Por ejemplo, repetir una medición y obtener $10{,}01$, $10{,}02$ y $10{,}01$ kg indica alta precisión, aunque el valor verdadero sea distinto.

Chapra y Canale ilustran estas ideas con la analogía de la diana de tiro, donde se combinan dos ejes: sesgo (inexactitud) y dispersión (imprecisión). Así aparecen cuatro casos posibles: inexacto e impreciso, exacto e impreciso, inexacto y preciso, y exacto y preciso. La meta del cálculo numérico es lograr resultados a la vez exactos y precisos.

### Cifras significativas

En la diana, «exacto e impreciso» describe un conjunto de impactos dispersos cuyo **centro** está cerca de la referencia; cada impacto individual puede quedar lejos. La dispersión describe mediciones repetidas; la cantidad de cifras significativas describe la precisión con que se representa un valor (LSI, p. 11, «Exactitud y precisión»; AF, p. 12).

La precisión de una representación numérica se expresa mediante sus **cifras significativas**: aquellos dígitos en los que se puede confiar (los seguros más uno estimado). Como señalan Chapra y Canale, los ceros no siempre son significativos (por ejemplo, $0{,}00001845$ tiene cuatro cifras significativas) y la **notación científica** elimina ambigüedades: $4{,}53\times 10^4$, $4{,}530\times 10^4$ y $4{,}5300\times 10^4$ indican tres, cuatro y cinco cifras significativas, respectivamente.

Esto tiene dos implicancias prácticas para los métodos numéricos: (1) los resultados son aproximaciones y, por lo tanto, conviene establecer criterios de calidad en términos de cifras significativas; (2) constantes como $\pi$ o $e$ no pueden representarse exactamente con un número finito de dígitos, de modo que al omitir cifras se introduce error de redondeo.

## 2. Definición de error. Fuentes y tipos de errores

### Definición de error y medidas

Al aproximar una magnitud, necesitamos cuantificar la diferencia entre lo verdadero y lo calculado. La cátedra define el error en estos términos:

> "Se denomina con el término genérico de *error* a la diferencia que existe entre el valor verdadero de una magnitud determinada y otro valor aproximado de ella."

Si $X_v$ (o $p$) es el valor verdadero y $X_c$ (o $p^*$) el valor aproximado, el **error** (con signo) es
$$
E = X_v - X_c.
$$
El signo indica si la aproximación subestima ($E>0$) o sobreestima ($E<0$) al valor verdadero. Para medir solo la magnitud de la discrepancia se usa el **error absoluto**:
$$
E_a = |p - p^*|.
$$
Burden y Faires definen además el **error relativo** (cuando $p \neq 0$), que permite comparar errores en escalas distintas:
$$
E_r = \frac{|p-p^*|}{|p|}.
$$

Chapra y Canale expresan estas ideas en términos de error verdadero y porcentual. A partir de $\text{valor verdadero} = \text{valor aproximado} + \text{error}$, se tiene el error verdadero $E_t$ y el **error relativo porcentual verdadero**:
$$
e_t = \frac{\text{valor verdadero} - \text{valor aproximado}}{\text{valor verdadero}} \times 100\%.
$$

**Comparación entre escalas** (LSI, p. 12, «Error absoluto y relativo»):

| Valor verdadero | Aproximación | Error absoluto | Error relativo en magnitud |
|---:|---:|---:|---:|
| $3$ | $3{,}1$ | $0{,}1$ | $1/30$ |
| $0{,}00030$ | $0{,}00031$ | $10^{-5}$ | $1/30$ |
| $3000$ | $3100$ | $100$ | $1/30$ |

El error absoluto cambia con la escala, pero las tres aproximaciones exceden al valor verdadero en la misma proporción: $e_t\approx-3{,}333\%$. T2 (p. 7) llama «error absoluto» a la diferencia con signo; aquí reservamos ese nombre para la magnitud, como en AF (p. 7) y LSI (p. 12). Si solo conocemos $p^*\ne0$ y una cota absoluta $A$, T2 propone $A/|p^*|$ como **estimación**: al dividir por la aproximación no se garantiza una cota del error relativo verdadero.

En la práctica, el valor verdadero suele ser desconocido. En métodos iterativos se mide la variación entre aproximaciones sucesivas mediante el **error relativo porcentual aproximado**, siempre que la aproximación actual sea distinta de cero:
$$
e_a = \frac{\text{aproximación actual} - \text{aproximación anterior}}{\text{aproximación actual}} \times 100\%,
$$
y se detiene el proceso cuando se satisface un **criterio de paro** $|e_a| < e_s$, donde $e_s$ es una tolerancia prefijada.

Para vincular la tolerancia con la calidad del resultado, Scarborough (1966) propuso el criterio
$$
e_s = \left(0{,}5 \times 10^{2-n}\right)\%,
$$
Cuando se conoce la referencia, se puede contrastar $|e_t|$ con ese umbral, como en el ejercicio 2. En cambio, $|e_a|<e_s$ solo indica que el último cambio relativo fue pequeño: por sí solo no certifica $n$ cifras correctas ni cercanía al límite (AF, p. 9).

Burden y Faires formalizan esta noción: $p^*$ aproxima a $p$ con $t$ cifras significativas si $t$ es el mayor entero no negativo tal que el error relativo satisface una cota del orden de $10^{-t}$.

### Fuentes y tipos de errores

Los errores numéricos no provienen de una única causa; reconocer su origen permite controlarlos o acotarlos. La cátedra distingue cuatro fuentes principales:

- **Abstracción (modelado)**: diferencia entre el fenómeno real y su descripción analítica simplificada. Se introduce una sola vez, al elegir el modelo. Implica que, aunque el cálculo fuera exacto, subsistiría un error inherente al modelo (por ejemplo, describir la trayectoria de un proyectil sin considerar la resistencia del aire).
- **Inherencia**: diferencias entre los datos de entrada y sus valores verdaderos. Son inevitables en la práctica y se controlan mediante una **cota de error** (por ejemplo, medir una longitud con una cinta de $\pm 0{,}5$ mm).
- **Truncamiento**: diferencia entre un procedimiento exacto y su aproximación finita; por ejemplo, omitir la cola de una serie o detener una iteración antes de llegar a su límite.
- **Redondeo**: falta de exactitud en las operaciones aritméticas elementales debida a la limitación de la cantidad de dígitos significativos que puede representar la computadora.

La abstracción y la inherencia se introducen **al plantear el problema**; el truncamiento y el redondeo, **durante el cálculo**. Un error inicial en el dato puede propagarse en todos los pasos posteriores (T2, pp. 5–6; AF, pp. 5–6; LSI, pp. 12–14, «Fuentes y tipos de errores»). Chapra y Canale llaman **errores numéricos** a los de truncamiento y redondeo; también distinguen equivocaciones, errores de formulación e incertidumbre en los datos.

## 3. Imposibilidad de procesamiento infinito (truncamiento)

Muchos procedimientos matemáticos exactos requieren infinitas operaciones (por ejemplo, sumar todos los términos de una serie). Como una computadora solo puede realizar un número finito de pasos, es necesario **truncar** el proceso: detenerlo después de $n$ términos u operaciones. Esta imposibilidad práctica de procesar infinitamente es el origen del error de truncamiento.

La **serie de Taylor** (y su caso particular, la de Maclaurin) ofrece la base teórica para entender y acotar este error. Para la función exponencial,
$$
e^x = \sum_{k=0}^{\infty} \frac{x^k}{k!} = 1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \cdots
$$
Al aproximar con los primeros $n+1$ términos se obtiene
$$
e^x \approx \sum_{k=0}^{n} \frac{x^k}{k!}, \qquad R_n(x)=\sum_{k=n+1}^{\infty}\frac{x^k}{k!},
$$
donde $R_n(x)$ es el resto o error de truncamiento.

Al agregar términos de esta serie, el resto tiende a cero. Otra forma de controlar el truncamiento, en un método que usa un paso $h$, es reducir ese paso. Decir que el método tiene **error de orden $r$ en el paso** significa que existen constantes $C,h_0>0$ tales que
$$
E(h)=O(h^r),\qquad |E(h)|\le C|h|^r\quad (0<|h|<h_0).
$$
El exponente $r$ describe cómo disminuye la cota con $h$; no cuenta términos ni iteraciones, y la constante no tiene por qué ser 1 (T2, p. 6; AF, p. 5; LSI, p. 13).

**Ejemplo ($e^{0{,}5}$).** La serie de Maclaurin produce los términos $1$, $0{,}5$, $0{,}125$, $0{,}020833$, $0{,}002604$, etc. Las sumas parciales se aproximan progresivamente al valor verdadero $1{,}648721\dots$; al sumar cada nuevo término, tanto el error verdadero como el error aproximado disminuyen, ilustrando cómo el truncamiento se controla aumentando el número de términos.

## 4. Falta de exactitud en las operaciones aritméticas (redondeo). Tipos de redondeo

Incluso cuando un método es matemáticamente exacto, la computadora no puede representar todos los números reales: trabaja con una cantidad finita de dígitos. Esta limitación introduce errores de **redondeo** en el almacenamiento y en cada operación aritmética.

### Representación en punto flotante

Un número real se representa en la forma
$$
x = m \cdot b^{e},
$$
donde $m$ es la mantisa, $b$ la base y $e$ el exponente. En la forma normalizada (Burden y Faires; Chapra y Canale) se exige $\frac{1}{b} \le |m| < 1$ (equivalentemente, en notación decimal $0{,}d_1d_2\dots d_k \times 10^n$ con $d_1 \neq 0$), lo que fija la posición de los dígitos significativos y maximiza la precisión disponible.

### Tipos de redondeo

Cuando un número tiene más dígitos que los que permite la mantisa, hay que aproximarlo. Burden y Faires y Chapra y Canale distinguen dos procedimientos:

- **Corte** («inferior» en T2): se descartan los dígitos sobrantes. Se aproxima hacia cero, de modo que $E=p-p^*$ es positivo al cortar un número positivo y negativo al cortar uno negativo, si se pierden cifras no nulas. Aunque también se llame «truncamiento», aquí se corta una **representación**, no un procedimiento infinito.
- **Redondeo al más próximo** («simétrico» en el ejemplo decimal positivo de T2): si el primer dígito descartado es 5 o mayor, se incrementa la última cifra retenida; en caso contrario se conserva. El error puede tener ambos signos, sin que su media tenga que ser cero.

T2 (p. 6, «Tipos de Redondeo») llama además **«aleatorio»** a incrementar la última cifra si «la que le sigue o ella misma, es par». El apunte enuncia una regla de paridad sin especificar un sorteo; tampoco la identifica con el desempate al par. AF (pp. 6–7) y LSI (pp. 14–15, «Tipos de redondeo») desarrollan los dos procedimientos anteriores.

**Ejemplo (Burden y Faires).** Para $\pi = 3{,}14159265\dots$ con cinco cifras: el truncamiento produce $\operatorname{fl}(\pi)=3{,}1415$, mientras que el redondeo produce $\operatorname{fl}(\pi)=3{,}1416$, más cercano al valor verdadero.

Chapra y Canale relacionan estas cotas con el **épsilon de la máquina**,
$$
\varepsilon = b^{1-t},
$$
donde $b$ es la base y $t$ el número de dígitos significativos de la mantisa. El épsilon cuantifica la cota superior del error relativo de cuantificación: para corte, $\frac{|\Delta x|}{|x|} \le \varepsilon$; para redondeo, $\frac{|\Delta x|}{|x|} \le \frac{\varepsilon}{2}$. Este valor caracteriza la precisión del sistema de representación utilizado.

### Estándar IEEE 754 y rango representable

Para interpretar $\varepsilon$, observá dos números de máquina consecutivos: $1$ y $1+\varepsilon$. Al más próximo, $1+\alpha$ se representa por $1$ si $0\le\alpha<\varepsilon/2$, y por $1+\varepsilon$ si $\varepsilon/2<\alpha\le\varepsilon$. En el punto medio decide la regla de desempate (LSI, pp. 15–16, «El Epsilon de la computadora»).

El estándar IEEE 754 para precisión doble utiliza 64 bits: 1 bit de signo, 11 bits de exponente (con sesgo 1023) y 52 bits de mantisa. Esto proporciona aproximadamente 15 a 16 dígitos decimales de precisión y un rango aproximado de $10^{-308}$ a $10^{308}$.

Cuando un resultado excede el máximo representable se produce **overflow** (desbordamiento); cuando es menor que el mínimo positivo normalizado se produce **underflow** (subdesbordamiento), que a menudo se aproxima a cero.

### Problemas aritméticos típicos y remedios

La aritmética finita genera dificultades características que conviene anticipar:

- **Cancelación por resta de números casi iguales**: se pierden cifras significativas. Por ejemplo (Burden y Faires), al restar $p=0{,}54617$ y $q=0{,}54601$ con aritmética de pocos dígitos, los dígitos coincidentes se anulan y el error relativo del resultado crece notablemente (del orden de $0{,}25$ con redondeo y $0{,}375$ con truncamiento en el ejemplo citado).
- **Suma de un número grande y uno pequeño**: el pequeño puede perderse. Con cuatro dígitos, $4000 + 0{,}0010$ devuelve $4000$.
- **Dispersión en series alternadas**: al evaluar $e^{-10}$ mediante la serie de Maclaurin, los términos grandes de signos opuestos se cancelan y el resultado puede ser muy inexacto por acumulación de errores de redondeo.
- **Acumulación en cálculos interdependientes** y **productos internos**: muchos pasos encadenados amplifican los errores individuales.

Para mitigar estos efectos se emplean diversas estrategias:
- usar **precisión extendida** (doble precisión) cuando sea necesario;
- **reformular** las expresiones para evitar cancelaciones. Un caso clásico (Burden y Faires) es la ecuación cuadrática $x^2 + 62{,}10x + 1 = 0$: con redondeo a cuatro cifras, la fórmula usual da $x_1 = -0{,}02000$, muy alejado del valor real $-0{,}01611$, mientras que la forma racionalizada $x_1 = \frac{-2c}{b+\sqrt{b^2-4ac}}$ produce $-0{,}01610$;
- evaluar polinomios en **forma anidada** (Horner). Por ejemplo, $f(x)=x^3-6{,}1x^2+3{,}2x+1{,}5$ en $x=4{,}71$ con tres cifras produce menor error relativo si se evalúa como $((x-6{,}1)x+3{,}2)x+1{,}5$;
- **sumar de menor a mayor** y evitar comparaciones exactas de igualdad (`==`) entre números en punto flotante.

## 5. Cotas. Errores en las operaciones aritméticas

Como los valores exactos rara vez se conocen, resulta fundamental **acotar** los errores: establecer límites superiores que garanticen qué tan grande puede ser la desviación.

### Cotas de error

- **Cota de error inherente**: si $\tilde{x}$ aproxima a $x$, una cota es un valor $\Delta x$ tal que $|x - \tilde{x}| \le \Delta x$.
- **Cotas de error relativo por representación** (Burden y Faires; Chapra y Canale): para $k$ dígitos decimales, el truncamiento satisface $\frac{|\Delta x|}{|x|} \le 10^{-k+1}$ y el redondeo $\frac{|\Delta x|}{|x|} \le 0{,}5 \times 10^{-k+1}$. En términos del épsilon de máquina, corte $\le \varepsilon$ y redondeo $\le \varepsilon/2$.
- **¿Qué cuenta $k$?** En las cotas relativas anteriores cuenta cifras **significativas**. Para $|x|=0{,}d_1d_2\dots\times10^n$ normalizado y en rango, el espaciado en esa escala es $q=10^{n-k}$: el corte tiene error absoluto menor que $q$ y el más próximo, a lo sumo $q/2$. Al dividir por $|x|\ge10^{n-1}$ resultan las dos cotas relativas anteriores. En cambio, si se conservan $k$ **posiciones después de la coma**, $10^{-k}$ es una cota **absoluta** para el corte (AF, pp. 6–7; LSI, p. 15, «Cotas»).

### Errores en las operaciones aritméticas

En máquina se representan los operandos y puede volver a redondearse el resultado: $\operatorname{op}_{\rm maq}(x,y)=\operatorname{fl}(\operatorname{fl}(x)\circ\operatorname{fl}(y))$, con $\circ\in\{+,-,\times,/\}$, para operaciones definidas y en rango. En suma y resta se alinean los exponentes: así se pierde el sumando pequeño en $4000+0{,}0010$ con cuatro cifras. En producto se suman los exponentes; en cociente se restan. Una tolerancia como $10^{-12}$ es un ejemplo, no un umbral universal (AF, pp. 8–9; LSI, p. 16, «Errores en las operaciones aritméticas»).

Para aislar la **propagación de los datos**, consideremos ahora operaciones exactas. Sean $x,y$ los valores nominales conocidos y $x+h_x,y+h_y$ los verdaderos, con $|h_x|\le\alpha$, $|h_y|\le\beta$. Escribimos $\Delta x=h_x$, $\Delta y=h_y$ y medimos la desviación de la salida verdadera respecto de la nominal:

- **Suma y resta**:
  $$
  |\Delta(x \pm y)| = |\Delta x \pm \Delta y| \le \alpha + \beta.
  $$
- **Producto** (incluido el término de segundo orden para obtener una cota rigurosa):
  $$
  |\Delta(xy)| = |x\Delta y + y\Delta x + \Delta x \Delta y| \le |x|\beta + |y|\alpha + \alpha\beta \approx |x|\beta + |y|\alpha.
  $$
- **Cociente** (con $y \neq 0$ y $|y| > \beta$):
  $$
  \left|\Delta\!\left(\frac{x}{y}\right)\right| = \left|\frac{y\Delta x - x\Delta y}{y(y+\Delta y)}\right| \le \frac{|y|\alpha + |x|\beta}{|y|^2 - |y|\beta}.
  $$

En términos relativos, sean $r_x=h_x/x$ y $r_y=h_y/y$, con entradas y salidas nominales no nulas. Al dividir cada desviación por su **salida nominal** (por $x/y$ en el cociente) se obtiene:
$$
r_{x\pm y}=\frac{x}{x\pm y}r_x\ \pm\frac{y}{x\pm y}r_y,\qquad
r_{xy}\approx r_x+r_y,\qquad r_{x/y}\approx r_x-r_y.
$$
La primera identidad es exacta; las dos últimas son de primer orden para perturbaciones pequeñas (T2, pp. 8–9). Si $x$ e $y$ son casi iguales, dividir por $x-y$ puede amplificar mucho el error relativo de la resta aunque sus entradas sean confiables.

## 6. Estabilidad en los métodos numéricos

Un buen método no solo debe ser correcto en teoría, sino también resistente a los errores inevitables de la aritmética finita. Aquí intervienen dos ideas relacionadas pero distintas: la **estabilidad** del algoritmo y el **condicionamiento** del problema.

### Estabilidad y crecimiento del error

Un algoritmo o método es **estable** si, a pesar de la propagación de errores, estos se mantienen acotados dentro de límites aceptables durante todo el procesamiento; es **inestable** si los errores crecen sin control.

Si $E_0$ es el error inicial y $K$ un factor de amplificación por paso, la cátedra distingue dos comportamientos típicos tras $n$ pasos:
$$
|\varepsilon(n)| \approx K\,n\,E_0 \quad \text{(crecimiento lineal)}, \qquad |\varepsilon(n)| \approx K^n E_0 \quad \text{(crecimiento exponencial)}.
$$
Hay que comparar el error con los límites aceptables **durante el intervalo de trabajo**, hasta terminar. El crecimiento lineal puede ser aceptable si $K$ y $E_0$ son pequeños. En el modelo $K^n E_0$ hay amplificación si $K>1$, conservación si $K=1$ y atenuación si $0<K<1$ (T2, pp. 6–7; AF, pp. 9–10; LSI, pp. 16–17). Por ejemplo, con $E_0=10^{-6}$, $K=1{,}1$ y $n=100$, el caso lineal da $1{,}1\times10^{-4}$. En el exponencial, $1{,}1^{100}\approx1{,}38\times10^4$ es el **factor**; el **error** es $1{,}1^{100}\times10^{-6}\approx0{,}0137806$.

### Condicionamiento y número de condición

El **condicionamiento** describe la sensibilidad del problema matemático (no del algoritmo) frente a cambios en los datos de entrada. Un problema está **bien condicionado** si pequeñas variaciones en los datos producen pequeñas variaciones en el resultado; está **mal condicionado** si las amplifica.

Para una función de una variable, Chapra y Canale definen el **número de condición** como
$$
\kappa(x)=\left|\frac{x\,f'(x)}{f(x)}\right|,\qquad x\ne0,\quad f(x)\ne0.
$$
Este valor mide la amplificación **local**, en magnitud, de una perturbación relativa pequeña: si vale 1 se conserva su magnitud a primer orden; por encima de 1 se amplifica y por debajo se atenúa. El cociente sin valor absoluto indica además el sentido del cambio relativo. Un ejemplo mal condicionado es $\tan x$ cerca de $x=\pi/2$, donde $\sec^2 x$ crece sin límite.

Burden y Faires extienden esta idea al álgebra lineal mediante el número de condición de una matriz, $K(A)$: una matriz es bien condicionada si $K(A)$ es cercano a 1 y mal condicionada si $K(A)$ es grande (por ejemplo, si $K_\infty(A) > 10^t$, se requiere mayor precisión para obtener resultados confiables).

## 7. Error total. Propagación de los errores

El **error total** respecto del fenómeno incluye los efectos del modelo, de los datos y del cálculo. Si se fijan el modelo y los datos, el **error numérico** al resolverlo comprende truncamiento y redondeo. Para sumar contribuciones hay que expresarlas como efectos sobre la misma salida: con signo pueden compensarse; sumar sus magnitudes estima el peor caso (T2, p. 6; AF, pp. 9–11; LSI, p. 17, «Error total»).

### Fórmulas de propagación

La herramienta fundamental para estimar cómo se transmiten pequeñas perturbaciones es el cálculo diferencial. Para una función $y = f(x_1, x_2, \dots, x_n)$ con errores (o perturbaciones) $h_i = \Delta x_i$ en las variables, la cátedra presenta la fórmula fundamental del cálculo de errores:
$$
\Delta y \cong \sum_{i=1}^{n} \frac{\partial f}{\partial x_i}\, h_i.
$$
El miembro derecho es el diferencial $\mathrm dy$, evaluado en los datos nominales. La desigualdad triangular **acota el diferencial**:
$$
|\mathrm dy| \le \sum_{i=1}^{n} \left|\frac{\partial f}{\partial x_i}\right|\, |h_i|.
$$
Para ver por qué esta suma solo estima el error finito, en una variable diferenciable escribimos el incremento **con su resto**:
$$
\Delta y=f(x+h)-f(x)=f'(x)h+\eta(h)h,\qquad \eta(h)\to0\quad(h\to0).
$$
Al despreciar el resto queda $\Delta y\approx f'(x)h$. Aquí $h$ perturba el dato; no incluye el redondeo del cálculo. En varias variables cada contribución lineal depende de la incertidumbre del dato y de la sensibilidad a ese dato (Chapra y Canale, §4.2; T2, p. 8; AF, pp. 10–12).

**Ejemplo (deflexión de un mástil).** Para $y = \frac{F L^4}{8 E I}$, con datos $F$, $L$, $E$, $I$ y sus respectivas cotas $\Delta F$, $\Delta L$, $\Delta E$, $\Delta I$, la variación lineal de la deflexión satisface
$$
|\mathrm dy| \le \left|\frac{\partial y}{\partial F}\right|\Delta F + \left|\frac{\partial y}{\partial L}\right|\Delta L + \left|\frac{\partial y}{\partial E}\right|\Delta E + \left|\frac{\partial y}{\partial I}\right|\Delta I.
$$
Por ejemplo, $\partial y/\partial L=FL^3/(2EI)$: al decidir si conviene medir mejor la longitud, interesa multiplicar esa sensibilidad en magnitud por la incertidumbre $\Delta L$.

### Problema inverso

En el mástil, el **problema inverso** parte de una tolerancia $T$ en la deflexión. Se reparte $T$ entre las cuatro contribuciones de la fórmula anterior y se eligen las cotas de entrada para que cada contribución respete su parte. La suma no supera entonces $T$ en el modelo de primer orden; sin controlar el resto no se garantiza $|\Delta y|\le T$ para el incremento finito (AF, pp. 11–12, «Problema inverso del cálculo de errores»).

## Conceptos clave

| Concepto | Definición |
|---|---|
| Exactitud | Cercanía del valor calculado o medido al valor verdadero. |
| Precisión | Cercanía entre sí de varios valores calculados o medidos; su falta implica dispersión o incertidumbre. |
| Cifras significativas | Dígitos confiables de un número (seguros más uno estimado); expresan la precisión de la representación. |
| Error (con signo) | $E = p - p^*$, diferencia entre el valor verdadero $p$ y el aproximado $p^*$; indica sobrestimación o subestimación. |
| Error absoluto | $E_a = \|p - p^*\|$, magnitud del error sin considerar el signo. |
| Error relativo | $E_r = \|p-p^*\|/\|p\|$ (con $p \neq 0$), error normalizado respecto del valor verdadero. |
| Error aproximado relativo | $e_a = \frac{\text{aprox. actual}-\text{aprox. anterior}}{\text{aprox. actual}}\times 100\%$, estimación usada en métodos iterativos. |
| Criterio de paro | $\|e_a\| < e_s$ permite detener la iteración por cambio relativo pequeño; por sí solo no certifica cifras correctas. |
| Abstracción (modelado) | Error por simplificar el fenómeno real en un modelo analítico; se introduce al formular el problema. |
| Inherencia | Error debido a la inexactitud de los datos de entrada; se controla con cotas $\Delta x$. |
| Truncamiento | Error al sustituir un procedimiento exacto por uno finito; en métodos con paso se puede caracterizar por su orden en $h$. |
| Punto flotante normalizado | Representación $x = m\cdot b^e$ con $\frac{1}{b} \le \|m\| < 1$, que fija los dígitos significativos. |
| Truncamiento (corte) | Redondeo por descarte de dígitos; puede sesgar el resultado. Cota relativa $\le 10^{-k+1}$. |
| Redondeo | Aproximación según $d_{k+1}$; reduce el sesgo. Cota relativa $\le 0{,}5\times 10^{-k+1}$. |
| Épsilon de la máquina | $\varepsilon = b^{1-t}$; cota superior del error relativo de cuantificación del sistema. |
| Overflow / underflow | Resultados fuera del rango máximo (desbordamiento) o por debajo del mínimo representable (subdesbordamiento). |
| Cancelación | Pérdida de cifras significativas al restar números casi iguales. |
| Cota de error | Valor $\Delta x$ tal que $\|x - \tilde{x}\| \le \Delta x$; límite superior garantizado del error. |
| Estabilidad | Los errores del algoritmo permanecen dentro de límites aceptables hasta finalizar el cálculo. |
| Condicionamiento | Sensibilidad del problema a perturbaciones en los datos; se mide con el número de condición. |
| Número de condición | Factor local de amplificación relativa en magnitud: $\left\lvert x f'(x)/f(x)\right\rvert$. Valores grandes indican mal condicionamiento. |
| Error total | Suma de las contribuciones de todas las fuentes de error a lo largo del proceso. |
| Propagación del error | Transmisión de errores de los datos al resultado: $\Delta y \approx \sum \frac{\partial f}{\partial x_i}\Delta x_i$. |

## Ejercicios de repaso

1. **Exactitud y precisión.** Un sensor registra las mediciones $10{,}02$, $10{,}03$ y $10{,}01$ kg para un objeto cuyo peso verdadero es $12{,}00$ kg. ¿Las mediciones son exactas? ¿Son precisas? Justificá usando las ideas de sesgo y dispersión.
   - *Pista:* compará el promedio con el valor verdadero y observá la variabilidad entre mediciones.

2. **Medidas de error y criterio de paro.** Sea $p = \pi$ y $p^* = 3{,}14$. Calculá el error $E = p - p^*$, el error absoluto $E_a$ y el error relativo porcentual verdadero $e_t$. ¿Qué valor de $n$ garantiza el criterio de Scarborough $e_s = (0{,}5\times 10^{2-n})\%$ para este error?
   - *Pista:* usá $\pi \approx 3{,}14159265$ y buscá el mayor $n$ tal que $|e_t| < e_s$.

3. **Truncamiento de series.** Aproximá $e^{0{,}5}$ usando la serie de Maclaurin hasta el término de orden $n=3$ y estimá el orden del resto $R_3$. ¿Por qué agregar más términos reduce el error?
   - *Pista:* escribí $e^{0{,}5} \approx 1 + 0{,}5 + \frac{0{,}5^2}{2!} + \frac{0{,}5^3}{3!}$ y usá $R_n \approx \frac{x^{n+1}}{(n+1)!}$.

4. **Redondeo y representación.** Representá $p=0{,}54617$ y $q=0{,}54601$ con truncamiento a cuatro dígitos significativos y calculá $p-q$. Compará el resultado con la diferencia exacta y comentá el efecto observado.
   - *Pista:* identificá la cancelación de cifras significativas y su impacto en el error relativo.

5. **Cotas en operaciones aritméticas.** Sean los datos nominales $x=2{,}00$, $y=3{,}00$ con cotas absolutas $\alpha=0{,}01$, $\beta=0{,}02$. Obtené cotas para el error de $x+y$, $x-y$, $xy$ y $x/y$.
   - *Pista:* en suma y resta se suman las incertidumbres. En el producto, $0{,}07$ solo cuenta los términos lineales: falta $\alpha\beta$. En el cociente, el denominador de la cota es $|y|(|y|-\beta)$.

6. **Estabilidad.** Con $E_0=10^{-4}$ y $K=1{,}05$, estimá el error tras $n=50$ pasos para los modelos lineal y exponencial. ¿Cuál es mayor en ese paso? ¿Cuál crece más rápidamente a largo plazo?
   - *Pista:* compará $Kn$ con $K^n$ antes de multiplicar por $E_0$. La comparación en un paso no decide por sí sola la estabilidad durante todo el intervalo.

7. **Propagación del error y problema inverso.** Para $y = \frac{F L^4}{8EI}$, repartí una tolerancia $T$ entre los cuatro datos y proponé precisiones de entrada para que la estimación de primer orden no supere $T$. ¿Por qué eso no garantiza la misma tolerancia para la variación finita?
   - *Pista:* evaluá cada derivada parcial en los datos nominales y multiplicá su magnitud por la cota de la entrada. Compará cada término con la parte de $T$ asignada y recordá qué término omite la aproximación diferencial.

## Resumen para el parcial

- **Exactitud y precisión**: la exactitud mide la cercanía al valor verdadero (sesgo) y la precisión la cercanía entre mediciones (dispersión). Las cifras significativas expresan la confianza en los dígitos de un resultado.
- **Error y sus medidas**: $E = p - p^*$ (con signo), $E_a = |p-p^*|$, $E_r = \frac{|p-p^*|}{|p|}$ y $e_t$ en porcentaje. En iteraciones se usa $e_a$ con criterio de paro $|e_a| < e_s$ y el criterio de Scarborough $e_s = (0{,}5\times 10^{2-n})\%$.
- **Fuentes de error**: abstracción (modelo), inherencia (datos, acotable), truncamiento (procedimientos infinitos) y redondeo (aritmética finita).
- **Truncamiento**: se puede aproximar una serie convergente con más términos. En un método de orden $r$ en el paso, la cota $C|h|^r$ disminuye al reducir $|h|$.
- **Punto flotante y redondeo**: representación $m\cdot b^e$. Corte: sesgo, cota relativa $\le 10^{-k+1}$ (o $\varepsilon$). Redondeo: menor sesgo, cota $\le 0{,}5\times 10^{-k+1}$ (o $\varepsilon/2$), con $\varepsilon=b^{1-t}$. IEEE 754 (doble): ~15-16 dígitos, rango $\approx 10^{-308}$ a $10^{308}$.
- **Problemas aritméticos**: cancelación por resta de números casi iguales, pérdida al sumar grande+pequeño, dispersión en series alternadas y acumulación; se mitigan con reformulación, anidamiento (Horner), suma de menor a mayor y mayor precisión.
- **Cotas y operaciones**: $|\Delta(x\pm y)| \le \alpha+\beta$, $|\Delta(xy)| \le |x|\beta+|y|\alpha+\alpha\beta$, $\left|\Delta(x/y)\right| \le \frac{|y|\alpha+|x|\beta}{|y|(|y|-\beta)}$ si $|y|>\beta$.
- **Estabilidad**: compará el error con los límites aceptables durante todo el cálculo. En el modelo $K^n E_0$ hay amplificación si $K>1$.
- **Condicionamiento**: el número de condición $\left|x f'(x)/f(x)\right|$ (o $K(A)$ en matrices) mide sensibilidad; valores grandes indican amplificación del error relativo de los datos.
- **Error total y propagación**: distinguí los efectos del modelo, los datos y la aritmética. Para perturbaciones de los datos, $\Delta y\approx\mathrm dy$ y $|\mathrm dy|\le\sum_i|\partial_i f|\,|h_i|$. Repartir una tolerancia $T$ entre esas contribuciones controla el diferencial, sin garantizar la tolerancia para el incremento finito.

## Fuentes

**Libros de texto (análisis integrado en este compilado):**
- Burden, R. L. & Faires, J. D. — *Análisis Numérico*, 10ª ed. (cap. 1.2): definiciones de error absoluto/relativo y cifras significativas, aritmética de punto flotante, truncamiento y redondeo, épsilon y representación IEEE 754, ejemplos de cancelación, reformulación de la fórmula cuadrática y anidamiento de polinomios, y nociones de condicionamiento/estabilidad.
- Chapra, S. C. & Canale, R. P. — *Métodos Numéricos para Ingenieros*, 5ª ed. (caps. 3 y 4.2): exactitud y precisión, cifras significativas, definición y estimación de errores ($E_t$, $e_t$, $e_a$), criterio de Scarborough, representación en punto flotante y épsilon de máquina, problemas aritméticos, propagación del error, número de condición y estabilidad.

**Material de la cátedra (rutas relativas a la carpeta de la materia):**
- `Material Bibliografico\Tema 1 y 2\Tema 2_Burden y Faires.pdf`
- `Material Bibliografico\Tema 1 y 2\Tema 2_Chapra y Canale.pdf`
- `Presentaciones de las clases\Tema 1 y 2\Clase 3_Tema 2.pdf`
- `Presentaciones de las clases\Tema 1 y 2\Tema 2_Segunda Parte.pdf`
- `Material Bibliografico\analisis-numerico-burden-faires-10ed.pdf`
- `Material Bibliografico\Métodos Numéricos para Ingenieros 5ta edición.pdf`

**Material de apoyo consultado:**
- `Parciales\Tema 2_Primer Parcial.pdf`
- `Prácticos\Tema 1 y 2\TP 2.pdf`
- `Prácticos\Tema 1 y 2\TP2 - Resolución.docx`

**Apuntes citados** (rutas desde `sistema_estudio`):
- **T2:** Lanari Zubiaur, `../Apuntes/TEMA 2.pdf`, pp. **impresas** 5–9 (pp. físicas 1–5): fuentes de error, terminología del redondeo, estimación relativa y propagación por operación.
- **AF:** `../Apuntes/apunte final metodos.pdf`, pp. 4–12, desde «Con fines computacionales» hasta el inicio del Tema 3; pp. 10–12 para el diferencial y el problema inverso.
- **LSI:** `../Apuntes/LSI-Métodos Computacionales-Apuntes Final.pdf`, pp. **físicas** 11–17, y `../Apuntes/LSI-Métodos Computacionales-Apuntes Final.docx`: un mismo apunte en dos formatos. En el DOCX, buscar los subtítulos citados dentro de «TEMA 2. Aproximación y error»; la tabla de escalas sigue a «Considere los errores absoluto y relativo…».
