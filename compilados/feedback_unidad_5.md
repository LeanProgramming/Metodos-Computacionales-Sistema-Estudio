# Feedback del Juez — Unidad 5: Interpolación Numérica

> Reverificación cruzada de `borrador_unidad_5.md` y `compilado_final_unidad_5.md` contra el
> programa 2025 (Tema 5), las presentaciones `Tema 5 y 6`, los ejercicios resueltos de cátedra,
> el TP 5, Burden & Faires 10.ª ed. (Cap. 3) y Chapra & Canale 5.ª ed. (Cap. 18).
>
> Esta revisión **supera el dictamen anterior** (que había aprobado en una sola ronda sin
> contrastar los ejemplos numéricos ni la numeración de secciones de los libros).

---

## Ronda 1 — RECHAZADO

El compilado es estructuralmente sólido y cubre los diez puntos del programa, pero la
verificación contra las fuentes detectó **un error de datos bloqueante** y **tres errores de
atribución bibliográfica** que deben corregirse antes de usarlo para el parcial.

### Bloqueantes

1. **Ejercicio 1 de repaso: datos incoherentes con la pista (§ Ejercicios).** La tabla dada era
   $y = 10, 3, 2, 7, 22, 51$ para $x = -1, 0, 1, 2, 3, 4$, y la pista afirmaba que
   $\Delta^3 y = 6$ constante. Cálculo real: $\Delta y = -7, -1, 5, 15, 29$;
   $\Delta^2 y = 6, 6, 10, 14$; $\Delta^3 y = 0, 4, 4$; $\Delta^4 y = 4, 0$. **Los datos no
   provienen de un polinomio cúbico**, por lo que la consigna «deduzca el grado mínimo del
   polinomio exacto» era falsa. Corregido a $y(-1)=6$: entonces $\Delta y = -3,-1,5,15,29$,
   $\Delta^2 y = 2,6,10,14$, $\Delta^3 y = 4,4,4$, $\Delta^4 = 0,0$, con
   $P(x)=6-3(x+1)+(x+1)x+\frac{2}{3}(x+1)x(x-1)$. La pista ahora dice $\Delta^3 y = 4$.

2. **Atribución del Fenómeno de Runge (§1.5 y Fuentes).** El final y el borrador citaban
   «Chapra & Canale, Sec. 18.5». La sección 18.5 del Chapra 5.ª ed. es *Comentarios
   adicionales* (datos igualmente espaciados y extrapolación); la discusión de las oscilaciones
   de polinomios de grado alto y la motivación de los *splines* está en la **Sec. 18.6**. En
   Burden 10.ª ed. la Sec. 3.1 contiene la tabla 3.1 (fracaso de los polinomios de alto grado
   para $1/x$), pero **no** la función $1/(1+25x^2)$: esa función se marcó como
   **[complemento]**.

### Errores de trazabilidad

3. **Numeración de Burden (Fuentes y tabla de cobertura).** Se citaba «Sec. 3.2: Datos divididos
   y diferencias finitas de Newton». La 10.ª ed. tiene: 3.1 *Interpolación y el polinomio de
   Lagrange*, 3.2 *Aproximación de datos y método de Neville*, **3.3 *Diferencias divididas***.
   Además, «Algoritmo 3.2» no existe en el Cap. 3 de esa edición: se eliminó.

4. **Fuentes de Chapra incompletas.** Se agregaron la Sec. 18.3 (*Coeficientes de un polinomio
   de interpolación*) y la Sec. 18.6, y se corrigió la descripción de la 18.5.

### Mejoras aplicadas

5. Se añadieron líneas `*Fuente:*` en §1.5, §6.3 y §8.3, y la nota metodológica sobre la
   edición 7.ª escaneada de Burden, para igualar el nivel de trazabilidad de la Unidad 7.

### Verificado correctamente (sin cambios)

| Ítem | Comprobación |
|---|---|
| Newton-Gregory ascendente, $x=0{,}35$ | Cátedra: $P=1{,}214734375$; final: $1{,}214734$. Coincide. |
| Newton-Gregory descendente, $x=1{,}37$ | Cátedra: $P=10{,}06216678$; final: $10{,}062167$. Coincide. |
| Diferencias de la tabla de cátedra | $\Delta y_0=2{,}277$, $\Delta^2y_0=0{,}090$, $\Delta^3y_0=-0{,}637$, $\Delta^4y_0=3{,}346$: correctos. |
| Parabólica progresiva, $x=10$ | $P_0=63 \to P_1=115 \to P_2=125{,}5 \to P_3=124{,}325$, con $a_1=5{,}2$, $a_2\approx0{,}21$, $a_3\approx0{,}0047$. Coincide con la diapositiva. |
| Interpolación inversa (viscosidad) | Lineal $1{,}648\ ^\circ\mathrm{C}$, cuadrática $1{,}465\ ^\circ\mathrm{C}$: aritmética verificada término a término. |
| $\ln 2$ (Chapra, ej. 18.1) | Lineal $0{,}462098$ ($\varepsilon_t=33{,}3\,\%$); cuadrática $0{,}565844$ ($\varepsilon_t=18{,}4\,\%$) con nodos $1,4,6$. Correcto. |
| Teoremas de Burden | 3.1 Weierstrass, 3.2 existencia/unicidad, 3.3 error de Lagrange: correctos. |
| Fórmula operativa de Lagrange | $\dfrac{P_n(x)}{\prod(x-x_j)}=\sum_k\dfrac{y_k}{(x-x_k)\prod_{j\ne k}(x_k-x_j)}$: coincide con la ec. 7.16 de la cátedra. |
| Relación $\nabla^k y_n=\Delta^k y_{n-k}$ | Correcta. |
| Cobertura del programa | Los diez puntos del Tema 5 están presentes en el borrador y en el final. |

---

## Ronda 2 — APROBADO

| Ítem | Resultado |
|---|---|
| Ejercicio 1 | Tabla corregida ($y(-1)=6$) y pista corregida ($\Delta^3=4$, con los coeficientes $6,-3,1,2/3$). El polinomio cúbico reproduce los seis puntos. |
| Runge | Atribuido a Chapra 18.6 y a Burden 3.1/tabla 3.1; función $1/(1+25x^2)$ marcada **[complemento]**. |
| Burden 3.2 → 3.3 | Corregido en el final y en las seis filas de la tabla de cobertura del borrador; eliminado «Algoritmo 3.2». |
| Chapra 18.3/18.5/18.6 | Descripciones ajustadas en ambos artefactos. |
| Trazabilidad | Líneas `*Fuente:*` en §1.5, §6.3 y §8.3; nota metodológica añadida al final. |

**Veredicto:** el compilado final cubre el Tema 5 completo, con ejemplos numéricos verificados
contra la cátedra, Burden 10.ª ed. y Chapra 5.ª ed., y conserva las secciones obligatorias
(objetivos, índice, secciones temáticas, conceptos clave, seis ejercicios de repaso, resumen
para el parcial y fuentes). **Aprobado para estudio.**

### Puntos débiles documentados (no bloqueantes)

- Algunas ecuaciones de las presentaciones son imágenes: se reconstruyeron con los ejercicios
  resueltos y los libros; conviene cotejarlas con el PDF original antes del parcial.
- Burden 7.ª ed. es un escaneo ilegible; toda la numeración proviene de la 10.ª ed.
- El valor $y(-1)=6$ del Ejercicio 1 se ajustó para que los datos sean efectivamente cúbicos;
  si la cátedra distribuyó la tabla con $10$, conviene confirmarlo en el TP impreso.
