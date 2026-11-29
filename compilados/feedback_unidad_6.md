# Feedback del Juez — Unidad 6

## Ronda 1 — Veredicto: RECHAZADO con observaciones subsanables

El borrador cubre todo el programa y usa ambas bibliografías obligatorias, pero tiene tres
problemas concretos que deben corregirse antes del compilado final.

### Aciertos

1. Cubre literalmente los seis ítems del Tema 6 del programa.
2. Integra aportes explícitos y distinguibles de Burden & Faires 10.ª ed. y Chapra & Canale 5.ª ed.
3. Las fórmulas de diferenciación, Richardson y trapecio compuesto son verificables.
4. La advertencia truncamiento/redondeo está bien planteada.

### Observaciones obligatorias

**O1. Error de signo/denominador en la regla de Simpson 3/8.** El borrador escribía
$E_t=-\frac{3(b-a)^5}{71680}f^{(4)}(\xi)$, valor que no figura en ninguna fuente. Burden 10.ª ed.
(ec. 4.27) da $E_t=-\frac{3h^5}{80}f^{(4)}(\xi)$ y Chapra 5.ª ed. (ec. 21.21), con
$h=(b-a)/3$, da $E_t=-\frac{(b-a)^5}{6480}f^{(4)}(\xi)$. Corregir a esa forma.

**O2. Falta el índice.** Había «Mapa de la unidad» pero no el índice numerado exigido por el
procedimiento. Agregarlo con el listado de secciones 1-7 y sus subsecciones.

**O3. Justificación falsa en el ejemplo combinado.** El borrador afirmaba que el esquema
combinado daba el valor exacto «porque el integrando es polinomio de grado 5 y ambas reglas son
exactas hasta grado 3». Es contradictorio: si el integrando es de grado 5, las reglas de grado 2
y 3 no son exactas. Chapra (ejemplo 21.6) da $1.645077$, con error $-0.28\%$. Corregir con los
valores del ejemplo y reformular la justificación en términos de número impar de segmentos.

### Observaciones menores (deseables, no bloqueantes)

- M1. Verificar que $-\frac{(b-a)^5}{2880}f^{(4)}(\xi)=-\frac{h^5}{90}f^{(4)}(\xi)$ para Simpson 1/3
  con $b-a=2h$ (es correcto).
- M2. Definir $I_m$ / $I_l$ como «paso más fino» / «paso el doble de grande» y usar el mismo
  convenio de índices en $R_{i,j}$ y en las tres combinaciones explícitas.
- M3. Aclarar que la tabla de Romberg se llena por filas (algoritmo 4.2 de Burden) y que la tabla
  es triangular superior: la primera fila tiene las cuatro columnas y la última, solo la primera.

### Bloqueante adicional detectado al contrastar la tabla

La tabla de Romberg del borrador estaba desplazada: se había escrito $1.640533$ en la columna
$O(h^6)$ de la fila 2 y en la $O(h^8)$ de las filas 3 y 4. La figura 22.3 de Chapra es:

| Fila | $O(h^2)$ | $O(h^4)$ | $O(h^6)$ | $O(h^8)$ |
|---|---|---|---|---|
| 1 | 0.172800 | 1.367467 | 1.640533 | 1.640533 |
| 2 | 1.068800 | 1.623467 | 1.640533 | — |
| 3 | 1.484800 | 1.639467 | — | — |
| 4 | 1.600800 | — | — | — |

Corregir la orientación triangular.

---

## Ronda 2 — Veredicto: APROBADO

Se verificó en el borrador corregido que:

- Se agregó el **Índice** con las secciones 1-7 y subsecciones. ✔
- El error de Simpson 3/8 ahora es $-\frac{3h^5}{80}f^{(4)}(\xi)=-\frac{(b-a)^5}{6480}f^{(4)}(\xi)$,
  coincidente con Burden 4.27 y Chapra 21.21. ✔
- La tabla de Romberg respeta la triangularidad de la figura 22.3 de Chapra. ✔
- El ejemplo combinado usa los datos y el resultado del ejemplo 21.6 de Chapra
  ($1.645077$, $e_t=-0.28\%$) y ya no afirma una exactitud falsa. ✔
- Se definieron $I_m$/$I_l$, se indicó el llenado por filas y se ajustó la nota sobre la edición 7.ª
  de Burden para dejar claro que no se usó como fuente. ✔

**Conclusión:** el borrador está habilitado para pasar al Escritor Final. No se requiere una
tercera ronda (el regla permite máximo 2).
