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

## Revisión incremental — indicaciones para integrar al compilado existente

Los números de sección siguientes remiten al **compilado final existente**. Se conserva arriba la investigación anterior, incluidos los aportes de los libros. Para las incorporaciones de esta ronda, los localizadores son:

- **T2:** `../Apuntes/TEMA 2.pdf`, PDF completo, pp. físicas 1–5 = pp. impresas 5–9 de Lanari Zubiaur. Aquí se citan las **impresas**.
- **AF:** `../Apuntes/apunte final metodos.pdf`, pp. 4–12, desde «Con fines computacionales» hasta el inicio de Tema 3. Las pp. 10–12 desarrollan el cálculo diferencial y el problema inverso.
- **LSI:** `../Apuntes/LSI-Métodos Computacionales-Apuntes Final.pdf`, pp. físicas 11–17, y `../Apuntes/LSI-Métodos Computacionales-Apuntes Final.docx`, desde «TEMA 2. Aproximación y error» hasta antes de «Tema 3». Se cotejaron ambos formatos: coinciden los apartados, la tabla de tres escalas, los dos procedimientos de representación y los casos de crecimiento del error. Son **un apunte en dos formatos**, no dos testimonios independientes. Para localizar en el DOCX se indican subtítulos; la tabla está inmediatamente después de «Considere los errores absoluto y relativo…».

### §§1–2. Qué mide el error y dónde se introduce

- Mantener los dos sentidos de precisión: en mediciones repetidas, dispersión; en una representación, cantidad de cifras significativas. Una nube dispersa puede estar *centrada* en la referencia aunque no lo esté cada medición (LSI p. 11, «Exactitud y precisión»; AF p. 12).
- Incorporar la comparación de LSI p. 12, «Error absoluto y relativo»: $3\to3{,}1$, $0{,}00030\to0{,}00031$ y $3000\to3100$ dan errores absolutos $0{,}1$, $10^{-5}$ y $100$. En los tres casos $|p-p^*|/|p|=1/30\approx 0{,}03333$ ($3{,}333\%$); el porcentual **con signo** es negativo porque las tres aproximaciones exceden el valor verdadero.
- T2 p. 7 llama «error absoluto» a la diferencia **con signo**. Mantener $E=p-p^*$, $E_a=|E|$, conforme a AF p. 7 y LSI p. 12. Si solo se conocen la aproximación $p^*\ne0$ y una cota absoluta $A$, T2 p. 7 propone usar $A/|p^*|$ como **estimación**. El denominador es el valor aproximado: el cociente no garantiza una cota del error relativo verdadero.
- Agrupar las cuatro fuentes por momento: **al plantear el problema**, abstracción (modelo) e inherencia (datos); **durante el cálculo**, truncamiento (procedimiento) y redondeo (representación y operaciones). Un error introducido una sola vez puede afectar todos los pasos siguientes. T2 pp. 5–6; AF pp. 5–6; LSI pp. 12–14, «Fuentes y tipos de errores».

### §§3–4. Detener un proceso, cortar cifras y redondear

- T2 p. 6 incluye detener un proceso iterativo antes de su límite, además de omitir la cola de una serie. Distinguir el número de términos del **orden en el paso**: en $E(h)=O(h^r)$ hay constantes $C,h_0>0$ tales que $|E(h)|\le C|h|^r$ para $0<|h|<h_0$. AF p. 5 y LSI p. 13 sugieren $C=1$ sin justificarlo. Reducir el paso es distinto de agregar términos; no decir «aumentar $h$» para reducir el error. La variación entre iteraciones de AF p. 9, con denominador actual no nulo, es un criterio de parada: por sí sola no demuestra cercanía al límite.
- En la fila «Criterio de paro» de *Conceptos clave*, indicar que $|e_a|<e_s$ permite detener la iteración por cambio relativo pequeño, pero no certifica por sí solo $n$ cifras correctas. El ejercicio 2 sí conoce $p=\pi$ y contrasta el **error relativo verdadero** $|e_t|$ con el umbral: conservar esa distinción.
- **Vocabulario local faltante** (T2 p. 6, «Tipos de Redondeo»): *inferior* = descartar las cifras sobrantes (hacia cero, no hacia $-\infty$); *simétrico* = en el ejemplo decimal positivo, incrementar la última cifra retenida si la siguiente es $\ge5$; *aleatorio* = el apunte dice incrementar si «la que le sigue o ella misma, es par». Esta última redacción es una regla de paridad sin mecanismo probabilístico especificado: citarla como terminología de ese apunte, sin identificarla con un sorteo ni con desempate al par. AF pp. 6–7 y LSI pp. 14–15 («Tipos de redondeo») solo desarrollan corte y redondeo al más próximo. El corte de cifras es error de **representación**, aunque también se llame truncamiento. Con $E=p-p^*$, cortar hacia cero no da error positivo para negativos; el redondeo al más próximo admite ambos signos, sin garantizar media nula en cualquier conjunto de datos.
- Dar significado a $\varepsilon=b^{1-t}$: es la distancia desde 1 hasta su siguiente representable mayor. En $[1,1+\varepsilon]$, al más próximo, $1+\alpha$ va a 1 si $\alpha<\varepsilon/2$, y a $1+\varepsilon$ si $\alpha>\varepsilon/2$; en igualdad decide el desempate. Usar los intervalos de LSI pp. 15–16 («El Epsilon de la computadora»); T2 p. 6 imprime una igualdad imposible y AF p. 9 pone 1 como extremo superior en vez de $\varepsilon$.

### §5. Cotas y operaciones: distinguir el dato aproximado del cálculo de máquina

- Aclarar la discrepancia de LSI p. 15 («Cotas») con la notación normalizada de AF pp. 6–7: para $k$ cifras **significativas**, $x=0{,}d_1\dots\times10^n$, el espaciado local es $q=10^{n-k}$. El corte tiene error absoluto $<q$ y el más próximo $\le q/2$; como $|x|\ge10^{n-1}$ resultan cotas **relativas** $10^{1-k}$ y $\tfrac12 10^{1-k}$ (números normales dentro del rango). En cambio, al retener $k$ **decimales después de la coma**, $10^{-k}$ es una cota **absoluta** del corte. No intercambiar ambas expresiones con la misma definición de $k$.
- AF p. 8 y LSI p. 16 («Errores en las operaciones aritméticas»): $\operatorname{op}_{\rm maq}(x,y)=\operatorname{fl}(\operatorname{fl}(x)\mathbin{\circ}\operatorname{fl}(y))$, $\circ\in\{+,-,\times,/\}$ cuando la operación está definida y en rango. Primero se representan los operandos; luego puede redondearse **otra vez** el resultado. En suma y resta se alinean exponentes; en producto y cociente se suman o restan los exponentes. Conservar el ejemplo $4000+0{,}0010$ para mostrar la pérdida al alinear. AF p. 9 y LSI p. 16 dan $10^{-12}$ solo como **ejemplo** de tolerancia, no como umbral universal.
- Añadir las fórmulas **relativas** que complementan las cotas absolutas previas (T2 pp. 8–9). Usar valores nominales $x,y$, perturbaciones firmadas $h_x,h_y$ y $r_x=h_x/x$, $r_y=h_y/y$; los denominadores indicados deben ser no nulos. La variación relativa respecto de la salida nominal es
  $$r_{x\pm y}=\frac{x}{x\pm y}r_x\ \pm\frac{y}{x\pm y}r_y,\qquad r_{xy}\approx r_x+r_y,\qquad r_{x/y}\approx r_x-r_y.$$
  La primera identidad es exacta para la perturbación de datos; las dos últimas son de primer orden. En la resta, un denominador pequeño explica por qué dos entradas confiables pueden dar una diferencia poco confiable. En el cociente T2 dice «dividiendo por $x*y$»; se divide el diferencial $(yh_x-xh_y)/y^2$ por la **salida** $x/y$.
- Unificar el signo y el punto de referencia de las fórmulas exactas del compilado: si las entradas verdaderas son $x+h_x,y+h_y$ y $x,y$ son las nominales conocidas, la desviación del producto es $yh_x+xh_y+h_xh_y$. Con $|h_x|\le\alpha$, $|h_y|\le\beta$, su cota rigurosa es $|y|\alpha+|x|\beta+\alpha\beta$. En el ejercicio 5 los límites absolutos son $0{,}03$ para suma/resta, $0{,}0702$ para producto ($0{,}07$ es solo lineal), y $(3\cdot0{,}01+2\cdot0{,}02)/(3(3-0{,}02))\approx0{,}007830$ para cociente. Son verificaciones de la base, no ejemplos atribuidos a los apuntes.

### §§6–7. Estabilidad, error total y propagación

- T2 pp. 6–7, AF pp. 9–10 y LSI pp. 16–17 distinguen el intervalo de trabajo y los límites aceptables hasta finalizar. En $K^nE_0$ hay crecimiento si $K>1$, conservación si $K=1$ y atenuación si $0<K<1$. **Corregir el ejemplo del compilado §6:** $1{,}1^{100}\times10^{-6}=0{,}0137806\ldots\approx1{,}38\times10^{-2}$; $1{,}38\times10^4$ es el factor sin el error inicial. El caso lineal sí da $1{,}1\times10^{-4}$. En el ejercicio 6, $1{,}05\cdot50\cdot10^{-4}=0{,}00525$ y $1{,}05^{50}10^{-4}\approx0{,}001147$: el exponencial no tiene por qué ser mayor *en el paso elegido*. Para medir amplificación en magnitud, escribir $|xf'(x)/f(x)|$ con $x,f(x)\ne0$; el cociente con signo indica también el sentido del cambio.
- Separar error total de la cadena (modelo, datos y cálculo) del **error numérico** de resolver un modelo con datos ya fijados (truncamiento y redondeo). Las contribuciones con signo pueden compensarse; sumar magnitudes da una estimación de peor caso cuando ya se expresan como efectos sobre la misma salida. T2 p. 6; AF pp. 9–11; LSI p. 17, «Error total».
- T2 p. 8 y AF pp. 10–12 explicitan el resto: $f(x+h)-f(x)=f'(x)h+\eta(h)h$, con $\eta(h)\to0$ cuando $h\to0$. Aquí $h$ es perturbación del dato: no incluye el redondeo del cálculo. Para varias variables, $|\mathrm df|\le\sum_i|\partial_i f(x)|\,|h_i|$ **acota el diferencial**. Al omitir el resto y evaluar las derivadas en los datos nominales se obtiene solo una estimación de primer orden del incremento finito.
- En el ejemplo del mástil y en el enunciado y la pista del ejercicio 7, pedir que se reparta la tolerancia $T$ entre las entradas usando la fórmula diferencial (AF pp. 11–12, «Problema inverso del cálculo de errores»). Si la suma de las contribuciones lineales no supera $T$, eso controla la variación **estimada a primer orden**; no garantiza por sí solo $|\Delta y|\le T$ para el incremento finito. Mantener esta distinción también en el resumen para el parcial.

### Cobertura del programa en la revisión

| Punto (programa 2025, líneas 4–11) | Estado y decisión sobre la base |
|---|---|
| Exactitud y precisión | Cubierto: conservar diana y cifras; precisar qué significa estar centrado (§1). |
| Definición de error | Cubierto: unificar signo y magnitud; agregar comparación entre escalas (§2). |
| Fuentes y tipos | Cubierto: identificar momento de introducción y posterior propagación (§2). |
| Procesamiento infinito | Cubierto: incluir detención de iteraciones y aclarar orden en el paso (§3). |
| Falta de exactitud aritmética | Cubierto: representación de operandos y del resultado (§§4–5). |
| Tipos de redondeo | Cubierto con salvedad documental: tres nombres en T2; el tercero no tiene definición probabilística corroborada (§4). |
| Cotas | Cubierto: distinguir posiciones decimales, cifras significativas y espaciado en 1 (§§4–5). |
| Errores en las operaciones | Cubierto: incorporar errores relativos de las cuatro operaciones y distinguir estimaciones de cotas (§5). |
| Estabilidad | Cubierto: corregir cifra del ejemplo y distinguir regímenes de $K$ (§6). |
| Error total | Cubierto: separar cadena completa y cálculo con modelo y datos fijados (§7). |
| Propagación | Cubierto: diferencial, resto, alcance de la desigualdad y problema inverso (§7). |

---

