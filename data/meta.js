/* Base de datos: meta. Edite el contenido respetando el formato JSON. */
window.BAS = window.BAS || {};
window.BAS.meta = {
 "proyecto": "Biblia de Auditoría de Sistemas — ISO/IEC 27001 e ISO/IEC 27002",
 "version_datos": "0.1.0",
 "nota_legal": "Los textos de esta aplicación son resúmenes y guías de auditoría redactados con fines académicos. No reproducen el texto oficial de las normas ISO/IEC, que están protegidas por derechos de autor. Consulte siempre la versión oficial adquirida en ISO o en el organismo nacional (p. ej. ICONTEC en Colombia).",
 "temas": [
  {
   "id": "5",
   "nombre": "Controles organizacionales",
   "corto": "Organizacionales",
   "cantidad": 37,
   "color": "org",
   "descripcion": "Políticas, roles, gestión de activos, accesos, proveedores, incidentes, continuidad y cumplimiento."
  },
  {
   "id": "6",
   "nombre": "Controles de personas",
   "corto": "Personas",
   "cantidad": 8,
   "color": "per",
   "descripcion": "Selección, contratación, concienciación, teletrabajo, confidencialidad y reporte de eventos."
  },
  {
   "id": "7",
   "nombre": "Controles físicos",
   "corto": "Físicos",
   "cantidad": 14,
   "color": "fis",
   "descripcion": "Perímetros, áreas seguras, equipos, medios de almacenamiento, servicios de soporte y cableado."
  },
  {
   "id": "8",
   "nombre": "Controles tecnológicos",
   "corto": "Tecnológicos",
   "cantidad": 34,
   "color": "tec",
   "descripcion": "Endpoints, accesos privilegiados, malware, vulnerabilidades, registros, redes, criptografía y desarrollo seguro."
  }
 ],
 "tecnicas": [
  {
   "id": "ENT",
   "nombre": "Entrevista",
   "descripcion": "Conversación estructurada con responsables del proceso para entender cómo opera el control y quién lo ejecuta.",
   "cuando": "Al inicio de la prueba de cada control y para corroborar lo documentado.",
   "limitacion": "Evidencia testimonial: debe corroborarse con otra técnica."
  },
  {
   "id": "DOC",
   "nombre": "Revisión documental",
   "descripcion": "Análisis de políticas, procedimientos, actas, contratos, registros e informes.",
   "cuando": "Para verificar diseño del control e información documentada exigida.",
   "limitacion": "Prueba que el control está escrito, no que opera."
  },
  {
   "id": "OBS",
   "nombre": "Observación",
   "descripcion": "Presenciar la ejecución del control en tiempo real (p. ej. ingreso a un área segura, un respaldo).",
   "cuando": "Controles operativos y físicos.",
   "limitacion": "Solo vale para el momento observado."
  },
  {
   "id": "INS",
   "nombre": "Inspección física",
   "descripcion": "Recorrido y verificación de instalaciones, equipos, medios y activos.",
   "cuando": "Controles físicos y de inventario.",
   "limitacion": "Requiere acompañamiento y permisos de acceso."
  },
  {
   "id": "CFG",
   "nombre": "Revisión de configuración",
   "descripcion": "Inspección de parámetros técnicos en sistemas, consolas, GPO, firewalls, nube o aplicaciones.",
   "cuando": "Controles tecnológicos.",
   "limitacion": "Requiere conocimiento técnico y acceso de solo lectura."
  },
  {
   "id": "MUE",
   "nombre": "Muestreo",
   "descripcion": "Selección estadística o por juicio de elementos de una población (altas, bajas, cambios, incidentes) para probar la operación del control.",
   "cuando": "Controles recurrentes con población grande.",
   "limitacion": "El tamaño y método de muestra deben justificarse."
  },
  {
   "id": "REE",
   "nombre": "Reejecución",
   "descripcion": "El auditor ejecuta nuevamente el control o el cálculo para verificar el resultado (p. ej. restaurar un respaldo).",
   "cuando": "Cuando se requiere la evidencia más fuerte de efectividad.",
   "limitacion": "Puede afectar la operación; planificar con el auditado."
  },
  {
   "id": "CAAT",
   "nombre": "Análisis de datos (CAAT)",
   "descripcion": "Uso de herramientas asistidas por computador para cruzar y analizar poblaciones completas (logs, usuarios vs. nómina).",
   "cuando": "Accesos, registros, segregación de funciones.",
   "limitacion": "Requiere asegurar integridad de los datos extraídos."
  },
  {
   "id": "TEC",
   "nombre": "Prueba técnica",
   "descripcion": "Escaneos de vulnerabilidades, pruebas de configuración, verificación de cifrado o de reglas, siempre autorizadas.",
   "cuando": "Redes, vulnerabilidades, criptografía, aplicaciones.",
   "limitacion": "Necesita autorización formal y alcance acordado (ver control 8.34)."
  },
  {
   "id": "REC",
   "nombre": "Recorrido (walkthrough)",
   "descripcion": "Seguir una transacción o caso de principio a fin a través del proceso y sus registros.",
   "cuando": "Procesos como gestión de cambios, incidentes o altas de usuarios.",
   "limitacion": "Un solo caso no prueba la operación en todo el período."
  }
 ],
 "ciber": [
  "Identificar",
  "Proteger",
  "Detectar",
  "Responder",
  "Recuperar"
 ],
 "relacion": {
  "resumen": "ISO/IEC 27001 dice QUÉ debe cumplir un Sistema de Gestión de Seguridad de la Información (SGSI) para ser certificado. ISO/IEC 27002 explica CÓMO implementar cada uno de los 93 controles que aparecen listados en el Anexo A de la 27001. Se auditan juntas: la 27001 es el criterio de certificación y la 27002 es la guía para evaluar si el control está bien implementado.",
  "comparacion": [
   {
    "aspecto": "Naturaleza",
    "iso27001": "Norma de requisitos (\"debe\")",
    "iso27002": "Guía de buenas prácticas (\"debería\")"
   },
   {
    "aspecto": "¿Certificable?",
    "iso27001": "Sí, por organismos acreditados",
    "iso27002": "No; no se certifica contra ella"
   },
   {
    "aspecto": "Contenido central",
    "iso27001": "Cláusulas 4 a 10 (sistema de gestión) + Anexo A (93 controles)",
    "iso27002": "93 controles con propósito, guía de implementación y atributos"
   },
   {
    "aspecto": "Enfoque",
    "iso27001": "Gestión de riesgos y mejora continua (PHVA)",
    "iso27002": "Implementación técnica y organizativa de controles"
   },
   {
    "aspecto": "Uso para el auditor",
    "iso27001": "Criterio de auditoría: se levantan no conformidades contra sus requisitos",
    "iso27002": "Referencia para evaluar la eficacia y el diseño de cada control"
   },
   {
    "aspecto": "Documento clave",
    "iso27001": "Declaración de Aplicabilidad (SoA), cláusula 6.1.3 d)",
    "iso27002": "Atributos de control para filtrar y agrupar (tipo, propiedad, concepto)"
   },
   {
    "aspecto": "Versión vigente",
    "iso27001": "ISO/IEC 27001:2022 (+ Enmienda 1:2024 sobre cambio climático)",
    "iso27002": "ISO/IEC 27002:2022"
   }
  ],
  "flujo": [
   {
    "paso": "1",
    "titulo": "Contexto y alcance",
    "norma": "27001 · 4",
    "texto": "La organización define su contexto, partes interesadas y el alcance del SGSI."
   },
   {
    "paso": "2",
    "titulo": "Evaluación de riesgos",
    "norma": "27001 · 6.1.2",
    "texto": "Identifica, analiza y valora los riesgos sobre confidencialidad, integridad y disponibilidad."
   },
   {
    "paso": "3",
    "titulo": "Tratamiento y selección de controles",
    "norma": "27001 · 6.1.3 + Anexo A",
    "texto": "Elige controles para tratar los riesgos y los compara con los 93 del Anexo A."
   },
   {
    "paso": "4",
    "titulo": "Declaración de Aplicabilidad",
    "norma": "27001 · 6.1.3 d)",
    "texto": "Justifica qué controles se incluyen o excluyen y su estado de implementación."
   },
   {
    "paso": "5",
    "titulo": "Implementación de controles",
    "norma": "27002 · 5 a 8",
    "texto": "Usa la guía 27002 para implementar cada control de manera eficaz."
   },
   {
    "paso": "6",
    "titulo": "Evaluación y auditoría",
    "norma": "27001 · 9",
    "texto": "Mide, audita internamente y la dirección revisa el desempeño del SGSI."
   },
   {
    "paso": "7",
    "titulo": "Mejora",
    "norma": "27001 · 10",
    "texto": "Corrige no conformidades y mejora continuamente."
   }
  ]
 },
 "fuentes": [
  {
   "titulo": "ISO/IEC 27001:2022 — Requisitos del SGSI",
   "url": "https://www.iso.org/standard/27001",
   "tipo": "Oficial ISO",
   "descripcion": "Ficha oficial de la norma certificable."
  },
  {
   "titulo": "ISO/IEC 27001:2022/Amd 1:2024 — Cambio climático",
   "url": "https://www.iso.org/standard/88435.html",
   "tipo": "Oficial ISO",
   "descripcion": "Enmienda que agrega la consideración del cambio climático en las cláusulas 4.1 y 4.2."
  },
  {
   "titulo": "ISO/IEC 27002:2022 — Controles de seguridad de la información",
   "url": "https://www.iso.org/standard/75652.html",
   "tipo": "Oficial ISO",
   "descripcion": "Ficha oficial de la guía de controles."
  },
  {
   "titulo": "ISO Online Browsing Platform (OBP)",
   "url": "https://www.iso.org/obp/ui/",
   "tipo": "Oficial ISO",
   "descripcion": "Consulta de términos, definiciones y vistas previas oficiales de las normas."
  },
  {
   "titulo": "ISO/IEC 27000 — Visión general y vocabulario",
   "url": "https://www.iso.org/standard/73906.html",
   "tipo": "Oficial ISO",
   "descripcion": "Términos y definiciones usados por toda la familia 27000 (de libre acceso)."
  },
  {
   "titulo": "ISO/IEC 27005:2022 — Gestión de riesgos",
   "url": "https://www.iso.org/standard/80585.html",
   "tipo": "Oficial ISO",
   "descripcion": "Guía para la gestión de riesgos de seguridad de la información."
  },
  {
   "titulo": "ISO/IEC 27007:2020 — Guía para auditar un SGSI",
   "url": "https://www.iso.org/standard/77802.html",
   "tipo": "Oficial ISO",
   "descripcion": "Directrices específicas para auditar sistemas de gestión de seguridad de la información."
  },
  {
   "titulo": "ISO 19011:2018 — Directrices para auditar sistemas de gestión",
   "url": "https://www.iso.org/standard/70017.html",
   "tipo": "Oficial ISO",
   "descripcion": "Principios y gestión de programas de auditoría."
  },
  {
   "titulo": "ICONTEC — Tienda de normas (NTC-ISO/IEC 27001)",
   "url": "https://tienda.icontec.org/",
   "tipo": "Organismo nacional (Colombia)",
   "descripcion": "Adopción nacional de las normas en Colombia."
  },
  {
   "titulo": "MinTIC — Modelo de Seguridad y Privacidad de la Información (MSPI)",
   "url": "https://gobiernodigital.mintic.gov.co/seguridadyprivacidad/portal/",
   "tipo": "Marco nacional (Colombia)",
   "descripcion": "Modelo para entidades públicas basado en ISO/IEC 27001."
  },
  {
   "titulo": "NIST Cybersecurity Framework 2.0",
   "url": "https://www.nist.gov/cyberframework",
   "tipo": "Marco complementario",
   "descripcion": "Útil para cruzar los conceptos de ciberseguridad (Identificar, Proteger, Detectar, Responder, Recuperar)."
  }
 ]
};
