# Feedback del Juez — Unidad 7

> Revisión cruzada de `borrador_unidad_7.md` y `compilado_final_unidad_7.md` contra el programa
> 2025, las presentaciones `EDO I/II/III`, los ejercicios resueltos T7, el TP 7, la guía de
> laboratorio, la hoja de fórmulas, Burden & Faires 10.ª ed. (Cap. 5) y Chapra & Canale 5.ª ed.
> (Caps. 25-26 y PT7).

---

## Ronda 1 — RECHAZADO

El borrador cubre los seis puntos del programa y explicita el aporte de ambos libros. El
compilado final existente es sólido en la estructura, pero tiene **cuatro errores de fondo** y
vacíos de cobertura que impiden aprobarlo sin corrección.

### Bloqueantes (corregir en el compilado final)

1. **Cota de estabilidad de Hamming (§6.3 y §7.1).** El final escribe
   $h<0{,}75/f_y$ para $f_y<0$; como $f_y<0$, eso exige $h$ negativo. La cátedra (EDO III,
   ec. 10.21) efectivamente imprime $0{,}75/f_y$, pero es una omisión del valor absoluto.
   Debe escribirse $h<0{,}75/|f_y|$ (y $h<0{,}65/|f_y|$ para el Hamming modificado), con una
   nota aclaratoria. El borrador ya lo hace; el final no.

2. **EDO del ejercicio de arranque (§2.3, línea del «Ejemplo de arranque»).** Dice
   $y'=\dfrac{6x}{y}$; debe ser $y'=\dfrac{6x^2}{y}$. Lo confirman el encabezado de la tabla
   siguientes, los ejercicios resueltos 2020/2025 y la solución exacta $y=2x\sqrt{x}$:
   $6x^2/y=3\sqrt{x}=y'$.

3. **Ejemplo de Burden (§7.3).** Está mal rotulado: $2{,}1272892$ es el valor de **RK4** en
   $t=0{,}8$, no el predictor. Con arranque RK4 el resultado del indicador-corrector es
   $w_4=2{,}1272056$ en $t=0{,}8$; en $t=1$ el predictor es $w_5^{(p)}=2{,}6409314$ y el
   corregido $w_5=2{,}6408286$. El número $2{,}6408591$ que aparece hoy como «valor en $t=1$»
   es la **solución exacta** (tabla 5.14 de Burden), no el valor numérico.

4. **Tabla del ejemplo 10.1 (§4.4).** Falta la sexta columna $C(y_{i+1})$ **iterada** que la
   cátedra sí incluye: $1{,}119$, $1{,}981$, $3{,}249$, $5{,}066$, $7{,}623$. Sin esa columna
   no se ve la convergencia del corrector.

### Mejoras obligatorias para cerrar el tema

5. **Generalización de Milne a 6 franjas** (cátedra, ecs. 10.8-10.10): predictor
   $P=y_{i-5}+\frac{3h}{10}(11y'_{i-4}-14y'_{i-3}+26y'_{i-2}-14y'_{i-1}+11y'_i)$, corrector
   $C=y_{i-3}+\frac{2h}{45}(7y'_{i-3}+32y'_{i-2}+12y'_{i-1}+32y'_i+7P(y'_{i+1}))$ y error
   $-\frac{8}{945}h^7f^{(VII)}(\theta)$. Falta en ambos artefactos y se incorpora ahora; el
   programa dice «Método de Milne» sin limitarlo a 4 franjas.

6. **Modificadores de Milne (§5.2).** Chapra (ec. 26.42) aplica $E_P=\frac{28}{29}$ a la
   **predicción del paso anterior** ($y_i^m-y_i^0$) y $E_C=-\frac{1}{29}$ al paso actual
   ($y_{i+1}^m-y_{i+1}^0$). El final usa $y_{i+1}$ en ambos; corregir el subíndice de $E_P$.

7. **Notación del error local.** Unificar: cátedra $E\le-\frac{1}{90}h^5f^{(IV)}(\theta)$;
   Burden $\tau=-\frac{h^4}{90}y^{(5)}(\xi)$ (su $\tau$ divide por $h$) y
   $\tau_{\text{pred}}=\frac{14}{45}h^4y^{(5)}$; Chapra da el modificador de Hamming como
   $\frac{1}{40}h^5f^{(4)}$. Añadir la nota $f^{(IV)}=y^{(5)}$ para evitar confusión en el parcial.

8. **Trazabilidad de los libros en el final.** El final cita ejemplos de Burden y Chapra,
   pero conviene añadir líneas `*Fuente: …*` por sección y la nota metodológica sobre la
   edición 7.ª de Burden (escaneo de baja calidad), como ya se hace en la Unidad 6.

9. **Detalles de estilo:** «trapezio» → «trapecio» (§2.2); «Fórmula implícita que refinan la
   predicción» → «que refina» (Conceptos clave); en el borrador, «Mapa de fuentes y的组织» →
   «Mapa de fuentes y organización», «chapra da» → «Chapra da» y «ee. 5.29» → «ecs. 5.29».

### Verificado correctamente (sin cambios)

- $P(\lambda)=\lambda^4-1$ para Milne y $\lambda^4-\lambda^3$ para Adams (Burden, ej. 4).
- Ejemplo de Burden tabla 5.21: $1{,}0709304$ y $1{,}6450917$, exacto $1{,}0024788$.
- Ejemplo de Chapra 26.7: error relativo $2831\%$ para $y'=-y$, $h=0{,}5$, $x=10$.
- Modificadores de Milne $\frac{28}{29}$ y $-\frac{1}{29}$ (ecs. 26.42-26.43).
- Modificadores de Hamming $\frac{112}{121}$ y $\frac{9}{121}$ (ecs. 10.23 y 10.25; hoja de
  fórmulas) — la notación de Chapra usa los mismos denominadores con otra convención; en el
  parcial prevalecen las ecuaciones de la cátedra.
- Estabilidad relativa: $m<1$ si $f_y>0$, $m>1$ si $f_y<0$ (EDO III, ecs. 10.11-10.14).
- La carpeta `Códigos/Laboratorio7/` sí existe (subcarpetas Punto_1 a Punto_3): la cita es válida.
- Cobertura del programa: los seis puntos están presentes en el borrador.

---

## Ronda 2 — APROBADO

Se verifican las nueve correcciones. Estado final:

| Ítem | Resultado |
|---|---|
| Cota de Hamming | Ahora $h<0{,}75/|f_y|$ y $h<0{,}65/|f_y|$ (modificado), con nota sobre la omisión del valor absoluto en la diapositiva. |
| EDO del arranque | Corregida a $y'=6x^2/y$ en §2.3; coherente con la tabla y con $y=2x\sqrt{x}$. |
| Ejemplo Burden | Reescrito con $w_4=2{,}1272056$, $w_5^{(p)}=2{,}6409314$, $w_5=2{,}6408286$ y exacto $2{,}6408591$; se aclara qué es $2{,}1272892$. |
| Tabla ejemplo 10.1 | Incorporada la sexta columna $C(y)$ iterado con los valores de la cátedra. |
| Milne 6 franjas | Agregada como §4.6 en el final, con ecs. 10.8-10.10, en el borrador como §4.5. |
| Modificadores de Milne | $E_P$ corregido a $y_i^m-y_i^0$; $E_C$ queda en $y_{i+1}$. |
| Notación del error | Unificada con nota $f^{(IV)}=y^{(5)}$ y distinción entre $\tau$ de Burden y error en valor de $y$. |
| Trazabilidad de libros | Líneas `*Fuente:*` en §2.3, §3, §4.6, §6.4 y §8, más nota metodológica sobre la edición 7.ª escaneada. |
| Estilo | «trapecio», «que refina», título del borrador y «Chapra» corregidos. |

Además se corrigió el orden de la diferencia $C-P$ en Adams (es $O(h^5)$, no $O(h^4)$) y se añadieron sus modificadores $\frac{251}{270}$ y $-\frac{19}{270}$.

**Veredicto:** el compilado final cubre los seis puntos del programa, incluye ejemplos numéricos verificados de cátedra, Burden 10.ª ed. y Chapra 5.ª ed., y conserva las secciones obligatorias (objetivos, índice, secciones temáticas, conceptos clave, ejercicios de repaso, resumen para el parcial y fuentes). **Aprobado para estudio.**

### Puntos débiles que quedan documentados (no bloqueantes)

- La cátedra imprime $h<0{,}75/f_y$ con $f_y<0$; se conserva la cita literal y se aclara con $|f_y|$.
- Los modificadores de Hamming tienen notación distinta en la cátedra y en Chapra; se priorizan las ecs. 10.23 y 10.25, que son las de la hoja de fórmulas.
- Algunas ecuaciones de las presentaciones son imágenes: se reconstruyeron con la hoja de fórmulas y los libros; conviene cotejarlas con el pdf original antes del parcial.
- Burden 7.ª ed. es un escaneo ilegible; toda la numeración de secciones proviene de la 10.ª ed.
