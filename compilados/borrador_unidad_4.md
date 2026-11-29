# Borrador de Trabajo — Unidad 4: Solución de Sistemas de Ecuaciones

**Materia:** Métodos Computacionales / Métodos Numéricos  
**Carrera:** Licenciatura en Sistemas de Información (UNNE)  
**Rol del agente:** Investigador (Ronda 1)  
**Objetivo:** Recopilar, analizar y estructurar de manera exhaustiva todo el material disponible para el Tema 4, integrando el programa analítico de la cátedra, las presentaciones teóricas, los trabajos prácticos, las resoluciones de ejercicios y el análisis crítico obligatorio de los libros de texto de referencia: *Burden & Faires (Análisis Numérico, 10ª edición)* y *Chapra & Canale (Métodos Numéricos para Ingenieros, 5ª edición)*.

---

## Alcance Oficial del Programa (Fuente de Verdad)

```text
Tema 4. SOLUCIÓN DE SISTEMAS DE ECUACIONES
Sistemas no homogéneos. Discusión. 
Método de eliminación de Gauss. Método de Gauss- Jordan. Descomposición LU. Método de Jacobi. Método de Gauss- Seidel. 
Sistemas homogéneos. Discusión.
Autovalores. Ecuación característica. Autovectores. 
Método de Faddeev-Leverrier. Método de las potencias.
```

---

## 1. Sistemas no homogéneos. Discusión

### 1.1 Planteo matemático y generalidades
Un sistema de $n$ ecuaciones algebraicas lineales con $m$ incógnitas (de orden $n \times m$) se define de la forma general:
$$
\begin{cases}
a_{11} x_1 + a_{12} x_2 + \dots + a_{1m} x_m = c_1 \\
a_{21} x_1 + a_{22} x_2 + \dots + a_{2m} x_m = c_2 \\
\vdots \\
a_{n1} x_1 + a_{n2} x_2 + \dots + a_{nm} x_m = c_n
\end{cases}
$$
En notación matricial compacta se expresa como:
$$
A x = b
$$
donde:
- $A \in \mathbb{R}^{n \times m}$ es la matriz de los coeficientes del sistema, de elementos $a_{ij}$ (con $i=1,\dots,n$ renglones y $j=1,\dots,m$ columnas).
- $x = (x_1, x_2, \dots, x_m)^T \in \mathbb{R}^{m \times 1}$ es el vector columna de incógnitas.
- $b = (c_1, c_2, \dots, c_n)^T \in \mathbb{R}^{n \times 1}$ es el vector columna de términos independientes.

Se define la **matriz orlada o ampliada (aumentada)**, denotada $[A|b]$ o $\tilde{A} \in \mathbb{R}^{n \times (m+1)}$, yuxtaponiendo el vector de términos independientes a la matriz de coeficientes:
$$
[A|b] = \begin{pmatrix}
a_{11} & a_{12} & \dots & a_{1m} & c_1 \\
a_{21} & a_{22} & \dots & a_{2m} & c_2 \\
\vdots & \vdots & \ddots & \vdots & \vdots \\
a_{n1} & a_{n2} & \dots & a_{nm} & c_n
\end{pmatrix}
$$

**Definición de sistema no homogéneo:** Si los términos independientes $c_i$ **no son simultáneamente nulos** (es decir, existe al menos un $c_i \ne 0$, por lo que $b \ne 0$), el sistema se denomina **no homogéneo** (cátedra; Burden & Faires, Cap. 6; Chapra & Canale, Cap. 9).

### 1.2 Discusión algebraica: Teorema de Rouché-Frobenius
El análisis de existencia y unicidad de soluciones de un sistema lineal se sintetiza a través del **Teorema de Rouché-Frobenius** (presentado formalmente en el material de la cátedra de la UNNE mediante los conceptos de rango o característica matricial):
Sean:
- $r = \text{rg}(A)$: característica o rango de la matriz de los coeficientes (número de renglones linealmente independientes o número de pivotes no nulos tras escalonar $A$).
- $r' = \text{rg}([A|b])$: característica o rango de la matriz orlada.
- $m$: número de incógnitas del sistema.
- $n$: número de ecuaciones del sistema.

Las condiciones algebraicas fundamentales son:
1. **Sistema Incompatible o Inconsistente ($r \ne r'$, específicamente $r < r'$):**
   - La matriz orlada posee un rango mayor que la matriz de coeficientes.
   - En la forma escalonada, aparece un renglón de la forma $(0, 0, \dots, 0 \mid c_k')$ con $c_k' \ne 0$, lo que representa la contradicción $0 = c_k'$.
   - **Conclusión:** El sistema **no tiene solución**.
   - *Interpretación geométrica:* En $\mathbb{R}^2$ o $\mathbb{R}^3$, representa rectas o planos paralelos que nunca se cortan, o planos que se intersecan dos a dos sin un punto o eje común.
2. **Sistema Compatible Determinado ($r = r' = m$):**
   - El rango de ambas matrices coincide y es exactamente igual al número de variables $m$.
   - Todas las ecuaciones que fijan las dimensiones son linealmente independientes.
   - **Conclusión:** Existe una **solución única**. Para el caso cuadrado ($n = m$), esto equivale a que la matriz $A$ es no singular, es decir, $\det(A) \ne 0$ y existe $A^{-1}$.
   - *Interpretación geométrica:* Las rectas o planos concurren en un único punto intersección.
3. **Sistema Compatible Indeterminado ($r = r' < m$):**
   - El rango de ambas matrices coincide pero es estrictamente menor que el número de incógnitas.
   - **Conclusión:** El sistema posee **infinitas soluciones**.
   - Los grados de libertad o dimensionalidad del espacio de soluciones vienen dados por $m - r$. Se deben seleccionar $m - r$ variables libres a las cuales asignar valores paramétricos arbitrarios para expresar las restantes $r$ incógnitas.
   - *Interpretación geométrica:* Las ecuaciones describen variedades lineales de dimensión superior a un punto (una recta de intersección común en $\mathbb{R}^3$ si $m-r=1$, un plano común si $m-r=2$, etc.).
4. **Sistemas sobredeterminados ($n > m$):**
   - Caso donde el número de ecuaciones supera al número de incógnitas. La cátedra indica que si $r > m$ (en la extensión de relaciones de rango sobre ecuaciones efectivas) o si las ecuaciones adicionales introducen inconsistencia, el sistema suele ser incompatible a menos que las ecuaciones excedentes sean combinaciones lineales redundantes de las $m$ principales. En la práctica de ingeniería (Chapra & Canale), los sistemas sobredeterminados se resuelven frecuentemente por el método de mínimos cuadrados (regresión lineal).

### 1.3 Clasificación de métodos numéricos de resolución
Para abordar numéricamente un sistema lineal $Ax = b$, la cátedra y los libros clasifican los métodos en dos grandes familias:
1. **Métodos Directos:**
   - Procedimientos que proporcionan la solución teóricamente exacta del problema tras un número finito y predecible de operaciones aritméticas elementales (salvo por el efecto de los errores de redondeo en aritmética de punto flotante).
   - *Ejemplos:* Eliminación de Gauss, Eliminación de Gauss-Jordan, Factorización LU (Doolittle, Crout, Cholesky).
   - *Campo de aplicación:* Sistemas de tamaño pequeño a moderado ($n \le 100$), matrices densas (donde la mayoría de los coeficientes son no nulos).
2. **Métodos Iterativos:**
   - Procedimientos que parten de un vector inicial aproximado $x^{(0)}$ y generan una sucesión de aproximaciones vectoriales $x^{(1)}, x^{(2)}, \dots, x^{(k)}$ que converge a la solución exacta cuando $k \to \infty$.
   - *Ejemplos:* Jacobi, Gauss-Seidel, Sobre-relajación sucesiva (SOR).
   - *Campo de aplicación:* Sistemas de gran porte (cientos, miles o millones de ecuaciones) con matrices esparsas o ralas (alto porcentaje de ceros), típicos de la discretización de ecuaciones diferenciales en derivadas parciales en ingeniería y física matemática. Minimizan drásticamente el almacenamiento en memoria y las operaciones aritméticas innecesarias sobre ceros.

### 1.4 Aportes de los libros de texto
- **Burden & Faires (Capítulo 6, Sec. 6.1):** Enfatiza el teorema fundamental del álgebra lineal: el sistema $Ax = b$ tiene solución única si y solo si la matriz $A$ es invertible ($\det(A) \ne 0$). Introduce el concepto de equivalencia de sistemas mediante operaciones elementales por renglón (intercambio de renglones, multiplicación por escalar no nulo y suma de un múltiplo de un renglón a otro), demostrando que dichas operaciones preservan el conjunto solución.
- **Chapra & Canale (Capítulo 9, Sec. 9.1):** Analiza con abundantes representaciones gráficas en dos dimensiones las tres situaciones de Rouché-Frobenius y destaca un fenómeno crítico de la computación numérica: los **sistemas mal condicionados** (*ill-conditioned systems*), donde el determinante es muy cercano a cero (rectas casi paralelas). En estos sistemas, pequeñas perturbaciones en los coeficientes o ínfimos errores de redondeo producen variaciones gigantescas en la solución calculada.

---

## 2. Método de eliminación de Gauss

### 2.1 Fundamento teórico y objetivo
El método de eliminación de Gauss (o eliminación gaussiana simple) es el método directo fundamental para resolver sistemas lineales $Ax = b$.
**Objetivo:** Transformar el sistema original $Ax = b$ en un sistema equivalente de forma **triangular superior** $Ux = b'$, el cual se resuelve de manera inmediata y exacta mediante el proceso de **sustitución regresiva (hacia atrás o sustitución inversa)** (cátedra; Burden & Faires, Sec. 6.1; Chapra & Canale, Sec. 9.2).

### 2.2 Fases del algoritmo

#### Fase 1: Eliminación hacia adelante (Triangulación)
Dada la matriz ampliada original de orden $n \times (n+1)$, denotada $A^{(1)} = [A|b]$:
Para cada etapa $k = 1, 2, \dots, n-1$:
1. Se identifica el elemento pivote $a_{kk}^{(k)}$. Se asume inicialmente que $a_{kk}^{(k)} \ne 0$.
2. Para cada fila inferior $i = k+1, k+2, \dots, n$:
   - Se calcula el multiplicador gaussiano:
     $$
     m_{ik} = \frac{a_{ik}^{(k)}}{a_{kk}^{(k)}}
     $$
   - Se realiza la operación elemental por renglón $R_i \leftarrow R_i - m_{ik} R_k$:
     $$
     a_{ij}^{(k+1)} = a_{ij}^{(k)} - m_{ik} a_{kj}^{(k)}, \quad \text{para } j = k+1, k+2, \dots, n
     $$
     $$
     b_i^{(k+1)} = b_i^{(k)} - m_{ik} b_k^{(k)}
     $$
   - Notar que para $j = k$, $a_{ik}^{(k+1)} = a_{ik}^{(k)} - \frac{a_{ik}^{(k)}}{a_{kk}^{(k)}} a_{kk}^{(k)} = 0$, logrando anular todos los elementos por debajo de la diagonal en la columna $k$.

Al concluir la etapa $n-1$, se obtiene la matriz triangular superior:
$$
\begin{pmatrix}
a_{11}^{(1)} & a_{12}^{(1)} & a_{13}^{(1)} & \dots & a_{1n}^{(1)} & \big| & b_1^{(1)} \\
0 & a_{22}^{(2)} & a_{23}^{(2)} & \dots & a_{2n}^{(2)} & \big| & b_2^{(2)} \\
0 & 0 & a_{33}^{(3)} & \dots & a_{3n}^{(3)} & \big| & b_3^{(3)} \\
\vdots & \vdots & \vdots & \ddots & \vdots & \big| & \vdots \\
0 & 0 & 0 & \dots & a_{nn}^{(n)} & \big| & b_n^{(n)}
\end{pmatrix}
$$

#### Fase 2: Sustitución regresiva (Sustitución inversa / Hacia atrás)
A partir del sistema triangular resultante, las incógnitas se despejan en orden inverso, desde $x_n$ hasta $x_1$:
1. Para la última incógnita:
   $$
   x_n = \frac{b_n^{(n)}}{a_{nn}^{(n)}}
   $$
2. Para $i = n-1, n-2, \dots, 2, 1$:
   $$
   x_i = \frac{b_i^{(i)} - \sum_{j=i+1}^n a_{ij}^{(i)} x_j}{a_{ii}^{(i)}}
   $$

### 2.3 Costo computacional y conteo de operaciones
El esfuerzo computacional de los algoritmos numéricos se mide tradicionalmente por la cantidad de operaciones de punto flotante (*flops*): multiplicaciones, divisiones, sumas y restas.
- **Fase de eliminación:**
  - Multiplicaciones y divisiones: $\sum_{k=1}^{n-1} (n-k)(n-k+2) = \frac{n^3}{3} + \frac{n^2}{2} - \frac{5n}{6} \approx \frac{n^3}{3}$.
  - Sumas y restas: $\sum_{k=1}^{n-1} (n-k)(n-k+1) = \frac{n^3}{3} - \frac{n}{3} \approx \frac{n^3}{3}$.
  - **Total de eliminación:** $\approx \frac{2}{3} n^3$ operaciones de punto flotante.
- **Fase de sustitución regresiva:**
  - Multiplicaciones y divisiones: $\sum_{i=1}^n (n-i+1) = \frac{n^2+n}{2} \approx \frac{n^2}{2}$.
  - Sumas y restas: $\sum_{i=1}^{n-1} (n-i) = \frac{n^2-n}{2} \approx \frac{n^2}{2}$.
  - **Total de sustitución:** $\approx n^2$ operaciones.

**Conclusión fundamental (Burden & Faires; Chapra & Canale):** La fase de eliminación domina abrumadoramente el tiempo de ejecución con un costo de orden $O(n^3)$, mientras que la sustitución es de orden inferior $O(n^2)$. Para un sistema de $n=1000$, la eliminación requiere $\approx 6.67 \times 10^8$ operaciones, mientras que la sustitución solo requiere $\approx 10^6$ operaciones.

### 2.4 Límites del método y propagación del error de redondeo
El material de la cátedra de la UNNE señala enfáticamente que:
> *«El número de ecuaciones que se pueden resolver satisfactoriamente mediante Gauss simple en aritmética estándar es de 20 a 25 ecuaciones, por efecto de la propagación acumulativa de los errores de redondeo».*

Fuentes de falla en Gauss simple:
1. **División por cero:** Si en cualquier etapa $a_{kk}^{(k)} = 0$, el cálculo de los multiplicadores $m_{ik}$ es matemáticamente imposible, aun cuando la matriz global sea perfectamente no singular.
2. **Errores de redondeo por pivote pequeño:** Si $|a_{kk}^{(k)}|$ es muy cercano a cero respecto a los elementos inferiores $a_{ik}^{(k)}$, el multiplicador $m_{ik} = a_{ik}/a_{kk}$ resulta un número gigantesco. Al multiplicar la fila pivot por este número enorme y restarla a las filas inferiores, se produce cancelación sustractiva y pérdida masiva de dígitos significativos.

### 2.5 Estrategias de pivoteo
Para solucionar estas deficiencias, se aplican estrategias sistemáticas de intercambio de filas y columnas:
1. **Pivoteo parcial (por renglón):**
   - En la etapa $k$, antes de eliminar, se busca en la columna $k$, desde la diagonal hacia abajo, el elemento de **mayor valor absoluto**:
     $$
     |a_{pk}^{(k)}| = \max_{k \le i \le n} |a_{ik}^{(k)}|
     $$
   - Si $p > k$, se intercambia completamente el renglón $k$ con el renglón $p$: $R_k \leftrightarrow R_p$.
   - Consecuencia: Todos los multiplicadores satisfacen $|m_{ik}| = \left|\frac{a_{ik}^{(k)}}{a_{kk}^{(k)}}\right| \le 1$, garantizando que los errores no se magnifiquen al propagarse.
2. **Pivoteo escalado por renglón (Burden & Faires, Sec. 6.2):**
   - Se calcula previamente para cada fila un factor de escala $s_i = \max_{1 \le j \le n} |a_{ij}|$. En cada paso $k$, se elige como pivote aquel renglón que maximiza el cociente relativo $\frac{|a_{ik}|}{s_i}$. Evita distorsiones causadas por ecuaciones que tienen coeficientes artificialmente grandes debido a la elección de unidades.
3. **Pivoteo total o completo:**
   - Busca el máximo absoluto en toda la submatriz de orden $(n-k+1) \times (n-k+1)$. Requiere intercambiar renglones y columnas (lo que altera el orden de las incógnitas $x_j$). Su complejidad de búsqueda $O(n^3)$ rara vez justifica su uso frente al pivoteo parcial.

### 2.6 Ejemplo resuelto de la cátedra (Benchmark UNNE — Eliminación de Gauss)
Tomado del material de trabajos prácticos de la cátedra (Resolución TP4, Ejercicio resuelto 5), resuelto con redondeo a 3 decimales:
$$
\begin{cases}
18{,}72 x + 8{,}2 y + 8{,}76 z = 121{,}280 \\
6{,}4 x + 15{,}9 y + 7{,}18 z = 126{,}321 \\
5{,}22 x + 6{,}4 y + 14{,}31 z = 118{,}522
\end{cases}
$$
Matriz ampliada inicial:
$$
\left(\begin{array}{ccc|c}
18{,}72 & 8{,}2 & 8{,}76 & 121{,}280 \\
6{,}4 & 15{,}9 & 7{,}18 & 126{,}321 \\
5{,}22 & 6{,}4 & 14{,}31 & 118{,}522
\end{array}\right)
$$
**Etapa 1:** Pivote $a_{11} = 18{,}72$.
- Multiplicador fila 2: $m_{21} = \frac{6{,}4}{18{,}72} \approx 0{,}34188$
  - $a_{22}' = 15{,}9 - 0{,}34188 \times 8{,}2 = 15{,}9 - 2{,}803 = 13{,}097$
  - $a_{23}' = 7{,}18 - 0{,}34188 \times 8{,}76 = 7{,}18 - 2{,}995 = 4{,}185$
  - $b_2' = 126{,}321 - 0{,}34188 \times 121{,}280 = 126{,}321 - 41{,}463 = 84{,}858$
- Multiplicador fila 3: $m_{31} = \frac{5{,}22}{18{,}72} \approx 0{,}27885$
  - $a_{32}' = 6{,}4 - 0{,}27885 \times 8{,}2 = 6{,}4 - 2{,}287 = 4{,}113$
  - $a_{33}' = 14{,}31 - 0{,}27885 \times 8{,}76 = 14{,}31 - 2{,}443 = 11{,}867$
  - $b_3' = 118{,}522 - 0{,}27885 \times 121{,}280 = 118{,}522 - 33{,}818 = 84{,}704$

Matriz resultante tras etapa 1:
$$
\left(\begin{array}{ccc|c}
18{,}72 & 8{,}2 & 8{,}76 & 121{,}280 \\
0 & 13{,}097 & 4{,}185 & 84{,}858 \\
0 & 4{,}113 & 11{,}867 & 84{,}704
\end{array}\right)
$$

**Etapa 2:** Pivote $a_{22}' = 13{,}097$.
- Multiplicador fila 3: $m_{32} = \frac{4{,}113}{13{,}097} \approx 0{,}31404$
  - $a_{33}'' = 11{,}867 - 0{,}31404 \times 4{,}185 = 11{,}867 - 1{,}314 = 10{,}553$
  - $b_3'' = 84{,}704 - 0{,}31404 \times 84{,}858 = 84{,}704 - 26{,}649 = 58{,}055$

Matriz triangular superior final:
$$
\left(\begin{array}{ccc|c}
18{,}72 & 8{,}2 & 8{,}76 & 121{,}280 \\
0 & 13{,}097 & 4{,}185 & 84{,}858 \\
0 & 0 & 10{,}553 & 58{,}055
\end{array}\right)
$$

**Fase de sustitución regresiva:**
1. Despeje de $z$:
   $$
   10{,}553 z = 58{,}055 \implies z = \frac{58{,}055}{10{,}553} = 5{,}501
   $$
2. Despeje de $y$:
   $$
   13{,}097 y + 4{,}185 (5{,}501) = 84{,}858 \implies 13{,}097 y = 84{,}858 - 23{,}022 = 61{,}836 \implies y = \frac{61{,}836}{13{,}097} = 4{,}721
   $$
3. Despeje de $x$:
   $$
   18{,}72 x + 8{,}2 (4{,}721) + 8{,}76 (5{,}501) = 121{,}280
   $$
   $$
   18{,}72 x + 38{,}712 + 48{,}189 = 121{,}280 \implies 18{,}72 x = 121{,}280 - 86{,}901 = 34{,}379 \implies x = \frac{34{,}379}{18{,}72} = 1{,}836
   $$

**Vector solución obtenido:**
$$
x^* = \begin{pmatrix} 1{,}836 \\ 4{,}721 \\ 5{,}501 \end{pmatrix}
$$
Verificación residual en el sistema original (cátedra):
- Ec 1: $18{,}72(1{,}836) + 8{,}2(4{,}721) + 8{,}76(5{,}501) = 34{,}370 + 38{,}712 + 48{,}189 = 121{,}271 \approx 121{,}280$
- Ec 2: $6{,}4(1{,}836) + 15{,}9(4{,}721) + 7{,}18(5{,}501) = 11{,}750 + 75{,}064 + 39{,}497 = 126{,}311 \approx 126{,}321$
- Ec 3: $5{,}22(1{,}836) + 6{,}4(4{,}721) + 14{,}31(5{,}501) = 9{,}584 + 30{,}214 + 78{,}719 = 118{,}518 \approx 118{,}522$

---

## 3. Método de Gauss-Jordan

### 3.1 Fundamento teórico y características
El método de eliminación de Gauss-Jordan es una variante directa de la eliminación gaussiana.
**Diferencia clave con Gauss:** Cuando una incógnita es eliminada en la columna $k$, no solo se elimina de las ecuaciones inferiores ($i > k$), sino también de **todas las ecuaciones superiores ($i < k$)**. Además, los renglones se normalizan dividiendo por su elemento pivote (cátedra; Burden & Faires, Sec. 6.1; Chapra & Canale, Sec. 9.7).

Como consecuencia:
- La matriz de coeficientes se reduce a la **matriz identidad** escalonada reducida $I$.
- **No se requiere sustitución regresiva:** la solución final queda directamente disponible en la última columna de la matriz ampliada:
$$
[A|b] \longrightarrow [I | x]
$$

### 3.2 Fórmulas algorítmicas de actualización
Para cada etapa $k = 1, \dots, n$:
1. Normalización de la fila pivote $k$:
   $$
   a_{kj}' = \frac{a_{kj}}{a_{kk}}, \quad j = k, \dots, n; \qquad b_k' = \frac{b_k}{a_{kk}}
   $$
2. Eliminación en todos los demás renglones $i \ne k$ (tanto $i < k$ como $i > k$):
   $$
   a_{ij}' = a_{ij} - a_{ik} a_{kj}', \quad j = k, \dots, n; \qquad b_i' = b_i - a_{ik} b_k'
   $$

### 3.3 Comparación de costo computacional frente a Gauss
- Conteo de operaciones para resolver un sistema $Ax = b$:
  - Gauss-Jordan requiere aproximadamente:
    $$
    \text{Flops}_{\text{Gauss-Jordan}} \approx \frac{n^3}{2} \text{ multiplicaciones/divisiones}
    $$
  - En contraste, la eliminación gaussiana simple requiere $\approx \frac{n^3}{3}$ multiplicaciones/divisiones en total.
- **Veredicto numérico (Burden & Faires; Chapra & Canale):** Gauss-Jordan requiere aproximadamente un **50 % más de operaciones aritméticas** que la eliminación gaussiana simple para resolver un sistema lineal particular. Por ello, para resolver sistemas aislados $Ax = b$, Gauss simple o la factorización LU son ampliamente preferidos.

### 3.4 Aplicación principal: Cálculo de la matriz inversa $A^{-1}$
La ventaja trascendental de Gauss-Jordan reside en el cálculo sistemático de la matriz inversa $A^{-1}$.
Se yuxtapone a la matriz $A$ no un solo vector columna $b$, sino la matriz identidad completa $I$ de orden $n \times n$:
$$
[A \mid I]
$$
Al aplicar las operaciones de reducción completa de Gauss-Jordan sobre todo el bloque orlado:
$$
[A \mid I] \overset{\text{Gauss-Jordan}}{\longrightarrow} [I \mid A^{-1}]
$$
Esto equivale a resolver simultáneamente los $n$ sistemas lineales $A x_j = e_j$ (donde $e_j$ es el vector canónico unitario con un 1 en la posición $j$).

### 3.5 Ejemplo de cátedra (Gauss-Jordan)
Aplicado al mismo sistema del TP4 (Ejercicio resuelto 6), normalizando y eliminando arriba y abajo, la matriz converge progresivamente a:
$$
\begin{pmatrix}
1 & 0 & 0 & \big| & 1{,}82 \\
0 & 1 & 0 & \big| & 4{,}72 \\
0 & 0 & 1 & \big| & 5{,}50
\end{pmatrix}
$$
mostrando la coincidencia con los valores obtenidos por Gauss simple, pero sin requerir la fase de sustitución hacia atrás. Asimismo, la cátedra utiliza Gauss-Jordan para calcular la inversa de la matriz tridiagonal de coeficientes en el Ejercicio resuelto 10 (potencias mínimas), hallando $A^{-1}$ para luego aplicar el método de las potencias.

---

## 4. Descomposición LU

### 4.1 Motivación y justificación del método
En numerosos problemas reales de ingeniería y ciencia de datos, es necesario resolver reiteradamente sistemas lineales que poseen **la misma matriz de coeficientes $A$ pero múltiples vectores diferentes de términos independientes $b_1, b_2, \dots, b_p$** (por ejemplo, estructuras sometidas a diferentes condiciones de carga, o evolución temporal en pasos de simulación).

Si se utilizara la eliminación de Gauss convencional, cada nuevo vector $b_k$ exigiría repetir íntegramente la triangulación de $A$, incurring en un costo prohibitivo de $O(n^3)$ operaciones en cada ocasión.

**La idea de la descomposición LU:** Factorizar la matriz $A$ una única vez como el producto de dos matrices triangulares:
$$
A = L \cdot U
$$
donde:
- $L$ (*Lower*) es una matriz triangular inferior.
- $U$ (*Upper*) es una matriz triangular superior.

Una vez descompuesta $A$ (costo $O(n^3)$ pagado una sola vez), la resolución para cualquier vector $b$ se reduce a dos sustituciones consecutivas de orden $O(n^2)$ (cátedra; Burden & Faires, Sec. 6.5; Chapra & Canale, Cap. 10):
$$
A x = (L U) x = L (U x) = b
$$
1. **Paso 1 (Sustitución hacia adelante / Progresiva):** Se define el vector intermedio $y = U x$ y se resuelve:
   $$
   L y = b \implies y
   $$
2. **Paso 2 (Sustitución hacia atrás / Regresiva):** Con el vector $y$ ya conocido, se resuelve:
   $$
   U x = y \implies x
   $$

### 4.2 Variantes de factorización LU
Dado que una matriz $A$ de orden $n \times n$ posee $n^2$ elementos, y las matrices $L$ y $U$ poseen juntas $n(n+1)$ incógnitas, se deben fijar $n$ condiciones adicionales (típicamente los elementos diagonales de una de ellas):
1. **Factorización de Doolittle:**
   - Fija los elementos diagonales de $L$ en 1: $l_{ii} = 1$ para todo $i=1,\dots,n$.
   - $L$ es una matriz triangular inferior unitaria.
   - **Vínculo directo con Gauss:** La matriz $U$ es exactamente la matriz triangular superior resultante de la eliminación de Gauss simple sobre $A$, y los elementos subdiagonales $l_{ik}$ de la matriz $L$ son exactamente los **multiplicadores gaussianos** $m_{ik} = \frac{a_{ik}}{a_{kk}}$ utilizados durante la eliminación.
2. **Factorización de Crout:**
   - Fija los elementos diagonales de $U$ en 1: $u_{ii} = 1$ para todo $i=1,\dots,n$.
   - $U$ es una matriz triangular superior unitaria, mientras que la diagonal principal de $L$ almacena los pivotes.
3. **Factorización de Cholesky ($A = L L^T$):**
   - Aplicable si y solo si la matriz $A$ es **simétrica y definida positiva** ($A = A^T$ y $x^T A x > 0 \; \forall x \ne 0$).
   - En este caso, $U = L^T$. Los elementos se calculan mediante:
     $$
     l_{ii} = \sqrt{a_{ii} - \sum_{k=1}^{i-1} l_{ik}^2}, \qquad l_{ji} = \frac{a_{ji} - \sum_{k=1}^{i-1} l_{jk} l_{ik}}{l_{ii}} \quad (j > i)
     $$
   - **Ventajas:** Requiere la mitad de almacenamiento de memoria (solo se almacena $L$) y aproximadamente la mitad de operaciones aritméticas ($\approx n^3/6$ multiplicaciones), siendo incondicionalmente estable sin necesidad de pivoteo.

### 4.3 Ejemplo resuelto completo de la cátedra (Resolución TP4, Ejercicio 7)
Dado el sistema de ecuaciones:
$$
\begin{cases}
4 x_1 - 2 x_2 + x_3 = 11 \\
20 x_1 - 7 x_2 + 12 x_3 = 70 \\
-8 x_1 + 13 x_2 + 17 x_3 = 17
\end{cases}
$$
Matriz de coeficientes y vector independiente:
$$
A = \begin{pmatrix}
4 & -2 & 1 \\
20 & -7 & 12 \\
-8 & 13 & 17
\end{pmatrix}, \qquad
b = \begin{pmatrix} 11 \\ 70 \\ 17 \end{pmatrix}
$$

#### Paso a): Factorización $A = LU$ (Esquema Doolittle)
Aplicamos eliminación de Gauss sobre $A$ registrando los factores multiplicadores:
- **Etapa 1:** Pivote $a_{11} = 4$.
  - Para anular $a_{21}=20$: factor $l_{21} = f_{21} = \frac{20}{4} = 5$.
    $$R_2 \leftarrow R_2 - 5 R_1: \quad (-7 - 5(-2)) = 3, \quad (12 - 5(1)) = 7$$
  - Para anular $a_{31}=-8$: factor $l_{31} = f_{31} = \frac{-8}{4} = -2$.
    $$R_3 \leftarrow R_3 - (-2) R_1: \quad (13 - (-2)(-2)) = 9, \quad (17 - (-2)(1)) = 19$$
  Matriz intermedia:
  $$
  \begin{pmatrix}
  4 & -2 & 1 \\
  0 & 3 & 7 \\
  0 & 9 & 19
  \end{pmatrix}
  $$
- **Etapa 2:** Pivote $a_{22}' = 3$.
  - Para anular $a_{32}'=9$: factor $l_{32} = f_{32} = \frac{9}{3} = 3$.
    $$R_3 \leftarrow R_3 - 3 R_2: \quad (19 - 3(7)) = -2$$

Matriz triangular superior $U$:
$$
U = \begin{pmatrix}
4 & -2 & 1 \\
0 & 3 & 7 \\
0 & 0 & -2
\end{pmatrix}
$$
Matriz triangular inferior unitaria $L$ formada con los factores:
$$
L = \begin{pmatrix}
1 & 0 & 0 \\
5 & 1 & 0 \\
-2 & 3 & 1
\end{pmatrix}
$$
Verificación inmediata: $L \cdot U = A$.

#### Paso b): Resolución del sistema en dos etapas
**Etapa 1: Resolver $L y = b$ (Sustitución hacia adelante / progresiva):**
$$
\begin{pmatrix}
1 & 0 & 0 \\
5 & 1 & 0 \\
-2 & 3 & 1
\end{pmatrix}
\begin{pmatrix} y_1 \\ y_2 \\ y_3 \end{pmatrix}
= \begin{pmatrix} 11 \\ 70 \\ 17 \end{pmatrix}
$$
- De la primera ecuación: $y_1 = 11$.
- De la segunda ecuación: $5 y_1 + y_2 = 70 \implies y_2 = 70 - 5(11) = 70 - 55 = 15$.
- De la tercera ecuación: $-2 y_1 + 3 y_2 + y_3 = 17 \implies y_3 = 17 + 2(11) - 3(15) = 17 + 22 - 45 = -6$.
$$
y = \begin{pmatrix} 11 \\ 15 \\ -6 \end{pmatrix}
$$

**Etapa 2: Resolver $U x = y$ (Sustitución hacia atrás / regresiva):**
$$
\begin{pmatrix}
4 & -2 & 1 \\
0 & 3 & 7 \\
0 & 0 & -2
\end{pmatrix}
\begin{pmatrix} x_1 \\ x_2 \\ x_3 \end{pmatrix}
= \begin{pmatrix} 11 \\ 15 \\ -6 \end{pmatrix}
$$
- De la tercera ecuación: $-2 x_3 = -6 \implies x_3 = \frac{-6}{-2} = 3$.
- De la segunda ecuación: $3 x_2 + 7 x_3 = 15 \implies 3 x_2 = 15 - 7(3) = 15 - 21 = -6 \implies x_2 = \frac{-6}{3} = -2$.
- De la primera ecuación: $4 x_1 - 2 x_2 + x_3 = 11 \implies 4 x_1 = 11 + 2(-2) - 3 = 11 - 4 - 3 = 4 \implies x_1 = \frac{4}{4} = 1$.

**Solución final:**
$$
x = \begin{pmatrix} 1 \\ -2 \\ 3 \end{pmatrix}
$$
Solución exacta, limpia y estructurada.

---

## 5. Método de Jacobi

### 5.1 Fundamento teórico y formulación
El método de Jacobi es un método iterativo clásico para la resolución de sistemas lineales cuadrados $Ax = b$ de orden $n$.
**Idea central:** De cada ecuación $i$, se despeja la incógnita de la diagonal $x_i$, asumiendo que los coeficientes diagonales son no nulos ($a_{ii} \ne 0$).

#### Formulación por componentes
Para la iteración $k+1$, cada componente $x_i^{(k+1)}$ se calcula **exclusivamente a partir de los valores de la iteración previa $x^{(k)}$**:
$$
x_i^{(k+1)} = \frac{1}{a_{ii}} \left( b_i - \sum_{\substack{j=1 \\ j \ne i}}^n a_{ij} x_j^{(k)} \right), \quad i = 1, 2, \dots, n
$$

#### Formulación matricial
Se descompone aditivamente la matriz $A$ en:
$$
A = D - L_{\text{sub}} - U_{\text{sub}}
$$
donde:
- $D$ es la matriz diagonal que contiene los elementos $a_{ii}$.
- $-L_{\text{sub}}$ es la matriz triangular inferior estricta (ceros en la diagonal).
- $-U_{\text{sub}}$ es la matriz triangular superior estricta (ceros en la diagonal).

Sustituyendo en $Ax = b$:
$$
(D - L_{\text{sub}} - U_{\text{sub}}) x = b \implies D x = (L_{\text{sub}} + U_{\text{sub}}) x + b
$$
Multiplicando por $D^{-1}$ (suponiendo $a_{ii} \ne 0$):
$$
x^{(k+1)} = D^{-1} (L_{\text{sub}} + U_{\text{sub}}) x^{(k)} + D^{-1} b
$$
Definiendo la **matriz de iteración de Jacobi**:
$$
T_J = D^{-1} (L_{\text{sub}} + U_{\text{sub}}), \qquad c_J = D^{-1} b
$$
La relación de recurrencia queda:
$$
x^{(k+1)} = T_J x^{(k)} + c_J
$$

### 5.2 Características operativas y almacenamiento
- **Memoria:** Requiere almacenar simultáneamente en memoria dos vectores completos de tamaño $n$: el vector del paso previo $x^{(k)}$ y el nuevo vector que se está computando $x^{(k+1)}$. Ninguna componente nueva puede sobreescribir a la anterior hasta que todas hayan sido calculadas.
- **Paralelismo:** Como cada componente $x_i^{(k+1)}$ es completamente independiente de las demás componentes en la misma etapa $k+1$, el algoritmo es masivamente paralelizable en arquitecturas multihilo, GPU o clústeres.

### 5.3 Condiciones de convergencia
1. **Condición suficiente (Criterio de diagonal dominante estricta):**
   Si la matriz $A$ es **estrictamente diagonalmente dominante por renglones**, es decir:
   $$
   |a_{ii}| > \sum_{\substack{j=1 \\ j \ne i}}^n |a_{ij}|, \quad \forall i = 1, \dots, n
   $$
   entonces el método de Jacobi converge para **cualquier vector inicial $x^{(0)}$** (Burden & Faires, Teorema 7.21).
2. **Condición necesaria y suficiente general:**
   La sucesión $\{x^{(k)}\}$ converge a la solución única para todo $x^{(0)}$ si y solo si el **radio espectral** de la matriz de iteración satisface:
   $$
   \rho(T_J) < 1
   $$
   donde $\rho(T_J) = \max_i |\lambda_i(T_J)|$.

---

## 6. Método de Gauss-Seidel

### 6.1 Fundamento teórico y formulación
El método de Gauss-Seidel es una mejora iterativa directa sobre el método de Jacobi.
**Idea central (por qué surge):** En Jacobi, al calcular la componente $x_i^{(k+1)}$, ya se conocen los valores actualizados de las componentes precedentes $x_1^{(k+1)}, x_2^{(k+1)}, \dots, x_{i-1}^{(k+1)}$. Es intuitivo y matemáticamente fundamentado utilizar estos nuevos valores disponibles inmediatamente dentro de la misma iteración en lugar de emplear los valores obsoletos de la iteración $k$ (cátedra; Burden & Faires, Sec. 7.3; Chapra & Canale, Sec. 11.2).

#### Formulación por componentes
$$
x_i^{(k+1)} = \frac{1}{a_{ii}} \left( b_i - \sum_{j=1}^{i-1} a_{ij} x_j^{(k+1)} - \sum_{j=i+1}^n a_{ij} x_j^{(k)} \right), \quad i = 1, 2, \dots, n
$$

#### Formulación matricial
Utilizando la descomposición $A = D - L_{\text{sub}} - U_{\text{sub}}$:
$$
(D - L_{\text{sub}}) x^{(k+1)} = U_{\text{sub}} x^{(k)} + b
$$
Multiplicando por $(D - L_{\text{sub}})^{-1}$:
$$
x^{(k+1)} = (D - L_{\text{sub}})^{-1} U_{\text{sub}} x^{(k)} + (D - L_{\text{sub}})^{-1} b
$$
Definiendo la **matriz de iteración de Gauss-Seidel**:
$$
T_{GS} = (D - L_{\text{sub}})^{-1} U_{\text{sub}}, \qquad c_{GS} = (D - L_{\text{sub}})^{-1} b
$$
La recurrencia se escribe:
$$
x^{(k+1)} = T_{GS} x^{(k)} + c_{GS}
$$

### 6.2 Ventajas computacionales frente a Jacobi
1. **Eficiencia en memoria:** Solo se necesita **un único vector de almacenamiento** de tamaño $n$. A medida que cada componente $x_i^{(k+1)}$ se evalúa, se sobreescribe inmediatamente sobre la posición que ocupaba $x_i^{(k)}$.
2. **Velocidad de convergencia:** Cuando la matriz $A$ es diagonalmente dominante o simétrica definida positiva, el método de Gauss-Seidel converge sustancialmente más rápido que Jacobi. De hecho, el Teorema de Stein-Rosenberg demuestra que típicamente:
   $$
   \rho(T_{GS}) \approx [\rho(T_J)]^2 < \rho(T_J) < 1
   $$
   lo que significa que Gauss-Seidel converge aproximadamente al **doble de velocidad** que Jacobi.

### 6.3 Condiciones de convergencia y criterios de parada
1. **Matriz diagonalmente dominante:**
   La cátedra define: Una matriz cuadrada $A$ es diagonalmente dominante si $|a_{ii}| \ge \sum_{j \ne i} |a_{ij}|$ para todo $i$, con desigualdad estricta para al menos un renglón. Para garantizar convergencia incondicional para cualquier $x^{(0)}$, se requiere que sea **estrictamente diagonalmente dominante** ($|a_{ii}| > \sum_{j \ne i} |a_{ij}|$ para todo $i$).
2. **Matrices simétricas y definidas positivas:**
   Teorema de Ostrowski-Reich (Burden & Faires, Teorema 7.21): Si $A$ es simétrica y definida positiva, el método de Gauss-Seidel converge para cualquier vector inicial $x^{(0)}$.
3. **Criterios de parada numéricos:**
   Las iteraciones se detienen cuando el cambio entre aproximaciones sucesivas es menor que una tolerancia fijada $\varepsilon$:
   - Criterio de error absoluto por componentes:
     $$
     E_i = |x_i^{(k+1)} - x_i^{(k)}| < \varepsilon, \quad \forall i = 1, \dots, n
     $$
   - Criterio de norma vectorial:
     $$
     \|x^{(k+1)} - x^{(k)}\_\infty = \max_{1 \le i \le n} |x_i^{(k+1)} - x_i^{(k)}| < \varepsilon
     $$
   - Criterio de error relativo porcentual aproximado (Chapra & Canale):
     $$
     \varepsilon_{a,i} = \left| \frac{x_i^{(k+1)} - x_i^{(k)}}{x_i^{(k+1)}} \right| \times 100\% < \varepsilon_s
     $$

### 6.4 Extensión docente: Sobre-relajación sucesiva (SOR) [complemento]
Para acelerar aún más la convergencia de Gauss-Seidel en sistemas de gran escala, se introduce un parámetro de relajación $\omega \in (0, 2)$:
$$
x_i^{(k+1)} = (1 - \omega) x_i^{(k)} + \frac{\omega}{a_{ii}} \left( b_i - \sum_{j=1}^{i-1} a_{ij} x_j^{(k+1)} - \sum_{j=i+1}^n a_{ij} x_j^{(k)} \right)
$$
- Si $\omega = 1$, se recupera Gauss-Seidel convencional.
- Si $1 < \omega < 2$, se denomina **sobre-relajación (SOR)**, acelerando la convergencia en sistemas elípticos.
- Si $0 < \omega < 1$, se denomina **sub-relajación**, útil para forzar la convergencia en sistemas que oscilan o divergen ligeramente.

### 6.5 Ejemplo resuelto completo de la cátedra (Resolución TP4, Ejercicio 8)
Sistema benchmark:
$$
\begin{cases}
18{,}72 x + 8{,}2 y + 8{,}76 z = 121{,}280 \\
6{,}4 x + 15{,}9 y + 7{,}18 z = 126{,}321 \\
5{,}22 x + 6{,}4 y + 14{,}31 z = 118{,}522
\end{cases}
$$

#### 1. Verificación obligatoria de convergencia (Diagonal Dominante)
- Fila 1: $|a_{11}| = 18{,}72 > |a_{12}| + |a_{13}| = 8{,}2 + 8{,}76 = 16{,}96$  (Verifica: $18{,}72 > 16{,}96$)
- Fila 2: $|a_{22}| = 15{,}9 > |a_{21}| + |a_{23}| = 6{,}4 + 7{,}18 = 13{,}58$  (Verifica: $15{,}9 > 13{,}58$)
- Fila 3: $|a_{33}| = 14{,}31 > |a_{31}| + |a_{32}| = 5{,}22 + 6{,}4 = 11{,}62$  (Verifica: $14{,}31 > 11{,}62$)
La matriz es **estrictamente diagonalmente dominante**. Por lo tanto, el método de Gauss-Seidel tiene convergencia garantizada.

#### 2. Ecuaciones de recurrencia de Gauss-Seidel
$$
\begin{cases}
x^{(k+1)} = \dfrac{121{,}280 - 8{,}2 y^{(k)} - 8{,}76 z^{(k)}}{18{,}72} \\[1em]
y^{(k+1)} = \dfrac{126{,}321 - 6{,}4 x^{(k+1)} - 7{,}18 z^{(k)}}{15{,}9} \\[1em]
z^{(k+1)} = \dfrac{118{,}522 - 5{,}22 x^{(k+1)} - 6{,}4 y^{(k+1)}}{14{,}31}
\end{cases}
$$

#### 3. Iteraciones sucesivas (partiendo de $x^{(0)} = y^{(0)} = z^{(0)} = 1$)
- **Iteración 1:**
  - $x^{(1)} = \frac{121{,}280 - 8{,}2(1) - 8{,}76(1)}{18{,}72} = \frac{104{,}320}{18{,}72} = 5{,}573$
  - $y^{(1)} = \frac{126{,}321 - 6{,}4(5{,}573) - 7{,}18(1)}{15{,}9} = \frac{126{,}321 - 35{,}667 - 7{,}18}{15{,}9} = 5{,}250$
  - $z^{(1)} = \frac{118{,}522 - 5{,}22(5{,}573) - 6{,}4(5{,}250)}{14{,}31} = \frac{118{,}522 - 29{,}091 - 33{,}600}{14{,}31} = 3{,}902$
- **Iteración 2:**
  - $x^{(2)} = \frac{121{,}280 - 8{,}2(5{,}250) - 8{,}76(3{,}902)}{18{,}72} = 2{,}353$
  - $y^{(2)} = \frac{126{,}321 - 6{,}4(2{,}353) - 7{,}18(3{,}902)}{15{,}9} = 5{,}236$
  - $z^{(2)} = \frac{118{,}522 - 5{,}22(2{,}353) - 6{,}4(5{,}236)}{14{,}31} = 5{,}082$
- **Iteración 3:**
  - $x^{(3)} = \frac{121{,}280 - 8{,}2(5{,}236) - 8{,}76(5{,}082)}{18{,}72} = 1{,}807$
  - $y^{(3)} = \frac{126{,}321 - 6{,}4(1{,}807) - 7{,}18(5{,}082)}{15{,}9} = 4{,}922$
  - $z^{(3)} = \frac{118{,}522 - 5{,}22(1{,}807) - 6{,}4(4{,}922)}{14{,}31} = 5{,}422$
- **Iteración 4:**
  - $x^{(4)} = 1{,}785, \quad y^{(4)} = 4{,}778, \quad z^{(4)} = 5{,}494$
- **Iteración 5:**
  - $x^{(5)} = 1{,}815, \quad y^{(5)} = 4{,}733, \quad z^{(5)} = 5{,}504$
- **Iteración 6:**
  - $x^{(6)} = 1{,}830, \quad y^{(6)} = 4{,}723, \quad z^{(6)} = 5{,}503$
  - Errores de cambio: $E_x = |1{,}830 - 1{,}815| = 0{,}015$, $E_y = |4{,}723 - 4{,}733| = 0{,}010$, $E_z = |5{,}503 - 5{,}504| = 0{,}001$
- **Iteración 7:**
  - $x^{(7)} = 1{,}835, \quad y^{(7)} = 4{,}721, \quad z^{(7)} = 5{,}502$
  - Errores de cambio: $E_x = 0{,}005$, $E_y = 0{,}002$, $E_z = 0{,}001$.

**Conclusión:** Se obtiene con notable precisión el vector solución $x \approx 1{,}835$, $y \approx 4{,}721$, $z \approx 5{,}502$, coincidente con el obtenido mediante eliminación de Gauss y Gauss-Jordan.

---

## 7. Sistemas homogéneos. Discusión

### 7.1 Definición y estructura
Un sistema de ecuaciones lineales se denomina **homogéneo** si todos sus términos independientes son simultáneamente nulos:
$$
A x = 0
$$
Es decir, $b = 0$. En forma explícita para un sistema de $n \times n$:
$$
\begin{cases}
a_{11} x_1 + a_{12} x_2 + \dots + a_{1n} x_n = 0 \\
a_{21} x_1 + a_{22} x_2 + \dots + a_{2n} x_n = 0 \\
\vdots \\
a_{n1} x_1 + a_{n2} x_2 + \dots + a_{nn} x_n = 0
\end{cases}
$$

### 7.2 Discusión algebraica fundamental
A diferencia de los sistemas no homogéneos, un sistema homogéneo **nunca es incompatible**:
1. **Existencia garantizada de solución (Solución Trivial):**
   El vector nulo $x_1 = x_2 = \dots = x_n = 0$ ($x = 0$) siempre satisface idénticamente el sistema. Se denomina **solución trivial**.
2. **Condición para existencia de soluciones no triviales:**
   La cuestión central en métodos computacionales y física matemática es determinar bajo qué condiciones existen **soluciones no triviales** ($x \ne 0$).
   - Por el Teorema de Rouché-Frobenius, como la columna de ceros no altera el rango, siempre se cumple $\text{rg}(A) = \text{rg}([A|0]) = r$.
   - **Caso 1: $r = n$ ($\det(A) \ne 0$):** El sistema es Compatible Determinado. La matriz $A$ es no singular e invertible. La **única solución es la trivial** $x = 0$.
   - **Caso 2: $r < n$ ($\det(A) = 0$):** El sistema es Compatible Indeterminado. La matriz de coeficientes es singular (las ecuaciones son linealmente dependientes). Existen **infinitas soluciones no triviales**.

### 7.3 Espacio de soluciones (Núcleo / Kernel)
El conjunto de todas las soluciones de $Ax = 0$ forma un subespacio vectorial de $\mathbb{R}^n$, denominado **espacio nulo o núcleo** de $A$ ($\ker(A)$):
- La dimensión de este subespacio es igual a la nulidad de la matriz:
  $$
  \dim(\ker(A)) = n - r
  $$
- Si $r = n-1$, existe $n - (n-1) = 1$ grado de libertad: se fija una variable arbitraria no nula (por ejemplo $x_n = 1$) y las restantes $n-1$ incógnitas quedan unívocamente determinadas. El espacio de soluciones es una recta que pasa por el origen.
- Si $r = n-2$, existen 2 grados de libertad: se deben suponer valores para 2 incógnitas. El espacio de soluciones es un plano bidimensional.

---

## 8. Autovalores (Valores propios / Eigenvalores)

### 8.1 Planteo del problema matemático
Dado un operador lineal representado por una matriz cuadrada $A \in \mathbb{R}^{n \times n}$, un escalar $\lambda$ (real o complejo) se denomina **autovalor, valor propio, valor característico o eigenvalor** de $A$ si existe un vector **no nulo** $x \ne 0$ tal que:
$$
A x = \lambda x
$$
Reordenando algebraicamente con la matriz identidad $I$:
$$
A x - \lambda I x = 0 \iff (A - \lambda I) x = 0
$$

### 8.2 Interpretación geométrica y significado conceptual
- **Geométricamente:** En general, una transformación matricial $A$ rota y deforma un vector arbitrario. Un autovector $x$ es una dirección privilegiada en el espacio que, al ser transformada por $A$, **no cambia de dirección**, sino que simplemente se dilata, contrae o invierte su sentido según el factor de escala $\lambda$.
- **Física e ingeniería (Chapra & Canale, Cap. 27):** Los problemas de autovalores modelan fenómenos críticos de equilibrio y respuesta dinámica:
  - Frecuencias naturales de vibración en estructuras civiles y mecánicas (edificios, puentes, alas de aeronaves). La resonancia ocurre cuando una fuerza externa coincide con un autovalor.
  - Cargas críticas de pandeo en columnas esbeltas (estabilidad elástica).
  - Estados estacionarios y modos principales en sistemas dinámicos y cadenas de Markov en ciencias de la computación.

### 8.3 Propiedades algebraicas fundamentales
1. **Traza:** La suma de todos los autovalores de $A$ es igual a la traza de la matriz (la suma de sus elementos diagonales):
   $$
   \sum_{i=1}^n \lambda_i = \text{tr}(A) = \sum_{i=1}^n a_{ii}
   $$
2. **Determinante:** El producto de todos los autovalores de $A$ es igual al determinante de la matriz:
   $$
   \prod_{i=1}^n \lambda_i = \det(A)
   $$
3. Si $\lambda$ es autovalor de $A$ con vector $x$:
   - $\lambda^k$ es autovalor de $A^k$ con el mismo vector $x$.
   - Si $A$ es invertible, $\frac{1}{\lambda}$ es autovalor de $A^{-1}$ con el mismo vector $x$.
   - $\lambda - q$ es autovalor de $A - q I$.

---

## 9. Ecuación característica

### 9.1 Deducción de la ecuación
Dado el sistema homogéneo formulado en la sección anterior:
$$
(A - \lambda I) x = 0
$$
Por la discusión de sistemas homogéneos (Sección 7), este sistema admite soluciones no triviales $x \ne 0$ **si y solo si** la matriz de coeficientes $(A - \lambda I)$ es singular, es decir, su determinante es nulo:
$$
P(\lambda) = \det(A - \lambda I) = 0
$$
Esta relación es la **ecuación característica**, y el determinante expandido $P(\lambda)$ es el **polinomio característico** de la matriz $A$.

### 9.2 Propiedades del polinomio característico
- Es un polinomio algebraico de grado exactamente $n$ en la variable $\lambda$:
  $$
  P(\lambda) = (-1)^n \lambda^n + c_{n-1} \lambda^{n-1} + \dots + c_1 \lambda + c_0 = 0
  $$
- Por el Teorema Fundamental del Álgebra, posee exactamente $n$ raíces algebraicas (reales o complejas, distintas o repetidas), que son precisamente los autovalores de la matriz.
- **Multiplicidad algebraica ($m_a$):** Número de veces que una raíz $\lambda_i$ se repite en el polinomio característico.
- **Multiplicidad geométrica ($m_g$):** Dimensión del espacio de autovectores asociados $\dim(\ker(A - \lambda_i I)) = n - \text{rg}(A - \lambda_i I)$. Siempre se cumple $1 \le m_g \le m_a$.

### 9.3 Localización preliminar: Teorema de los Círculos de Gershgorin (Burden & Faires, Sec. 9.1)
Permite delimitar regiones del plano complejo donde residen los autovalores sin calcular el polinomio:
Sea $A \in \mathbb{C}^{n \times n}$. Para cada renglón $i$, se define el círculo de Gershgorin:
$$
R_i = \left\{ z \in \mathbb{C} : |z - a_{ii}| \le \sum_{\substack{j=1 \\ j \ne i}}^n |a_{ij}| \right\}
$$
Todos los autovalores de $A$ se encuentran contenidos en la unión de los $n$ círculos: $\sigma(A) \subset \bigcup_{i=1}^n R_i$.

---

## 10. Autovectores (Vectores propios / Eigenspaces)

### 10.1 Definición y cálculo de autovectores
Para cada autovalor particular $\lambda_k$ obtenido como raíz de la ecuación característica, se denomina **autovector asociado** a cualquier vector no nulo $v_k \ne 0$ que satisface:
$$
(A - \lambda_k I) v_k = 0
$$

**Procedimiento operativo de cálculo:**
1. Se sustituye el valor numérico de $\lambda_k$ en la matriz $(A - \lambda_k I)$.
2. Dado que $\det(A - \lambda_k I) = 0$, el rango $r$ es estrictamente menor que $n$.
3. Se aplica eliminación gaussiana simple para triangular el sistema.
4. Aparecerá al menos un renglón completamente nulo en la parte inferior.
5. Se toma una de las incógnitas como parámetro libre (por ejemplo, asignando $x_n = 1$ o $x_n = -1$) y se despejan las restantes componentes por sustitución regresiva.

### 10.2 Normalización de autovectores
Dado que si $v$ es autovector, cualquier múltiplo escalar $\alpha v$ (con $\alpha \ne 0$) también lo es, resulta conveniente normalizar los autovectores:
1. **Normalización respecto a la componente máxima:** Se divide por la componente de mayor valor absoluto, fijando el valor máximo en 1:
   $$
   v_{\text{norm}} = \frac{v}{\max_i |v_i|}
   $$
2. **Normalización euclidiana:** Se divide por la norma euclidiana, obteniendo un vector unitario ($\|v\|_2 = 1$):
   $$
   v_{\text{unit}} = \frac{v}{\sqrt{v^T v}}
   $$

### 10.3 Propiedad de ortogonalidad (Matrices simétricas)
Si la matriz $A$ es **simétrica real** ($A = A^T$):
1. Todos sus autovalores son estrictamente reales.
2. Los autovectores correspondientes a autovalores distintos son **mutuamente ortogonales**:
   $$
   \lambda_i \ne \lambda_j \implies v_i^T v_j = 0
   $$
Esta propiedad es explotada exhaustivamente en ingeniería y física para desacoplar sistemas de ecuaciones diferenciales en modos normales de vibración.

---

## 11. Método de Faddeev-Leverrier

### 11.1 Fundamento teórico y objetivo
El método de Faddeev-Leverrier (también conocido en la literatura matemática como algoritmo de Leverrier-Faddeev o método de las trazas de Leverrier) es un algoritmo directo y sistemático diseñado para:
1. Generar todos los coeficientes del polinomio característico de una matriz $A$ de orden $n \times n$ **sin necesidad de desarrollar simbólicamente determinantes ni cofactores con variables algebraicas**.
2. Obtener de manera automática y simultánea, como subproducto final del proceso, la **matriz inversa $A^{-1}$**.

Es aplicable tanto a matrices simétricas como no simétricas (cátedra UNNE; bibliografía histórica de álgebra matricial computacional).

### 11.2 Algoritmo recursivo
Dada la matriz $A$ de orden $n \times n$, se generan secuencialmente pares de matrices auxiliares $B_k$ y coeficientes escalares $b_k$ para $k = 1, 2, \dots, n$:

1. **Paso 1:**
   $$
   B_1 = A, \qquad b_1 = \text{tr}(B_1)
   $$
2. **Paso 2:**
   $$
   B_2 = A (B_1 - b_1 I), \qquad b_2 = \frac{1}{2} \text{tr}(B_2)
   $$
3. **Paso 3:**
   $$
   B_3 = A (B_2 - b_2 I), \qquad b_3 = \frac{1}{3} \text{tr}(B_3)
   $$
4. **Paso general $k$:**
   $$
   B_k = A (B_{k-1} - b_{k-1} I), \qquad b_k = \frac{1}{k} \text{tr}(B_k)
   $$
5. **Paso final $n$:**
   $$
   B_n = A (B_{n-1} - b_{n-1} I), \qquad b_n = \frac{1}{n} \text{tr}(B_n)
   $$

### 11.3 Polinomio característico y verificación
Los coeficientes $b_k$ obtenidos definen directamente el polinomio característico según la formulación de la cátedra:
$$
P(\lambda) = (-1)^n [ \lambda^n - b_1 \lambda^{n-1} - b_2 \lambda^{n-2} - \dots - b_{n-1} \lambda - b_n ] = 0
$$
Multiplicando por $(-1)^n$, la ecuación característica toma la forma estándar:
$$
\lambda^n - b_1 \lambda^{n-1} - b_2 \lambda^{n-2} - \dots - b_{n-1} \lambda - b_n = 0
$$

**Comprobación interna del cálculo:**
Por el Teorema de Cayley-Hamilton (toda matriz satisface su propia ecuación característica), debe cumplirse idénticamente en el último paso:
$$
B_n - b_n I = 0 \quad (\text{matriz nula})
$$
Si $B_n - b_n I \ne 0$, ha ocurrido un error aritmético en el cálculo de las matrices intermedias o sus trazas.

### 11.4 Cálculo directo de la matriz inversa $A^{-1}$
Si la matriz es no singular ($b_n = \det(A) \ne 0$), la matriz inversa se obtiene directamente a partir de la penúltima matriz auxiliar:
$$
A^{-1} = \frac{1}{b_n} (B_{n-1} - b_{n-1} I)
$$

### 11.5 Ejemplo resuelto completo de la cátedra (Resolución TP4, Ejercicio 9)
Dado el sistema homogéneo:
$$
\begin{cases}
(3 - \lambda) x_1 + 2 x_2 + 4 x_3 = 0 \\
2 x_1 + (0 - \lambda) x_2 + 2 x_3 = 0 \\
4 x_1 + 2 x_2 + (3 - \lambda) x_3 = 0
\end{cases}
$$
Matriz del sistema:
$$
A = \begin{pmatrix}
3 & 2 & 4 \\
2 & 0 & 2 \\
4 & 2 & 3
\end{pmatrix}
$$

#### 1. Cálculo de $B_1$ y $b_1$:
$$
B_1 = A = \begin{pmatrix}
3 & 2 & 4 \\
2 & 0 & 2 \\
4 & 2 & 3
\end{pmatrix}
$$
Traza: $b_1 = \text{tr}(B_1) = 3 + 0 + 3 = 6$.

#### 2. Cálculo de $B_2$ y $b_2$:
$$
B_1 - b_1 I = \begin{pmatrix}
3 - 6 & 2 & 4 \\
2 & 0 - 6 & 2 \\
4 & 2 & 3 - 6
\end{pmatrix}
= \begin{pmatrix}
-3 & 2 & 4 \\
2 & -6 & 2 \\
4 & 2 & -3
\end{pmatrix}
$$
Multiplicamos $B_2 = A (B_1 - b_1 I)$:
- Fila 1:
  - $(1,1): 3(-3) + 2(2) + 4(4) = -9 + 4 + 16 = 11$
  - $(1,2): 3(2) + 2(-6) + 4(2) = 6 - 12 + 8 = 2$
  - $(1,3): 3(4) + 2(2) + 4(-3) = 12 + 4 - 12 = 4$
- Fila 2:
  - $(2,1): 2(-3) + 0(2) + 2(4) = -6 + 0 + 8 = 2$
  - $(2,2): 2(2) + 0(-6) + 2(2) = 4 + 0 + 4 = 8$
  - $(2,3): 2(4) + 0(2) + 2(-3) = 8 + 0 - 6 = 2$
- Fila 3:
  - $(3,1): 4(-3) + 2(2) + 3(4) = -12 + 4 + 12 = 4$
  - $(3,2): 4(2) + 2(-6) + 3(2) = 8 - 12 + 6 = 2$
  - $(3,3): 4(4) + 2(2) + 3(-3) = 16 + 4 - 9 = 11$

$$
B_2 = \begin{pmatrix}
11 & 2 & 4 \\
2 & 8 & 2 \\
4 & 2 & 11
\end{pmatrix}
$$
Traza: $\text{tr}(B_2) = 11 + 8 + 11 = 30$.
$$
b_2 = \frac{1}{2} \text{tr}(B_2) = \frac{1}{2}(30) = 15
$$

#### 3. Cálculo de $B_3$ y $b_3$:
$$
B_2 - b_2 I = \begin{pmatrix}
11 - 15 & 2 & 4 \\
2 & 8 - 15 & 2 \\
4 & 2 & 11 - 15
\end{pmatrix}
= \begin{pmatrix}
-4 & 2 & 4 \\
2 & -7 & 2 \\
4 & 2 & -4
\end{pmatrix}
$$
Multiplicamos $B_3 = A (B_2 - b_2 I)$:
- Fila 1:
  - $(1,1): 3(-4) + 2(2) + 4(4) = -12 + 4 + 16 = 8$
  - $(1,2): 3(2) + 2(-7) + 4(2) = 6 - 14 + 8 = 0$
  - $(1,3): 3(4) + 2(2) + 4(-4) = 12 + 4 - 16 = 0$
- Fila 2:
  - $(2,1): 2(-4) + 0(2) + 2(4) = -8 + 0 + 8 = 0$
  - $(2,2): 2(2) + 0(-7) + 2(2) = 4 + 0 + 4 = 8$
  - $(2,3): 2(4) + 0(2) + 2(-4) = 8 + 0 - 8 = 0$
- Fila 3:
  - $(3,1): 4(-4) + 2(2) + 3(4) = -16 + 4 + 12 = 0$
  - $(3,2): 4(2) + 2(-7) + 3(2) = 8 - 14 + 6 = 0$
  - $(3,3): 4(4) + 2(2) + 3(-4) = 16 + 4 - 12 = 8$

$$
B_3 = \begin{pmatrix}
8 & 0 & 0 \\
0 & 8 & 0 \\
0 & 0 & 8
\end{pmatrix}
$$
Traza: $\text{tr}(B_3) = 8 + 8 + 8 = 24$.
$$
b_3 = \frac{1}{3} \text{tr}(B_3) = \frac{1}{3}(24) = 8
$$

**Comprobación:**
$$
B_3 - b_3 I = \begin{pmatrix}
8 & 0 & 0 \\
0 & 8 & 0 \\
0 & 0 & 8
\end{pmatrix}
- 8 \begin{pmatrix}
1 & 0 & 0 \\
0 & 1 & 0 \\
0 & 0 & 1
\end{pmatrix} = 0 \quad (\text{Exacto})
$$

#### 4. Polinomio característico resultante:
$$
\lambda^3 - b_1 \lambda^2 - b_2 \lambda - b_3 = 0 \implies \lambda^3 - 6 \lambda^2 - 15 \lambda - 8 = 0
$$

#### 5. Búsqueda de raíces y autovectores (articulación con Tema 3):
- Regla de Descartes: $f(\lambda) = \lambda^3 - 6\lambda^2 - 15\lambda - 8$ presenta signos $+ - - -$, con 1 solo cambio de signo $\implies$ existe exactamente 1 raíz real positiva.
- Por método de tanteos:
  - $f(0) = -8$
  - $f(1) = 1 - 6 - 15 - 8 = -28$
  - $f(7) = 343 - 294 - 105 - 8 = -64$
  - $f(8) = 512 - 6(64) - 15(8) - 8 = 512 - 384 - 120 - 8 = 0$
  - **La raíz real positiva es $\lambda = 8$**. (Las restantes raíces algebraicas por Ruffini son $\lambda = -1$ con multiplicidad 2).

#### 6. Cálculo del autovector asociado a $\lambda = 8$:
Sustituimos en $(A - 8I) x = 0$:
$$
\begin{pmatrix}
3-8 & 2 & 4 \\
2 & 0-8 & 2 \\
4 & 2 & 3-8
\end{pmatrix}
\begin{pmatrix} x_1 \\ x_2 \\ x_3 \end{pmatrix}
= \begin{pmatrix}
-5 & 2 & 4 \\
2 & -8 & 2 \\
4 & 2 & -5
\end{pmatrix}
\begin{pmatrix} x_1 \\ x_2 \\ x_3 \end{pmatrix}
= \begin{pmatrix} 0 \\ 0 \\ 0 \end{pmatrix}
$$
Triangulando por eliminación de Gauss:
- Fila 2: $R_2 \leftarrow R_2 - (-\frac{2}{5}) R_1 = (0, -7{,}2, 3{,}6)$
- Fila 3: $R_3 \leftarrow R_3 - (-\frac{4}{5}) R_1 = (0, 3{,}6, -1{,}8)$
- Renglón 3 menos $0{,}5$ veces renglón 2: se anula completamente $(0, 0, 0)$.

Queda el sistema:
$$
\begin{cases}
-5 x_1 + 2 x_2 + 4 x_3 = 0 \\
-7{,}2 x_2 + 3{,}6 x_3 = 0
\end{cases}
$$
Tomando como incógnita libre $x_3 = -1$:
- De la segunda ecuación: $-7{,}2 x_2 + 3{,}6(-1) = 0 \implies x_2 = \frac{3{,}6}{-7{,}2} = -0{,}5$.
- De la primera ecuación: $-5 x_1 + 2(-0{,}5) + 4(-1) = 0 \implies -5 x_1 - 1 - 4 = 0 \implies x_1 = -1$.

**Autovalor:** $\lambda = 8$.  
**Autovector asociado:** $v = \begin{pmatrix} -1 \\ -0{,}5 \\ -1 \end{pmatrix}$, o normalizado $v_{\text{norm}} = \begin{pmatrix} 1 \\ 0{,}5 \\ 1 \end{pmatrix}$.

#### 7. Matriz inversa $A^{-1}$:
$$
A^{-1} = \frac{1}{b_3} (B_2 - b_2 I) = \frac{1}{8} \begin{pmatrix}
-4 & 2 & 4 \\
2 & -7 & 2 \\
4 & 2 & -4
\end{pmatrix}
= \begin{pmatrix}
-0{,}5 & 0{,}25 & 0{,}5 \\
0{,}25 & -0{,}875 & 0{,}25 \\
0{,}5 & 0{,}25 & -0{,}5
\end{pmatrix}
$$

---

## 12. Método de las potencias

### 12.1 Fundamento matemático y deducción
El método de las potencias es un algoritmo iterativo fundamental diseñado para aproximar el **autovalor dominante** (aquel que posee el mayor valor absoluto) y su autovector asociado, sin necesidad de calcular el polinomio característico.

**Deducción formal (Burden & Faires, Sec. 9.3; Chapra & Canale, Sec. 27.2.5):**
Sea $A \in \mathbb{R}^{n \times n}$ una matriz con $n$ autovalores ordenados en magnitud:
$$
|\lambda_1| > |\lambda_2| \ge |\lambda_3| \ge \dots \ge |\lambda_n|
$$
donde $\lambda_1$ es el autovalor dominante estricto, con autovector asociado $v_1$.
Supóngase que $A$ posee un conjunto de $n$ autovectores linealmente independientes $\{v_1, v_2, \dots, v_n\}$ que constituyen una base de $\mathbb{R}^n$.

Cualquier vector inicial arbitrario $x^{(0)} \in \mathbb{R}^n$ puede expresarse como combinación lineal de esta base:
$$
x^{(0)} = c_1 v_1 + c_2 v_2 + \dots + c_n v_n, \quad \text{con } c_1 \ne 0
$$
Multiplicando sucesivamente por la matriz $A$:
$$
x^{(1)} = A x^{(0)} = c_1 A v_1 + c_2 A v_2 + \dots + c_n A v_n = c_1 \lambda_1 v_1 + c_2 \lambda_2 v_2 + \dots + c_n \lambda_n v_n
$$
Tras $k$ multiplicaciones sucesivas:
$$
A^k x^{(0)} = c_1 \lambda_1^k v_1 + c_2 \lambda_2^k v_2 + \dots + c_n \lambda_n^k v_n
$$
Extrayendo como factor común $\lambda_1^k$:
$$
A^k x^{(0)} = \lambda_1^k \left[ c_1 v_1 + \sum_{j=2}^n c_j \left( \frac{\lambda_j}{\lambda_1} \right)^k v_j \right]
$$
Dado que $|\lambda_1| > |\lambda_j|$ para todo $j \ge 2$, se cumple que $\left| \frac{\lambda_j}{\lambda_1} \right| < 1$. Por lo tanto, cuando $k \to \infty$:
$$
\lim_{k \to \infty} \left( \frac{\lambda_j}{\lambda_1} \right)^k = 0
$$
En consecuencia:
$$
A^k x^{(0)} \approx c_1 \lambda_1^k v_1
$$
El vector iterado se alinea asintóticamente en la dirección del autovector dominante $v_1$, y el factor de crecimiento en cada paso se aproxima a $\lambda_1$.

### 12.2 Algoritmo con escalamiento numérico
Para evitar que las componentes del vector tiendan a infinito ($|\lambda_1| > 1$) o a cero ($|\lambda_1| < 1$) produciendo desbordamiento (*overflow* o *underflow*), se escala el vector en cada iteración dividiendo por su componente de mayor valor absoluto:

Para $k = 0, 1, 2, \dots$:
1. Se calcula el producto matriz-vector:
   $$
   y^{(k+1)} = A x^{(k)}
   $$
2. Se identifica el factor de escala $c_{k+1}$ como la componente de mayor valor absoluto de $y^{(k+1)}$:
   $$
   c_{k+1} = y_{p}^{(k+1)} \quad \text{donde } |y_p^{(k+1)}| = \|y^{(k+1)}\|_\infty = \max_{1 \le i \le n} |y_i^{(k+1)}|
   $$
3. Se normaliza el vector para el paso siguiente:
   $$
   x^{(k+1)} = \frac{y^{(k+1)}}{c_{k+1}}
   $$
4. El escalar $c_{k+1}$ converge al autovalor dominante: $\lim_{k \to \infty} c_{k+1} = \lambda_1$, y $x^{(k+1)}$ converge al autovector dominante normalizado.

### 12.3 Cociente de Rayleigh (Aceleración para matrices simétricas — Burden & Faires, Sec. 9.3)
Si la matriz $A$ es simétrica real, la mejor estimación de un autovalor a partir de una aproximación del autovector $x^{(k)}$ viene dada por el **Cociente de Rayleigh**:
$$
\mu^{(k)} = \frac{(x^{(k)})^T A x^{(k)}}{(x^{(k)})^T x^{(k)}}
$$
Mientras que el método de potencias estándar converge a una tasa lineal proporcional a $\left|\frac{\lambda_2}{\lambda_1}\right|$, el cociente de Rayleigh sobre matrices simétricas converge con el **doble de rapidez**:
$$
|\mu^{(k)} - \lambda_1| = O\left( \left|\frac{\lambda_2}{\lambda_1}\right|^{2k} \right)
$$

### 12.4 Método de las potencias inversas (Autovalor mínimo)
Para calcular el autovalor de menor valor absoluto $\lambda_n$:
- Si $A x = \lambda x$, entonces $A^{-1} x = \frac{1}{\lambda} x$.
- El autovalor de menor magnitud de $A$ corresponde al autovalor de **mayor magnitud** de la matriz inversa $A^{-1}$, el cual es $\frac{1}{\lambda_n}$.
- **Procedimiento:** Se aplica el método de las potencias a la matriz $A^{-1}$. En cada paso se calcula $y^{(k+1)} = A^{-1} x^{(k)}$ (o más eficientemente, se resuelve el sistema lineal $A y^{(k+1)} = x^{(k)}$ usando la descomposición $LU$ de $A$ sin calcular explícitamente $A^{-1}$). El factor de escala converge a $\frac{1}{\lambda_n}$, permitiendo despejar $\lambda_n = \frac{1}{c_{\text{final}}}$.

### 12.5 Tasa de convergencia y precauciones
1. **Razón de convergencia:** La velocidad de convergencia depende estrictamente del cociente de dominancia $\left|\frac{\lambda_2}{\lambda_1}\right|$. Si $|\lambda_2|$ es muy cercano a $|\lambda_1|$, la convergencia puede ser extraordinariamente lenta. Puede aplicarse aceleración $\Delta^2$ de Aitken a la sucesión de autovalores estimados.
2. **Ortogonalidad accidental:** Si el vector inicial $x^{(0)}$ es elegido exactamente ortogonal a $v_1$ ($c_1 = 0$), teóricamente el método convergería al segundo autovalor. Sin embargo, en la práctica computacional real, los errores de redondeo reintroducen casi de inmediato una pequeña componente no nula en la dirección de $v_1$, la cual terminará dominando tras suficientes iteraciones.
3. **Autovalores dominantes complejos o con signos opuestos:** Si existen dos autovalores dominantes de igual magnitud pero distinto signo ($\lambda_1 = -\lambda_2$) o un par conjugado complejo, la sucesión oscilará y el método de potencias simple no convergerá.

### 12.6 Ejemplo resuelto completo de la cátedra (Resolución TP4, Ejercicio 10 / Chapra Ejemplo 27.7 y 27.8)
Dado el sistema homogéneo proveniente de un problema físico (pandeo de columnas o vibración de 3 masas acopladas):
$$
\begin{pmatrix}
3{,}556 & -1{,}778 & 0 \\
-1{,}778 & 3{,}556 & -1{,}778 \\
0 & -1{,}778 & 3{,}556
\end{pmatrix}
x = \lambda x
$$

#### Parte a): Determinación del máximo autovalor
Se parte del vector inicial $x^{(0)} = (1, 1, 1)^T$.
- **Iteración 1:**
  $$
  y^{(1)} = A x^{(0)} = \begin{pmatrix}
  3{,}556 & -1{,}778 & 0 \\
  -1{,}778 & 3{,}556 & -1{,}778 \\
  0 & -1{,}778 & 3{,}556
  \end{pmatrix}
  \begin{pmatrix} 1 \\ 1 \\ 1 \end{pmatrix}
  = \begin{pmatrix} 1{,}778 \\ 0 \\ 1{,}778 \end{pmatrix}
  = 1{,}778 \begin{pmatrix} 1 \\ 0 \\ 1 \end{pmatrix}
  $$
  Estimación preliminar: $\lambda^{(1)} = 1{,}778$, $x^{(1)} = (1, 0, 1)^T$.
- **Iteración 2:**
  $$
  y^{(2)} = A x^{(1)} = \begin{pmatrix}
  3{,}556 & -1{,}778 & 0 \\
  -1{,}778 & 3{,}556 & -1{,}778 \\
  0 & -1{,}778 & 3{,}556
  \end{pmatrix}
  \begin{pmatrix} 1 \\ 0 \\ 1 \end{pmatrix}
  = \begin{pmatrix} 3{,}556 \\ -3{,}556 \\ 3{,}556 \end{pmatrix}
  = 3{,}556 \begin{pmatrix} 1 \\ -1 \\ 1 \end{pmatrix}
  $$
  Estimación: $\lambda^{(2)} = 3{,}556$, $x^{(2)} = (1, -1, 1)^T$.
  Error porcentual: $E_a = \left|\frac{3{,}556 - 1{,}778}{3{,}556}\right| \times 100\% = 50\%$.
- **Iteración 3:**
  $$
  y^{(3)} = A x^{(2)} = \begin{pmatrix}
  3{,}556 & -1{,}778 & 0 \\
  -1{,}778 & 3{,}556 & -1{,}778 \\
  0 & -1{,}778 & 3{,}556
  \end{pmatrix}
  \begin{pmatrix} 1 \\ -1 \\ 1 \end{pmatrix}
  = \begin{pmatrix} 5{,}334 \\ -7{,}112 \\ 5{,}334 \end{pmatrix}
  = -7{,}112 \begin{pmatrix} -0{,}75 \\ 1 \\ -0{,}75 \end{pmatrix}
  $$
  Factor de escala: $-7{,}112$, $x^{(3)} = (-0{,}75, 1, -0{,}75)^T$.
- **Iteración 4:**
  $$
  y^{(4)} = A x^{(3)} = \begin{pmatrix} -4{,}445 \\ 6{,}223 \\ -4{,}445 \end{pmatrix}
  = 6{,}223 \begin{pmatrix} -0{,}714 \\ 1 \\ -0{,}714 \end{pmatrix}
  $$
  Estimación: $\lambda^{(4)} = 6{,}223$, $x^{(4)} = (-0{,}714, 1, -0{,}714)^T$.
- **Iteración 5:**
  $$
  y^{(5)} = A x^{(4)} = \begin{pmatrix} -4{,}317 \\ 6{,}095 \\ -4{,}317 \end{pmatrix}
  = 6{,}095 \begin{pmatrix} -0{,}708 \\ 1 \\ -0{,}708 \end{pmatrix}
  $$
  Estimación: $\lambda^{(5)} = 6{,}095$, $x^{(5)} = (-0{,}708, 1, -0{,}708)^T$.
  Error relativo: $E_a = \left|\frac{6{,}095 - 6{,}223}{6{,}095}\right| \times 100\% = 2\%$.

**Resultado dominante:**
- Máximo autovalor: $\lambda_{\max} \approx 6{,}095$.
- Autovector asociado: $v_{\max} \approx \begin{pmatrix} -0{,}708 \\ 1 \\ -0{,}708 \end{pmatrix}$.

#### Parte b): Determinación del mínimo autovalor (Potencias Inversas)
Se calcula la matriz inversa $A^{-1}$ (mediante Gauss-Jordan en la cátedra):
$$
A^{-1} = \begin{pmatrix}
0{,}422 & 0{,}281 & 0{,}140 \\
0{,}281 & 0{,}563 & 0{,}281 \\
0{,}140 & 0{,}281 & 0{,}422
\end{pmatrix}
$$
Iteración de potencias sobre $A^{-1}$ con $x^{(0)} = (1, 1, 1)^T$:
- **Iteración 1:**
  $$
  y^{(1)} = A^{-1} x^{(0)} = \begin{pmatrix} 0{,}884 \\ 1{,}124 \\ 0{,}884 \end{pmatrix}
  = 1{,}124 \begin{pmatrix} 0{,}751 \\ 1 \\ 0{,}751 \end{pmatrix}
  $$
  Factor $\frac{1}{\lambda} = 1{,}124 \implies \lambda^{(1)} = \frac{1}{1{,}124} = 0{,}889$.
- **Iteración 2:**
  $$
  y^{(2)} = A^{-1} x^{(1)} = \begin{pmatrix} 0{,}704 \\ 0{,}984 \\ 0{,}704 \end{pmatrix}
  = 0{,}984 \begin{pmatrix} 0{,}715 \\ 1 \\ 0{,}715 \end{pmatrix}
  $$
  Factor $\frac{1}{\lambda} = 0{,}984 \implies \lambda^{(2)} = \frac{1}{0{,}984} = 1{,}016$.
- **Iteración 3:**
  $$
  y^{(3)} = A^{-1} x^{(2)} = \begin{pmatrix} 0{,}684 \\ 0{,}964 \\ 0{,}684 \end{pmatrix}
  = 0{,}964 \begin{pmatrix} 0{,}709 \\ 1 \\ 0{,}709 \end{pmatrix}
  $$
  Factor $\frac{1}{\lambda} = 0{,}964 \implies \lambda^{(3)} = \frac{1}{0{,}964} = 1{,}037$.
  Error porcentual: $E_a = \left|\frac{1{,}037 - 1{,}016}{1{,}037}\right| \times 100\% = 2\%$.

**Resultado mínimo:**
- Mínimo autovalor: $\lambda_{\min} \approx 1{,}037$.
- Autovector asociado: $v_{\min} \approx \begin{pmatrix} 0{,}709 \\ 1 \\ 0{,}709 \end{pmatrix}$.

---

## 13. Cobertura del programa (Tabla de control exhaustiva)

| Punto del programa | Estado | Aporte de cátedra (presentaciones, ejercicios, TP) | Aporte de Burden & Faires (10ª ed.) | Aporte de Chapra & Canale (5ª ed.) |
|---|---|---|---|---|
| **Sistemas no homogéneos. Discusión.** | Cubierto | Definición $Ax=b$ con $b \ne 0$. Teorema de Rouché-Frobenius ($r, r', m, n$). Clasificación compatible determinado, indeterminado, incompatible, sobredeterminado. Métodos directos vs iterativos. | Teoremas de equivalencia de matrices no singulares e invertibilidad (Cap. 6, Sec. 6.1). Operaciones elementales que preservan solución. | Interpretación gráfica geométrica en 2D/3D (Cap. 9, Sec. 9.1). Sistemas singulares y mal condicionados (*ill-conditioned*). |
| **Método de eliminación de Gauss.** | Cubierto | Eliminación hacia adelante (triangulación) y sustitución inversa/regresiva. Fórmulas de multiplicadores. Conteo de operaciones $\approx \frac{2}{3}n^3$. Límite 20-25 ec. por error de redondeo. Estrategias de pivoteo parcial. Ejemplo benchmark $3 \times 3$ completo ($18{,}72x + \dots$). | Deducción formal algorítmica (Algoritmo 6.1). Pivoteo parcial y escalado por renglones (Sec. 6.2). Análisis de errores de redondeo en coma flotante. | Formulación intuitiva para ingenieros (Sec. 9.2). Determinante a partir de pivotes. Detección de sistemas mal condicionados. |
| **Método de Gauss-Jordan.** | Cubierto | Eliminación completa arriba y abajo de la diagonal. Reducción a matriz identidad. No requiere sustitución regresiva. Mayor número de operaciones (50% más). Cálculo de matriz inversa $[A\mid I] \to [I\mid A^{-1}]$. Ejemplo TP4. | Reducción escalonada completa y cálculo de matriz inversa (Sec. 6.1, 6.5). Discusión sobre eficiencia computacional frente a Gauss. | Desarrollo en Sec. 9.7 y 10.3 para cálculo sistemático de inversas de matrices en ingeniería. |
| **Descomposición LU.** | Cubierto | Motivación: múltiples vectores $b$ para la misma matriz $A$. Procedimiento en dos pasos: $Ly = b$ (sustitución progresiva) y $Ux = y$ (sustitución regresiva). Vínculo de $L$ con multiplicadores de Gauss. Ejemplo completo TP4 ($4x_1 - 2x_2 + x_3 = 11$, etc.). | Factorización formal de matrices (Sec. 6.5, Algoritmo 6.4 Doolittle). Factorización de Cholesky ($A=LL^T$, Algoritmo 6.6) y Crout. Permutaciones con pivoteo ($PA=LU$). | Descomposición LU en Cap. 10 (Sec. 10.1, 10.2). Implementaciones Crout y Cholesky. Aplicaciones prácticas de inversión y análisis de sensibilidad. |
| **Método de Jacobi.** | Cubierto | Despeje componente por componente. Uso exclusivo de valores de la iteración previa. Descomposición matricial $A = D - L_{\text{sub}} - U_{\text{sub}}$. Matriz de iteración $T_J$. Requisito de memoria (2 vectores). Condición de diagonal dominante estricta. | Formulación matricial rigurosa (Sec. 7.3, Algoritmo 7.1). Teoremas de convergencia basados en radio espectral $\rho(T_J) < 1$ y diagonal dominante (Teorema 7.21). | Comparación algorítmica en Cap. 11 (Sec. 11.2). Ventajas para paralelización computacional. |
| **Método de Gauss-Seidel.** | Cubierto | Uso inmediato de los valores recién calculados en la misma iteración. Recurrencia matricial $T_{GS}$. Ahorro de memoria (1 solo vector). Tasa de convergencia superior a Jacobi (Teorema de Stein-Rosenberg). Criterios de parada absolutos y relativos. Ejemplo de 7 iteraciones resuelto en TP4. | Algoritmo formal 7.2 (Sec. 7.3). Teorema de Ostrowski-Reich para matrices simétricas y definidas positivas. Extensión SOR (Sec. 7.3). | Tratamiento exhaustivo en Cap. 11 (Sec. 11.2). Criterios de convergencia para ingenieros, error relativo porcentual $\varepsilon_a$, y técnica de relajación. |
| **Sistemas homogéneos. Discusión.** | Cubierto | Forma $Ax=0$. Siempre compatible (solución trivial $x=0$). Condición para soluciones no triviales: $\det(A)=0$ ($r < n$). Espacio de soluciones de dimensión $n-r$ (grados de libertad). Relación con problemas físicos y frecuencias de vibración. | Fundamentos de álgebra lineal matricial y sistemas singulares (Cap. 6, 9). Núcleo (*null space*) y rango. | Planteo en Cap. 27 a partir de sistemas de resortes, masas y modos propios de pandeo sin fuerzas externas. |
| **Autovalores.** | Cubierto | Planteo $(A - \lambda I)x = 0$. Factor de escala $\lambda$ que preserva la dirección. Propiedades de la traza (suma de autovalores) y determinante (producto de autovalores). Significado físico en resonancia y pandeo. | Definición formal de eigenvalores en Cap. 9 (Sec. 9.1). Propiedades de matrices simétricas, valores reales y transformaciones de semejanza. | Problemas de valores característicos en Cap. 27 (Sec. 27.2). Interpretación en sistemas oscilatorios mecánicos. |
| **Ecuación característica.** | Cubierto | Condición de singularidad $\det(A - \lambda I) = 0$. Polinomio característico de grado $n$. Raíces reales y complejas. Multiplicidad algebraica y geométrica. | Polinomio característico y Teorema de Círculos de Gershgorin para delimitación de regiones espectrales (Sec. 9.1). | Deducción en sistemas físicos de $2 \times 2$ y $3 \times 3$ mediante determinantes directos (Sec. 27.2.1). |
| **Autovectores.** | Cubierto | Solución no trivial $v \ne 0$ del sistema $(A - \lambda I)v = 0$. Autoespacio asociado. Procedimiento de resolución con variable libre. Normalización máxima y euclidiana. Ortogonalidad de autovectores en matrices simétricas. | Teoremas de independencia lineal de autovectores, ortogonalidad y bases ortonormales para matrices simétricas (Sec. 9.1, 9.3). | Determinación de formas modales normalizadas (*mode shapes*) en vibraciones (Sec. 27.2.2). |
| **Método de Faddeev-Leverrier.** | Cubierto | Algoritmo recursivo $B_k = A(B_{k-1} - b_{k-1}I)$, $b_k = \frac{1}{k}\text{tr}(B_k)$. Coeficientes del polinomio característico sin determinantes simbólicos. Control $B_n - b_n I = 0$. Inversa $A^{-1} = \frac{1}{b_n}(B_{n-1} - b_{n-1}I)$. Ejemplo completo $3 \times 3$ del TP4. | No incluido explícitamente con esa denominación en la 10ª edición (tema clásico de álgebra lineal computacional aportado por cátedra / bibliografía rusa y Pace Guido). | No incluido en Chapra (se cubre por métodos numéricos iterativos o software en Cap. 27). Aporte distintivo de la cátedra UNNE. |
| **Método de las potencias.** | Cubierto | Aproximación del autovalor dominante $|\lambda_1| > |\lambda_2|$ y su autovector. Deducción analítica $A^k x^{(0)} \to c_1 \lambda_1^k v_1$. Algoritmo escalado. Cociente de Rayleigh. Potencias inversas ($A^{-1}$) para mínimo autovalor. Ejemplo tridiagonal TP4 idéntico a Chapra 27.7/27.8. | Algoritmo 9.1 (Método de potencia estándar), Algoritmo 9.2 (Potencia simétrica con cociente de Rayleigh) y Algoritmo 9.3 (Potencia inversa con pivoteo parcial) (Sec. 9.3). | Sec. 27.2.5: Método de potencias para autovalor máximo y potencias inversas para autovalor mínimo, con los mismos datos numéricos de cátedra. |

---

## 14. Fuentes consultadas y analizadas

1. **Cátedra Métodos Computacionales (UNNE):**
   - `Presentaciones de las clases\Tema 3 y 4\Tema 4 Parte 1.pdf` (Sistemas no homogéneos, discusión, Gauss, Gauss-Jordan, costo computacional, pivoteo).
   - `Presentaciones de las clases\Tema 3 y 4\Tema 4 Parte 2.pdf` (Factorización LU, Doolittle, sustitución en dos pasos, Gauss-Seidel, convergencia diagonal dominante).
   - `Presentaciones de las clases\Tema 3 y 4\Tema 4_Sistemas Homogéneos.pdf` (Sistemas homogéneos, autovalores, autovectores, Faddeev-Leverrier, método de las potencias).
   - `Ejercicios Resueltos\Ejercicios resueltos T3 y T4. Método de eliminación de Gauss.pdf`.
   - `Ejercicios Resueltos\Ejercicios resueltos T3 y T4. Método de Gauss-Jordan.pdf`.
   - `Ejercicios Resueltos\Ejercicios resueltos T3 y T4\a. Método de Factorización LU.pdf`.
   - `Ejercicios Resueltos\Ejercicios resueltos T3 y T4\8. Método de Gauss - Seidel.pdf`.
   - `Ejercicios Resueltos\Ejercicios resueltos T3 y T4\9. Método de Fadeev-Leverrier.pdf`.
   - `Ejercicios Resueltos\Ejercicios resueltos T3 y T4. Método de las potencias.pdf`.
   - `Prácticos\Tema 3 y 4\TP 4_Parte 1.pdf`, `TP4 Sistemas homogéneos.pdf`, `TP4 - Resolución.docx`.
2. **Libros de texto obligatorios:**
   - **Burden, R. L., & Faires, J. D. (2017).** *Análisis Numérico* (10ª ed.). Cengage Learning.
     - Capítulo 6: Métodos directos para resolver sistemas lineales (Sec. 6.1 Eliminación gaussiana; Sec. 6.2 Estrategias de pivoteo; Sec. 6.5 Factorización de matrices LU, Doolittle, Cholesky).
     - Capítulo 7: Técnicas iterativas en el álgebra de matrices (Sec. 7.3 Técnicas iterativas de Jacobi y Gauss-Seidel, teoremas de convergencia, radio espectral, SOR).
     - Capítulo 9: Aproximación de eigenvalores (Sec. 9.1 Álgebra lineal y eigenvalores, Círculos de Gershgorin; Sec. 9.3 Método de la potencia, potencia simétrica con cociente de Rayleigh, potencia inversa).
   - **Chapra, S. C., & Canale, R. P. (2007).** *Métodos Numéricos para Ingenieros* (5ª ed.). McGraw-Hill.
     - Parte 3, Capítulo 9: Eliminación de Gauss (Sec. 9.1 Sistemas pequeños y mal condicionados; Sec. 9.2 Eliminación de Gauss simple; Sec. 9.4 Técnicas de pivoteo; Sec. 9.7 Gauss-Jordan).
     - Capítulo 10: Descomposición LU e inversión de matrices (Sec. 10.1 Descomposición LU; Sec. 10.2 Algoritmo de Crout y Cholesky; Sec. 10.3 Inversión de matrices).
     - Capítulo 11: Matrices especiales y método de Gauss-Seidel (Sec. 11.2 Gauss-Seidel y Jacobi, criterios de convergencia y relajación).
     - Parte 7, Capítulo 27: Problemas de valores en la frontera y de valores propios (Sec. 27.2 Valores propios en ingeniería; Sec. 27.2.5 Método de potencias para valores propios mayores y menores).
