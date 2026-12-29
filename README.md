# umh8263 · Análisis de eficiencia y productividad

Laboratorios interactivos de apoyo a **Análisis de eficiencia y productividad** (UMH 8263, optativa, 3 ECTS), Máster Universitario en Estadística Computacional y Ciencia de Datos para la Toma de Decisiones, Universidad Miguel Hernández de Elche. Un solo fichero (`index.html`): funciona en el navegador, sin cuenta, sin servidor y sin clave de IA.

**Usar la app:** https://campusia-mastercienciadatos.github.io/umh8263/

**Idiomas:** español (por defecto), inglés y portugués (`?lang=en`, `?lang=pt`). Un laboratorio se abre con `?lab=<id>` (`frontera`, `radial`, `objetivos`, `ranking`, `malmquist`, `robusta`, `arbol`).

> *English summary.* Seven labs on data envelopment analysis: drag units and watch the frontier move, look for peers and targets, rank the efficient ones, follow productivity over time and estimate robust and tree-based frontiers. First you predict, then you check, and then you practise with challenges marked by code. Works without an AI key.

## Qué hace

Cada laboratorio sigue el ciclo **predice** (pre-test; el simulador está bloqueado hasta entonces) → **experimenta** (con desafíos que comprueba el código) → **explica** → **practica** (retos generados y corregidos por código). El **simulacro** mezcla retos de todos los laboratorios.

| Laboratorio | Qué se hace | Retos de práctica | Desafíos |
|---|---|---|---|
| Mover la frontera | Arrastra unidades y compara rendimientos constantes y variables. | 4 tipos | 3 |
| Encoger recursos hasta la frontera | Elige una unidad con dos entradas y busca a sus referentes. | 4 tipos | 3 |
| ¿Qué objetivo es alcanzable? | Compara el objetivo radial con el más cercano. | 4 tipos | 3 |
| Ordenar a las que empatan | Desempata con supereficiencia y eficiencia cruzada. | 4 tipos | 3 |
| ¿Mejoras tú o mejora el sector? | Mueve unidades entre dos años y descompón el cambio. | 4 tipos | 3 |
| Una unidad rara y el entorno | Añade un dato atípico y compara solo con quien es comparable. | 4 tipos | 3 |
| Un árbol que dibuja fronteras | Elige el número de hojas y compara el error con DEA y FDH. | 4 tipos | 3 |

Además: ruta adaptativa explicada (BKT con olvido), repaso espaciado e intercalado (Leitner), progreso con ganancia de Hake, código equivalente en Python o R, panel del profesorado (`labs.json` validado y análisis de registros anónimos) y ejemplo de demostración.

## Relación con la guía docente

Los resultados de aprendizaje se copian literalmente de la guía de la UMH (validada el 21/06/2026, curso 2026-27); la traducción al portugués es del equipo. **Los temas, textos, retos, pistas y parámetros son propuestas pendientes de revisión por el profesorado**, y la app lo indica en pantalla.

- Las cuatro unidades de la guía tienen laboratorio: eficiencia no paramétrica (dos), objetivos y rankings (dos), cambio de productividad (uno), fronteras robustas y condicionales (uno) y fronteras con aprendizaje automático (uno).
- La versión inglesa de la segunda unidad («Benchmarking in DEA») no coincide con la española («Variables de entorno y fronteras robustas (DEA condicional)»); la app cubre las dos.
- La guía pide manejar software sin decir cuál; el código en Python es una propuesta.
- El examen final vale un 70 % y el portafolio un 30 %. El simulacro de la app no reproduce ese examen.

## Límites

- Los simuladores usan una o dos entradas y una salida.
- No se tratan modelos de red, difusos ni con salidas no deseables, ni la inferencia por bootstrap.
- El árbol de eficiencia es una versión reducida, con una entrada y sin poda por validación cruzada.
- La detección de conceptos busca palabras; no evalúa si el razonamiento es correcto. El filtro del tutor reduce, no elimina, el riesgo de que revele la respuesta.
- No se ha probado con una clave de IA real ni con estudiantes: no hay datos sobre su efecto en el aprendizaje.

## IA y privacidad

La IA es opcional. Con la clave propia del estudiante (OpenAI, Google Gemini o Anthropic Claude) se activa un tutor socrático inspirado en Kestin et al. (2025, doi:10.1038/s41598-025-97652-6): recibe la solución para orientar y el código quita las frases que la revelen. No pone notas. Todo lo demás se queda en el navegador; antes del primer envío se muestra lo que sale, con correos, teléfonos e identificadores enmascarados (no los nombres propios). El registro para investigación es voluntario y anónimo; publicar resultados exige la aprobación del órgano de ética, consentimiento informado y RGPD.

## Desarrollo

`python3 build.py` monta `index.html`; `node tests/retos_test.cjs` y `node tests/dominio_test.cjs` prueban la lógica. Para adaptarla: `app.json`, `src/curriculum.js` y `src/labs.js`.

## Autoría, licencia y cita

- Fernando Borrás Rocher ([0000-0002-5519-4573](https://orcid.org/0000-0002-5519-4573)), Universidad Miguel Hernández de Elche
- Juan Aparicio Baeza ([0000-0002-0867-0004](https://orcid.org/0000-0002-0867-0004)), Universidad Miguel Hernández de Elche
- María Dolores Guillén García ([0000-0002-2445-5654](https://orcid.org/0000-0002-2445-5654)), Universidad Miguel Hernández de Elche

Licencia MIT (`LICENSE`). Cita: Borrás Rocher, F., Aparicio Baeza, J., Guillén García, M. (2026). *umh8263: interactive labs for Efficiency and productivity analysis (UMH Master's Degree in Computational Statistics and Data Science for Decision Making)* (versión 1.0.0) [Software]. https://doi.org/10.5281/zenodo.25769757 Metadatos en `CITATION.cff`.
