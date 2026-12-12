# Compilado de estudio — Unidad 3: Raíces de ecuaciones

**Materia:** Métodos Computacionales (UNNE, Lic. en Sistemas de Información)  
**Unidad:** Tema 3 — RAÍCES DE ECUACIONES  
**Fuentes analizadas:** material de cátedra (presentaciones Tema 3 Partes I–III, material bibliográfico de cátedra sobre bisección e interpolación lineal, ejercicios resueltos, TP3 y parcial) y libros de texto obligatorios: *Burden & Faires, Análisis Numérico (10ª ed., Cap. 2)* y *Chapra & Canale, Métodos Numéricos para Ingenieros (5ª ed., Caps. 5–6)*. Consulta: *Burden, 7ª ed.* (extracción de texto no disponible por formato/escaneo; sin aporte verificable).

> **Nota de fidelidad:** El contenido se basa en el material de cátedra y en los libros indicados. Todo agregado que no provenga explícitamente de estas fuentes se marca como **[complemento]**.

---

## Programa de la unidad (alcance)

> Tema 3. RAÍCES DE ECUACIONES.  
> Teorema de Ruffini-Abel. Acotación de raíces. Comportamiento de las ecuaciones. Intervalo de acotación de las raíces. Intervalos de separación. Aproximación de las raíces. Método de tanteos. Método del intervalo medio. Método de interpolación lineal. Método de Newton-Raphson. Método de iteración. Teoría general de la iteración. Aceleración de la convergencia por el método (delta cuadrado) de Aitken. Condiciones de convergencia y error de los diferentes métodos.

---

## 1. Introducción y problema de búsqueda de raíces

**Problema básico:** dada una función real \(f(x)\), hallar valores \(x = r\) tales que
\[
f(r)=0.
\]
A estos valores se los llama **raíces** o **ceros** de la ecuación/función (cátedra, Presentación Tema 3 Parte I; Burden & Faires, Cap. 2; Chapra & Canale, Caps. 5–6).

- **Importancia:** numerosos problemas de ciencias, ingeniería y aplicaciones se reducen a encontrar raíces de ecuaciones algebraicas o trascendentes. Muchas ecuaciones no lineales no admiten solución exacta cerrada, por lo que se requieren métodos numéricos iterativos (cátedra; Burden, introducción del Cap. 2; Chapra, inicio de la Parte 2).
- **Tipos de ecuaciones (cátedra, Parte I):**
  - **Algebraicas (polinomiales):** el álgebra provee fórmulas exactas hasta grado 4; para grados mayores no existen métodos exactos generales.
  - **Trascendentes:** incluyen funciones no polinomiales (exponenciales, trigonométricas, logarítmicas, etc.); su análisis suele ser caso a caso.

**Aporte de los libros en el encuadre general:**
- **Burden & Faires:** desarrolla un tratamiento teórico–algorítmico de los métodos de solución de ecuaciones en una variable (bisección, punto fijo, Newton, análisis de error y orden de convergencia, aceleración y ceros de polinomios), con teoremas, cotas de error y algoritmos.
- **Chapra & Canale:** enfatiza la formulación de problemas de ingeniería, la interpretación gráfica, las búsquedas incrementales y el análisis práctico de convergencia, error y dificultades de implementación de métodos cerrados y abiertos.

**Tres etapas para resolver \(f(x)=0\)** (TEMA 3, p. impresa 10; LSI, pp. 17–22):
1. **Acotar:** determinar un intervalo abierto que contenga todas las raíces de interés. El intervalo es el resultado de esta etapa.
2. **Separar:** estudiar signos, continuidad y monotonía para justificar qué tramos no tienen raíces y cuáles contienen exactamente una. Se conservan estos últimos. Un cambio de signo solo prueba existencia.
3. **Aproximar:** calcular cada raíz separada con precisión prefijada. Los métodos generales sirven para ecuaciones algebraicas y trascendentes; los especiales para polinomios aprovechan su estructura.

---

## 2. Teorema de Ruffini-Abel

### 2.1. Articulación del punto del programa y relevancia práctica

**El teorema del programa es Abel-Ruffini.** LSI, p. 18 y DOCX «Teorema de Ruffini-Abel», lo enuncian explícitamente: desde el grado cinco no hay una fórmula que resuelva *todos* los polinomios del grado mediante operaciones aritméticas y extracción de radicales a partir de sus coeficientes. No afirma que falten raíces ni que todo caso particular requiera aproximación: \(2^5-32=0\). La ecuación trascendente \(\cos x-x+1=0\) también motiva el cálculo numérico, pero queda fuera del teorema. Conviene distinguir:

1. **Ruffini (división sintética / esquema de Horner-Ruffini):** proporciona un procedimiento eficiente para dividir un polinomio por \((x-x_0)\), evaluar \(P(x_0)\) y, en extensiones relacionadas, apoyar la evaluación de derivadas y la deflación de raíces. Es una herramienta práctica para manipular y aproximar ceros de polinomios.
2. **Abel-Ruffini:** resultado de imposibilidad general por radicales; Horner-Ruffini es un algoritmo distinto, conservado como aporte del libro.

**Implicancia para la unidad:** aun cuando Ruffini/Horner facilita el trabajo algebraico-numérico con polinomios, la inexistencia de fórmulas generales cerradas para todos los casos (especialmente grado \(\ge 5\) y ecuaciones trascendentes) motiva el uso de métodos numéricos de acotación, separación y aproximación estudiados en este tema (cátedra, Parte I).

### 2.2. Aporte de Ruffini-Horner y evaluación eficiente de polinomios

- **Burden & Faires (Sec. 2.6, “Ceros de polinomios y el método de Müller”, subsección Método de Horner):** presenta el **Teorema 2.19 (Método de Horner)**, equivalente a la división sintética y atribuido históricamente también a Paolo Ruffini (y conocido antes en China). Para
  \[
  P(x)=a_n x^n + a_{n-1}x^{n-1}+\cdots+a_1 x + a_0,
  \]
  definiendo \(b_n=a_n\) y
  \[
  b_k = a_k + b_{k+1}x_0, \quad k=n-1,n-2,\ldots,1,0,
  \]
  se obtiene \(b_0=P(x_0)\). Además, si
  \[
  Q(x)=b_n x^{n-1}+b_{n-1}x^{n-2}+\cdots+b_2 x + b_1,
  \]
  entonces
  \[
  P(x)=(x-x_0)Q(x)+b_0.
  \]
  Una consecuencia práctica es que \(P'(x_0)=Q(x_0)\), lo que permite evaluar \(P(x_n)\) y \(P'(x_n)\) en el método de Newton para polinomios con costo reducido (del orden de \(n\) multiplicaciones y \(n\) sumas por evaluación, según el análisis de Burden). Burden también vincula esto con la **deflación**: si \(\hat{x}_1\) es una raíz aproximada, \(P(x)\approx (x-\hat{x}_1)Q_1(x)\), y se pueden buscar raíces de \(Q_1\); advierte que la deflación puede acumular error y recomienda refinar las raíces aproximadas usando el polinomio original.
- **Chapra & Canale (tratamiento numérico de raíces de ecuaciones y polinomios, Caps. 5–7):** enfatiza el enfoque práctico/algorítmico para hallar raíces cuando no se dispone de solución cerrada simple o conveniente, incluyendo el uso de métodos iterativos implementables computacionalmente. Este enfoque complementa el valor operativo de Ruffini/Horner como herramienta de evaluación y manipulación algebraica dentro de procedimientos numéricos para polinomios. (No se identificó en los extractos revisados un desarrollo textual con la denominación “método de Horner/Ruffini” equivalente al teorema formal de Burden, pero sí el mismo marco de necesidad de métodos numéricos para raíces de polinomios.)

### 2.3. Abel-Ruffini, necesidad de métodos aproximados y contraste entre libros

- **Cátedra (Parte I):** para ecuaciones algebraicas de grado mayor que 4 no existen métodos exactos generales; para las trascendentes tampoco se dispone de un método general. En consecuencia, es necesario emplear métodos aproximados de acotación, separación y aproximación.
- **Burden & Faires:** aporta el sustento algebraico y algorítmico para polinomios (Horner, relación con división sintética, deflación, estudio de ceros y su estructura). Aunque el enunciado histórico de Abel-Ruffini no aparece desarrollado como teorema nombrado en los extractos analizados, la sección de ceros de polinomios y la necesidad de algoritmos numéricos refuerzan el enfoque aproximado/computacional.
- **Chapra & Canale:** aporta una motivación aplicada y numérica (especialmente en problemas de ingeniería) para tratar raíces de ecuaciones algebraicas y trascendentes mediante métodos gráficos, cerrados y abiertos, priorizando la obtención de aproximaciones útiles con control de error.
- **Síntesis (integración):** Ruffini-Horner responde al **cómo** trabajar eficientemente con polinomios en procedimientos numéricos; Abel-Ruffini **[complemento]** explica el **por qué** no basta con buscar fórmulas generales por radicales en todos los casos. Ambos aspectos justifican el núcleo de la unidad: localizar, separar y aproximar raíces numéricamente.

---

## 3. Acotación de raíces

**Definición (cátedra, Parte I):** acotar las raíces consiste en determinar un conjunto o región que contenga las raíces que interesan. En la práctica inicial, esto se orienta a ubicar un intervalo donde puedan encontrarse dichas raíces.

### 3.1. Alcance según el tipo de ecuación (cátedra)

- **Ecuaciones algebraicas:** existen procedimientos más sistemáticos para estimar la cantidad y ubicación posible de raíces (por ejemplo, análisis de signos, reglas como la de Descartes, y estudio del comportamiento del polinomio).
- **Ecuaciones trascendentes:** no hay un procedimiento general único; el estudio debe realizarse para cada caso particular, combinando análisis matemático, gráfico y exploración numérica.

### 3.2. Herramientas de acotación/localización

- **Cátedra:** análisis del comportamiento de la función (signos, continuidad, monotonía), evaluación en puntos y uso de **tanteos/búsquedas** para detectar cambios de signo; la **Regla de los signos de Descartes** permite estimar la cantidad posible de raíces reales positivas y negativas en polinomios.
  - **Ejemplo (cátedra, Ejercicio resuelto 1 / TP3):** para \(f(x)=-2.75x^3+18x^2-21x-12\), los signos de \(f(x)\) son \(-,+,-,-\) (2 cambios) \(\Rightarrow\) 2 o 0 raíces reales positivas; \(f(-x)=2.75x^3+18x^2+21x-12\) tiene signos \(+,+,+,-\) (1 cambio) \(\Rightarrow\) 1 raíz real negativa.
- **Chapra & Canale (Cap. 5):** propone el uso de **métodos gráficos** para visualizar cruces con el eje \(x\), comprender propiedades de la función y obtener aproximaciones iniciales; complementa con **búsquedas por incrementos** para localizar intervalos donde hay cambio de signo. Recalca la importancia de entender el comportamiento físico/matemático del problema antes de aplicar un método iterativo.
- **Burden & Faires:** aporta el marco teórico que respalda la localización inicial mediante continuidad y cambio de signo (Teorema del Valor Intermedio, Sec. 2.1) y, en el caso de polinomios (Sec. 2.6), herramientas de análisis y manipulación (estructura de ceros, Horner, deflación) que ayudan a estudiar y aproximar raíces. En los extractos analizados no se desarrollan en detalle cotas clásicas explícitas de todas las raíces de un polinomio (p. ej. Cauchy) más allá de estos aportes generales.

**Integración:** la cátedra fija el objetivo y criterios básicos; Chapra aporta técnicas prácticas de localización gráfica e incremental; Burden aporta fundamentación teórica y herramientas específicas para polinomios y métodos con garantías.

---

## 4. Comportamiento de las ecuaciones

**Cátedra (Parte I; LSI, pp. 19–21, 24), para \(f\) continua en \([a,b]\) y extremos no nulos:**

- **(I–II) Signos:** signos opuestos garantizan al menos un cero. Si hay un número finito de ceros aislados, la paridad cuenta **cruces**: impar con signos opuestos, par (incluso cero) con signos iguales. Una tangencia como la raíz doble de la figura 4.4 no cambia el signo; por eso los signos solos no cuentan las raíces distintas. El punto de ensilladura señalado en esa figura recuerda que una tangente horizontal tampoco basta para identificar una raíz: hay que evaluar \(f\).
- **(III) Monotonía:** si \(f\) es estrictamente monótona (por ejemplo, \(f'\) es positiva en todo el interior), entonces:
  - si \(\operatorname{sgn} f(a)\neq \operatorname{sgn} f(b)\), hay una sola raíz en el intervalo;
  - si los signos son iguales, no hay ninguna raíz.
- **(IV) Relación con \(f'\):** entre cada par de raíces consecutivas de \(f'(x)\), \(f\) es monótona y, por tanto, puede tener una sola raíz o ninguna.
- **Casos especiales:** raíces múltiples (tangencia al eje, por ejemplo \(f(a_i)=f'(a_i)=0\)) y otras particularidades del comportamiento local.

**Aporte de Burden & Faires:**
- **Teorema del Valor Intermedio (Sec. 2.1):** si \(f\in C[a,b]\) y \(f(a)f(b)<0\), existe \(p\in(a,b)\) con \(f(p)=0\). Constituye la base teórica de los métodos cerrados.
- **Multiplicidad y ceros de polinomios (Secs. 2.4, 2.6):** distingue ceros simples y múltiples (la multiplicidad afecta la velocidad de convergencia de Newton), y establece propiedades estructurales de polinomios (Teorema Fundamental del Álgebra, corolarios sobre número de ceros, y ceros complejos conjugados para polinomios con coeficientes reales).

**Aporte de Chapra & Canale (Cap. 5):**
- Ilustra gráficamente los casos generales y excepciones: puede haber un número impar de raíces cuando hay cambio de signo, o cero/número par cuando no lo hay; advierte sobre raíces múltiples por tangencia y sobre funciones discontinuas, donde los criterios gráficos/de cambio de signo deben aplicarse con cuidado.

**Integración:** la cátedra ofrece el esquema conceptual de comportamiento; Burden lo formaliza con teoremas y consecuencias para la convergencia; Chapra lo conecta con la interpretación gráfica y los casos problemáticos en la práctica.

---

## 5. Intervalo de acotación de las raíces

### 5.1. Definición y propósito

- **Definición (cátedra, Parte I):** el **intervalo de acotación** es el intervalo abierto determinado durante la etapa de acotación que contiene a todas las raíces que pudieran interesar para el problema.
- **Para qué se usa:** proporciona el dominio inicial de búsqueda donde se aplicarán los criterios de comportamiento y, posteriormente, la separación en subintervalos y la aproximación numérica.
- **Diferencia respecto de la acotación:** la *acotación* es el proceso/análisis para delimitar dónde pueden estar las raíces; el *intervalo de acotación* es el resultado concreto de ese proceso (el intervalo elegido) sobre el cual se continúa el trabajo.

### 5.2. Cómo se determina en la práctica

- **Cátedra:** a partir del estudio del comportamiento de la ecuación, evaluación de la función en puntos convenientes, reglas aplicables (p. ej. Descartes en polinomios) y tanteos/búsquedas que indiquen zonas con posibles raíces. Se selecciona un intervalo que incluya todas las raíces de interés (y se evita trabajar sin un dominio razonable para no omitir soluciones).
- **Chapra & Canale:** sugiere combinar **gráficas** y **búsquedas por incrementos** desde un extremo del intervalo de interés para identificar cambios de signo y fijar extremos iniciales que encierren raíces.
- **Burden & Faires:** en métodos cerrados como bisección, el punto de partida es un intervalo \([a,b]\) con \(f\) continua y \(f(a)f(b)<0\); la elección de un intervalo inicial adecuado (y lo más pequeño posible, en lo práctico) facilita garantizar la existencia de al menos una raíz y acotar el error.

**Ejemplo de aplicación (cátedra, Ejercicio resuelto 1 / TP3):** tras analizar signos y aplicar Descartes a \(f(x)=-2.75x^3+18x^2-21x-12\), se exploran valores y se identifican zonas donde pueden buscarse las raíces (por ejemplo, detección de cambio de signo entre \(x=2\) y \(x=2.5\) para una raíz positiva), definiendo así intervalos concretos de trabajo dentro del dominio de interés.

---

## 6. Intervalos de separación

- **Definición (cátedra, Parte I):** separar raíces equivale a realizar una partición del intervalo de acotación tal que en cada subintervalo cerrado se encuentre **una y solamente una** raíz.
- **Importancia:** evita omitir raíces, confundir raíces cercanas o no detectar adecuadamente raíces múltiples.

### 6.1. Criterios y herramientas de separación

- **Cambio de signo (Bolzano/Teorema del Valor Intermedio):** si \(f\) es continua y \(f(a)f(b)<0\), existe al menos una raíz en \((a,b)\) (cátedra; Burden, Sec. 2.1; Chapra, Cap. 5).
- **Monotonía y derivadas:** si \(f'\) no cambia de signo en un subintervalo (o entre raíces consecutivas de \(f'\)), \(f\) es monótona y puede haber a lo sumo una raíz (cátedra). El signo de \(f''\) y las condiciones de Fourier se usan también para garantizar condiciones favorables de convergencia (p. ej. Newton).
- **Método de tanteos / búsquedas incrementales:** evaluación sistemática con paso \(\Delta x\) para detectar subintervalos con cambio de signo (cátedra; Chapra, Sec. 5.4).
- **Regla de Descartes:** orienta la cantidad posible de raíces reales positivas/negativas en polinomios (cátedra, Ejercicio resuelto 1; TP3).

**Aporte de Chapra & Canale (Sec. 5.4):** recomienda búsquedas por incrementos con pasos suficientemente pequeños; advierte que incrementos grandes pueden pasar por alto raíces cercanas o pares de raíces, que las raíces múltiples pueden no detectarse por cambio de signo, y sugiere analizar \(f'(x)\) para identificar extremos que indiquen posibles raíces múltiples.

**Aporte de Burden & Faires:** refuerza la necesidad de intervalos donde se cumplan las hipótesis de continuidad/cambio de signo para métodos cerrados y destaca la relación entre unicidad/localización y comportamiento de la función/derivadas en el análisis de convergencia.

---

## 7. Aproximación de las raíces

**Objetivo (cátedra):** calcular valores numéricos de las raíces con precisión preestablecida, mediante métodos aplicables a ecuaciones algebraicas y trascendentes (salvo métodos específicos para polinomios).

**Notación usada en este compilado (para errores y tolerancias):**
- \(E\) o \(TOL\): tolerancia o cota de error prefijada.
- \(E_{t,i}\): error verdadero en la iteración \(i\), \(E_{t,i}=x_r-x_i\) (o \(p-x_i\)), cuando se conoce/conceptualiza la raíz verdadera \(x_r\).
- \(\varepsilon_a\): error aproximado relativo porcentual (u otra forma aproximada de error según el contexto del método/fuente).
- \(\varepsilon_s\): criterio de tolerancia porcentual para la terminación.
- \(x_i, x_{i+1}\) o \(p_n, p_{n+1}\): aproximaciones sucesivas de la raíz.

### 7.1. Método de tanteos

- **Idea (cátedra, Parte I):** evaluar \(f(x)\) en valores sucesivos de \(x\) hasta observar un cambio de signo, lo que indica que se ha pasado por una raíz. Luego se puede refinar volviendo al último valor antes del cambio y repitiendo con incrementos \(\Delta x\) cada vez menores.
- **Requisitos y precauciones:** conviene haber realizado acotación y separación previas; elegir \(\Delta x\) adecuadamente para no omitir raíces próximas o múltiples.
- **Criterios de detención (cátedra):** por diferencia entre aproximaciones, \(|x_i-x_{i-1}| \le E\), o por valor de la función, \(|f(x_i)| \le E\).
- **Ventajas/desventajas:** concepto simple pero laborioso manualmente; útil con computadoras. No es, por sí solo, un método de alta precisión/eficiencia, sino una técnica de localización y aproximación básica.

**Aporte de los libros:**
- **Chapra & Canale (Sec. 5.4, búsquedas por incrementos):** formaliza la idea como estrategia sistemática para detectar subintervalos con cambio de signo y generar valores iniciales para métodos más eficientes; advierte sobre el tamaño del incremento y la posibilidad de pasar por alto raíces.
- **Burden & Faires:** no lo desarrolla como “método de tanteos” con ese nombre, pero su enfoque algorítmico de búsqueda de intervalos válidos para bisección responde a la misma necesidad práctica de localización.

**Ejemplo (cátedra, Ejercicio resuelto 1):** para \(f(x)=-2.75x^3+18x^2-21x-12\), con \(\Delta x=0.5\), se observa \(f(2)=-4\) y \(f(2.5)=5.03125\), por lo que existe una raíz en \([2,\,2.5]\).

### 7.2. Método del intervalo medio (bisección / corte binario / Bolzano)

#### 7.2.1. Fundamento y algoritmo

- **Cátedra (Parte I):** método de búsqueda incremental en el que el intervalo se divide siempre a la mitad. Si \(f\) cambia de signo en \([a,b]\), se evalúa en el punto medio y se conserva el subintervalo donde persiste el cambio de signo.
- **Burden & Faires (Sec. 2.1):** se basa en el Teorema del Valor Intermedio. Si \(f\in C[a,b]\) y \(f(a)f(b)<0\), se construye una sucesión de intervalos \([a_n,b_n]\) que contienen una raíz \(p\). El punto medio se define como
  \[
  p_n = a_n + \frac{b_n-a_n}{2}=\frac{a_n+b_n}{2}.
  \]
  **Regla de selección:** si \(f(p_n)=0\), se halló la raíz; si \(f(a_n)\) y \(f(p_n)\) tienen signos opuestos, \(a_{n+1}=a_n, b_{n+1}=p_n\); en caso contrario, \(a_{n+1}=p_n, b_{n+1}=b_n\).
- **Chapra & Canale (Sec. 5.2):** presenta el mismo método como robusto porque utiliza solo el **signo** de la función (no sus magnitudes), aunque esto puede hacerlo relativamente lento.

#### 7.2.2. Convergencia, error y criterios de paro (precisión de notación)

Sea \([a,b]=[a_1,b_1]\) el intervalo inicial con \(f(a)f(b)<0\) y \(f\in C[a,b]\).

- **Longitud del intervalo tras \(n\) iteraciones/bisecciones:** 
  \[
  b_n-a_n = \frac{b-a}{2^{n-1}} \quad \text{(según la convención de numeración de intervalos)}.
  \]
  En muchas formulaciones prácticas se expresa la reducción como \(\Delta x_n = \Delta x_0/2^n\) tras \(n\) bisecciones.
- **Cota del error de la aproximación \(p_n\) respecto de la raíz \(p\):**
  \[
  |p_n-p| \le \frac{b_n-a_n}{2} = \frac{b-a}{2^n}, \qquad n\ge 1,
  \]
  según **Burden & Faires (Teorema 2.1)**. Es decir, el error absoluto de la aproximación (punto medio) está acotado por el **semiancho** del intervalo actual.
- **Número de iteraciones para una tolerancia absoluta \(E_{a,d}\) (Chapra & Canale):** si \(\Delta x^0=b-a\),
  \[
  n\ge \log_2\!\left(\frac{\Delta x^0}{E_{a,d}}\right).
  \]
  Se redondea hacia arriba, con \(n\ge1\) para el primer punto medio: se exige \((b-a)/2^n\le E_{a,d}\). En la notación de los apuntes el intervalo inicial lleva índice 0: tras \(n\) cortes su ancho es \((b-a)/2^n\). Los extremos izquierdos crecen o se mantienen, los derechos decrecen o se mantienen y ambos tienen el mismo límite. Por continuidad y cambio de signo, ese límite es raíz, aunque ningún punto medio la alcance exactamente.
- **Error aproximado relativo porcentual (Chapra):**
  \[
  \varepsilon_a = \left|\frac{x_r^{\text{nuevo}}-x_r^{\text{anterior}}}{x_r^{\text{nuevo}}}\right|100\%.
  \]
  Para bisección también puede estimarse con los extremos actuales:
  \[
  \varepsilon_a = \left|\frac{x_u-x_l}{x_u+x_l}\right|100\%.
  \]
  **Propiedad útil (Chapra):** como la raíz verdadera permanece dentro del intervalo, el criterio basado en el semiancho/error de bisección es confiable como cota del error verdadero (a diferencia de lo que puede ocurrir en otros métodos).
- **Criterios de paro (Burden):** detener cuando \(|p_N-p_{N-1}|<TOL\), o \(\frac{|p_N-p_{N-1}|}{|p_N|}<TOL\) (\(p_N\neq 0\)), o \(|f(p_N)|<TOL\), o al alcanzar un número máximo de iteraciones \(N_0\).

**Convergencia:** garantizada si \(f\) es continua y \(f(a)f(b)<0\). La reducción sistemática del intervalo produce convergencia segura, aunque puede ser lenta (cátedra, Burden, Chapra).

#### 7.2.3. Ejemplos concretos de los libros

- **Chapra & Canale (Ejemplos 5.3 y 5.4, Sec. 5.2):** se determina el coeficiente de arrastre \(c\) de un paracaidista resolviendo
  \[
  f(c)=\frac{9.8\,(68.1)}{c}\left(1-e^{-(c/68.1)10}\right)-40=0.
  \]
  Con intervalo inicial \([12,16]\), la bisección produce sucesivamente \(x_r=14\), \(15\), \(14.5\), \(14.75\), \(14.875\), \(14.8125\), etc. (raíz verdadera aproximada \(14.7802\)). El ejemplo muestra el cálculo del error aproximado \(\varepsilon_a\) (6.67%, 3.448%, 1.695%, 0.840%, 0.422% en iteraciones sucesivas) hasta cumplir \(\varepsilon_s=0.5\%\), e ilustra que \(\varepsilon_a\) puede ser mayor que el error verdadero en algunas iteraciones pero tiende a decrecer y, por el encierro del intervalo, proporciona un criterio de paro confiable.
  - **Enseñanza principal:** robustez y control del error por acotamiento del intervalo; la convergencia es segura pero no necesariamente rápida.
- **Burden & Faires (Ejemplo 1, Sec. 2.1):** para \(f(x)=x^3+4x^2-10=0\) en \([1,2]\), con \(f(1)=-5\) y \(f(2)=14\), se aplica bisección: \(p_1=1.5\) (\(f(1.5)=2.375>0\), se toma \([1,1.5]\)), \(p_2=1.25\) (\(f(1.25)=-1.796875\), se toma \([1.25,1.5]\)), \(p_3=1.375\), etc., obteniendo \(p_{13}=1.365112305\) con cota \(|p-p_{13}| < 0.000122070\). El Ejemplo 2 muestra que para precisión \(10^{-3}\) se requieren 10 iteraciones.
  - **Enseñanza principal:** aplicación directa del TVI, construcción sistemática de intervalos anidados y uso de la cota teórica \(|p_n-p|\le (b-a)/2^n\) para estimar iteraciones necesarias.

### 7.3. Método de interpolación lineal (Regula Falsi / Falsa posición)

#### 7.3.1. Fundamento y fórmula

- **Cátedra (Parte II):** dados dos puntos \((x_1,f(x_1))\) y \((x_2,f(x_2))\) con \(f(x_1)f(x_2)<0\), se traza la recta secante entre ellos y se toma su intersección con el eje \(x\) como nueva aproximación:
  \[
  y-y_1=\frac{y_2-y_1}{x_2-x_1}(x-x_1), \quad y=0 \implies x_3=\frac{x_1 f(x_2)-x_2 f(x_1)}{f(x_2)-f(x_1)}.
  \]
  Se conserva el subintervalo donde persiste el cambio de signo y se repite el proceso.
- **Chapra & Canale (Sec. 5.3):** deriva la misma fórmula (por semejanza de triángulos), usualmente escrita como
  \[
  x_r = x_u - \frac{f(x_u)(x_l-x_u)}{f(x_l)-f(x_u)}.
  \]
  Es un método **cerrado** (de encierro), porque mantiene un intervalo \([x_l,x_u]\) con cambio de signo.

#### 7.3.2. Convergencia, error y precauciones

- **Convergencia por encierro:** si \(f\) es continua en \([x_l,x_u]\) y \(f(x_l)f(x_u)<0\), el método genera aproximaciones dentro de un subintervalo que contiene una raíz (condición básica de los métodos cerrados).
- **Condiciones que influyen en la velocidad/comportamiento (cátedra):** además del cambio de signo, se suele requerir en el intervalo \(f'(x)\neq 0\) y monotonía de \(f\) para un comportamiento convergente adecuado del esquema de regula falsi presentado.
- **Chapra & Canale (Sec. 5.3):** aunque con frecuencia converge más rápido que bisección, puede volverse muy lento en funciones con fuerte curvatura debido a la **unilateralidad/estancamiento**: uno de los extremos del intervalo permanece fijo durante varias iteraciones. En estos casos, el error aproximado \(\varepsilon_a\) puede disminuir poco o resultar **poco confiable** como indicador del acercamiento real a la raíz, porque el intervalo no se reduce simétricamente como en bisección. Para mitigar el problema propone la **falsa posición modificada**, que detecta el estancamiento y divide a la mitad el valor de la función en el extremo que queda fijo.
- **Criterios de paro:** pueden usarse \(|x_r^{\text{nuevo}}-x_r^{\text{anterior}}|\), \(\varepsilon_a<\varepsilon_s\) o \(|f(x_r)|<TOL\), pero conviene verificar el residuo \(f(x_r)\) y ser cauteloso ante posible estancamiento.

#### 7.3.3. Ejemplos concretos de los libros y cátedra

- **Chapra & Canale (Ejemplo 5.6, Sec. 5.3.1):** para \(f(x)=x^{10}-1\) en \([0,1.3]\), bisección reduce el error verdadero de manera eficiente (tras 5 iteraciones, error verdadero < 2% en el ejemplo), mientras que la falsa posición converge muy lentamente por la curvatura de la función: tras 5 iteraciones el error verdadero sigue siendo del orden del 59% y se observa \(\varepsilon_a < e_t\) (error aproximado engañoso). Además, la gráfica muestra que uno de los extremos tiende a permanecer fijo (unilateralidad).
  - **Enseñanza principal:** la falsa posición no siempre supera a bisección; la forma de la función puede causar estancamiento y hacer poco confiable \(\varepsilon_a\). La falsa posición modificada mejora este comportamiento.
- **Ejemplo comprobado (LSI, pp. 23–24, 28).** Para \(P(x)=-2.75x^3+18x^2-21x-12\), los tanteos de §7.1 se refinan con paso 0.1: \(P(2.1)=-2.18775\) (el apunte imprime −2.18875), \(P(2.2)=-0.362\), \(P(2.3)=1.46075\). Se retiene \([2.2,2.3]\). Si en cambio se aplica falsa posición desde el intervalo original \([2,2.5]\), se obtiene \(c_1=2.221453287\), \(P(c_1)\approx0.0298554>0\): se reemplaza el extremo derecho. Luego \(c_2=2.219812640\), \(P(c_2)\approx-0.00010333<0\): se reemplaza el izquierdo. El encierro es \([c_2,c_1]\) usando los valores sin redondear.
  - **Enseñanza principal:** aplicación práctica del método cerrado con actualización del extremo según el signo, buscando la precisión pedida.

**Aporte de Burden & Faires:** en el Cap. 2 el énfasis principal está en bisección, punto fijo, Newton y secante (método abierto), más que en un desarrollo detallado de regula falsi; no obstante, el marco de métodos de encierro y comparación de convergencia/robustez es coherente con el análisis de métodos cerrados.

### 7.4. Método de Newton-Raphson

#### 7.4.1. Fundamento y fórmula

- **Idea geométrica (cátedra, Chapra):** desde una aproximación \(x_n\), se traza la tangente a \(y=f(x)\) en \((x_n,f(x_n))\); su intersección con el eje \(x\) define
  \[
  x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}, \qquad f'(x_n)\neq 0.
  \]
- **Deducción por Taylor (Chapra, Burden):** aproximando \(f\) por su linealización alrededor de \(x_n\),
  \[
  0 \approx f(x_n)+f'(x_n)(x_{n+1}-x_n),
  \]
  se obtiene la misma fórmula. Burden lo interpreta como iteración funcional \(p_n=g(p_{n-1})\) con \(g(x)=x-f(x)/f'(x)\).

#### 7.4.2. Condiciones de convergencia

- **Cátedra (Observación de Fourier, Parte II):** para \(f\in C^2\) en \((a,b)\), monótona y dos veces continuamente derivable, si se cumple
  1. \(f(a)f(b)<0\),
  2. \(f'(x)\neq 0\) para todo \(x\in(a,b)\),
   3. \(f''\) mantiene signo constante distinto de cero en el intervalo; se elige el extremo \(x_0\) con \(f(x_0)f''(x_0)>0\) y derivadas definidas allí (LSI, p. 30),
  entonces, tomando \(x_0\) adecuado, Newton-Raphson converge a la única raíz \(r\) en el intervalo. La elección del punto inicial es determinante (puede converger desde un extremo y no desde otro).
- **Burden & Faires (Teorema 2.6, Sec. 2.3):** si \(f\in C^2[a,b]\), existe \(p\in(a,b)\) con \(f(p)=0\) y \(f'(p)\neq 0\), entonces existe \(\delta>0\) tal que Newton genera una sucesión que converge a \(p\) para todo \(p_0\in[p-\delta,p+\delta]\). Es una condición de convergencia **local** (requiere \(p_0\) suficientemente cercano).
- **Chapra & Canale (Sec. 6.2):** no hay garantía general de convergencia para cualquier \(x_0\); pueden aparecer dificultades por puntos de inflexión cercanos a la raíz, oscilaciones alrededor de mínimos/máximos locales, pendientes cercanas a cero (\(f'(x)\approx 0\)) que envían la iteración lejos, o raíces múltiples.

#### 7.4.3. Error, orden de convergencia y casos especiales

- **Chapra & Canale (Cuadro 6.2, Ejemplo 6.4):** si el método converge a una raíz simple,
  \[
  E_{t,i+1} \approx -\frac{f''(x_r)}{2f'(x_r)}E_{t,i}^2,
  \]
  lo que indica **convergencia cuadrática** (el número de cifras significativas correctas tiende aproximadamente a duplicarse en cada iteración), siempre que \(f'(x_r)\neq 0\) y las derivadas sean adecuadas.
- **Burden & Faires (Sec. 2.4):** formaliza la convergencia cuadrática para raíces simples bajo hipótesis apropiadas. Si la raíz es múltiple, la convergencia se degrada (lineal en el Newton estándar); propone el **método modificado de Newton**
  \[
  g(x)=x-\frac{f(x)f'(x)}{[f'(x)]^2 - f(x)f''(x)},
  \]
  que restaura convergencia cuadrática en presencia de multiplicidad (a costa de evaluar \(f''\)).
- **Cota de un paso (TEMA 3, pp. impresas 13–14; LSI, pp. 31–32).** Si \(s=x_n\), \(s'=s-f(s)/f'(s)\), Taylor en la raíz da \(r-s'=-(r-s)^2f''(\xi)/(2f'(s))\), con \(\xi\) entre \(s\) y \(r\). Si ambos están en un intervalo de ancho \(h\) y \(|f''|\le K\) allí, entonces \(|r-s'|\le h^2K/(2|f'(s)|)\). Es una cota del error **en la abscisa**, distinta del paso y del residuo. En LSI p. 31 falta una resta en la fórmula aislada de \(a'\); la identidad de Taylor y la fórmula de p. 29 fijan el signo. La condición de Fourier es suficiente: incumplirla no prueba divergencia.

#### 7.4.4. Ejemplos concretos de los libros y cátedra

- **Chapra & Canale (Ejemplos 6.3 y 6.4, Sec. 6.2):** para \(f(x)=e^{-x}-x\), con \(x_0=0\) y \(f'(x)=-e^{-x}-1\), Newton produce \(x_1=0.5\), \(x_2=0.566311003\), \(x_3=0.567143165\), \(x_4=0.567143290\) (raíz verdadera \(0.56714329...\), error muy pequeño en pocas iteraciones). El análisis de error muestra \(E_{t,1}\approx 0.18095(0.56714329)^2\), etc., confirmando la convergencia cuadrática.
  - **Enseñanza principal:** alta velocidad de convergencia cerca de una raíz simple, y verificación teórico-numérica del orden cuadrático.
- **Burden & Faires (Secs. 2.3–2.4):** deduce Newton por Taylor y establece condiciones de convergencia local y cuadrática; en ilustraciones comparativas con la ecuación \(x^3+4x^2-10=0\) (\(p_0=1.5\), raíz \(1.36523001...\)) Newton alcanza la solución con pocas iteraciones, destacando su eficiencia cuando \(p_0\) es adecuado y \(f'(p)\neq 0\).
  - **Enseñanza principal:** eficiencia y orden de convergencia dependen de la regularidad de \(f\), de que la raíz sea simple y de una buena aproximación inicial.
- **Cátedra (Parte II):** aproximación de \(\sqrt{2}\) como raíz de \(f(x)=x^2-2\), con
  \[
  x_{n+1}=x_n-\frac{x_n^2-2}{2x_n}=\frac{x_n}{2}+\frac{1}{x_n},
  \]
  mostrando convergencia muy rápida en comparación con bisección.
  - **Enseñanza principal:** Newton aprovecha la información de la derivada para acelerar notablemente la aproximación.

### 7.5. Método de iteración (punto fijo / iteración simple)

#### 7.5.1. Planteamiento

- **Cátedra (Parte III):** reescribir \(f(x)=0\) como \(f_1(x)=f_2(x)\) o, más usualmente, como
  \[
  x=g(x).
  \]
  Dado \(x_0\), se genera la sucesión
  \[
  x_1=g(x_0),\; x_2=g(x_1),\; \ldots,\; x_{n+1}=g(x_n).
  \]
  Un punto fijo \(r\) satisface \(r=g(r)\). Interpretación gráfica: intersección de \(y=x\) con \(y=g(x)\) (o de \(y_1=f_1(x)\) con \(y_2=f_2(x)\)).
- **Burden & Faires (Sec. 2.2):** los problemas de búsqueda de raíces y de punto fijo son equivalentes mediante transformaciones apropiadas (\(g(x)=x-f(x)\), \(g(x)=x+cf(x)\), o reordenamientos algebraicos).
- **Chapra & Canale (Sec. 6.1):** presenta la iteración simple de punto fijo (sustitución sucesiva) \(x_{i+1}=g(x_i)\) con análisis gráfico de dos curvas y estimación del error aproximado \(\varepsilon_a=|(x_{i+1}-x_i)/x_{i+1}|100\%\).

#### 7.5.2. Condiciones de convergencia y error

**Por qué se comparan las pendientes** (TEMA 3, p. impresa 15; LSI, pp. 32–36). En cada paso se resuelve \(f_2(x_{n+1})=f_1(x_n)\) en la rama local donde \(f'_2(r)\ne0\). Restar \(f_1(r)=f_2(r)\) y aplicar el teorema del valor medio a cada diferencia da
\[
|x_{n+1}-r|=|x_n-r|\frac{|f'_1(\xi_1)|}{|f'_2(\xi_2)|},
\]
con \(\xi_1\) entre \(x_n,r\) y \(\xi_2\) entre \(x_{n+1},r\). Son puntos distintos. Si las derivadas son continuas y \(|f'_1(r)|<|f'_2(r)|\), el cociente queda acotado por un \(q<1\) en un entorno suficientemente pequeño. Pendientes del mismo signo producen escalera; de signos opuestos, espiral. Para \(f_2(x)=x\) resulta el punto fijo ordinario. Si \(|g'(r)|=1\), este criterio no decide. Reordenar tampoco asegura un punto fijo real: \(x=(x^2+3)/2\) es equivalente a \((x-1)^2+2=0\).

- **Cátedra:** si en un entorno de la raíz se verifica una relación favorable entre pendientes (por ejemplo, \(|f_1'(x)|<|f_2'(x)|\) en la forma \(f_1=f_2\), o equivalentemente condiciones sobre \(g\)), el proceso converge. La interpretación gráfica distingue comportamientos tipo **escalera** y **espiral**.
- **Chapra & Canale (Sec. 6.1.1):** la convergencia depende de \(|g'(x)|\) en la región de interés:
  - si \(|g'(x)|<1\), el método converge;
  - si \(|g'(x)|>1\), diverge.
  El signo de \(g'(x)\) indica el comportamiento: \(g'(x)>0\) tiende a convergencia monótona, \(g'(x)<0\) a oscilatoria.
- **Burden & Faires (Teoremas 2.3 y 2.4, Sec. 2.2):**
  - **Existencia/unicidad:** si \(g\in C[a,b]\) y \(g(x)\in[a,b]\) para todo \(x\in[a,b]\), existe al menos un punto fijo en \([a,b]\). Si además \(g'\) existe en \((a,b)\) y existe \(0<k<1\) con \(|g'(x)|\le k\), el punto fijo es único.
  - **Convergencia y cotas:** para \(p_0\in[a,b]\), la sucesión \(p_n=g(p_{n-1})\) converge al punto fijo único \(p\) y
    \[
    |p_n-p| \le k^n \max\{p_0-a,\; b-p_0\}, \qquad |p_n-p| \le \frac{k^n}{1-k}|p_1-p_0|, \quad n\ge 1.
    \]
- **Orden:** cuando converge y \(g'(p)\neq 0\), la iteración de punto fijo es, en general, **lineal** (Burden, Sec. 2.4; Chapra).

#### 7.5.3. Ejemplos concretos de los libros y cátedra

- **Chapra & Canale (Ejemplo 6.1, Sec. 6.1):** para \(f(x)=e^{-x}-x=0\), se usa la reescritura \(x_{i+1}=e^{-x_i}\) con \(x_0=0\). La sucesión avanza \(1.0, 0.367879, 0.692201, 0.500473,\ldots\) y converge linealmente a \(0.56714329\), con errores que disminuyen de forma aproximadamente proporcional en cada iteración.
  - **Enseñanza principal:** una elección adecuada de \(g(x)\) puede converger, pero la velocidad suele ser lineal y depende de \(|g'(x)|\) en el entorno de la raíz.
- **Burden & Faires (Ilustración Sec. 2.2, Tabla 2.2):** para \(x^3+4x^2-10=0\) (raíz \(1.365230013\)) con \(p_0=1.5\), distintas reescrituras producen comportamientos muy diferentes: algunas divergen, otras no son válidas en reales y otras convergen. En particular, \(g_4(x)=\sqrt{10/(4+x)}\) genera una sucesión convergente (\(1.348399725,\;1.367376372,\;1.364957015,\ldots\)).
  - **Enseñanza principal:** la convergencia no depende solo de la ecuación original, sino críticamente de la forma de \(g(x)\) y de que se verifiquen las hipótesis de punto fijo.

**Aporte integrado:** la cátedra introduce la formulación \(f_1=f_2\) o \(x=g(x)\) y la lectura gráfica; Chapra enfatiza el criterio práctico \(|g'(x)|<1\) y ejemplos de convergencia/divergencia; Burden formaliza existencia, unicidad, convergencia y cotas de error.

---

## 8. Teoría general de la iteración

**Cátedra (Presentación Tema 3, Parte III):** para resolver \(f(x)=0\) se considera, en forma general, una fórmula recursiva
\[
x_{n+1}=\phi(x_n),
\]
con aproximación inicial \(x_0\) de la raíz \(r\), donde \(\phi(r)=r\). Definiendo errores \(E_k=x_k-r\), se busca que
\[
|E_k| > |E_{k+1}| > \cdots \to 0.
\]
A partir de \(r+E_{n+1}=\phi(r+E_n)\) y la expansión de Taylor de \(\phi\) alrededor de \(r\), se obtiene
\[
E_{n+1}=E_n\,\phi'(r)+\frac{E_n^2}{2!}\phi''(r)+\frac{E_n^3}{3!}\phi'''(r)+\cdots
\]

### 8.1. Orden de convergencia

- **Caso 1 — primer orden (lineal):** si \(\phi'(r)\neq 0\),
  \[
  E_{n+1}\approx E_n\,\phi'(r).
  \]
  Condición de convergencia local: \(|\phi'(r)|<1\). El error se reduce aproximadamente en proporción al error anterior.
- **Caso 2 — segundo orden (cuadrático):** si \(\phi'(r)=0\) y \(\phi''(r)\neq 0\),
  \[
  E_{n+1}\approx \frac{1}{2}\phi''(r)E_n^2.
  \]
  La convergencia es mucho más rápida (duplicación aproximada de cifras correctas), bajo condiciones de regularidad y un \(E_0\) suficientemente pequeño.
- **Caso 3 — tercer orden (cúbico):** si \(\phi'(r)=0\), \(\phi''(r)=0\) y \(\phi'''(r)\neq 0\),
  \[
  E_{n+1}\approx \frac{1}{3!}\phi'''(r)E_n^3.
  \]
  Es poco frecuente en la práctica por el costo de evaluar derivadas de orden superior.

**Aporte de Burden & Faires (Definición 2.7 y Sec. 2.4):** formaliza el orden de convergencia: \(\{p_n\}\to p\) con orden \(\alpha\) y constante asintótica \(\lambda>0\) si
\[
\lim_{n\to\infty}\frac{|p_{n+1}-p|}{|p_n-p|^\alpha}=\lambda.
\]
Casos típicos: \(\alpha=1\) con \(0<\lambda<1\) (lineal), \(\alpha=2\) (cuadrática). Demuestra que la iteración de punto fijo con \(g'(p)\neq 0\) es lineal y que bajo condiciones adecuadas con \(g'(p)=0\) puede ser al menos cuadrática.

**Aporte de Chapra & Canale:** vincula la teoría con el comportamiento práctico de los métodos abiertos (punto fijo y Newton), explicando la convergencia lineal del punto fijo mediante \(g'(x)\) y la convergencia cuadrática de Newton mediante el análisis de error por Taylor.

### 8.2. Método de Newton como iteración de segundo orden

- **Cátedra:** Newton-Raphson se interpreta como una elección de \(\phi(x)=x-f(x)/f'(x)\) tal que, para una raíz simple, \(\phi'(r)=0\), lo que explica su convergencia cuadrática.
- **Burden & Faires:** demuestra esta propiedad dentro del marco de iteración funcional y del análisis de error para raíces simples.

### 8.3. Extensión de cátedra: método de Newton de segundo orden (mayor orden)

**Cátedra (Presentación Tema 3, Parte III):** a partir de una aproximación de Taylor con más términos, se presenta la fórmula
\[
x_{n+1}=x_n - \frac{f(x_n)}{f'(x_n)-\frac{f''(x_n)f(x_n)}{2f'(x_n)}}.
\]
- **Ventaja:** convergencia muy rápida con pocas iteraciones.
- **Limitación:** requiere evaluar derivadas de orden superior (\(f''\)) y que la expresión sea sencilla/estable de calcular.

**Integración explícita con los libros (alcance):**
- **Burden & Faires:** desarrolla en detalle Newton estándar, análisis de orden de convergencia y variantes como Newton modificado para raíces múltiples (Sec. 2.4), pero en los extractos analizados no se presenta esta fórmula específica denominada “Newton de segundo orden” de la cátedra.
- **Chapra & Canale:** se centra en Newton-Raphson clásico y en su análisis de convergencia/dificultades (Sec. 6.2), sin desarrollar en los extractos revisados esta extensión de mayor orden.
- **Conclusión:** se trata de una **extensión presentada por la cátedra**; no se identificó un tratamiento equivalente explícito en los extractos analizados de Burden y Chapra. Se incluye por fidelidad al material de clase.

---

## 9. Aceleración de la convergencia: método \(\Delta^2\) de Aitken (y Steffensen)

### 9.1. Proceso \(\Delta^2\) de Aitken

- **Objetivo (cátedra):** acelerar la convergencia de sucesiones generadas por métodos iterativos de **primer orden** (convergencia lineal).
- **Idea:** dadas tres aproximaciones sucesivas \(x_{n-1},x_n,x_{n+1}\) con errores aproximadamente en progresión geométrica,
  \[
  \frac{E_{n+1}}{E_n}\approx \frac{E_n}{E_{n-1}} \quad \Longleftrightarrow \quad \frac{x_{n+1}-r}{x_n-r}\approx \frac{x_n-r}{x_{n-1}-r},
  \]
  se obtiene una aproximación mejorada de \(r\):
  \[
  r \approx x_{n+1}-\frac{(x_{n+1}-x_n)^2}{x_{n+1}-2x_n+x_{n-1}}.
  \]
- **Notación en diferencias hacia adelante (Burden & Faires, Sec. 2.5):** con \(\Delta p_n=p_{n+1}-p_n\) y \(\Delta^2 p_n=p_{n+2}-2p_{n+1}+p_n\),
  \[
  \hat{p}_n = p_n - \frac{(\Delta p_n)^2}{\Delta^2 p_n}.
  \]
- **Resultado (Burden, Teorema 2.14):** si \(\{p_n\}\) converge linealmente a \(p\) con límite del cociente de errores menor que 1, entonces \(\{\hat{p}_n\}\) converge a \(p\) más rápido en el sentido
  \[
  \lim_{n\to\infty}\frac{\hat{p}_n-p}{p_n-p}=0.
  \]

**Procedimiento práctico (cátedra):** generar una terna con el método base, aplicar Aitken para obtener una mejor aproximación; si no se alcanza la precisión deseada, usar ese valor como nuevo punto de partida y repetir.

**Ejemplo (cátedra, Presentación Tema 3 Parte III):** para \(e^x-x^2-3=0\) en \((1,2)\), se reescribe como \(x=\ln(x^2+3)\) (forma convergente en el entorno trabajado) con \(x_0=1\), obteniendo \(x_1=1.38629\), \(x_2=1.59367\). Aplicando Aitken resulta \(x_3=1.83405\); luego, iterando desde este valor, \(x_4=1.85062\), \(x_5=1.86016\) y una nueva aplicación de Aitken conduce a \(x_6=1.87311\), valor aceptado como aproximación de la raíz con alta precisión.
- **Fuente y enseñanza principal:** cátedra; muestra cómo Aitken acelera una sucesión linealmente convergente usando pocas aplicaciones.

### 9.2. Método de Steffensen (aceleración aplicada a punto fijo)

- **Burden & Faires (Sec. 2.5, Algoritmo 2.6):** combina punto fijo con Aitken reiniciando la iteración en el valor acelerado. A partir de \(p_0^{(i)}\), se calcula \(p_1^{(i)}=g(p_0^{(i)})\), \(p_2^{(i)}=g(p_1^{(i)})\) y
  \[
  p_0^{(i+1)} = p_0^{(i)} - \frac{\left(p_1^{(i)}-p_0^{(i)}\right)^2}{p_2^{(i)}-2p_1^{(i)}+p_0^{(i)}}.
  \]
- **Propiedad (Teorema 2.15):** bajo condiciones adecuadas (por ejemplo, \(g(p)=p\), \(g'(p)\neq 1\), \(g\in C^3\) en un entorno de \(p\)), Steffensen proporciona **convergencia cuadrática** sin evaluar derivadas.
- **Ejemplo (Burden & Faires, Ilustración Sec. 2.5):** para \(x^3+4x^2-10=0\) con \(g(x)=\sqrt{10/(x+4)}\) y \(p_0=1.5\),
  - \(p_1^{(0)}=1.348399725\), \(p_2^{(0)}=1.367376372\),
  - \(p_0^{(1)}=1.365265224\), \(p_1^{(1)}=1.365225534\), \(p_2^{(1)}=1.365230583\),
  - \(p_0^{(2)}=1.365230013\) (exacto hasta el noveno decimal, según la ilustración).
  - **Fuente y enseñanza principal:** Burden & Faires; evidencia que la aceleración puede alcanzar precisión comparable a métodos rápidos sin cálculo explícito de derivadas, cuando se cumplen las hipótesis.

**Aporte de Chapra & Canale:** en los extractos analizados de Caps. 5–6 no se identificó un desarrollo explícito del método \(\Delta^2\) de Aitken ni de Steffensen; el tratamiento de aceleración/convergencia se aborda principalmente mediante la elección del método y el análisis de su comportamiento (p. ej. criterios \(|g'|<1\), convergencia cuadrática de Newton, modificación de falsa posición). Esto se registra como diferencia de cobertura entre los textos para este punto.

---

## 10. Condiciones de convergencia y error de los diferentes métodos (síntesis comparativa)

**Notación resumida:** \(E\), \(TOL\): tolerancias; \(E_{t,i}\): error verdadero en iteración \(i\); \(\varepsilon_a\): error aproximado (absoluto o relativo porcentual, según se indique); \(\varepsilon_s\): tolerancia porcentual de paro; \(x_i,p_n\): aproximaciones sucesivas; \(x_r,p\): raíz verdadera.

| Método | Tipo | Condiciones principales de convergencia (según fuentes) | Comportamiento del error / orden de convergencia | Criterios de paro y observaciones |
|---|---|---|---|---|
| **Tanteos / búsqueda incremental** | Localización / aproximación básica | Paso \(\Delta x\) adecuado; preferible tras acotación y separación; detección de cambio de signo si \(f\) es continua | Depende del paso; no es un método de alta eficiencia por sí solo (cátedra, Chapra) | \(|x_i-x_{i-1}|\le E\) o \(|f(x_i)|\le E\). Riesgo de omitir raíces si \(\Delta x\) es grande |
| **Bisección / intervalo medio** | Cerrado | \(f\in C[a,b]\), \(f(a)f(b)<0\) (TVI/Bolzano) | Convergencia garantizada. Cota: \(|p_n-p|\le (b-a)/2^n\) (error por semiancho del intervalo). Reducción del intervalo a la mitad en cada paso; convergencia lenta pero segura | \(|p_n-p_{n-1}|<TOL\), \(|b_n-a_n|/2\le TOL\), \(\varepsilon_a<\varepsilon_s\), \(|f(p_n)|<TOL\), o máximo \(N_0\). Estimación de iteraciones: \(n\ge \log_2(\Delta x^0/TOL)\) |
| **Interpolación lineal / Regula Falsi** | Cerrado | Convergencia por encierro si \(f\) es continua y \(f(x_l)f(x_u)<0\). La monotonía (\(f'\neq 0\) en el intervalo) y la curvatura influyen en velocidad/estancamiento (cátedra, Chapra) | A menudo más rápida que bisección, pero puede estancarse por unilateralidad y volverse muy lenta; el error real puede disminuir poco aunque el método siga iterando | \(|x_r^{\text{nuevo}}-x_r^{\text{ant}}|\), \(\varepsilon_a<\varepsilon_s\) o \(|f(x_r)|<TOL\). **Precaución:** \(\varepsilon_a\) puede ser poco confiable si hay estancamiento (Chapra). Verificar residuo; considerar falsa posición modificada |
| **Newton-Raphson** | Abierto | Local: \(f\in C^2\), \(f'(p)\neq 0\), \(p_0\) suficientemente cercano (Burden). Fourier/cátedra: \(f(a)f(b)<0\), \(f'\neq 0\) en \((a,b)\), \(f(x_0)f''(x_0)>0\) para elegir \(x_0\) adecuado. Sin garantía general para cualquier \(x_0\) (Chapra) | Raíz simple: **cuadrático**, \(E_{t,i+1}\approx -\frac{f''(x_r)}{2f'(x_r)}E_{t,i}^2\). Puede divergir/oscilar o fallar si \(f'(x_i)\approx 0\). En raíces múltiples, el Newton estándar se degrada; Newton modificado restaura convergencia cuadrática (Burden) | \(|x_{i+1}-x_i|<TOL\), \(\varepsilon_a<\varepsilon_s\), \(|f(x_i)|<TOL\), o máximo \(N_0\). Recomendable verificar \(f(x_{i+1})\) y analizar comportamiento |
| **Iteración / punto fijo** | Abierto | Existencia/unicidad y convergencia si \(g\in C[a,b]\), \(g([a,b])\subseteq[a,b]\) y \(|g'(x)|\le k<1\) (Burden). Criterio práctico: \(|g'(x)|<1\) en el entorno (cátedra, Chapra) | **Lineal** si \(g'(p)\neq 0\): \(E_{n+1}\approx g'(p)E_n\). Cotas: \(|p_n-p|\le \frac{k^n}{1-k}|p_1-p_0|\). Comportamiento escalera/espiral según signo de \(g'\) (cátedra/Chapra) | \(|x_{n+1}-x_n|<TOL\), \(\varepsilon_a<\varepsilon_s\), \(|f(x_{n+1})|<TOL\). La elección de \(g(x)\) es crítica |
| **Newton de 2º orden (extensión de cátedra)** | Abierto | \(f,f',f''\) disponibles y suficientemente regulares; \(f'(x_n)\neq 0\) y denominador no nulo; condiciones favorables de entorno inicial | Convergencia de orden superior al Newton estándar (la cátedra lo presenta como mejora de alto orden; el orden exacto depende de las hipótesis/forma de la iteración) | Mismos tipos de criterios que Newton. Mayor costo por evaluación de \(f''\); aplicar cuando sea justificable |
| **Aitken \(\Delta^2\)** | Aceleración | Sucesión base con convergencia lineal; denominador \(\Delta^2 p_n \neq 0\) | Acelera respecto de la sucesión original: \((\hat{p}_n-p)/(p_n-p)\to 0\) (Burden). No cambia por sí sola la ecuación, mejora la estimación a partir de la terna | Verificar precisión del valor acelerado y/o residuo \(|f(\hat{p}_n)|\) |
| **Steffensen** | Aceleración / iteración de punto fijo | \(g(p)=p\), \(g'(p)\neq 1\), \(g\in C^3\) en entorno (Burden) | **Cuadrática** bajo hipótesis, sin evaluar derivadas explícitamente (Burden) | \(|p_0^{(i+1)}-p_0^{(i)}|<TOL\) o residuo; cuidar denominadores nulos |

**Conclusiones comparativas (integración de fuentes):**
- **Métodos cerrados (bisección, regula falsi):** priorizan robustez cuando se dispone de un intervalo válido; bisección ofrece cotas de error muy claras, mientras que regula falsi puede ser más rápida pero sensible al estancamiento.
- **Métodos abiertos (Newton, punto fijo):** pueden ser muy eficientes con buenas condiciones iniciales y elección adecuada de \(g\) o de \(f'\), pero no garantizan convergencia global.
- **Teoría y aceleración:** la teoría general de la iteración explica el orden de convergencia; Aitken y Steffensen permiten mejorar sucesiones lineales (Burden/cátedra), con distinta cobertura entre los libros.
- **Práctica recomendada (Chapra/cátedra):** combinar análisis gráfico, verificación de hipótesis, control de iteraciones y comprobación del residuo \(f(x)\approx 0\).

---

## 11. Ejemplos y problemas representativos (vinculados a la unidad)

### 11.1. Ejemplos de cátedra y prácticos
- **Regla de Descartes + tanteos + bisección:** \(f(x)=-2.75x^3+18x^2-21x-12\) (Ejercicio resuelto 1). *Fuente:* cátedra. *Enseñanza:* estimar tipo/cantidad de raíces reales, localizar por cambio de signo y acotar error con bisección.
- **Interpolación lineal (regula falsi):** \(f(x)=2x^3-6x^2+7x-2\), raíz en \([-2.5,-2]\), \(E<10^{-3}\), \(x\approx -2.191747\) (Ejercicio resuelto 2); \(f(x)=x^3-2x^2-9x+4=0\), separar menor raíz por tanteos y aproximar por interpolación lineal con error < 0.001 (Parcial Tema 3). *Fuente:* cátedra. *Enseñanza:* uso de método cerrado con actualización de extremos y criterio de precisión.
- **Newton-Raphson:** aproximación de \(\sqrt{2}\) mediante \(x^2-2=0\) y \(x_{n+1}=x_n/2+1/x_n\) (Parte II); ejercicios de aproximación con \(E<10^{-4}\) (Ejercicio resuelto 3). *Fuente:* cátedra. *Enseñanza:* rapidez de convergencia con elección adecuada de \(x_0\).
- **Iteración + Aitken:** \(e^x-x^2-3=0\) en \((1,2)\), reescritura \(x=\ln(x^2+3)\), aceleración \(\Delta^2\) hasta \(r\approx 1.87311\) (Parte III). *Fuente:* cátedra. *Enseñanza:* importancia de una \(g(x)\) convergente y utilidad de Aitken para acelerar convergencia lineal.
- **Aplicaciones (TP3):** tanque esférico \(V=\pi h^2\frac{3R-h}{3}\) (\(R=3, V=30\)), equilibrio \(P(x)=8x+0.3x^2-0.0013x^3-372\), silo cilíndrico-esférico, utilidad con logaritmo, y comparación de reescrituras para \(x^3-2x-2=0\). *Fuente:* TP3. *Enseñanza:* modelización, análisis de convergencia y comparación de métodos según el problema.

### 11.2. Ejemplos explícitos de los libros (incorporados en secciones)

- **Chapra & Canale, Ejemplos 5.3–5.4 (bisección, Sec. 5.2):** \(f(c)=\frac{9.8(68.1)}{c}(1-e^{-(c/68.1)10})-40\), intervalo \([12,16]\), aproximaciones sucesivas hasta \(\varepsilon_a<0.5\%\). *Sección:* 7.2. *Enseñanza:* convergencia garantizada y criterio de error confiable por encierro.
- **Burden & Faires, Ejemplo 1 (bisección, Sec. 2.1):** \(f(x)=x^3+4x^2-10=0\) en \([1,2]\), \(p_1=1.5\), \(p_{13}=1.365112305\), cota \(|p-p_{13}|<0.000122070\) y 10 iteraciones para \(10^{-3}\). *Sección:* 7.2. *Enseñanza:* uso del TVI y de la cota teórica \(|p_n-p|\le (b-a)/2^n\).
- **Chapra & Canale, Ejemplo 5.6 (falsa posición, Sec. 5.3):** \(f(x)=x^{10}-1\) en \([0,1.3]\), convergencia lenta por estancamiento y \(\varepsilon_a\) engañoso frente a bisección. *Sección:* 7.3. *Enseñanza:* la forma de la función puede degradar regula falsi; conviene verificar y considerar falsa posición modificada.
- **Chapra & Canale, Ejemplos 6.3–6.4 (Newton-Raphson, Sec. 6.2):** \(f(x)=e^{-x}-x\), \(x_0=0\), convergencia rápida a \(0.56714329\) y análisis \(E_{t,i+1}\approx -\frac{f''(x_r)}{2f'(x_r)}E_{t,i}^2\). *Sección:* 7.4. *Enseñanza:* convergencia cuadrática y validación del error teórico.
- **Burden & Faires, Secs. 2.3–2.4 (Newton y análisis de convergencia):** aplicación a \(x^3+4x^2-10=0\) con \(p_0=1.5\) y discusión de convergencia local/cuadrática, raíces múltiples y Newton modificado. *Sección:* 7.4. *Enseñanza:* eficiencia condicionada a hipótesis (\(f'(p)\neq 0\), cercanía inicial) y orden de convergencia.
- **Chapra & Canale, Ejemplo 6.1 (punto fijo, Sec. 6.1):** \(x_{i+1}=e^{-x_i}\), \(x_0=0\), convergencia lineal a \(0.56714329\). *Sección:* 7.5. *Enseñanza:* influencia de \(|g'(x)|\) y velocidad lineal típica.
- **Burden & Faires, Ilustración Sec. 2.2 (punto fijo, Tabla 2.2):** \(x^3+4x^2-10=0\), \(p_0=1.5\), comparación de varias \(g(x)\); \(g_4(x)=\sqrt{10/(4+x)}\) converge a \(1.365230013\). *Sección:* 7.5. *Enseñanza:* la elección de \(g(x)\) determina convergencia o divergencia.
- **Burden & Faires, Ilustración Sec. 2.5 (Steffensen):** mismo problema y \(g_4\), obtención de \(p_0^{(2)}=1.365230013\) (exacto a 9 decimales) con pocas etapas. *Sección:* 9.2. *Enseñanza:* aceleración eficaz de una iteración lineal, con convergencia cuadrática bajo hipótesis.
- **Cátedra, Parte III (Aitken):** \(e^x-x^2-3=0\), \(x=\ln(x^2+3)\), \(r\approx 1.87311\). *Sección:* 9.1. *Enseñanza:* aplicación práctica de \(\Delta^2\) de Aitken para acelerar un método de primer orden.

---

## Cobertura del programa

| Punto del programa | Estado | Aporte de cátedra (presentaciones, material, ejercicios/TP/parcial) | Aporte de Burden & Faires (10ª ed.) | Aporte de Chapra & Canale (5ª ed.) |
|---|---|---|---|---|
| **Teorema de Ruffini-Abel** | Cubierto (con formulación teórica de Abel-Ruffini marcada como [complemento]) | Motivación: no hay métodos exactos generales para algebraicas de grado > 4 y para trascendentes; necesidad de métodos numéricos (Parte I). | Ruffini/Horner (Teorema 2.19, Sec. 2.6) para evaluación eficiente de \(P(x),P'(x)\) y deflación; contexto de ceros de polinomios y estructura algebraica. | Enfoque numérico/práctico para raíces de ecuaciones y polinomios cuando no hay solución cerrada simple o conveniente (Caps. 5–7), complementando la motivación aproximada. |
| **Acotación de raíces** | Cubierto | Definición del proceso, distinción algebraicas/trascendentes, análisis de comportamiento, tanteos y Regla de Descartes (Parte I; Ej. resuelto 1; TP3). | Respaldo teórico para localización (TVI, Sec. 2.1) y herramientas para ceros de polinomios (Sec. 2.6: Horner, estructura de ceros). No se hallaron en extractos cotas clásicas detalladas. | Métodos gráficos y búsquedas por incrementos para localizar zonas con raíces y obtener valores iniciales (Cap. 5). |
| **Comportamiento de las ecuaciones** | Cubierto | Teoremas I–IV (cambio de signo, paridad de raíces, monotonía, relación con \(f'\)), raíces múltiples y casos especiales (Parte I). | TVI (Sec. 2.1), multiplicidad de ceros y teoremas asociados (Secs. 2.4, 2.6), propiedades de polinomios (Teorema Fundamental del Álgebra, ceros conjugados). | Interpretación gráfica de casos generales y excepciones (raíces múltiples por tangencia, discontinuidades, número impar/par de raíces) (Cap. 5). |
| **Intervalo de acotación de las raíces** | Cubierto | Definición explícita como intervalo que contiene las raíces de interés, diferencia con el proceso de acotación y uso práctico para iniciar separación/aproximación (Parte I; ejercicios/TP). | Selección de intervalos iniciales \([a,b]\) con \(f(a)f(b)<0\) para métodos cerrados (Sec. 2.1), favoreciendo intervalos adecuados/pequeños. | Determinación de intervalos iniciales mediante análisis gráfico y búsquedas incrementales (Cap. 5). |
| **Intervalos de separación** | Cubierto | Partición del intervalo de acotación en subintervalos con una única raíz; importancia para no omitir raíces (Parte I); uso de tanteos y criterios. | Condiciones de existencia en intervalos con cambio de signo y relación con unicidad/comportamiento para métodos y convergencia (Secs. 2.1–2.4). | Búsquedas incrementales, elección del paso, advertencias sobre raíces cercanas/múltiples y análisis de \(f'(x)\) (Sec. 5.4). |
| **Aproximación de las raíces** | Cubierto | Etapa final con precisión prefijada; métodos para ecuaciones algebraicas y trascendentes (Partes I–III). | Marco de métodos iterativos, algoritmos y criterios de paro/error (Cap. 2). | Desarrollo de métodos cerrados y abiertos orientados a la obtención de aproximaciones con control de error (Caps. 5–6). |
| **Método de tanteos** | Cubierto | Procedimiento, refinamiento por reducción de \(\Delta x\), criterios de paro y precauciones (Parte I; Ej. resuelto 1). | No lo trata con ese nombre; aporta la lógica de localización de intervalos válidos para iniciar bisección. | Búsquedas por incrementos como técnica equivalente de localización y generación de valores iniciales (Sec. 5.4). |
| **Método del intervalo medio** | Cubierto | Algoritmo, Bolzano, convergencia, estimación de iteraciones y ejemplo (Parte I; Ej. resuelto 1). | Bisección con demostración de convergencia y cota \(|p_n-p|\le (b-a)/2^n\), criterios de paro y análisis de implementación (Sec. 2.1). Ejemplos: \(x^3+4x^2-10=0\). | Bisección con error aproximado, estimación de iteraciones, robustez y análisis práctico (Sec. 5.2). Ejemplos 5.3–5.4 (paracaidista). |
| **Método de interpolación lineal** | Cubierto | Regula falsi: fórmula, iteración, condiciones de convergencia en el intervalo y ejemplo (Parte II; Ej. resuelto 2; Parcial). | Tratamiento principal centrado en otros métodos cerrados/abiertos (bisección, secante); el marco comparativo de encierro es aplicable, sin desarrollo detallado equivalente en los extractos revisados. | Falsa posición: derivación, convergencia por encierro, problema de estancamiento/unilateralidad, \(\varepsilon_a\) potencialmente engañoso y falsa posición modificada (Sec. 5.3). Ejemplo 5.6 (\(x^{10}-1\)). |
| **Método de Newton-Raphson** | Cubierto | Deducción geométrica, fórmula, condición de Fourier, convergencia, error y ejemplos (\(\sqrt{2}\), Ej. resuelto 3) (Parte II). | Deducción por Taylor, convergencia local/cuadrática, raíces múltiples, Newton modificado y análisis de error/orden (Secs. 2.3–2.4). | Deducción geométrica/Taylor, convergencia cuadrática, análisis de error, dificultades y consideraciones algorítmicas (Sec. 6.2). Ejemplos 6.3–6.4 (\(e^{-x}-x\)). |
| **Método de iteración** | Cubierto | Reescritura \(f_1(x)=f_2(x)\) o \(x=g(x)\), interpretación escalera/espiral, condición de convergencia práctica y ejemplos (Parte III; TP3). | Teoría de punto fijo: existencia, unicidad, convergencia, cotas de error y elección de \(g\) (Sec. 2.2). Ilustración/Tabla 2.2. | Iteración simple de punto fijo, criterio \(|g'(x)|<1\), análisis gráfico y convergencia lineal (Sec. 6.1). Ejemplo 6.1 (\(e^{-x}-x\)). |
| **Teoría general de la iteración** | Cubierto | Formulación \(x_{n+1}=\phi(x_n)\), expansión del error, casos de 1º, 2º y 3º orden (Parte III); extensión Newton de 2º orden. | Definición formal de orden \(\alpha\), teoremas para convergencia lineal/cuadrática y análisis de Newton/punto fijo (Sec. 2.4). | Marco explicativo de convergencia y orden práctico para métodos abiertos, especialmente punto fijo y Newton (Cap. 6). |
| **Aceleración de la convergencia por el método \(\Delta^2\) de Aitken** | Cubierto | Deducción, fórmula, procedimiento y ejemplo \(e^x-x^2-3=0\) con \(r\approx 1.87311\) (Parte III). | Método \(\Delta^2\) de Aitken, notación \(\Delta\), teorema de aceleración para sucesiones lineales y método de Steffensen con convergencia cuadrática (Sec. 2.5). | No se identificó desarrollo explícito de Aitken/Steffensen en los extractos revisados de Caps. 5–6; se aborda la mejora de convergencia por selección/análisis del método. |
| **Condiciones de convergencia y error de los diferentes métodos** | Cubierto | Condiciones, criterios de paro y observaciones para tanteos, bisección, regula falsi, Newton, iteración y Aitken; Fourier y análisis práctico (Partes I–III). | Teoremas y cotas de convergencia/error para bisección, punto fijo, Newton, orden de convergencia, Aitken y Steffensen (Secs. 2.1–2.5). | Errores, criterios de paro, convergencia/divergencia y dificultades prácticas para bisección, falsa posición, punto fijo y Newton (Caps. 5–6). |

### Fuentes específicas recorridas

- **Cátedra:**
  - `Presentaciones de las clases\Tema 3 y 4\Tema 3_Parte 1.pdf`, `Tema 3_Parte 2.pdf`, `Tema 3_Parte 3.pdf`.
  - `Material Bibliografico\Tema 3 y 4\Método de bisección y Método de interpolación lineal.pdf`.
  - Apoyo: `Prácticos\Tema 3 y 4\TP 3.pdf`, `Parciales\Tema 3_Primer Parcial.pdf`.
- **Libros (análisis obligatorio):**
  - `Material Bibliografico\analisis-numerico-burden-faires-10ed.pdf` — Cap. 2 (2.1 Bisección, 2.2 Punto fijo, 2.3 Newton, 2.4 Error/orden de convergencia, 2.5 Aitken/Steffensen, 2.6 Ceros de polinomios/Horner).
  - `Material Bibliografico\Métodos Numéricos para Ingenieros 5ta edición.pdf` — Caps. 5 y 6 (métodos gráficos, bisección, falsa posición, búsquedas incrementales, punto fijo, Newton-Raphson, análisis de convergencia/error).
- **Consulta:**
  - `Material Bibliografico\analisis-numerico-richard-l-burden-7ma.pdf` — sin extracción de texto útil (posible escaneo); no se incorporaron aportes verificables.

### Observaciones finales de revisión (ronda 2)

- Se reorganizó el contenido para explicitar el orden del programa en **Acotación de raíces**, **Comportamiento de las ecuaciones** e **Intervalo de acotación de las raíces**.
- Se fortaleció y unificó el tratamiento de **Ruffini-Abel**, integrando Ruffini-Horner y la motivación Abel-Ruffini **[complemento]** con aportes diferenciados de Burden y Chapra.
- Se explicitó la integración de **Burden & Faires** y **Chapra & Canale** en las secciones señaladas por el feedback (incluidas 2.2, 2.3, acotación/intervalo de acotación y 7.3/extensión), indicando aportes, alcances y diferencias de cobertura.
- Se precisaron notaciones y fórmulas de error/convergencia (bisección: longitud del intervalo, semiancho y cota \(|p_n-p|\le (b-a)/2^n\); regula falsi: encierro vs. estancamiento y confiabilidad de \(\varepsilon_a\); definición de \(E_{t,i}, \varepsilon_a, \varepsilon_s, TOL\)).
- Se incorporaron ejemplos concretos de los libros dentro de las secciones metodológicas y se referenciaron en la sección 11 (Burden: bisección, Newton, punto fijo, Steffensen; Chapra: bisección, falsa posición, Newton, punto fijo), además de los ejemplos de cátedra.

---
*Borrador corregido para el sistema de estudio — Unidad 3 (regeneración ronda 2, Investigador).*  
