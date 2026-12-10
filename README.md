# Biblia de Auditoría de Sistemas — ISO/IEC 27001 e ISO/IEC 27002

Aplicación web de consulta rápida para auditores de sistemas: busca controles, numerales, técnicas de auditoría, evidencias esperadas y riesgos asociados de **ISO/IEC 27001:2022** (requisitos y certificación) e **ISO/IEC 27002:2022** (guía de implementación de controles).

## Funcionalidades

- **Buscador global** (atajo `/`) en todo el contenido: controles, cláusulas, técnicas, relación entre normas y fuentes. Ignora tildes, resalta coincidencias y acepta numerales (`5.15`, `A.8.13`).
- **93 controles** de ISO/IEC 27002 / Anexo A con filtros por tema, tipo de control, propiedad (C-I-D), concepto de ciberseguridad, técnica y controles nuevos de 2022.
- **Cláusulas 4 a 10** de ISO/IEC 27001 con preguntas del auditor, evidencias y riesgos.
- **Cómo se complementan** las dos normas: comparación, flujo de trabajo, ciclo PHVA y mapa cláusulas → controles.
- **Técnicas de auditoría** (entrevista, muestreo, reejecución, CAAT…).
- **Mi checklist**: estado de cada control/cláusula y notas, guardados en el navegador; exportación a CSV (Excel) y respaldo JSON.
- Diseño responsivo, tema claro/oscuro, enlaces directos a cada ficha (`#/control/8.13`), impresión de fichas.

## Estructura

```
index.html          Página única
css/styles.css      Estilos
js/app.js           Lógica (sin dependencias ni compilación)
data/controles.js   93 controles ISO/IEC 27002:2022
data/clausulas.js   Requisitos ISO/IEC 27001:2022 (cláusulas 4–10)
data/meta.js        Temas, técnicas, relación entre normas y fuentes oficiales
```

La "base de datos" son datos en formato JSON dentro de archivos `.js` (`window.BAS.controles = [ ... ];`). Se cargan con etiquetas `<script>`, así la app funciona igual abriendo `index.html` con doble clic, en un servidor local o en GitHub Pages. Para agregar o corregir contenido basta con editar el arreglo respetando el formato JSON (comillas dobles, sin coma después del último elemento).

## Ejecutar en local

Doble clic sobre `index.html`. No requiere servidor ni instalación.

## Publicar en GitHub Pages

1. Crear un repositorio y subir el contenido de esta carpeta.
2. *Settings → Pages → Deploy from a branch → `main` / root*.
3. La app quedará en `https://<usuario>.github.io/<repositorio>/`.

## Aviso

Los textos son resúmenes con fines académicos redactados para esta aplicación; no reproducen el texto oficial de las normas ISO/IEC, protegidas por derechos de autor. Los atributos de control son orientativos y deben verificarse con la norma oficial.
