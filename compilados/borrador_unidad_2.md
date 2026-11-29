# Borrador de estudio — Unidad 2: Aproximación y error

## Fuentes utilizadas
- Cátedra: `Tema 2_Burden y Faires.pdf`, `Tema 2_Chapra y Canale.pdf`, `Clase 3_Tema 2.pdf`, `Tema 2_Segunda Parte.pdf`, `Tema 2_Primer Parcial.pdf`, `TP 2.pdf`, `TP2 - Resolución.docx`.
- Libros de texto: Burden & Faires, *Análisis Numérico* 10ª ed. (cap. 1.2); Chapra & Canale, *Métodos Numéricos para Ingenieros* 5ª ed. (cap. 3 y 4.2).

---

## 1. Exactitud y precisión

**Definiciones (Chapra):** la *exactitud* se refiere a qué tan cercano está el valor calculado o medido del valor verdadero; la *precisión* se refiere a qué tan cercanos se encuentran entre sí diversos valores calculados o medidos.

Analogía de la diana (Chapra, fig. 3.2): inexactitud (sesgo) = desviación sistemática del valor verdadero; imprecisión (incertidumbre) = magnitud de la dispersión. Cuatro casos: inexacto e impreciso; exacto e impreciso; inexacto y preciso; exacto y preciso.

**Cátedra (Clase 3):** precisión = número de cifras significativas necesarias para representar una cantidad; exactitud = aproximación de un número/medida al valor exacto.

**Cifras significativas (Chapra, §3.1):** son aquellas que pueden usarse con confianza (dígitos seguros + uno estimado). Los ceros no siempre son significativos (0.00001845 tiene 4 cifras significativas). Notación científica elimina ambigüedad (4.53×10⁴, 4.530×10⁴, 4.5300×10⁴).

Implicancias para métodos numéricos (Chapra): (1) los resultados son aproximados → criterios en términos de cifras significativas; (2) constantes como π, e no se pueden expresar exactamente con cifras finitas → error de redondeo al omitir el resto.

---

## 2. Definición de error. Fuentes y tipos de errores

**Definición (Cátedra):** "Se denomina con el término genérico de *error* a la diferencia que existe entre el valor verdadero de una magnitud determinada y otro valor aproximado de ella."
$$E = X_v - X_c$$

**Definición (Chapra, §3.3):** $\text{Valor verdadero} = \text{Valor aproximado} + \text{error}$, de donde
$$E_t = \text{valor verdadero} - \text{valor aproximado}$$
donde $E_t$ es el error verdadero. Error relativo fraccional verdadero:
$$\frac{\text{error verdadero}}{\text{valor verdadero}}$$
Error relativo porcentual verdadero:
$$e_t = \frac{\text{error verdadero}}{\text{valor verdadero}}\times 100\%$$

Error aproximado (cuando no se conoce el valor verdadero):
$$e_a = \frac{\text{error aproximado}}{\text{valor aproximado}}\times 100\%$$
En métodos iterativos:
$$e_a = \frac{\text{aproximación actual}-\text{aproximación anterior}}{\text{aproximación actual}}\times 100\%$$
Criterio de paro: $|e_a| < e_s$.

Relación con cifras significativas (Scarborough, 1966):
$$e_s = (0.5\times 10^{2-n})\%$$
garantiza al menos $n$ cifras significativas.

**Fuentes / clasificación de errores (Cátedra, Clase 3):**
- **Abstracción (modelado):** diferencia entre fenómeno real y su descripción analítica simplificada; se introduce una sola vez al principio.
- **Inherencia:** diferencias de los datos de entrada respecto a sus valores verdaderos; inevitables; se acota con una **cota de error**.
- **Truncamiento:** diferencia por despreciar términos de orden $n+1$ en adelante en series infinitas; se reduce aumentando iteraciones/incrementos $h$; $E \approx O(h^n)$.
- **Redondeo:** falta de exactitud en las operaciones aritméticas elementales por limitación a cierta cantidad de dígitos significativos.

**Tipos de error numérico (Chapra, §3.3):** errores de truncamiento (aproximación de un procedimiento matemático exacto) y errores de redondeo (uso de números con cifras limitadas). Otros: equivocaciones, errores de formulación/modelo, incertidumbre en datos.

**Burden (10ª ed., cap. 1.2):** error absoluto $|p-p^*|$ y error relativo $\frac{|p-p^*|}{|p|}$ (si $p\neq 0$). Definición 1.16: $p^*$ aproxima a $p$ con $t$ cifras significativas si $t$ es el mayor entero no negativo tal que $\frac{|p-p^*|}{|p|}\le 10^{-t}$ (aprox.).

---

## 3. Imposibilidad de procesamiento infinito (truncamiento)

**Cátedra:** el truncamiento se produce a lo largo del procesamiento; causado por despreciar en el desarrollo de una serie infinita los términos de orden $n+1$ en adelante; se disminuye incrementando el número de iteraciones; la magnitud depende del tamaño del incremento ($h$ o $\Delta x$); $E\approx O(h^n)$; la cota del error es del orden de $h^n$.

**Chapra (cap. 4):** error de truncamiento = diferencia entre formulación matemática exacta y su aproximación por método numérico. Series de Taylor como base. Ejemplo clásico: evaluación de $e^x$ truncando la serie de Maclaurin; error de truncamiento se reduce agregando términos.

**Chapra (§4.2.1):** propagación del error de primer orden para una variable:
$$\Delta f(\tilde x) \cong |f'(\tilde x)|\,\Delta \tilde x$$

---

## 4. Falta de exactitud en las operaciones aritméticas (redondeo). Tipos de redondeo

**Representación en punto flotante (Burden/Chapra):** un número real se representa como $m\cdot b^e$ (mantisa $m$, base $b$, exponente $e$). Normalización: $\frac{1}{b}\le m < 1$ (Burden) / $1/b \le m < 1$ (Chapra, ec. 3.8).

**Tipos de redondeo (Burden, §1.2):**
- **Truncamiento (corte):** simplemente cortar los dígitos $d_{k+1}d_{k+2}\dots$.
- **Redondeo:** sumar $5\times 10^{n-(k+1)}$ a $y$ y luego truncar; si $d_{k+1}\ge 5$, redondear hacia arriba (sumar 1 a $d_k$); si $d_{k+1}<5$, truncar.

**Chapra (§3.4):** distingue *corte* (truncamiento) de *redondeo*; corte produce sesgo (todos los errores positivos) y error máximo $\Delta x$; redondeo no produce sesgo y error máximo $\Delta x/2$. Cotas de error relativo: para truncamiento $\le 10^{-k+1}$ (Burden) / $\le \epsilon$; para redondeo $\le 0.5\times 10^{-k+1}$ (Burden) / $\epsilon/2$.

**Epsilon de la máquina (Chapra):** $\epsilon = b^{1-t}$ donde $b$ es la base y $t$ el número de dígitos significativos de la mantisa. Seudocódigo para calcularlo (fig. 3.9).

**IEEE 754 (Burden):** representación de 64 bits: 1 bit de signo, 11 bits de exponente (característica, base 2, con sesgo 1023 → rango $-1023$ a $1024$), 52 bits de mantisa. Precisión: 16-17 dígitos decimales; rango $\approx 10^{-308}$ a $10^{308}$.

**Burden (Ej. 1, cap. 1.2):** π con truncamiento a 5 cifras: $fl(\pi)=3.1415$; con redondeo a 5 cifras: $fl(\pi)=3.1416$.

**Problemas aritméticos (Burden/Chapra/Cátedra):**
- Cancelación de cifras significativas por resta de números casi iguales (ej.: $p=0.54617$, $q=0.54601$ → resta pierde precisión; error relativo 0.25 redondeando, 0.375 truncando).
- Suma de número grande y pequeño: $4000 + 0.0010$ con 4 dígitos → resultado igual al original.
- Dispersión en series alternadas (ej.: $e^{-10}$ con serie de Maclaurin → resultado incorrecto por cancelación).
- Cálculos grandes interdependientes (acumulación de errores).
- Productos internos.

**Remedios (Chapra/Cátedra):** precisión extendida (doble precisión), reformulación del problema (racionalización del numerador en fórmula cuadrática), anidamiento de polinomios, sumar de menor a mayor, evitar comparaciones con `==`.

**Ejemplo fórmula cuadrática (Burden, Ej. 5):** $x^2+62.10x+1=0$; con redondeo a 4 cifras, $x_1=-0.02000$ (mal) vs. valor real $-0.01611$; reformulando $x_1 = \frac{-2c}{b+\sqrt{b^2-4ac}}$ se obtiene $-0.01610$.

**Ejemplo anidamiento (Burden, Ej. 6):** $f(x)=x^3-6.1x^2+3.2x+1.5$ en $x=4.71$ con 3 cifras; anidado $((x-6.1)x+3.2)x+1.5$ reduce el error relativo.

---

## 5. Cotas

**Cátedra:** la cota de error es el máximo valor estimativo del error inherente (datos). Cota de error por truncamiento = $10^{-k}$ (trabajo práctico). Cotas de error relativo: truncamiento $\le 10^{-k+1}$; redondeo $\le 0.5\times 10^{-k+1}$ (Burden). Epsilon de la máquina como cota para errores de cuantificación (Chapra, ec. 3.9 y 3.10).

---

## 6. Errores en las operaciones aritméticas

Ver sección 4 (cancelación, suma grande+pequeño, dispersión, acumulación). Tabla de Chapra 4.3: errores estimados para operaciones comunes: adición $\Delta(\tilde u+\tilde v)=\Delta\tilde u+\Delta\tilde v$; sustracción ídem; multiplicación $\Delta(\tilde u\times\tilde v)=|\tilde u|\Delta\tilde v+|\tilde v|\Delta\tilde u$; división $\Delta(\tilde u/\tilde v)=\frac{|\tilde v|\Delta\tilde u+|\tilde u|\Delta\tilde v}{\tilde v^2}$.

---

## 7. Estabilidad en los métodos numéricos

**Cátedra (Tema 2, Segunda Parte):** un método/algorithm es *estable* si, a pesar de la propagación de errores, éstos se mantienen acotados dentro de límites previamente fijados hasta completar el procesamiento. Crecimiento del error: lineal $|\varepsilon(n)|\approx K n E_0$ (aceptable si $K,E_0$ pequeños) vs. exponencial $|\varepsilon(n)|\approx K^n E_0$ (inaceptable). Un algoritmo con crecimiento lineal es estable; con crecimiento exponencial, inestable.

**Chapra (§4.2.3):** la *condición* de un problema matemático relaciona su sensibilidad a cambios en los datos de entrada. Un cálculo es numéricamente inestable si la inexactitud de los valores de entrada se aumenta considerablemente por el método. Número de condición:
$$\text{Número de condición} = \frac{f'(\tilde x)\,\tilde x}{f(\tilde x)}$$
Valor 1 → error relativo idéntico; >1 → se amplifica; <1 → se atenúa. Funciones con valores muy grandes del número de condición están mal condicionadas.

**Burden (10ª ed., §5.10 y cap. 7):** estabilidad del error de redondeo; número de condición de una matriz $K(A)$; matriz bien condicionada si $K(A)\approx 1$, mal condicionada si $K(A)$ grande. Si $K_\infty(A)>10^t$ se requiere precisión incrementada.

---

## 8. Error total. Propagación de los errores

**Cátedra:** el error total se produce por la adición de todas las fuentes de error (redondeo + truncamiento); varía a medida que avanza el modelo → propagación de los errores.

**Propagación (Cátedra, fórmula fundamental del cálculo de errores):** para $y=f(x_1,\dots,x_n)$ con errores $h_i$ en las variables:
$$k \cong \sum_{i=1}^n \frac{\partial f}{\partial x_i} h_i$$
Aplicando desigualdad triangular:
$$k \le \sum_{i=1}^n \left|\frac{\partial f}{\partial x_i}\right| |h_i|$$
Para una variable: $k \cong f'(x)\,h$.

**Chapra (§4.2):** propagación del error de primer orden (una variable) $\Delta f(\tilde x)\cong |f'(\tilde x)|\Delta\tilde x$; varias variables $\Delta f \cong \sum \frac{\partial f}{\partial x_i}\Delta\tilde x_i$. Ejemplo de la deflexión del mástil.

**Problema inverso (Cátedra):** dado un error máximo tolerable en el resultado, determinar la precisión requerida en los datos de entrada.

---

## Cobertura del programa

| Punto del programa | Estado | Aporte |
|---|---|---|
| Exactitud y precisión | Cubierto | Chapra (§3.2, analogía diana) + Cátedra (Clase 3, TP2) + Burden (def. cifras signif.) |
| Definición de error | Cubierto | Chapra (§3.3, ec. 3.2-3.5) + Cátedra (Clase 3) + Burden (def. error absoluto/relativo) |
| Fuentes y tipos de errores | Cubierto | Cátedra (abstracción, inherencia, truncamiento, redondeo) + Chapra (§3.3) |
| Imposibilidad de procesamiento infinito (truncamiento) | Cubierto | Cátedra (Clase 3) + Chapra (cap. 4) + Burden (cap. 1.2, series) |
| Falta de exactitud en op. aritméticas (redondeo) | Cubierto | Burden (§1.2, truncamiento vs redondeo) + Chapra (§3.4) + Cátedra |
| Tipos de redondeo | Cubierto | Burden (truncamiento/corte y redondeo) + Chapra (corte vs redondeo) |
| Cotas | Cubierto | Burden (cotas $10^{-k+1}$, $0.5\times10^{-k+1}$) + Chapra (epsilon máquina) + Cátedra (cota $10^{-k}$) |
| Errores en las operaciones aritméticas | Cubierto | Burden (cancelación, Ej. 3-6) + Chapra (§3.4.2, tabla 4.3) + Cátedra + TP2 |
| Estabilidad en los métodos numéricos | Cubierto | Cátedra (Tema 2, 2ª parte) + Chapra (§4.2.3, número de condición) + Burden (§5.10, cap. 7) |
| Error total | Cubierto | Cátedra (Tema 2, 2ª parte) |
| Propagación de los errores | Cubierto | Cátedra (fórmula fundamental) + Chapra (§4.2, Ej. 4.5-4.6) |

**Aportes de los libros:**
- **Burden & Faires (10ª ed.):** definiciones formales de error absoluto/relativo y cifras significativas; representación IEEE 754; tipos de redondeo con fórmulas; ejemplos resueltos (π, fórmula cuadrática, anidamiento, cancelación); número de condición de matrices; estabilidad del error de redondeo.
- **Chapra & Canale (5ª ed.):** exactitud vs precisión con analogía de diana; cifras significativas; representación binaria/punto flotante; epsilon de la máquina; manipulación aritmética y problemas (cancelación, dispersión, acumulación); propagación de errores (una y varias variables) con fórmula y ejemplos; estabilidad y número de condición; tabla de errores por operación.

**Lo que faltó / complementos:** Burden 7ª ed. no pudo extraerse (PDF escaneado/sin texto seleccionable) — se usó la 10ª ed. como equivalente. No se encontró en Burden 10ª ed. una sección dedicada a "propagación de errores" con fórmula fundamental; se complementó con Chapra y la cátedra (marcado como [complemento] donde corresponda, aunque el contenido proviene de fuentes de la cátedra). Algunos ejercicios del solucionario no se analizaron por extensión.
