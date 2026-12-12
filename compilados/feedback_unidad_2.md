# Feedback — Unidad 2: Aproximación y error

## Ronda 1

APROBADO — El borrador cubre los 11 puntos del programa en el orden establecido, integra Burden & Faires (10ª ed.) y Chapra & Canale (5ª ed.) con citas por sección, incluye fórmulas en LaTeX con variables explicadas, ejemplos resueltos y una tabla de cobertura. No se detectan problemas que impidan su uso como compilado final.

## Ampliación con apuntes — Ronda 1

**RECHAZADO por trazabilidad de dos incorporaciones.** La nota incremental cubre los 11 puntos del Tema 2 (programa 2025, líneas 4–11). La objeción afecta a qué se propone incorporar, no al dictamen histórico. Se cotejaron T2 (paginación impresa), AF y el Tema 2 de LSI en PDF y DOCX; estos dos formatos corresponden al mismo apunte. No se usaron bancos ni compilados de finales.

| Punto verificado | Resultado |
|---|---|
| Medidas de error | La tabla de LSI p. 12 da errores absolutos de $0{,}1$, $10^{-5}$ y $100$. En las tres escalas el relativo en magnitud es $1/30$ y el porcentual con signo es negativo. Es correcto distinguir la convención de signo de T2 p. 7. |
| Redondeo y cotas | T2 p. 6 efectivamente llama «aleatorio» a una regla de paridad; no documenta sorteo ni desempate al par. LSI pp. 14–16 respalda el corte, el redondeo al más próximo y los dos intervalos abiertos alrededor del punto medio. Es correcta la distinción entre cota absoluta al cortar decimales y cota relativa al cortar cifras significativas en notación normalizada (AF pp. 6–7). |
| Operaciones y ejemplos | T2 pp. 8–9 respalda los errores relativos de las cuatro operaciones: suma y resta son exactas para perturbaciones de datos; producto y cociente están linealizados. Es correcta la enmienda del divisor en el cociente. Para el ejercicio 5 de la base se confirman $0{,}03$, $0{,}0702$ y $0{,}07/8{,}94\approx0{,}007830$. Para estabilidad, $1{,}1^{100}10^{-6}\approx0{,}0137806$ y $1{,}05^{50}10^{-4}\approx0{,}001147$, menor que el lineal $0{,}00525$ en ese paso. Son recálculos de ejemplos existentes. |
| Propagación | T2 p. 8 y AF pp. 10–12 distinguen el incremento finito del diferencial al despreciar el resto. La desigualdad triangular acota el diferencial; evaluada solo en los datos nominales no garantiza el error finito del mástil ni la tolerancia del ejercicio 7. La corrección debe llegar también a la pista y al resumen. |

**Cambios necesarios para aprobar:**

1. **Borrador, línea 173.** T2 p. 7 propone usar la cota absoluta dividida por el valor aproximado como *aproximación*. Conservar la advertencia de que no garantiza una cota relativa. Retirar de la ampliación la fórmula nueva $A/(|p^*|-A)$ salvo que se identifique un pasaje de los apuntes autorizados que la desarrolle. Es una deducción válida, pero no figura en el pasaje citado.
2. **Borrador, línea 195.** AF pp. 11–12 plantea el problema inverso con la fórmula diferencial. Ni ese desarrollo ni T2 p. 8 presentan el método de mayorar las parciales por $M_i$ e integrar sobre un segmento. Retirar ese método de la ampliación o localizarlo en los apuntes autorizados. Para conservar la precisión basta indicar que el reparto de tolerancias mediante derivadas nominales es de primer orden y no garantiza por sí solo el error finito.

Al integrar, aplicar también la salvedad sobre parada iterativa a la fila «Criterio de paro» del compilado (línea 258): allí todavía se garantizan cifras significativas a partir de la variación entre iteraciones. El ejercicio 2, en cambio, compara con el error verdadero conocido.

## Ampliación con apuntes — Ronda 2

**APROBADO.** El borrador corregido conserva la cobertura de los 11 puntos del Tema 2 y resuelve las dos objeciones de trazabilidad:

- **Error relativo (línea 173).** Se retiró la fórmula no documentada. El cociente $A/|p^*|$, con $p^*\ne0$, se presenta como la estimación de T2 p. 7; queda explícito que no garantiza una cota del error relativo verdadero.
- **Propagación y problema inverso (líneas 196–197).** Se retiró el método de integración sobre un segmento. Conforme a T2 p. 8 y AF pp. 10–12, la desigualdad acota el diferencial. El borrador indica cómo trasladar esta distinción al ejemplo del mástil, al enunciado y la pista del ejercicio 7 y al resumen: la estimación lineal no garantiza la tolerancia para el incremento finito.

La indicación para «Criterio de paro» (líneas 178–179) también queda resuelta: un cambio pequeño entre iteraciones permite detener el cálculo, pero no certifica cifras correctas. El ejercicio 2 sí compara con el error verdadero porque conoce el valor de referencia. No quedan observaciones pendientes para integrar la ampliación.
