# Compilado Unidad 4 — Solución de Sistemas de Ecuaciones

## Objetivos de aprendizaje

- Comprender la naturaleza algebraica y numérica de los sistemas de ecuaciones lineales simultáneas, diferenciando sistemas homogéneos y no homogéneos y evaluando su compatibilidad mediante el Teorema de Rouché-Frobenius.
- Implementar y analizar los métodos directos fundamentales (Eliminación de Gauss, Gauss-Jordan y Factorización LU), reconociendo sus fases algorítmicas, su costo computacional $O(n^3)$ y la necesidad imperiosa de aplicar estrategias de pivoteo parcial para mitigar los errores de redondeo.
- Aplicar los métodos iterativos estacionarios (Jacobi y Gauss-Seidel) a sistemas lineales de gran escala, verificando rigurosamente las condiciones suficientes de convergencia (diagonal dominante estricta y matrices simétricas definidas positivas) y evaluando criterios de parada numéricos.
- Fundamentar conceptualmente el problema de autovalores y autovectores en sistemas lineales homogéneos singulares, deduciendo la ecuación característica y vinculando los valores característicos con frecuencias naturales de vibración y fenómenos de estabilidad en sistemas físicos e informáticos.
- Ejecutar el algoritmo recursivo de Faddeev-Leverrier para la determinación sistemática de los coeficientes del polinomio característico y la obtención simultánea de la matriz inversa sin recurrir a determinantes simbólicos.
- Implementar el método iterativo de las potencias y de las potencias inversas para la aproximación eficiente del autovalor dominante y mínimo junto con sus autovectores asociados, analizando su tasa de convergencia y la aceleración mediante el cociente de Rayleigh.

---

## Índice

1. [Sistemas no homogéneos. Discusión](#1-sistemas-no-homogéneos-discusión)
   - 1.1 Planteo matemático y representación matricial
   - 1.2 Discusión algebraica: Teorema de Rouché-Frobenius
   - 1.3 Clasificación general: métodos directos frente a iterativos
   - 1.4 Condicionamiento numérico y sistemas mal condicionados
2. [Método de eliminación de Gauss](#2-método-de-eliminación-de-gauss)
   - 2.1 Fundamento y fases del algoritmo
   - 2.2 Costo computacional y conteo de operaciones
   - 2.3 Propagación del error de redondeo y límites prácticos
   - 2.4 Estrategias de pivoteo parcial y escalado
   - 2.5 Ejemplo resuelto detallado (Benchmark de cátedra)
3. [Método de Gauss-Jordan](#3-método-de-gauss-jordan)
   - 3.1 Fundamento y diferencias operativas con Gauss
   - 3.2 Costo computacional comparativo
   - 3.3 Aplicación primordial: cálculo de la matriz inversa
   - 3.4 Ejemplo ilustrado de reducción e inversión
4. [Descomposición LU](#4-descomposición-lu)
   - 4.1 Motivación: múltiples vectores de términos independientes
   - 4.2 Estrategia de resolución en dos pasos
   - 4.3 Variantes clásicas: Doolittle, Crout y Cholesky
   - 4.4 Ejemplo resuelto paso a paso (TP4)
5. [Método de Jacobi](#5-método-de-jacobi)
   - 5.1 Fundamento y formulación por componentes
   - 5.2 Descomposición matricial y matriz de iteración
   - 5.3 Requerimientos de memoria y potencial para paralelización
   - 5.4 Condiciones de convergencia y radio espectral
6. [Método de Gauss-Seidel](#6-método-de-gauss-seidel)
   - 6.1 Fundamento y formulación matemática
   - 6.2 Ventajas computacionales y velocidad frente a Jacobi
   - 6.3 Criterios de convergencia y condiciones suficientes
   - 6.4 Criterios de parada y tolerancia del error
   - 6.5 Extensión técnica: Sobre-relajación sucesiva (SOR) [complemento]
   - 6.6 Ejemplo resuelto completo de iteración (TP4)
7. [Sistemas homogéneos. Discusión](#7-sistemas-homogéneos-discusión)
   - 7.1 Definición y estructura
   - 7.2 Solución trivial frente a soluciones no triviales
   - 7.3 Espacio de soluciones y dimensión del núcleo (kernel)
8. [Autovalores](#8-autovalores)
   - 8.1 Planteo matemático del problema
   - 8.2 Significado geométrico y físico en ingeniería
   - 8.3 Propiedades algebraicas: traza y determinante
9. [Ecuación característica](#9-ecuación-característica)
   - 9.1 Deducción a partir de la condición de singularidad
   - 9.2 Polinomio característico y multiplicidades algebraica y geométrica
   - 9.3 Localización preliminar: Teorema de los Círculos de Gershgorin
10. [Autovectores](#10-autovectores)
    - 10.1 Definición, autoespacios y determinación operativa
    - 10.2 Métodos de normalización
    - 10.3 Propiedad de ortogonalidad en matrices simétricas
11. [Método de Faddeev-Leverrier](#11-método-de-faddeev-leverrier)
    - 11.1 Fundamento y ventajas operativas
    - 11.2 Algoritmo recursivo de matrices auxiliares y trazas
    - 11.3 Polinomio característico y verificación de Cayley-Hamilton
    - 11.4 Obtención automática de la matriz inversa
    - 11.5 Ejemplo resuelto paso a paso (Cátedra UNNE)
12. [Método de las potencias](#12-método-de-las-potencias)
    - 12.1 Deducción matemática y principio del autovalor dominante
    - 12.2 Algoritmo numérico con escalamiento
    - 12.3 Aceleración por Cociente de Rayleigh (matrices simétricas)
    - 12.4 Método de las potencias inversas para autovalor mínimo
    - 12.5 Tasa de convergencia y precauciones prácticas
    - 12.6 Ejemplo resuelto completo: autovalor máximo y mínimo (TP4 / Chapra)
13. [Conceptos clave](#conceptos-clave)
14. [Ejercicios de repaso](#ejercicios-de-repaso)
15. [Resumen para el parcial](#resumen-para-el-parcial)
16. [Fuentes](#fuentes)

---

## 1. Sistemas no homogéneos. Discusión

### 1.1 Planteo matemático y representación matricial
Un sistema de $n$ ecuaciones algebraicas lineales con $m$ incógnitas (de orden $n \times m$) adopta la forma general:
$$
\begin{cases}
a_{11} x_1 + a_{12} x_2 + \dots + a_{1m} x_m = c_1 \\
a_{21} x_1 + a_{22} x_2 + \dots + a_{2m} x_m = c_2 \\
\vdots \\
a_{n1} x_1 + a_{n2} x_2 + \dots + a_{nm} x_m = c_n
\end{cases}
$$
En notación matricial compacta se sintetiza como:
$$
A x = b
$$
donde:
- $A \in \mathbb{R}^{n \times m}$ es la **matriz de los coeficientes**, cuyos elementos $a_{ij}$ representan la ponderación de la incógnita $j$ en la ecuación $i$.
- $x = (x_1, x_2, \dots, x_m)^T \in \mathbb{R}^{m \times 1}$ es el **vector columna de incógnitas**.
- $b = (c_1, c_2, \dots, c_n)^T \in \mathbb{R}^{n \times 1}$ es el **vector columna de términos independientes**.

Se define la **matriz orlada o ampliada (aumentada)**, denotada $[A|b]$ o $\tilde{A} \in \mathbb{R}^{n \times (m+1)}$, agregando el vector $b$ como última columna:
$$
[A|b] = \begin{pmatrix}
a_{11} & a_{12} & \dots & a_{1m} & \big| & c_1 \\
a_{21} & a_{22} & \dots & a_{2m} & \big| & c_2 \\
\vdots & \vdots & \ddots & \vdots & \big| & \vdots \\
a_{n1} & a_{n2} & \dots & a_{nm} & \big| & c_n
\end{pmatrix}
$$

**Definición de sistema no homogéneo:** Un sistema es **no homogéneo** si al menos uno de los términos independientes es no nulo (es decir, $b \ne 0$). Si todos los $c_i$ fueran simultáneamente cero ($b = 0$), el sistema sería homogéneo (cátedra; Burden & Faires, Cap. 6; Chapra & Canale, Cap. 9).

### 1.2 Discusión algebraica: Teorema de Rouché-Frobenius
La existencia y unicidad de soluciones en cualquier sistema lineal no se determina de forma intuitiva, sino a través del análisis de rangos matriciales formalizado en el **Teorema de Rouché-Frobenius**.
Sean:
- $r = \text{rg}(A)$: rango o característica de la matriz de coeficientes (número de filas linealmente independientes o número de pivotes no nulos tras la reducción escalonada).
- $r' = \text{rg}([A|b])$: rango o característica de la matriz orlada.
- $m$: número de incógnitas del sistema.
- $n$: número de ecuaciones del sistema.

Las posibilidades algebraicas se clasifican de la siguiente manera:
1. **Sistema Incompatible o Inconsistente ($r \ne r'$, específicamente $r < r'$):**
   - El vector de términos independientes no pertenece al espacio generado por las columnas de $A$.
   - Al escalonar la matriz ampliada, surge un renglón de la forma $(0, 0, \dots, 0 \mid c_k')$ con $c_k' \ne 0$, lo que representa la contradicción lógica $0 = c_k'$.
   - **Conclusión:** El sistema **carece de solución**.
   - *Interpretación geométrica:* En dos o tres dimensiones, representa rectas o planos paralelos que no comparten intersección común, o planos que se cortan dos a dos en rectas paralelas disjuntas.
2. **Sistema Compatible Determinado ($r = r' = m$):**
   - El rango de ambas matrices es idéntico y coincide con el número total de incógnitas.
   - **Conclusión:** Existe una **única solución**.
   - Para un sistema cuadrado ($n = m$), esto equivale rigurosamente a que la matriz $A$ es **no singular** o invertible:
     $$
     \det(A) \ne 0 \iff \exists A^{-1} \implies x = A^{-1} b
     $$
   - *Interpretación geométrica:* Las variedades lineales concurren en un único punto del espacio.
3. **Sistema Compatible Indeterminado ($r = r' < m$):**
   - El rango es común a ambas matrices pero estrictamente menor que el número de incógnitas.
   - **Conclusión:** El sistema posee **infinitas soluciones**.
   - Existen $m - r$ grados de libertad. Se deben seleccionar $m - r$ variables libres a las cuales asignar valores paramétricos arbitrarios, determinando las restantes $r$ variables en función de estos parámetros.
   - *Interpretación geométrica:* La solución es un subespacio afín de dimensión $m - r$ (una recta común si $m-r=1$, un plano si $m-r=2$, etc.).
4. **Sistemas sobredeterminados ($n > m$):**
   - Existen más ecuaciones que incógnitas. En general suelen ser incompatibles salvo que las ecuaciones adicionales sean combinaciones lineales directas de las ecuaciones básicas. En ingeniería (Chapra & Canale), este escenario se modela típicamente mediante aproximación por mínimos cuadrados.

### 1.3 Clasificación general: métodos directos frente a iterativos
Para resolver numéricamente sistemas lineales compatibles determinados, se dispone de dos enfoques metodológicos con propiedades complementarias:
1. **Métodos Directos:**
   - Resuelven el problema en un número finito, determinístico y preestablecido de pasos aritméticos. En ausencia de errores de redondeo, proporcionan la solución matemáticamente exacta.
   - *Principales métodos:* Eliminación de Gauss, Eliminación de Gauss-Jordan y Factorización LU.
   - *Dominio óptimo:* Sistemas de tamaño moderado ($n \le 100$) con matrices densas (pocos elementos nulos).
2. **Métodos Iterativos:**
   - Comienzan desde una estimación inicial $x^{(0)}$ y construyen una sucesión infinita de vectores $\{x^{(k)}\}$ diseñada para converger asintóticamente a la solución exacta.
   - *Principales métodos:* Jacobi, Gauss-Seidel y Sobre-relajación sucesiva (SOR).
   - *Dominio óptimo:* Sistemas masivos (desde cientos hasta millones de ecuaciones) con **matrices ralas o esparsas** (alto porcentaje de ceros), derivadas típicamente de la discretización de ecuaciones diferenciales. Conservan la memoria al almacenar solo coeficientes no nulos y minimizan operaciones innecesarias.

### 1.4 Condicionamiento numérico y sistemas mal condicionados
**Chapra & Canale** (Cap. 9, Sec. 9.1) y **Burden & Faires** (Cap. 6) advierten que la compatibilidad teórica no basta en computación:
Un sistema es **mal condicionado** (*ill-conditioned*) cuando el determinante de su matriz de coeficientes normalizada es extremadamente cercano a cero. Geométricamente, describe hiperplanos casi paralelos donde una mínima variación en los términos independientes o un error de redondeo microscópico altera drásticamente el punto de corte.
Formalmente, el número de condición de una matriz se define como:
$$
\text{cond}(A) = \|A\| \cdot \|A^{-1}\|
$$
Si $\text{cond}(A) \gg 1$, el sistema es mal condicionado y los métodos directos simples pueden generar resultados totalmente espurios si no se aplica pivoteo riguroso.

---

## 2. Método de eliminación de Gauss

### 2.1 Fundamento y fases del algoritmo
El método de eliminación de Gauss (o eliminación gaussiana simple) es el pilar de los métodos directos.
**Objetivo conceptual:** Convertir el sistema denso original $Ax = b$ en un sistema equivalente con **matriz triangular superior** $Ux = b'$ mediante transformaciones elementales que preservan el conjunto solución, resolviendo posteriormente las incógnitas mediante **sustitución regresiva (hacia atrás)** (cátedra; Burden & Faires, Sec. 6.1; Chapra & Canale, Sec. 9.2).

#### Fase 1: Eliminación hacia adelante (Triangulación)
Dada la matriz ampliada inicial $A^{(1)} = [A|b]$ de tamaño $n \times (n+1)$:
Para cada etapa de pivoteo $k = 1, 2, \dots, n-1$:
1. Se identifica el elemento pivote $a_{kk}^{(k)}$ en la diagonal. Se asume provisionalmente que $a_{kk}^{(k)} \ne 0$.
2. Para cada fila inferior $i = k+1, k+2, \dots, n$:
   - Se determina el **multiplicador gaussiano**:
     $$
     m_{ik} = \frac{a_{ik}^{(k)}}{a_{kk}^{(k)}}
     $$
   - Se efectúa la combinación lineal de filas $R_i \leftarrow R_i - m_{ik} R_k$:
     $$
     a_{ij}^{(k+1)} = a_{ij}^{(k)} - m_{ik} a_{kj}^{(k)}, \quad \text{para } j = k+1, \dots, n
     $$
     $$
     b_i^{(k+1)} = b_i^{(k)} - m_{ik} b_k^{(k)}
     $$
   - Por construcción, $a_{ik}^{(k+1)} = 0$, logrando anular todos los coeficientes subdiagonales de la columna $k$.

Al finalizar la etapa $n-1$, el sistema adopta la estructura triangular:
$$
\begin{pmatrix}
a_{11}^{(1)} & a_{12}^{(1)} & \dots & a_{1n}^{(1)} & \big| & b_1^{(1)} \\
0 & a_{22}^{(2)} & \dots & a_{2n}^{(2)} & \big| & b_2^{(2)} \\
\vdots & \vdots & \ddots & \vdots & \big| & \vdots \\
0 & 0 & \dots & a_{nn}^{(n)} & \big| & b_n^{(n)}
\end{pmatrix}
$$

#### Fase 2: Sustitución regresiva (Hacia atrás / Sustitución inversa)
Con la matriz triangularizada, las incógnitas se despejan recursivamente desde la última hasta la primera:
1. Para la incógnita $x_n$:
   $$
   x_n = \frac{b_n^{(n)}}{a_{nn}^{(n)}}
   $$
2. Para $i = n-1, n-2, \dots, 1$:
   $$
   x_i = \frac{b_i^{(i)} - \sum_{j=i+1}^n a_{ij}^{(i)} x_j}{a_{ii}^{(i)}}
   $$

### 2.2 Costo computacional y conteo de operaciones
El esfuerzo computacional de los algoritmos numéricos se cuantifica en operaciones de punto flotante (*flops*):
- **Fase de eliminación:**
  - Multiplicaciones y divisiones: $\sum_{k=1}^{n-1} (n-k)(n-k+2) = \frac{n^3}{3} + \frac{n^2}{2} - \frac{5n}{6} \approx \frac{n^3}{3}$.
  - Sumas y restas: $\sum_{k=1}^{n-1} (n-k)(n-k+1) = \frac{n^3}{3} - \frac{n}{3} \approx \frac{n^3}{3}$.
  - **Total de eliminación:** $\approx \frac{2}{3} n^3$ flops.
- **Fase de sustitución regresiva:**
  - Multiplicaciones/divisiones: $\frac{n^2+n}{2} \approx \frac{n^2}{2}$.
  - Sumas/restas: $\frac{n^2-n}{2} \approx \frac{n^2}{2}$.
  - **Total de sustitución:** $\approx n^2$ flops.

**Conclusión técnica:** La eliminación domina asintóticamente con un orden $O(n^3)$, mientras que la sustitución es un proceso subordinado de orden $O(n^2)$.

### 2.3 Propagación del error de redondeo y límites prácticos
El material de la cátedra de la UNNE establece una pauta empírica fundamental:
> *«En aritmética de precisión simple, el límite práctico para resolver sistemas satisfactoriamente mediante Gauss simple sin pivoteo es de 20 a 25 ecuaciones, debido al crecimiento exponencial y la propagación de los errores de redondeo».*

Los dos peligros operativos son:
1. **División por cero:** Si $a_{kk}^{(k)} = 0$, el multiplicador $m_{ik}$ no puede calcularse.
2. **Pivote muy pequeño:** Si $|a_{kk}^{(k)}| \ll |a_{ik}^{(k)}|$, el multiplicador $m_{ik}$ resulta gigantesco. Al multiplicar la fila pivote por dicho valor y restarla, los términos originales quedan eclipsados por la pérdida de dígitos significativos debida a la **cancelación sustractiva**.

### 2.4 Estrategias de pivoteo parcial y escalado
Para garantizar la estabilidad numérica se emplean técnicas de reordenamiento de renglones:
1. **Pivoteo parcial por renglón (Burden & Faires, Sec. 6.2; Chapra & Canale, Sec. 9.4):**
   En cada paso $k$, se localiza en la columna $k$ el elemento de mayor valor absoluto entre la diagonal y la última fila:
   $$
   |a_{pk}^{(k)}| = \max_{k \le i \le n} |a_{ik}^{(k)}|
   $$
   Si $p > k$, se intercambia el renglón $k$ con el renglón $p$: $R_k \leftrightarrow R_p$.  
   Esto fuerza a que todos los multiplicadores cumplan estrictamente:
   $$
   |m_{ik}| = \left| \frac{a_{ik}^{(k)}}{a_{kk}^{(k)}} \right| \le 1
   $$
   impidiendo que los errores de redondeo crezcan de manera descontrolada.
2. **Pivoteo escalado por renglones:**
   Se calcula un vector de escalas $s_i = \max_{1 \le j \le n} |a_{ij}|$ y se pivota seleccionando el renglón que maximiza el cociente relativo $\frac{|a_{ik}|}{s_i}$. Es indispensable cuando las ecuaciones presentan órdenes de magnitud muy dispares debido a la heterogeneidad de unidades físicas.

### 2.5 Ejemplo resuelto detallado (Benchmark de cátedra)
Tomado del Trabajo Práctico N° 4 de la UNNE (Ejercicio resuelto 5), resuelto con redondeo a 3 decimales:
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

**Etapa 1:** Pivote $a_{11} = 18{,}72$ (el mayor de la primera columna, no requiere intercambio).
- Multiplicador fila 2: $m_{21} = \frac{6{,}4}{18{,}72} = 0{,}34188$
  - $a_{22}' = 15{,}9 - 0{,}34188(8{,}2) = 13{,}097$
  - $a_{23}' = 7{,}18 - 0{,}34188(8{,}76) = 4{,}185$
  - $b_2' = 126{,}321 - 0{,}34188(121{,}280) = 84{,}858$
- Multiplicador fila 3: $m_{31} = \frac{5{,}22}{18{,}72} = 0{,}27885$
  - $a_{32}' = 6{,}4 - 0{,}27885(8{,}2) = 4{,}113$
  - $a_{33}' = 14{,}31 - 0{,}27885(8{,}76) = 11{,}867$
  - $b_3' = 118{,}522 - 0{,}27885(121{,}280) = 84{,}704$

Matriz tras la etapa 1:
$$
\left(\begin{array}{ccc|c}
18{,}72 & 8{,}2 & 8{,}76 & 121{,}280 \\
0 & 13{,}097 & 4{,}185 & 84{,}858 \\
0 & 4{,}113 & 11{,}867 & 84{,}704
\end{array}\right)
$$

**Etapa 2:** Pivote $a_{22}' = 13{,}097 > 4{,}113$.
- Multiplicador fila 3: $m_{32} = \frac{4{,}113}{13{,}097} = 0{,}31404$
  - $a_{33}'' = 11{,}867 - 0{,}31404(4{,}185) = 10{,}553$
  - $b_3'' = 84{,}704 - 0{,}31404(84{,}858) = 58{,}055$

Matriz triangular superior resultante:
$$
\left(\begin{array}{ccc|c}
18{,}72 & 8{,}2 & 8{,}76 & 121{,}280 \\
0 & 13{,}097 & 4{,}185 & 84{,}858 \\
0 & 0 & 10{,}553 & 58{,}055
\end{array}\right)
$$

**Sustitución regresiva:**
1. Despeje de $z$:
   $$
   10{,}553 z = 58{,}055 \implies z = \frac{58{,}055}{10{,}553} = 5{,}501
   $$
2. Despeje de $y$:
   $$
   13{,}097 y + 4{,}185(5{,}501) = 84{,}858 \implies y = \frac{84{,}858 - 23{,}022}{13{,}097} = 4{,}721
   $$
3. Despeje de $x$:
   $$
   18{,}72 x + 8{,}2(4{,}721) + 8{,}76(5{,}501) = 121{,}280 \implies x = \frac{121{,}280 - 38{,}712 - 48{,}189}{18{,}72} = 1{,}836
   $$

**Vector solución obtenido:**
$$
x^* = \begin{pmatrix} 1{,}836 \\ 4{,}721 \\ 5{,}501 \end{pmatrix}
$$

---

## 3. Método de Gauss-Jordan

### 3.1 Fundamento y diferencias operativas con Gauss
El método de eliminación de Gauss-Jordan es una variación algorítmica de la eliminación gaussiana.
**Diferencia esencial:** Mientras que Gauss simple anula únicamente los coeficientes subdiagonales dejando una matriz triangular, Gauss-Jordan normaliza la fila pivote dividiendo por $a_{kk}$ y **elimina los términos correspondientes en todos los demás renglones (tanto por debajo como por encima de la diagonal)** (cátedra; Burden & Faires, Sec. 6.1; Chapra & Canale, Sec. 9.7).

Como resultado de esta reducción completa:
- La matriz de coeficientes se transforma directamente en la **matriz identidad** $I$.
- **Se prescinde de la sustitución regresiva:** la solución del sistema se lee de forma directa en el vector de términos independientes transformado:
$$
[A|b] \overset{\text{Gauss-Jordan}}{\longrightarrow} [I | x]
$$

### 3.2 Costo computacional comparativo
Para la resolución de un sistema individual $Ax = b$, Gauss-Jordan requiere aproximadamente:
$$
\text{Flops}_{\text{Gauss-Jordan}} \approx \frac{n^3}{2} \text{ operaciones}
$$
En contraste, la eliminación gaussiana con sustitución regresiva requiere:
$$
\text{Flops}_{\text{Gauss}} \approx \frac{n^3}{3} + n^2 \approx \frac{n^3}{3} \text{ operaciones}
$$
**Veredicto:** Gauss-Jordan demanda aproximadamente un **50 % más de operaciones aritméticas** que la eliminación de Gauss convencional. Por este motivo, para resolver sistemas estándar de ecuaciones, se prefiere la combinación de triangulación gaussiana y sustitución regresiva o factorización LU.

### 3.3 Aplicación primordial: cálculo de la matriz inversa
La verdadera potencia práctica de Gauss-Jordan radica en el **cálculo sistemático de la matriz inversa $A^{-1}$**.
En lugar de orlar la matriz $A$ con un vector único $b$, se yuxtapone la matriz identidad completa $I$ de orden $n \times n$:
$$
[A \mid I]
$$
Al aplicar las operaciones elementales de reducción de Gauss-Jordan a toda la matriz rectangular extendida de tamaño $n \times 2n$:
$$
[A \mid I] \overset{\text{Gauss-Jordan}}{\longrightarrow} [I \mid A^{-1}]
$$
Esto equivale a resolver en paralelo los $n$ sistemas de ecuaciones lineales $A x_j = e_j$, donde $e_j$ son las columnas canónicas de la identidad.

### 3.4 Ejemplo ilustrado de reducción e inversión
En el Ejercicio resuelto 6 de la cátedra, aplicado al mismo sistema del benchmark de $18{,}72x + \dots$, el método normaliza cada fila pivote y anula las componentes fuera de la diagonal etapa por etapa, obteniendo:
$$
\begin{pmatrix}
1 & 0 & 0 & \big| & 1{,}82 \\
0 & 1 & 0 & \big| & 4{,}72 \\
0 & 0 & 1 & \big| & 5{,}50
\end{pmatrix}
$$
La solución coincide plenamente con Gauss sin requerir fase inversa de sustitución.
Asimismo, en el Ejercicio resuelto 10 de la cátedra (método de las potencias para autovalor mínimo), se aplica Gauss-Jordan sobre $[A|I]$ para invertir la matriz tridiagonal de coeficientes, produciendo con exactitud la matriz inversa $A^{-1}$ utilizada posteriormente en la iteración.

---

## 4. Descomposición LU

### 4.1 Motivación: múltiples vectores de términos independientes
En la modelación computacional de sistemas mecánicos, eléctricos o económicos, es muy frecuente enfrentarse a la resolución del sistema $Ax = b$ para **una matriz de coeficientes $A$ constante sujeta a múltiples vectores de carga o perturbación $b_1, b_2, \dots, b_p$** (cátedra; Burden & Faires, Sec. 6.5; Chapra & Canale, Cap. 10).

Si se utilizara la eliminación de Gauss convencional, cada nuevo vector $b_k$ exigiría repetir desde cero la triangulación completa de $A$, acarreando en cada instancia un costo de $O(n^3)$ operaciones.

**La solución conceptual de la descomposición LU:** Factorizar la matriz $A$ una única vez como el producto de dos matrices triangulares:
$$
A = L \cdot U
$$
donde:
- $L$ (*Lower*) es una matriz triangular inferior.
- $U$ (*Upper*) es una matriz triangular superior.

El costo computacional de $O(n^3)$ se abona una sola vez al descomponer $A$. Una vez obtenidas $L$ y $U$, la resolución para cualquier vector $b$ particular se realiza en dos fases sucesivas de sustitución que demandan únicamente $O(n^2)$ operaciones cada una.

### 4.2 Estrategia de resolución en dos pasos
El sistema original $A x = b$ se reescribe como:
$$
(L U) x = L (U x) = b
$$
Se define el vector auxiliar $y = U x$ y se resuelve el problema en dos etapas encadenadas:
1. **Paso 1 (Sustitución progresiva / hacia adelante):**
   $$
   L y = b \implies y
   $$
   Como $L$ es triangular inferior, este sistema se resuelve trivialmente desde $y_1$ hasta $y_n$ con costo $O(n^2)$.
2. **Paso 2 (Sustitución regresiva / hacia atrás):**
   $$
   U x = y \implies x
   $$
   Como $U$ es triangular superior y el vector $y$ ya es conocido, las incógnitas finales $x$ se obtienen mediante sustitución regresiva desde $x_n$ hasta $x_1$ con costo $O(n^2)$.

### 4.3 Variantes clásicas: Doolittle, Crout y Cholesky
Dado que el producto $LU$ contiene $n^2 + n$ incógnitas para los $n^2$ elementos de $A$, se deben fijar $n$ restricciones algebraicas:
1. **Factorización de Doolittle:**
   - Fija la diagonal de $L$ en unos: $l_{ii} = 1$ para todo $i$.
   - $L$ es una matriz triangular inferior unitaria.
   - **Vínculo directo con Gauss:** La matriz $U$ es exactamente la matriz triangular superior resultante de la eliminación gaussiana simple sobre $A$, y los coeficientes subdiagonales $l_{ik}$ de $L$ son idénticos a los **multiplicadores de Gauss** $m_{ik} = \frac{a_{ik}}{a_{kk}}$.
2. **Factorización de Crout:**
   - Fija la diagonal de $U$ en unos: $u_{ii} = 1$ para todo $i$.
   - $U$ es triangular superior unitaria y los pivotes se concentran en la diagonal de $L$.
3. **Factorización de Cholesky ($A = L L^T$):**
   - Aplicable exclusivamente a matrices **simétricas y definidas positivas** ($A = A^T$ y $x^T A x > 0 \; \forall x \ne 0$).
   - Al ser $U = L^T$, no se requiere almacenar $U$.
   - Fórmulas de cálculo:
     $$
     l_{ii} = \sqrt{a_{ii} - \sum_{k=1}^{i-1} l_{ik}^2}, \qquad l_{ji} = \frac{a_{ji} - \sum_{k=1}^{i-1} l_{jk} l_{ik}}{l_{ii}} \quad (j > i)
     $$
   - **Ventaja:** Demanda la mitad de almacenamiento y aproximadamente la mitad de operaciones que Doolittle ($\approx n^3/6$ multiplicaciones), siendo incondicionalmente estable sin necesidad de pivoteo.

### 4.4 Ejemplo resuelto paso a paso (TP4)
Tomado del Trabajo Práctico N° 4 de la UNNE (Ejercicio resuelto 7):
$$
\begin{cases}
4 x_1 - 2 x_2 + x_3 = 11 \\
20 x_1 - 7 x_2 + 12 x_3 = 70 \\
-8 x_1 + 13 x_2 + 17 x_3 = 17
\end{cases}
$$
Matriz de coeficientes y vector de términos independientes:
$$
A = \begin{pmatrix}
4 & -2 & 1 \\
20 & -7 & 12 \\
-8 & 13 & 17
\end{pmatrix}, \qquad
b = \begin{pmatrix} 11 \\ 70 \\ 17 \end{pmatrix}
$$

#### Paso 1: Factorización $A = LU$ (Esquema de Doolittle)
Aplicamos eliminación gaussiana sobre $A$ preservando los factores multiplicadores:
- **Etapa 1:** Pivote $a_{11} = 4$.
  - Multiplicador fila 2: $l_{21} = \frac{20}{4} = 5$.  
    Fila 2: $-7 - 5(-2) = 3; \quad 12 - 5(1) = 7$.
  - Multiplicador fila 3: $l_{31} = \frac{-8}{4} = -2$.  
    Fila 3: $13 - (-2)(-2) = 9; \quad 17 - (-2)(1) = 19$.
- **Etapa 2:** Pivote $a_{22}' = 3$.
  - Multiplicador fila 3: $l_{32} = \frac{9}{3} = 3$.  
    Fila 3: $19 - 3(7) = -2$.

Se obtienen las matrices $U$ y $L$:
$$
U = \begin{pmatrix}
4 & -2 & 1 \\
0 & 3 & 7 \\
0 & 0 & -2
\end{pmatrix}, \qquad
L = \begin{pmatrix}
1 & 0 & 0 \\
5 & 1 & 0 \\
-2 & 3 & 1
\end{pmatrix}
$$
Verificación inmediata: $L \cdot U = A$.

#### Paso 2: Sustitución progresiva ($L y = b$)
$$
\begin{pmatrix}
1 & 0 & 0 \\
5 & 1 & 0 \\
-2 & 3 & 1
\end{pmatrix}
\begin{pmatrix} y_1 \\ y_2 \\ y_3 \end{pmatrix}
= \begin{pmatrix} 11 \\ 70 \\ 17 \end{pmatrix}
$$
- $y_1 = 11$.
- $5 y_1 + y_2 = 70 \implies y_2 = 70 - 5(11) = 15$.
- $-2 y_1 + 3 y_2 + y_3 = 17 \implies y_3 = 17 + 2(11) - 3(15) = 17 + 22 - 45 = -6$.
$$
y = \begin{pmatrix} 11 \\ 15 \\ -6 \end{pmatrix}
$$

#### Paso 3: Sustitución regresiva ($U x = y$)
$$
\begin{pmatrix}
4 & -2 & 1 \\
0 & 3 & 7 \\
0 & 0 & -2
\end{pmatrix}
\begin{pmatrix} x_1 \\ x_2 \\ x_3 \end{pmatrix}
= \begin{pmatrix} 11 \\ 15 \\ -6 \end{pmatrix}
$$
- $-2 x_3 = -6 \implies x_3 = 3$.
- $3 x_2 + 7(3) = 15 \implies 3 x_2 = 15 - 21 = -6 \implies x_2 = -2$.
- $4 x_1 - 2(-2) + 3 = 11 \implies 4 x_1 = 11 - 4 - 3 = 4 \implies x_1 = 1$.

**Solución final del sistema:**
$$
x = \begin{pmatrix} 1 \\ -2 \\ 3 \end{pmatrix}
$$

---

## 5. Método de Jacobi

### 5.1 Fundamento y formulación por componentes
El método de Jacobi es el método iterativo básico para sistemas cuadrados $Ax = b$ de orden $n$.
**Idea central:** Se despeja la incógnita de la diagonal $x_i$ de la ecuación $i$, suponiendo que ningún coeficiente diagonal es nulo ($a_{ii} \ne 0$).

Para calcular el vector de la iteración $k+1$, el algoritmo utiliza **únicamente los valores provenientes de la iteración previa $k$**:
$$
x_i^{(k+1)} = \frac{1}{a_{ii}} \left( b_i - \sum_{\substack{j=1 \\ j \ne i}}^n a_{ij} x_j^{(k)} \right), \quad i = 1, 2, \dots, n
$$

### 5.2 Descomposición matricial y matriz de iteración
Se descompone aditivamente la matriz $A$ en:
$$
A = D - L_{\text{sub}} - U_{\text{sub}}
$$
donde:
- $D = \text{diag}(a_{11}, a_{22}, \dots, a_{nn})$.
- $-L_{\text{sub}}$ es la porción triangular inferior estricta.
- $-U_{\text{sub}}$ es la porción triangular superior estricta.

Sustituyendo en $Ax = b$:
$$
(D - L_{\text{sub}} - U_{\text{sub}}) x = b \implies D x = (L_{\text{sub}} + U_{\text{sub}}) x + b
$$
Multiplicando por $D^{-1}$:
$$
x^{(k+1)} = D^{-1} (L_{\text{sub}} + U_{\text{sub}}) x^{(k)} + D^{-1} b
$$
Definiendo la **matriz de iteración de Jacobi** $T_J$ y el vector constante $c_J$:
$$
T_J = D^{-1} (L_{\text{sub}} + U_{\text{sub}}), \qquad c_J = D^{-1} b
$$
La recurrencia se sintetiza como:
$$
x^{(k+1)} = T_J x^{(k)} + c_J
$$

### 5.3 Requerimientos de memoria y potencial para paralelización
- **Almacenamiento:** Requiere preservar en memoria dos copias íntegras del vector incógnita ($x^{(k)}$ y $x^{(k+1)}$), ya que ninguna componente nueva puede sobreescribir a una anterior durante la ronda de cálculo.
- **Paralelismo:** Al no existir dependencia entre las componentes de la etapa $k+1$, todas las actualizaciones pueden calcularse simultáneamente en procesadores multinúcleo o placas gráficas (GPU).

### 5.4 Condiciones de convergencia y radio espectral
1. **Condición suficiente (Diagonal dominante estricta):**
   Si la matriz $A$ es estrictamente diagonalmente dominante por renglones:
   $$
   |a_{ii}| > \sum_{\substack{j=1 \\ j \ne i}}^n |a_{ij}|, \quad \forall i = 1, \dots, n
   $$
   el método de Jacobi converge para **cualquier vector inicial $x^{(0)}$** (Burden & Faires, Teorema 7.21).
2. **Condición necesaria y suficiente:**
   La sucesión converge si y solo si el **radio espectral** de la matriz de iteración satisface:
   $$
   \rho(T_J) = \max_{1 \le i \le n} |\lambda_i(T_J)| < 1
   $$

---

## 6. Método de Gauss-Seidel

### 6.1 Fundamento y formulación matemática
El método de Gauss-Seidel nace como una optimización natural sobre el esquema de Jacobi.
**Por qué surge:** Cuando el algoritmo evalúa la componente $x_i^{(k+1)}$, ya se han calculado previamente las componentes $x_1^{(k+1)}, \dots, x_{i-1}^{(k+1)}$ de esa misma iteración. Es más eficiente emplear de inmediato estos valores actualizados en lugar de los valores viejos de la etapa anterior (cátedra; Burden & Faires, Sec. 7.3; Chapra & Canale, Sec. 11.2).

#### Formulación por componentes
$$
x_i^{(k+1)} = \frac{1}{a_{ii}} \left( b_i - \sum_{j=1}^{i-1} a_{ij} x_j^{(k+1)} - \sum_{j=i+1}^n a_{ij} x_j^{(k)} \right), \quad i = 1, 2, \dots, n
$$

#### Formulación matricial
A partir de $A = D - L_{\text{sub}} - U_{\text{sub}}$:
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
La relación de recurrencia queda:
$$
x^{(k+1)} = T_{GS} x^{(k)} + c_{GS}
$$

### 6.2 Ventajas computacionales y velocidad frente a Jacobi
1. **Ahorro de memoria:** Solo requiere un vector de tamaño $n$ en memoria. Cada nuevo valor calculado sobreescribe inmediatamente la posición correspondiente.
2. **Mayor rapidez de convergencia:** Por el Teorema de Stein-Rosenberg, si los elementos no diagonales de $A$ son de signo constante, entonces:
   $$
   \rho(T_{GS}) \approx [\rho(T_J)]^2 < \rho(T_J) < 1
   $$
   lo que implica que Gauss-Seidel converge aproximadamente al **doble de velocidad** que Jacobi.

### 6.3 Criterios de convergencia y condiciones suficientes
- **Condición suficiente de diagonal dominante:** Si $A$ es estrictamente diagonal dominante por renglones, Gauss-Seidel converge para cualquier $x^{(0)}$.
- **Condición suficiente de simetría y positividad (Teorema de Ostrowski-Reich):** Si $A$ es simétrica y definida positiva, Gauss-Seidel converge incondicionalmente para cualquier vector inicial.

### 6.4 Criterios de parada y tolerancia del error
Las iteraciones se suspenden cuando el cambio entre aproximaciones sucesivas es inferior a una tolerancia prefijada $\varepsilon$:
- **Error absoluto por componentes:**
  $$
  |x_i^{(k+1)} - x_i^{(k)}| < \varepsilon, \quad \forall i
  $$
- **Norma vectorial máxima:**
  $$
  \|x^{(k+1)} - x^{(k)}\_\infty = \max_{1 \le i \le n} |x_i^{(k+1)} - x_i^{(k)}| < \varepsilon
  $$
- **Error relativo porcentual aproximado (Chapra & Canale):**
  $$
  \varepsilon_{a,i} = \left| \frac{x_i^{(k+1)} - x_i^{(k)}}{x_i^{(k+1)}} \right| \times 100\% < \varepsilon_s
  $$

### 6.5 Extensión técnica: Sobre-relajación sucesiva (SOR) [complemento]
Para acelerar la convergencia en sistemas de gran escala, se pondera el valor nuevo con el anterior mediante un factor de relajación $\omega \in (0, 2)$:
$$
x_i^{(k+1)} = (1 - \omega) x_i^{(k)} + \frac{\omega}{a_{ii}} \left( b_i - \sum_{j=1}^{i-1} a_{ij} x_j^{(k+1)} - \sum_{j=i+1}^n a_{ij} x_j^{(k)} \right)
$$
Con $\omega = 1$ se obtiene Gauss-Seidel; con $1 < \omega < 2$ (sobre-relajación) se acelera notablemente la solución de sistemas derivados de ecuaciones diferenciales elípticas.

### 6.6 Ejemplo resuelto completo de iteración (TP4)
Tomado del Trabajo Práctico N° 4 (Ejercicio resuelto 8):
$$
\begin{cases}
18{,}72 x + 8{,}2 y + 8{,}76 z = 121{,}280 \\
6{,}4 x + 15{,}9 y + 7{,}18 z = 126{,}321 \\
5{,}22 x + 6{,}4 y + 14{,}31 z = 118{,}522
\end{cases}
$$

#### 1. Verificación previa de convergencia
- Fila 1: $18{,}72 > 8{,}2 + 8{,}76 = 16{,}96$  (Cumple)
- Fila 2: $15{,}9 > 6{,}4 + 7{,}18 = 13{,}58$  (Cumple)
- Fila 3: $14{,}31 > 5{,}22 + 6{,}4 = 11{,}62$  (Cumple)
La matriz es estrictamente diagonal dominante. La convergencia está garantizada.

#### 2. Ecuaciones de recurrencia de Gauss-Seidel
$$
\begin{cases}
x^{(k+1)} = \dfrac{121{,}280 - 8{,}2 y^{(k)} - 8{,}76 z^{(k)}}{18{,}72} \\[1em]
y^{(k+1)} = \dfrac{126{,}321 - 6{,}4 x^{(k+1)} - 7{,}18 z^{(k)}}{15{,}9} \\[1em]
z^{(k+1)} = \dfrac{118{,}522 - 5{,}22 x^{(k+1)} - 6{,}4 y^{(k+1)}}{14{,}31}
\end{cases}
$$

#### 3. Progresión de iteraciones (partiendo de $x^{(0)} = y^{(0)} = z^{(0)} = 1$)
- **Iteración 1:**
  - $x^{(1)} = \frac{121{,}280 - 8{,}2(1) - 8{,}76(1)}{18{,}72} = 5{,}573$
  - $y^{(1)} = \frac{126{,}321 - 6{,}4(5{,}573) - 7{,}18(1)}{15{,}9} = 5{,}250$
  - $z^{(1)} = \frac{118{,}522 - 5{,}22(5{,}573) - 6{,}4(5{,}250)}{14{,}31} = 3{,}902$
- **Iteración 2:**
  - $x^{(2)} = 2{,}353, \quad y^{(2)} = 5{,}236, \quad z^{(2)} = 5{,}082$
- **Iteración 3:**
  - $x^{(3)} = 1{,}807, \quad y^{(3)} = 4{,}922, \quad z^{(3)} = 5{,}422$
- **Iteración 4:**
  - $x^{(4)} = 1{,}785, \quad y^{(4)} = 4{,}778, \quad z^{(4)} = 5{,}494$
- **Iteración 5:**
  - $x^{(5)} = 1{,}815, \quad y^{(5)} = 4{,}733, \quad z^{(5)} = 5{,}504$
- **Iteración 6:**
  - $x^{(6)} = 1{,}830, \quad y^{(6)} = 4{,}723, \quad z^{(6)} = 5{,}503$
  - Errores de cambio: $E_x = 0{,}015$, $E_y = 0{,}010$, $E_z = 0{,}001$.
- **Iteración 7:**
  - $x^{(7)} = 1{,}835, \quad y^{(7)} = 4{,}721, \quad z^{(7)} = 5{,}502$
  - Errores de cambio: $E_x = 0{,}005$, $E_y = 0{,}002$, $E_z = 0{,}001$.

**Conclusión:** El vector obtenido ($1{,}835; 4{,}721; 5{,}502$) coincide con los resultados exactos de Gauss y Gauss-Jordan dentro de la tolerancia de redondeo.

---

## 7. Sistemas homogéneos. Discusión

### 7.1 Definición y estructura
Un sistema lineal es **homogéneo** si todos sus términos independientes son simultáneamente nulos:
$$
A x = 0
$$
En forma desarrollada para un sistema cuadrado de orden $n$:
$$
\begin{cases}
a_{11} x_1 + a_{12} x_2 + \dots + a_{1n} x_n = 0 \\
a_{21} x_1 + a_{22} x_2 + \dots + a_{2n} x_n = 0 \\
\vdots \\
a_{n1} x_1 + a_{n2} x_2 + \dots + a_{nn} x_n = 0
\end{cases}
$$

### 7.2 Solución trivial frente a soluciones no triviales
Los sistemas homogéneos presentan propiedades fundamentales que los distinguen de los no homogéneos:
1. **Compatibilidad garantizada:** Un sistema homogéneo **nunca es incompatible**. El vector nulo $x_1 = x_2 = \dots = x_n = 0$ siempre satisface las ecuaciones y se denomina **solución trivial**.
2. **Existencia de soluciones no triviales:**
   En métodos computacionales e ingeniería, la solución trivial carece de utilidad física (significa que la estructura no vibra, el circuito no tiene corriente, o la columna no se pandea). Interesa hallar **soluciones no triviales** ($x \ne 0$).
   - Por Rouché-Frobenius, $\text{rg}(A) = \text{rg}([A|0]) = r$.
   - **Si $r = n$ ($\det(A) \ne 0$):** El sistema es compatible determinado; la **única solución es la trivial**.
   - **Si $r < n$ ($\det(A) = 0$):** El sistema es compatible indeterminado; existen **infinitas soluciones no triviales**.

### 7.3 Espacio de soluciones y dimensión del núcleo (kernel)
El conjunto solución de $Ax = 0$ forma un subespacio vectorial denominado **núcleo o espacio nulo** $\ker(A)$:
$$
\dim(\ker(A)) = n - r
$$
- Si $r = n-1$, hay 1 grado de libertad: fijando una variable libre (por ejemplo $x_n = 1$), todas las demás quedan determinadas unívocamente. El espacio solución es una recta que atraviesa el origen.
- Si $r = n-2$, hay 2 grados de libertad: se deben asignar valores a 2 variables libres. El espacio solución es un plano bidimensional.

---

## 8. Autovalores

### 8.1 Planteo matemático del problema
Dada una matriz cuadrada $A \in \mathbb{R}^{n \times n}$, un escalar $\lambda$ es un **autovalor (valor propio o eigenvalor)** si existe un vector no nulo $x \ne 0$ tal que:
$$
A x = \lambda x \iff (A - \lambda I) x = 0
$$

### 8.2 Significado geométrico y físico en ingeniería
- **Geométricamente:** La transformación lineal $A$ mapea el autovector $x$ en un múltiplo escalar de sí mismo, preservando exactamente su dirección en el espacio.
- **Física e ingeniería (Chapra & Canale, Cap. 27):**
  - **Frecuencias naturales de vibración:** En estructuras mecánicas y edificios, los autovalores representan las frecuencias angulares naturales $\omega^2 = \lambda$. Si una excitación sísmica o de viento coincide con una frecuencia propia, ocurre **resonancia destructiva**.
  - **Estabilidad elástica y pandeo:** En columnas sometidas a compresión axial, los autovalores definen las cargas críticas de pandeo de Euler bajo las cuales la estructura pierde su estabilidad.

### 8.3 Propiedades algebraicas: traza y determinante
1. **Traza:** La suma de todos los autovalores es igual a la traza de la matriz:
   $$
   \sum_{i=1}^n \lambda_i = \text{tr}(A) = \sum_{i=1}^n a_{ii}
   $$
2. **Determinante:** El producto de todos los autovalores es igual al determinante:
   $$
   \prod_{i=1}^n \lambda_i = \det(A)
   $$
3. Si $A$ es invertible y tiene autovalor $\lambda$, la matriz inversa $A^{-1}$ tiene como autovalor a $\frac{1}{\lambda}$ con el mismo autovector.

---

## 9. Ecuación característica

### 9.1 Deducción a partir de la condición de singularidad
El problema de autovalores $(A - \lambda I) x = 0$ constituye un sistema homogéneo donde la incógnita $\lambda$ aparece en la diagonal.  
Para que existan soluciones no triviales $x \ne 0$, la matriz de coeficientes debe ser singular:
$$
P(\lambda) = \det(A - \lambda I) = 0
$$
Esta expresión es la **ecuación característica**, y el determinante desarrollado $P(\lambda)$ es el **polinomio característico** de la matriz $A$.

### 9.2 Polinomio característico y multiplicidades algebraica y geométrica
- $P(\lambda)$ es un polinomio de grado $n$ en $\lambda$:
  $$
  (-1)^n \lambda^n + c_{n-1} \lambda^{n-1} + \dots + c_1 \lambda + c_0 = 0
  $$
- Posee exactamente $n$ raíces (reales o complejas) según el Teorema Fundamental del Álgebra.
- **Multiplicidad algebraica ($m_a$):** Número de veces que una raíz $\lambda_i$ se repite como cero del polinomio.
- **Multiplicidad geométrica ($m_g$):** Dimensión del autoespacio asociado $\dim(\ker(A - \lambda_i I)) = n - \text{rg}(A - \lambda_i I)$, cumpliéndose siempre $1 \le m_g \le m_a$.

### 9.3 Localización preliminar: Teorema de los Círculos de Gershgorin
**Burden & Faires** (Sec. 9.1, Teorema 9.1) presenta este criterio para acotar la ubicación de los autovalores en el plano complejo:
Para cada fila $i = 1, \dots, n$, se define el círculo cerrado:
$$
R_i = \left\{ z \in \mathbb{C} : |z - a_{ii}| \le \sum_{\substack{j=1 \\ j \ne i}}^n |a_{ij}| \right\}
$$
El espectro completo de autovalores de $A$ está contenido en la unión de los $n$ círculos: $\sigma(A) \subset \bigcup_{i=1}^n R_i$.

---

## 10. Autovectores

### 10.1 Definición, autoespacios y determinación operativa
Para cada autovalor particular $\lambda_k$, se denomina **autovector asociado** a cualquier vector no nulo $v_k \ne 0$ que satisface:
$$
(A - \lambda_k I) v_k = 0
$$
El conjunto de todos los vectores que satisfacen esta condición forma el subespacio propio o **autoespacio** $E_{\lambda_k}$.

**Procedimiento operativo de cálculo:**
1. Se reemplaza $\lambda_k$ en la matriz $(A - \lambda_k I)$.
2. Dado que $\det(A - \lambda_k I) = 0$, al triangular mediante eliminación de Gauss aparecerá al menos una fila completa de ceros.
3. Se selecciona una variable como incógnita libre (por ejemplo $x_n = 1$ o $x_n = -1$) y se despejan las restantes variables mediante sustitución regresiva.

### 10.2 Métodos de normalización
Como cualquier múltiplo escalar no nulo de un autovector sigue siendo autovector, se normalizan para facilitar su uso:
1. **Normalización por componente máxima:** Se divide por la componente de mayor módulo, fijando el valor máximo en 1:
   $$
   v_{\text{norm}} = \frac{v}{\max_i |v_i|}
   $$
2. **Normalización euclidiana:** Se divide por la norma 2, produciendo un vector unitario:
   $$
   v_{\text{unit}} = \frac{v}{\sqrt{v^T v}}
   $$

### 10.3 Propiedad de ortogonalidad en matrices simétricas
Si la matriz $A$ es **simétrica real** ($A = A^T$):
1. Todos sus autovalores son estrictamente reales.
2. Los autovectores correspondientes a autovalores distintos son **mutuamente ortogonales**:
   $$
   \lambda_i \ne \lambda_j \implies v_i^T v_j = 0
   $$
Esta propiedad permite diagonalizar la matriz mediante una transformación ortogonal $Q^T A Q = \Lambda$, desacoplando sistemas complejos en modos independientes.

---

## 11. Método de Faddeev-Leverrier

### 11.1 Fundamento y ventajas operativas
El método de Faddeev-Leverrier es un algoritmo algebraico directo que resuelve dos problemas mayores simultáneamente:
1. Calcula todos los coeficientes del polinomio característico **sin desarrollar determinantes simbólicos ni cofactores con variables algebraicas**.
2. Obtiene de manera automática la **matriz inversa $A^{-1}$** como subproducto final del cómputo.
Es aplicable a matrices cuadradas de orden $n$, tanto simétricas como asimétricas (cátedra UNNE).

### 11.2 Algoritmo recursivo de matrices auxiliares y trazas
Para una matriz $A$ de orden $n \times n$, se calculan de forma recursiva pares de matrices auxiliares $B_k$ y coeficientes escalares $b_k$ ($k = 1, \dots, n$):

- **Paso 1:**
  $$
  B_1 = A, \qquad b_1 = \text{tr}(B_1)
  $$
- **Paso 2:**
  $$
  B_2 = A(B_1 - b_1 I), \qquad b_2 = \frac{1}{2} \text{tr}(B_2)
  $$
- **Paso 3:**
  $$
  B_3 = A(B_2 - b_2 I), \qquad b_3 = \frac{1}{3} \text{tr}(B_3)
  $$
- **Paso general $k$:**
  $$
  B_k = A(B_{k-1} - b_{k-1} I), \qquad b_k = \frac{1}{k} \text{tr}(B_k)
  $$
- **Paso final $n$:**
  $$
  B_n = A(B_{n-1} - b_{n-1} I), \qquad b_n = \frac{1}{n} \text{tr}(B_n)
  $$

### 11.3 Polinomio característico y verificación de Cayley-Hamilton
Los escalares $b_k$ constituyen los coeficientes del polinomio característico:
$$
\lambda^n - b_1 \lambda^{n-1} - b_2 \lambda^{n-2} - \dots - b_{n-1} \lambda - b_n = 0
$$

**Comprobación interna del cálculo:**
Por el Teorema de Cayley-Hamilton, la última matriz auxiliar debe satisfacer exactamente:
$$
B_n - b_n I = 0 \quad (\text{matriz nula})
$$
Esta igualdad sirve como verificación matemática rigurosa contra errores de cálculo.

### 11.4 Obtención automática de la matriz inversa
Si el determinante $b_n \ne 0$, la matriz inversa $A^{-1}$ se obtiene directamente de la penúltima matriz auxiliar:
$$
A^{-1} = \frac{1}{b_n} (B_{n-1} - b_{n-1} I)
$$

### 11.5 Ejemplo resuelto paso a paso (Cátedra UNNE)
Tomado del Trabajo Práctico N° 4 (Ejercicio resuelto 9):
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
\implies b_1 = \text{tr}(B_1) = 3 + 0 + 3 = 6
$$

#### 2. Cálculo de $B_2$ y $b_2$:
$$
B_1 - b_1 I = \begin{pmatrix}
-3 & 2 & 4 \\
2 & -6 & 2 \\
4 & 2 & -3
\end{pmatrix}
$$
Multiplicando por $A$:
$$
B_2 = A (B_1 - b_1 I) = \begin{pmatrix}
11 & 2 & 4 \\
2 & 8 & 2 \\
4 & 2 & 11
\end{pmatrix}
\implies b_2 = \frac{1}{2} \text{tr}(B_2) = \frac{11+8+11}{2} = 15
$$

#### 3. Cálculo de $B_3$ y $b_3$:
$$
B_2 - b_2 I = \begin{pmatrix}
-4 & 2 & 4 \\
2 & -7 & 2 \\
4 & 2 & -4
\end{pmatrix}
$$
Multiplicando por $A$:
$$
B_3 = A (B_2 - b_2 I) = \begin{pmatrix}
8 & 0 & 0 \\
0 & 8 & 0 \\
0 & 0 & 8
\end{pmatrix}
\implies b_3 = \frac{1}{3} \text{tr}(B_3) = \frac{24}{3} = 8
$$

**Control de Cayley-Hamilton:** $B_3 - b_3 I = 8I - 8I = 0$ (Verificado).

#### 4. Polinomio característico y autovalores:
$$
\lambda^3 - 6 \lambda^2 - 15 \lambda - 8 = 0
$$
- Por Regla de Descartes y tanteos (articulación con Tema 3):  
  $f(8) = 8^3 - 6(8^2) - 15(8) - 8 = 512 - 384 - 120 - 8 = 0$.
  **Autovalor dominante:** $\lambda_1 = 8$.

#### 5. Autovector asociado a $\lambda = 8$:
Sustituyendo en $(A - 8I) x = 0$:
$$
\begin{pmatrix}
-5 & 2 & 4 \\
2 & -8 & 2 \\
4 & 2 & -5
\end{pmatrix}
\begin{pmatrix} x_1 \\ x_2 \\ x_3 \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \\ 0 \end{pmatrix}
$$
Reduciendo por Gauss:
$$
\begin{cases}
-5 x_1 + 2 x_2 + 4 x_3 = 0 \\
-7{,}2 x_2 + 3{,}6 x_3 = 0
\end{cases}
$$
Fijando $x_3 = -1$:
- $x_2 = \frac{3{,}6(-1)}{7{,}2} = -0{,}5$.
- $-5 x_1 + 2(-0{,}5) + 4(-1) = 0 \implies x_1 = -1$.
**Autovector asociado:** $v = (-1, -0{,}5, -1)^T$, o normalizado $v_{\text{norm}} = (1, 0{,}5, 1)^T$.

#### 6. Matriz inversa $A^{-1}$:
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

### 12.1 Deducción matemática y principio del autovalor dominante
El método de las potencias es un algoritmo iterativo diseñado para aproximar el **autovalor dominante** (aquel con mayor valor absoluto $|\lambda_1| > |\lambda_2| \ge \dots$) y su autovector asociado sin calcular raíces de polinomios.

**Deducción analítica (Burden & Faires, Sec. 9.3; Chapra & Canale, Sec. 27.2.5):**
Sea $A$ diagonalizable con autovectores base $\{v_1, \dots, v_n\}$. Un vector inicial arbitrario se expresa como:
$$
x^{(0)} = c_1 v_1 + c_2 v_2 + \dots + c_n v_n, \quad \text{con } c_1 \ne 0
$$
Multiplicando $k$ veces por $A$:
$$
A^k x^{(0)} = c_1 \lambda_1^k v_1 + \sum_{j=2}^n c_j \lambda_j^k v_j = \lambda_1^k \left[ c_1 v_1 + \sum_{j=2}^n c_j \left( \frac{\lambda_j}{\lambda_1} \right)^k v_j \right]
$$
Como $|\lambda_1| > |\lambda_j|$, cuando $k \to \infty$, los cocientes $\left( \frac{\lambda_j}{\lambda_1} \right)^k \to 0$. Por ende:
$$
A^k x^{(0)} \approx c_1 \lambda_1^k v_1
$$
El vector iterado se alinea inexorablemente con el autovector dominante $v_1$.

### 12.2 Algoritmo numérico con escalamiento
Para impedir desbordamiento numérico (*overflow* o *underflow*), en cada paso se divide el vector por su componente de mayor valor absoluto:
1. $y^{(k+1)} = A x^{(k)}$.
2. $c_{k+1} = y_p^{(k+1)}$ donde $|y_p^{(k+1)}| = \|y^{(k+1)}\|_\infty$.
3. $x^{(k+1)} = \frac{y^{(k+1)}}{c_{k+1}}$.
4. El factor $c_{k+1}$ converge a $\lambda_1$, y $x^{(k+1)}$ al autovector dominante normalizado.

### 12.3 Aceleración por Cociente de Rayleigh (matrices simétricas)
Para matrices simétricas reales, **Burden & Faires** (Sec. 9.3, Algoritmo 9.2) demuestra que la aproximación más exacta del autovalor viene dada por el **Cociente de Rayleigh**:
$$
\mu^{(k)} = \frac{(x^{(k)})^T A x^{(k)}}{(x^{(k)})^T x^{(k)}}
$$
el cual converge con el doble de rapidez ($O(|\lambda_2/\lambda_1|^{2k})$) en comparación con el factor de escala estándar.

### 12.4 Método de las potencias inversas para autovalor mínimo
Para calcular el autovalor más pequeño en magnitud $\lambda_n$:
- Los autovalores de $A^{-1}$ son $\frac{1}{\lambda_i}$.
- El autovalor dominante de $A^{-1}$ es $\frac{1}{\lambda_n}$.
- **Procedimiento:** Se aplica el método de las potencias sobre $A^{-1}$. Al converger al factor de escala máximo $c_{\text{final}}$, el autovalor mínimo es:
  $$
  \lambda_n = \frac{1}{c_{\text{final}}}
  $$

### 12.5 Tasa de convergencia y precauciones prácticas
1. **Velocidad de convergencia:** La convergencia es lineal y su ritmo viene gobernado por el cociente $\left|\frac{\lambda_2}{\lambda_1}\right|$. Si $|\lambda_2| \approx |\lambda_1|$, la convergencia es lenta y conviene aplicar aceleración $\Delta^2$ de Aitken.
2. **Ortogonalidad accidental:** Si $x^{(0)}$ fuera ortogonal a $v_1$ ($c_1 = 0$), en computación real los errores de redondeo reintroducen una componente en $v_1$, restaurando la convergencia.
3. **Autovalores dominantes complejos o simétricos:** Si existen autovalores tales que $\lambda_1 = -\lambda_2$, la sucesión oscila sin converger.

### 12.6 Ejemplo resuelto completo: autovalor máximo y mínimo (TP4 / Chapra)
Tomado del Trabajo Práctico N° 4 (Ejercicio resuelto 10) y Chapra & Canale (Ejemplos 27.7 y 27.8):
$$
A = \begin{pmatrix}
3{,}556 & -1{,}778 & 0 \\
-1{,}778 & 3{,}556 & -1{,}778 \\
0 & -1{,}778 & 3{,}556
\end{pmatrix}
$$

#### Parte a): Autovalor máximo
Vector inicial $x^{(0)} = (1, 1, 1)^T$.
- **Iteración 1:**
  $$
  y^{(1)} = A x^{(0)} = \begin{pmatrix} 1{,}778 \\ 0 \\ 1{,}778 \end{pmatrix} = 1{,}778 \begin{pmatrix} 1 \\ 0 \\ 1 \end{pmatrix}
  $$
- **Iteración 2:**
  $$
  y^{(2)} = A x^{(1)} = \begin{pmatrix} 3{,}556 \\ -3{,}556 \\ 3{,}556 \end{pmatrix} = 3{,}556 \begin{pmatrix} 1 \\ -1 \\ 1 \end{pmatrix} \implies E_a = 50\%
  $$
- **Iteración 3:**
  $$
  y^{(3)} = A x^{(2)} = \begin{pmatrix} 5{,}334 \\ -7{,}112 \\ 5{,}334 \end{pmatrix} = -7{,}112 \begin{pmatrix} -0{,}75 \\ 1 \\ -0{,}75 \end{pmatrix}
  $$
- **Iteración 4:**
  $$
  y^{(4)} = A x^{(3)} = \begin{pmatrix} -4{,}445 \\ 6{,}223 \\ -4{,}445 \end{pmatrix} = 6{,}223 \begin{pmatrix} -0{,}714 \\ 1 \\ -0{,}714 \end{pmatrix}
  $$
- **Iteración 5:**
  $$
  y^{(5)} = A x^{(4)} = \begin{pmatrix} -4{,}317 \\ 6{,}095 \\ -4{,}317 \end{pmatrix} = 6{,}095 \begin{pmatrix} -0{,}708 \\ 1 \\ -0{,}708 \end{pmatrix} \implies E_a = 2\%
  $$
**Autovalor máximo:** $\lambda_{\max} \approx 6{,}095$.  
**Autovector asociado:** $v_{\max} \approx (-0{,}708; 1; -0{,}708)^T$.

#### Parte b): Autovalor mínimo (Potencias Inversas)
Matriz inversa calculada por Gauss-Jordan:
$$
A^{-1} = \begin{pmatrix}
0{,}422 & 0{,}281 & 0{,}140 \\
0{,}281 & 0{,}563 & 0{,}281 \\
0{,}140 & 0{,}281 & 0{,}422
\end{pmatrix}
$$
Iteración de potencias sobre $A^{-1}$ partiendo de $(1, 1, 1)^T$:
- **Iteración 1:**
  $$
  y^{(1)} = A^{-1} x^{(0)} = \begin{pmatrix} 0{,}884 \\ 1{,}124 \\ 0{,}884 \end{pmatrix} = 1{,}124 \begin{pmatrix} 0{,}751 \\ 1 \\ 0{,}751 \end{pmatrix} \implies \lambda^{(1)} = \frac{1}{1{,}124} = 0{,}889
  $$
- **Iteración 2:**
  $$
  y^{(2)} = A^{-1} x^{(1)} = \begin{pmatrix} 0{,}704 \\ 0{,}984 \\ 0{,}704 \end{pmatrix} = 0{,}984 \begin{pmatrix} 0{,}715 \\ 1 \\ 0{,}715 \end{pmatrix} \implies \lambda^{(2)} = \frac{1}{0{,}984} = 1{,}016
  $$
- **Iteración 3:**
  $$
  y^{(3)} = A^{-1} x^{(2)} = \begin{pmatrix} 0{,}684 \\ 0{,}964 \\ 0{,}684 \end{pmatrix} = 0{,}964 \begin{pmatrix} 0{,}709 \\ 1 \\ 0{,}709 \end{pmatrix} \implies \lambda^{(3)} = \frac{1}{0{,}964} = 1{,}037 \quad (E_a = 2\%)
  $$
**Autovalor mínimo:** $\lambda_{\min} \approx 1{,}037$.  
**Autovector asociado:** $v_{\min} \approx (0{,}709; 1; 0{,}709)^T$.

---

## Conceptos clave

| Concepto | Definición y Significado Práctico |
|---|---|
| **Sistema no homogéneo** | Sistema lineal $Ax = b$ donde el vector de términos independientes $b \ne 0$. Puede ser compatible determinado, compatible indeterminado o incompatible. |
| **Teorema de Rouché-Frobenius** | Criterio fundamental que compara el rango de la matriz de coeficientes $r = \text{rg}(A)$ con el de la matriz orlada $r' = \text{rg}([A\mid b])$. Compatible sii $r = r'$; determinado sii $r = m$; indeterminado sii $r < m$. |
| **Método Directo** | Algoritmo que obtiene la solución exacta en un número finito y determinado de pasos (Gauss, LU), óptimo para matrices densas de tamaño moderado ($O(n^3)$). |
| **Método Iterativo** | Algoritmo que genera una sucesión infinita de aproximaciones que converge a la solución (Jacobi, Gauss-Seidel), óptimo para sistemas masivos y matrices esparsas. |
| **Eliminación de Gauss** | Triangulación superior de la matriz ampliada mediante combinaciones lineales seguidas de sustitución regresiva ($O(n^3)$ flops). |
| **Pivoteo Parcial** | Intercambio de renglones para seleccionar como pivote al elemento de mayor valor absoluto de la columna ($|a_{pk}| = \max |a_{ik}|$), forzando $|m_{ik}| \le 1$ para evitar desbordes y minimizar errores de redondeo. |
| **Gauss-Jordan** | Reducción completa a la matriz identidad eliminando por encima y por debajo de la diagonal. Requiere 50 % más operaciones que Gauss; es el estándar para cálculo de la matriz inversa $[A\mid I] \to [I\mid A^{-1}]$. |
| **Descomposición LU** | Factorización $A = LU$ pagando el costo $O(n^3)$ una sola vez. Permite resolver $Ax = b$ para múltiples vectores $b$ mediante dos sustituciones encadenadas ($Ly = b$ y $Ux = y$) de costo $O(n^2)$. |
| **Factorización de Cholesky** | Descomposición especializada $A = L L^T$ para matrices simétricas y definidas positivas. Demanda la mitad de memoria y operaciones, siendo incondicionalmente estable. |
| **Método de Jacobi** | Esquema iterativo desacoplado donde $x_i^{(k+1)}$ se calcula utilizando exclusivamente los valores del paso anterior $x^{(k)}$. Requiere 2 vectores en memoria y es altamente paralelizable. |
| **Método de Gauss-Seidel** | Esquema iterativo donde $x_i^{(k+1)}$ reutiliza inmediatamente las componentes recién calculadas de la misma iteración. Ahorra memoria (1 solo vector) y converge típicamente al doble de velocidad que Jacobi. |
| **Matriz Diagonalmente Dominante** | Matriz que cumple $|a_{ii}| > \sum_{j \ne i} |a_{ij}|$ para todo renglón $i$. Es condición suficiente para garantizar la convergencia de Jacobi y Gauss-Seidel desde cualquier vector inicial. |
| **Sistema homogéneo** | Sistema $Ax = 0$. Siempre compatible (admite la solución trivial $x=0$). Posee soluciones no triviales si y solo si $\det(A) = 0$ ($r < n$). |
| **Autovalor y Autovector** | Escalar $\lambda$ y vector no nulo $x$ tales que $Ax = \lambda x$. Representan factores de escala invariantes en dirección, asociados físicamente a frecuencias naturales y cargas de pandeo. |
| **Ecuación característica** | Relación $\det(A - \lambda I) = 0$. Es un polinomio de grado $n$ cuyas $n$ raíces algebraicas son los autovalores de la matriz. |
| **Círculos de Gershgorin** | Teorema que acota los autovalores en el plano complejo dentro de discos centrados en $a_{ii}$ con radios iguales a la suma de los valores absolutos de los elementos fuera de la diagonal. |
| **Método de Faddeev-Leverrier** | Algoritmo recursivo basado en trazas de matrices auxiliares $B_k$ que genera todos los coeficientes del polinomio característico y la inversa $A^{-1}$ sin desarrollar determinantes simbólicos. |
| **Método de las Potencias** | Algoritmo iterativo con escalamiento que aproxima el autovalor dominante $|\lambda_1| > |\lambda_2|$ y su autovector asociado mediante multiplicaciones sucesivas $y = Ax$. |
| **Cociente de Rayleigh** | Estimación cuadráticamente acelerada del autovalor $\mu = \frac{x^T A x}{x^T x}$ para matrices simétricas. |
| **Potencias Inversas** | Aplicación del método de potencias a la matriz $A^{-1}$ para converger al autovalor de menor magnitud $\lambda_n = \frac{1}{c_{\text{final}}}$. |

---

## Ejercicios de repaso

### Ejercicio 1 (Discusión de sistemas no homogéneos)
Dado el sistema lineal dependiente del parámetro real $\alpha$:
$$
\begin{cases}
x + y + z = 2 \\
2x + 3y + z = 3 \\
x + 2y + \alpha z = \alpha + 1
\end{cases}
$$
- **Consigna:** Discuta el número de soluciones del sistema según los distintos valores de $\alpha$ aplicando el Teorema de Rouché-Frobenius.
- *Pista orientadora:* Escriba la matriz orlada $[A\mid b]$ y realice operaciones elementales de Gauss para anular los términos subdiagonales. Observe qué ocurre con el elemento $(3,3)$ de la matriz triangular (se anula cuando $\alpha = 0$) y examine simultáneamente el término independiente resultante. Distinga cuándo el rango de $A$ cae a 2 y si el rango de la ampliada coincide o difiere.

### Ejercicio 2 (Eliminación de Gauss con pivoteo parcial)
Dado el sistema lineal:
$$
\begin{cases}
0{,}002 x_1 + 2{,}000 x_2 = 2{,}002 \\
1{,}000 x_1 + 1{,}000 x_2 = 2{,}000
\end{cases}
$$
- **Consigna:** 
  a) Resuelva el sistema mediante eliminación de Gauss simple trabajando con redondeo a 3 dígitos significativos sin intercambiar renglones.
  b) Resuelva el sistema aplicando pivoteo parcial por renglón con la misma precisión aritmética.
  c) Compare ambos resultados con la solución exacta $(x_1, x_2) = (1, 1)$ y explique el fenómeno observado.
- *Pista orientadora:* En la parte (a), el pivote es $0{,}002$. El multiplicador $m_{21} = 1{,}000 / 0{,}002 = 500$ causa una severa cancelación sustractiva en $a_{22}' = 1 - 500(2) = -999 \approx -1000$, alterando la sustitución regresiva. En la parte (b), el intercambio $R_1 \leftrightarrow R_2$ produce un multiplicador menor a 1, eliminando la amplificación del error.

### Ejercicio 3 (Factorización LU y resolución desacoplada)
Dada la matriz de coeficientes:
$$
A = \begin{pmatrix}
2 & 1 & 1 \\
4 & 1 & 0 \\
-2 & 2 & 1
\end{pmatrix}
$$
- **Consigna:**
  a) Obtenga la descomposición $A = LU$ siguiendo el esquema de Doolittle ($l_{ii} = 1$).
  b) Utilice la descomposición obtenida para hallar la solución del sistema para $b_1 = (1, -2, 7)^T$ y posteriormente para $b_2 = (4, 5, 1)^T$.
- *Pista orientadora:* Registre los multiplicadores de Gauss $l_{21} = 4/2 = 2$, $l_{31} = -2/2 = -1$ y luego $l_{32}$ en la matriz $L$. Para resolver cada caso, nunca multiplique de nuevo matrices: ejecute en primer lugar la sustitución hacia adelante $Ly = b$ para hallar $y$, y seguidamente la sustitución hacia atrás $Ux = y$ para despejar $x$.

### Ejercicio 4 (Convergencia de Gauss-Seidel y Jacobi)
Dado el sistema lineal:
$$
\begin{cases}
x_1 + 3 x_2 = 4 \\
4 x_1 + x_2 = 5
\end{cases}
$$
- **Consigna:**
  a) Verifique si la matriz en su disposición original es diagonalmente dominante.
  b) Plantee las fórmulas de Gauss-Seidel tal como está dado e itere dos pasos partiendo de $(0,0)^T$. ¿Qué observa en los valores generados?
  c) Reordene los renglones del sistema para lograr dominancia diagonal estricta y aplique 3 iteraciones de Gauss-Seidel verificando la convergencia.
- *Pista orientadora:* En la disposición original, $|a_{11}| = 1 < 3$ y $|a_{22}| = 1 < 4$, por lo que la matriz no es diagonalmente dominante y el radio espectral excede la unidad, provocando divergencia oscilatoria. Al intercambiar las dos ecuaciones, $|a_{11}| = 4 > 1$ y $|a_{22}| = 3 > 1$, garantizándose una rápida convergencia a la solución exacta $(1, 1)^T$.

### Ejercicio 5 (Sistemas homogéneos y espectro por Faddeev-Leverrier)
Dada la matriz simétrica de orden $3 \times 3$:
$$
A = \begin{pmatrix}
2 & -1 & 0 \\
-1 & 2 & -1 \\
0 & -1 & 2
\end{pmatrix}
$$
- **Consigna:**
  a) Aplique el algoritmo de Faddeev-Leverrier para encontrar los coeficientes del polinomio característico.
  b) Verifique la condición de Cayley-Hamilton en la tercera etapa ($B_3 - b_3 I = 0$).
  c) Determine la matriz inversa $A^{-1}$ a partir de $B_2$ y $b_3$.
  d) Halle las tres raíces exactas del polinomio característico y confirme que coinciden con las frecuencias propias del sistema.
- *Pista orientadora:* $B_1 = A \implies b_1 = 6$. Construya $B_2 = A(B_1 - 6I)$ y halle su traza para obtener $b_2 = 10$. Luego $B_3 = A(B_2 - 10I)$ debe dar $4I$, de modo que $b_3 = 4$. El polinomio es $\lambda^3 - 6\lambda^2 + 10\lambda - 4 = 0$. Note que $\lambda = 2$ es una raíz entera evidente; factorice por Ruffini para hallar las restantes raíces $\lambda = 2 \pm \sqrt{2}$.

### Ejercicio 6 (Método de las Potencias y Cociente de Rayleigh)
Para la misma matriz del Ejercicio 5:
- **Consigna:**
  a) Aplique 4 iteraciones del método de las potencias con escalamiento comenzando con el vector $x^{(0)} = (1, 1, 1)^T$ para estimar el autovalor dominante $\lambda_{\max}$.
  b) En cada iteración, evalúe el Cociente de Rayleigh $\mu^{(k)} = \frac{x^T A x}{x^T x}$ y compare la velocidad de aproximación frente al factor de escala máximo.
  c) Explique cómo utilizaría la descomposición LU de $A$ para calcular el autovalor mínimo $\lambda_{\min}$ mediante potencias inversas sin necesidad de invertir la matriz explícitamente.
- *Pista orientadora:* El autovalor exacto mayor es $2 + \sqrt{2} \approx 3{,}4142$. En cada paso normalice dividiendo por la componente de mayor valor absoluto. Observe que el Cociente de Rayleigh entrega una precisión mucho mayor con menos iteraciones debido a la simetría de la matriz. Para la parte (c), en lugar de multiplicar por $A^{-1}$, resuelva en cada paso el sistema lineal $A y^{(k+1)} = x^{(k)}$ reutilizando las matrices $L$ y $U$ mediante sustituciones progresivas y regresivas.

---

## Resumen para el parcial

- **Discusión de sistemas lineales (Rouché-Frobenius):**
  - Matriz ampliada $[A\mid b]$ con $r = \text{rg}(A)$ y $r' = \text{rg}([A\mid b])$.
  - $r < r' \implies$ Incompatible (sin solución).
  - $r = r' = m \implies$ Compatible Determinado (solución única, $\det(A) \ne 0$ si es cuadrada).
  - $r = r' < m \implies$ Compatible Indeterminado (infinitas soluciones, $m-r$ grados de libertad).
- **Sistemas homogéneos ($Ax = 0$):**
  - Siempre compatibles: la solución trivial $x = 0$ siempre existe.
  - Soluciones no triviales ($x \ne 0$) existen **si y solo si $\det(A) = 0$** ($r < n$).
  - Las soluciones forman un subespacio de dimensión $n - r$ (el núcleo de $A$).
- **Eliminación de Gauss:**
  - Dos fases: Triangulación hacia adelante ($m_{ik} = a_{ik}/a_{kk}$) y Sustitución regresiva.
  - Costo: Eliminación $O(n^3)$ ($\approx \frac{2}{3}n^3$ flops); Sustitución $O(n^2)$.
  - Límite práctico en simple precisión: 20 a 25 ecuaciones por acumulación de errores de redondeo.
  - **Pivoteo parcial obligatorio:** Elegir como pivote el mayor $|a_{ik}|$ en la columna para garantizar que $|m_{ik}| \le 1$ y evitar división por cero y cancelaciones sustractivas.
- **Gauss-Jordan:**
  - Elimina coeficientes arriba y abajo de la diagonal, reduciendo $A$ a la matriz identidad $I$.
  - Demanda $50\%$ más operaciones que Gauss ($\approx \frac{n^3}{2}$ flops).
  - Es el método óptimo para calcular la matriz inversa: $[A\mid I] \to [I\mid A^{-1}]$.
- **Descomposición LU:**
  - Factoriza $A = LU$ (costo $O(n^3)$ una sola vez) para resolver reiteradamente $Ax = b$ con diversos vectores $b$.
  - Resolución en dos pasos: $Ly = b$ (sustitución progresiva) y luego $Ux = y$ (sustitución regresiva), ambos de costo $O(n^2)$.
  - **Doolittle:** $l_{ii} = 1$ (los multiplicadores de Gauss quedan almacenados directamente en $L$).
  - **Cholesky:** $A = L L^T$ para matrices simétricas definidas positivas; ahorra la mitad de memoria y tiempo.
- **Métodos iterativos (Jacobi vs Gauss-Seidel):**
  - **Jacobi:** $x_i^{(k+1)}$ se calcula usando solo valores de la ronda anterior $x^{(k)}$. Requiere dos vectores en memoria. Altamente paralelizable.
  - **Gauss-Seidel:** $x_i^{(k+1)}$ utiliza inmediatamente los valores recién calculados en la misma iteración. Requiere 1 solo vector en memoria y converge típicamente al doble de velocidad.
  - **Condición suficiente de convergencia:** Matriz estrictamente diagonalmente dominante por renglones ($|a_{ii}| > \sum_{j \ne i} |a_{ij}|$). Para Gauss-Seidel también basta que $A$ sea simétrica y definida positiva.
  - Condición necesaria y suficiente general: Radio espectral $\rho(T) < 1$.
- **Autovalores y Autovectores:**
  - $(A - \lambda I)x = 0$. Como $x \ne 0$, exige $\det(A - \lambda I) = 0$ (Ecuación característica).
  - Polinomio característico de grado $n$; tiene $n$ raíces algebraicas.
  - Suma de autovalores = Traza de $A$; Producto de autovalores = Determinante de $A$.
  - Si $A$ es simétrica real, los autovalores son reales y los autovectores asociados a autovalores distintos son ortogonales ($v_i^T v_j = 0$).
- **Método de Faddeev-Leverrier:**
  - Algoritmo recursivo sistemático: $B_1 = A, b_1 = \text{tr}(B_1)$; $B_k = A(B_{k-1} - b_{k-1}I), b_k = \frac{1}{k}\text{tr}(B_k)$.
  - Polinomio: $\lambda^n - b_1 \lambda^{n-1} - \dots - b_n = 0$.
  - Control de Cayley-Hamilton: $B_n - b_n I = 0$.
  - Inversa inmediata: $A^{-1} = \frac{1}{b_n}(B_{n-1} - b_{n-1}I)$.
- **Método de las Potencias:**
  - Algoritmo iterativo para autovalor dominante ($|\lambda_1| > |\lambda_2|$): $y^{(k+1)} = A x^{(k)}$, normalizando dividiendo por la componente de mayor valor absoluto ($c_{k+1} \to \lambda_1$).
  - Tasa de convergencia: lineal, gobernada por $|\lambda_2 / \lambda_1|$.
  - **Cociente de Rayleigh:** $\mu = \frac{x^T A x}{x^T x}$ proporciona convergencia cuadrática en matrices simétricas.
  - **Potencias inversas:** Aplicado a $A^{-1}$ (o resolviendo $A y = x$ con LU), converge al autovalor de menor magnitud $\lambda_n = \frac{1}{c_{\text{final}}}$.

---

## Fuentes

### Material bibliográfico de referencia obligatoria
- **Burden, R. L., & Faires, J. D. (2017).** *Análisis Numérico* (10ª ed.). Cengage Learning.
  - Ruta relativa: `Material Bibliografico\analisis-numerico-burden-faires-10ed.pdf`
  - *Aportes analizados:*
    - Capítulo 6: Métodos directos para resolver sistemas lineales (Sec. 6.1 Eliminación gaussiana; Sec. 6.2 Estrategias de pivoteo parcial y escalado; Sec. 6.5 Factorización LU, Algoritmo 6.4 Doolittle y Factorización de Cholesky Algoritmo 6.6).
    - Capítulo 7: Técnicas iterativas en el álgebra de matrices (Sec. 7.3 Técnicas de Jacobi y Gauss-Seidel, Algoritmos 7.1 y 7.2, Teorema 7.21 de convergencia por diagonal dominante y matrices simétricas definidas positivas, radio espectral y SOR).
    - Capítulo 9: Aproximación de eigenvalores (Sec. 9.1 Álgebra lineal y eigenvalores, Teorema 9.1 Círculos de Gershgorin; Sec. 9.3 Método de la potencia Algoritmo 9.1, Potencia simétrica con Cociente de Rayleigh Algoritmo 9.2, Potencia inversa Algoritmo 9.3).
- **Chapra, S. C., & Canale, R. P. (2007).** *Métodos Numéricos para Ingenieros* (5ª ed.). McGraw-Hill.
  - Ruta relativa: `Material Bibliografico\Métodos Numéricos para Ingenieros 5ta edición.pdf`
  - *Aportes analizados:*
    - Parte 3, Capítulo 9: Eliminación de Gauss (Sec. 9.1 Sistemas pequeños, interpretación geométrica y condicionamiento; Sec. 9.2 Algoritmo de Gauss simple; Sec. 9.4 Detección de fallas y pivoteo parcial; Sec. 9.7 Gauss-Jordan).
    - Capítulo 10: Descomposición LU e inversión de matrices (Sec. 10.1 Descomposición LU e implementación; Sec. 10.2 Algoritmos de Crout y Cholesky; Sec. 10.3 Inversión de matrices y evaluación de sensibilidad).
    - Capítulo 11: Matrices especiales y método de Gauss-Seidel (Sec. 11.2 Gauss-Seidel y Jacobi, criterios de convergencia y técnica de relajación).
    - Parte 7, Capítulo 27: Problemas de valores en la frontera y de valores propios (Sec. 27.2 Valores propios en ingeniería, formulación física en resortes y pandeo; Sec. 27.2.5 Método de potencias para autovalores mayores y menores, Ejemplos 27.7 y 27.8).

### Material de la cátedra Métodos Computacionales (UNNE)
- **Presentaciones teóricas de clases:**
  - `Presentaciones de las clases\Tema 3 y 4\Tema 4 Parte 1.pdf` (Sistemas no homogéneos, discusión, Rouché-Frobenius, eliminación de Gauss, costo computacional, límite de 20-25 ecuaciones, pivoteo, Gauss-Jordan).
  - `Presentaciones de las clases\Tema 3 y 4\Tema 4 Parte 2.pdf` (Factorización LU, Doolittle, sustitución en dos pasos, Gauss-Seidel, matrices diagonalmente dominantes).
  - `Presentaciones de las clases\Tema 3 y 4\Tema 4_Sistemas Homogéneos.pdf` (Sistemas homogéneos, autovalores, autovectores, método de Faddeev-Leverrier, método de las potencias).
- **Ejercicios resueltos oficiales:**
  - `Ejercicios Resueltos\Ejercicios resueltos T3 y T4. Método de eliminación de Gauss.pdf` (Benchmark $3 \times 3$, resolución paso a paso con 3 decimales).
  - `Ejercicios Resueltos\Ejercicios resueltos T3 y T4. Método de Gauss-Jordan.pdf` (Reducción a identidad y resolución sin sustitución regresiva).
  - `Ejercicios Resueltos\Ejercicios resueltos T3 y T4\a. Método de Factorización LU.pdf` (Factorización Doolittle, resolución en dos pasos $Ly = b$ y $Ux = y$).
  - `Ejercicios Resueltos\Ejercicios resueltos T3 y T4\8. Método de Gauss - Seidel.pdf` (Comprobación de diagonal dominante y 7 iteraciones completas con errores de cambio).
  - `Ejercicios Resueltos\Ejercicios resueltos T3 y T4\9. Método de Fadeev-Leverrier.pdf` (Matrices $B_k$, trazas, polinomio característico, comprobación Cayley-Hamilton, autovector e inversa).
  - `Ejercicios Resueltos\Ejercicios resueltos T3 y T4. Método de las potencias.pdf` (Autovalor máximo e inversa para autovalor mínimo, matriz tridiagonal).
- **Trabajos prácticos de apoyo:**
  - `Prácticos\Tema 3 y 4\TP 4_Parte 1.pdf`
  - `Prácticos\Tema 3 y 4\TP4 Sistemas homogéneos.pdf`
  - `Prácticos\Tema 3 y 4\TP4 - Resolución.docx`
