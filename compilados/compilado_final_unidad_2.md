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

- **Exactitud**: qué tan cercano está el valor calculado o medido del valor verdadero. Una falta de exactitud implica un **sesgo** o desviación sistemática. Por ejemplo, una balanza descalibrada que siempre marca $2$ kg de más es inexacta, aunque sus mediciones sean muy parecidas entre sí.
- **Precisión**: qué tan cercanos se encuentran entre sí diversos valores calculados o medidos. Una falta de precisión implica **incertidumbre** o dispersión. Por ejemplo, repetir una medición y obtener $10{,}01$, $10{,}02$ y $10{,}01$ kg indica alta precisión, aunque el valor verdadero sea distinto.

Chapra y Canale ilustran estas ideas con la analogía de la diana de tiro, donde se combinan dos ejes: sesgo (inexactitud) y dispersión (imprecisión). Así aparecen cuatro casos posibles: inexacto e impreciso, exacto e impreciso, inexacto y preciso, y exacto y preciso. La meta del cálculo numérico es lograr resultados a la vez exactos y precisos.

### Cifras significativas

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

En la práctica, el valor verdadero suele ser desconocido. Por eso, en métodos iterativos se estima el error con la variación entre aproximaciones sucesivas mediante el **error relativo porcentual aproximado**:
$$
e_a = \frac{\text{aproximación actual} - \text{aproximación anterior}}{\text{aproximación actual}} \times 100\%,
$$
y se detiene el proceso cuando se satisface un **criterio de paro** $|e_a| < e_s$, donde $e_s$ es una tolerancia prefijada.

Para vincular la tolerancia con la calidad del resultado, Scarborough (1966) propuso el criterio
$$
e_s = \left(0{,}5 \times 10^{2-n}\right)\%,
$$
que garantiza, bajo ciertas condiciones, que el resultado es correcto al menos en $n$ cifras significativas.

Burden y Faires formalizan esta noción: $p^*$ aproxima a $p$ con $t$ cifras significativas si $t$ es el mayor entero no negativo tal que el error relativo satisface una cota del orden de $10^{-t}$.

### Fuentes y tipos de errores

Los errores numéricos no provienen de una única causa; reconocer su origen permite controlarlos o acotarlos. La cátedra distingue cuatro fuentes principales:

- **Abstracción (modelado)**: diferencia entre el fenómeno real y su descripción analítica simplificada. Se introduce una sola vez, al elegir el modelo. Implica que, aunque el cálculo fuera exacto, subsistiría un error inherente al modelo (por ejemplo, describir la trayectoria de un proyectil sin considerar la resistencia del aire).
- **Inherencia**: diferencias entre los datos de entrada y sus valores verdaderos. Son inevitables en la práctica y se controlan mediante una **cota de error** (por ejemplo, medir una longitud con una cinta de $\pm 0{,}5$ mm).
- **Truncamiento**: diferencia causada por despreciar, en el desarrollo de una serie infinita o en un procedimiento exacto, los términos de orden $n+1$ en adelante. Su magnitud depende del tamaño del paso $h$ (o $\Delta x$) y se reduce aumentando el número de términos o iteraciones.
- **Redondeo**: falta de exactitud en las operaciones aritméticas elementales debida a la limitación de la cantidad de dígitos significativos que puede representar la computadora.

Chapra y Canale agrupan los **errores numéricos** en dos grandes tipos —errores de truncamiento (al aproximar un procedimiento matemático exacto) y errores de redondeo (al usar números con una cantidad limitada de cifras)— y señalan además otras fuentes como equivocaciones, errores de formulación o modelo e incertidumbre en los datos.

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

Agregar términos reduce el error porque el resto decrece: para $|x|$ acotado, los términos sucesivos se hacen más pequeños y el error es del orden del primer término despreciado. De forma general, la cátedra expresa esta dependencia como
$$
E \approx O(h^n),
$$
lo que indica que el error de truncamiento es del orden de $h^n$ (o de $\Delta x^n$): al disminuir el paso $h$ o aumentar el orden $n$, el error se reduce de manera predecible.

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

- **Truncamiento (corte)**: se descartan los dígitos a partir de cierta posición ($d_{k+1}d_{k+2}\dots$). Es simple, pero produce un sesgo sistemático (los errores tienden a acumularse en un mismo sentido). Su cota de error relativo es $\le 10^{-k+1}$ (para $k$ dígitos decimales).
- **Redondeo**: se examina el primer dígito descartado $d_{k+1}$; si $d_{k+1} \ge 5$ se incrementa $d_k$ en una unidad (redondeo hacia arriba), y si $d_{k+1} < 5$ se trunca. Al repartir el error en ambos sentidos, no introduce sesgo y reduce la cota máxima del error relativo a $\le 0{,}5 \times 10^{-k+1}$.

**Ejemplo (Burden y Faires).** Para $\pi = 3{,}14159265\dots$ con cinco cifras: el truncamiento produce $\operatorname{fl}(\pi)=3{,}1415$, mientras que el redondeo produce $\operatorname{fl}(\pi)=3{,}1416$, más cercano al valor verdadero.

Chapra y Canale relacionan estas cotas con el **épsilon de la máquina**,
$$
\varepsilon = b^{1-t},
$$
donde $b$ es la base y $t$ el número de dígitos significativos de la mantisa. El épsilon cuantifica la cota superior del error relativo de cuantificación: para corte, $\frac{|\Delta x|}{|x|} \le \varepsilon$; para redondeo, $\frac{|\Delta x|}{|x|} \le \frac{\varepsilon}{2}$. Este valor caracteriza la precisión del sistema de representación utilizado.

### Estándar IEEE 754 y rango representable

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
- En algunos contextos de la cátedra se emplea la cota de error por truncamiento de orden $10^{-k}$ según la convención del problema considerado.

### Errores en las operaciones aritméticas

Cuando se combinan valores aproximados mediante operaciones, sus errores se propagan. Sean $x, y$ valores verdaderos aproximados por $\tilde{x}, \tilde{y}$ con cotas $|\Delta x| = |x - \tilde{x}| \le \alpha$ y $|\Delta y| = |y - \tilde{y}| \le \beta$. Las cotas de los errores resultantes son:

- **Suma y resta**:
  $$
  |\Delta(x \pm y)| = |\Delta x \pm \Delta y| \le \alpha + \beta.
  $$
- **Producto** (despreciando el término de segundo orden $\Delta x \Delta y$):
  $$
  |\Delta(xy)| = |x\Delta y + y\Delta x + \Delta x \Delta y| \le |x|\beta + |y|\alpha + \alpha\beta \approx |x|\beta + |y|\alpha.
  $$
- **Cociente** (con $y \neq 0$ y $|y| > \beta$):
  $$
  \left|\Delta\!\left(\frac{x}{y}\right)\right| = \left|\frac{y\Delta x - x\Delta y}{y(y+\Delta y)}\right| \le \frac{|y|\alpha + |x|\beta}{|y|^2 - |y|\beta}.
  $$

Estas expresiones muestran por qué ciertas operaciones son riesgosas: en la resta, si $x$ e $y$ son muy cercanos, el resultado puede ser pequeño mientras las cotas absolutas se suman, degradando el error relativo (cancelación).

## 6. Estabilidad en los métodos numéricos

Un buen método no solo debe ser correcto en teoría, sino también resistente a los errores inevitables de la aritmética finita. Aquí intervienen dos ideas relacionadas pero distintas: la **estabilidad** del algoritmo y el **condicionamiento** del problema.

### Estabilidad y crecimiento del error

Un algoritmo o método es **estable** si, a pesar de la propagación de errores, estos se mantienen acotados dentro de límites aceptables durante todo el procesamiento; es **inestable** si los errores crecen sin control.

Si $E_0$ es el error inicial y $K$ un factor de amplificación por paso, la cátedra distingue dos comportamientos típicos tras $n$ pasos:
$$
|\varepsilon(n)| \approx K\,n\,E_0 \quad \text{(crecimiento lineal)}, \qquad |\varepsilon(n)| \approx K^n E_0 \quad \text{(crecimiento exponencial)}.
$$
El crecimiento lineal suele ser aceptable cuando $K$ y $E_0$ son pequeños; el crecimiento exponencial es inaceptable porque el error se dispara rápidamente. Si $0 < K < 1$, el error decrece. Por ejemplo, con $E_0 = 10^{-6}$ y $K = 1{,}1$, tras $n=100$ pasos el caso lineal da aproximadamente $1{,}1\times 10^{-4}$, mientras que el exponencial alcanza alrededor de $1{,}38\times 10^{4}$.

### Condicionamiento y número de condición

El **condicionamiento** describe la sensibilidad del problema matemático (no del algoritmo) frente a cambios en los datos de entrada. Un problema está **bien condicionado** si pequeñas variaciones en los datos producen pequeñas variaciones en el resultado; está **mal condicionado** si las amplifica.

Para una función de una variable, Chapra y Canale definen el **número de condición** como
$$
\text{Número de condición} = \frac{x\, f'(x)}{f(x)}.
$$
Este valor actúa como factor de amplificación del error relativo: si es aproximadamente 1, el error relativo se conserva; si es mayor que 1, se amplifica; si es menor que 1, se atenúa. Funciones con números de condición muy grandes son mal condicionadas. Un ejemplo típico es $\tan x$ cerca de $x=\pi/2$, donde $f'(x)=\sec^2 x$ tiende a infinito y cualquier pequeña perturbación en $x$ provoca un gran cambio en el resultado.

Burden y Faires extienden esta idea al álgebra lineal mediante el número de condición de una matriz, $K(A)$: una matriz es bien condicionada si $K(A)$ es cercano a 1 y mal condicionada si $K(A)$ es grande (por ejemplo, si $K_\infty(A) > 10^t$, se requiere mayor precisión para obtener resultados confiables).

## 7. Error total. Propagación de los errores

En un proceso numérico real, las distintas fuentes de error actúan simultáneamente y sus efectos se combinan y transmiten de una etapa a la siguiente. El **error total** es la suma de todas las contribuciones (abstracción, inherencia, truncamiento y redondeo) y, en general, varía a medida que avanza el cálculo. Comprender esta **propagación** permite estimar la confiabilidad del resultado final.

### Fórmulas de propagación

La herramienta fundamental para estimar cómo se transmiten pequeñas perturbaciones es el cálculo diferencial. Para una función $y = f(x_1, x_2, \dots, x_n)$ con errores (o perturbaciones) $h_i = \Delta x_i$ en las variables, la cátedra presenta la fórmula fundamental del cálculo de errores:
$$
\Delta y \cong \sum_{i=1}^{n} \frac{\partial f}{\partial x_i}\, h_i.
$$
Aplicando la desigualdad triangular se obtiene una **cota** del error total:
$$
|\Delta y| \le \sum_{i=1}^{n} \left|\frac{\partial f}{\partial x_i}\right|\, |h_i|.
$$
En el caso de una sola variable, la expresión se reduce a
$$
\Delta y \cong f'(x)\, h.
$$
Estas fórmulas de primer orden (Chapra y Canale; cátedra) muestran que la contribución de cada variable depende de dos factores: la magnitud de su error y la sensibilidad de la función respecto de ella (la derivada parcial).

**Ejemplo (deflexión de un mástil).** Para $y = \frac{F L^4}{8 E I}$, con datos $F$, $L$, $E$, $I$ y sus respectivas cotas $\Delta F$, $\Delta L$, $\Delta E$, $\Delta I$, la cota del error en la deflexión se estima como
$$
|\Delta y| \le \left|\frac{\partial y}{\partial F}\right|\Delta F + \left|\frac{\partial y}{\partial L}\right|\Delta L + \left|\frac{\partial y}{\partial E}\right|\Delta E + \left|\frac{\partial y}{\partial I}\right|\Delta I.
$$
Cada término cuantifica cuánto aporta la incertidumbre de una variable al error total del resultado.

### Problema inverso

En muchas aplicaciones el objetivo se plantea al revés: dado un error máximo tolerable $T$ en el resultado, se busca determinar la precisión requerida en los datos de entrada (es decir, las cotas $\Delta x_i$ admisibles). Este **problema inverso** se resuelve acotando la expresión de propagación de modo que $|\Delta y| \le T$ y distribuyendo la tolerancia entre las variables según su influencia.

## Conceptos clave

| Concepto | Definición |
|---|---|
| Exactitud | Cercanía del valor calculado o medido al valor verdadero; su falta implica sesgo sistemático. |
| Precisión | Cercanía entre sí de varios valores calculados o medidos; su falta implica dispersión o incertidumbre. |
| Cifras significativas | Dígitos confiables de un número (seguros más uno estimado); expresan la precisión de la representación. |
| Error (con signo) | $E = p - p^*$, diferencia entre el valor verdadero $p$ y el aproximado $p^*$; indica sobrestimación o subestimación. |
| Error absoluto | $E_a = \|p - p^*\|$, magnitud del error sin considerar el signo. |
| Error relativo | $E_r = \|p-p^*\|/\|p\|$ (con $p \neq 0$), error normalizado respecto del valor verdadero. |
| Error aproximado relativo | $e_a = \frac{\text{aprox. actual}-\text{aprox. anterior}}{\text{aprox. actual}}\times 100\%$, estimación usada en métodos iterativos. |
| Criterio de paro | Condición $\|e_a\| < e_s$ para detener un proceso iterativo; $e_s = (0{,}5\times 10^{2-n})\%$ garantiza $n$ cifras significativas. |
| Abstracción (modelado) | Error por simplificar el fenómeno real en un modelo analítico; se introduce al formular el problema. |
| Inherencia | Error debido a la inexactitud de los datos de entrada; se controla con cotas $\Delta x$. |
| Truncamiento | Error por despreciar términos de un procedimiento infinito; su orden es $E \approx O(h^n)$. |
| Punto flotante normalizado | Representación $x = m\cdot b^e$ con $\frac{1}{b} \le \|m\| < 1$, que fija los dígitos significativos. |
| Truncamiento (corte) | Redondeo por descarte de dígitos; puede sesgar el resultado. Cota relativa $\le 10^{-k+1}$. |
| Redondeo | Aproximación según $d_{k+1}$; reduce el sesgo. Cota relativa $\le 0{,}5\times 10^{-k+1}$. |
| Épsilon de la máquina | $\varepsilon = b^{1-t}$; cota superior del error relativo de cuantificación del sistema. |
| Overflow / underflow | Resultados fuera del rango máximo (desbordamiento) o por debajo del mínimo representable (subdesbordamiento). |
| Cancelación | Pérdida de cifras significativas al restar números casi iguales. |
| Cota de error | Valor $\Delta x$ tal que $\|x - \tilde{x}\| \le \Delta x$; límite superior garantizado del error. |
| Estabilidad | Propiedad de un algoritmo cuyos errores se mantienen acotados (crecimiento lineal $K n E_0$) frente al crecimiento exponencial $K^n E_0$. |
| Condicionamiento | Sensibilidad del problema a perturbaciones en los datos; se mide con el número de condición. |
| Número de condición | Factor de amplificación del error relativo; para $f(x)$, $\frac{x f'(x)}{f(x)}$. Valores grandes indican mal condicionamiento. |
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

5. **Cotas en operaciones aritméticas.** Sean $\tilde{x}=2{,}00$ con cota $\alpha=0{,}01$ y $\tilde{y}=3{,}00$ con cota $\beta=0{,}02$. Obtené cotas para $x+y$, $x-y$, $xy$ y $x/y$.
   - *Pista:* aplicá las fórmulas $|\Delta(x\pm y)| \le \alpha+\beta$, $|\Delta(xy)| \lesssim |x|\beta+|y|\alpha$ y $\left|\Delta(x/y)\right| \le \frac{|y|\alpha+|x|\beta}{|y|^2-|y|\beta}$.

6. **Estabilidad.** Con un error inicial $E_0=10^{-4}$ y un factor $K=1{,}05$, estimá el error tras $n=50$ pasos suponiendo crecimiento lineal y exponencial. ¿Cuál de los dos comportamientos corresponde a un algoritmo inestable?
   - *Pista:* evaluá $K n E_0$ y $K^n E_0$ y compará los órdenes de magnitud.

7. **Propagación del error y problema inverso.** Para $y = \frac{F L^4}{8EI}$, planteá la cota $|\Delta y| \le \left|\frac{\partial y}{\partial F}\right|\Delta F + \left|\frac{\partial y}{\partial L}\right|\Delta L + \left|\frac{\partial y}{\partial E}\right|\Delta E + \left|\frac{\partial y}{\partial I}\right|\Delta I$. Si se desea que $|\Delta y| \le T$ para una tolerancia $T$ dada, ¿cómo podrías distribuir la precisión requerida entre las variables de entrada?
   - *Pista:* derivá parcialmente respecto de cada variable y razoná cómo reducir las cotas $\Delta F, \Delta L, \Delta E, \Delta I$ más influyentes.

## Resumen para el parcial

- **Exactitud y precisión**: la exactitud mide la cercanía al valor verdadero (sesgo) y la precisión la cercanía entre mediciones (dispersión). Las cifras significativas expresan la confianza en los dígitos de un resultado.
- **Error y sus medidas**: $E = p - p^*$ (con signo), $E_a = |p-p^*|$, $E_r = \frac{|p-p^*|}{|p|}$ y $e_t$ en porcentaje. En iteraciones se usa $e_a$ con criterio de paro $|e_a| < e_s$ y el criterio de Scarborough $e_s = (0{,}5\times 10^{2-n})\%$.
- **Fuentes de error**: abstracción (modelo), inherencia (datos, acotable), truncamiento (procedimientos infinitos) y redondeo (aritmética finita).
- **Truncamiento**: surge por no poder procesar infinitos términos; en series como $e^x = \sum_{k=0}^{\infty} \frac{x^k}{k!}$ el resto decrece al aumentar $n$, con $E \approx O(h^n)$.
- **Punto flotante y redondeo**: representación $m\cdot b^e$. Corte: sesgo, cota relativa $\le 10^{-k+1}$ (o $\varepsilon$). Redondeo: menor sesgo, cota $\le 0{,}5\times 10^{-k+1}$ (o $\varepsilon/2$), con $\varepsilon=b^{1-t}$. IEEE 754 (doble): ~15-16 dígitos, rango $\approx 10^{-308}$ a $10^{308}$.
- **Problemas aritméticos**: cancelación por resta de números casi iguales, pérdida al sumar grande+pequeño, dispersión en series alternadas y acumulación; se mitigan con reformulación, anidamiento (Horner), suma de menor a mayor y mayor precisión.
- **Cotas y operaciones**: $|\Delta(x\pm y)| \le \alpha+\beta$, $|\Delta(xy)| \lesssim |x|\beta+|y|\alpha$, $\left|\Delta(x/y)\right| \le \frac{|y|\alpha+|x|\beta}{|y|^2-|y|\beta}$.
- **Estabilidad**: crecimiento lineal $|\varepsilon(n)| \approx K n E_0$ (acotable) vs. exponencial $|\varepsilon(n)| \approx K^n E_0$ (inestable).
- **Condicionamiento**: número de condición $\frac{x f'(x)}{f(x)}$ (o $K(A)$ en matrices); valores grandes indican amplificación del error relativo de los datos.
- **Error total y propagación**: suma de todas las fuentes; $\Delta y \approx \sum \frac{\partial f}{\partial x_i}\Delta x_i$ y $|\Delta y| \le \sum \left|\frac{\partial f}{\partial x_i}\right||\Delta x_i|$. El problema inverso busca datos con precisión suficiente para cumplir una tolerancia $T$.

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
