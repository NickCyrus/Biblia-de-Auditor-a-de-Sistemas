/* Base de datos: clausulas. Edite el contenido respetando el formato JSON. */
window.BAS = window.BAS || {};
window.BAS.clausulas = [
 {
  "id": "4.1",
  "titulo": "Comprensión de la organización y de su contexto",
  "grupo": "4 · Contexto de la organización",
  "phva": "Planificar",
  "requisito": "Determinar las cuestiones internas y externas pertinentes para el propósito de la organización que afectan su capacidad de lograr los resultados del SGSI. La Enmienda 1:2024 pide considerar si el cambio climático es una cuestión pertinente.",
  "preguntas": [
   "¿Cómo identificó la organización sus cuestiones internas y externas?",
   "¿Se revisan periódicamente (p. ej. en la revisión por la dirección)?",
   "¿Se evaluó la pertinencia del cambio climático?"
  ],
  "evidencias": [
   "Análisis de contexto (DOFA, PESTEL u otro)",
   "Actas de revisión por la dirección donde se actualice el contexto"
  ],
  "riesgos": [
   "SGSI desalineado con la estrategia del negocio",
   "Omisión de amenazas externas relevantes"
  ],
  "controles": [
   "5.1",
   "5.31"
  ],
  "palabras_clave": [
   "contexto",
   "dofa",
   "pestel",
   "cambio climático",
   "cuestiones internas",
   "cuestiones externas"
  ]
 },
 {
  "id": "4.2",
  "titulo": "Comprensión de las necesidades y expectativas de las partes interesadas",
  "grupo": "4 · Contexto de la organización",
  "phva": "Planificar",
  "requisito": "Identificar las partes interesadas pertinentes, sus requisitos de seguridad de la información y cuáles de ellos se abordarán mediante el SGSI.",
  "preguntas": [
   "¿Quiénes son las partes interesadas y qué requieren?",
   "¿Qué requisitos legales y contractuales se derivan de ellas?",
   "¿Cómo se decide cuáles se abordan en el SGSI?"
  ],
  "evidencias": [
   "Matriz de partes interesadas y requisitos",
   "Matriz de requisitos legales"
  ],
  "riesgos": [
   "Incumplimientos contractuales o regulatorios",
   "Expectativas de clientes no cubiertas"
  ],
  "controles": [
   "5.31",
   "5.34",
   "5.20"
  ],
  "palabras_clave": [
   "partes interesadas",
   "stakeholders",
   "requisitos",
   "clientes",
   "reguladores"
  ]
 },
 {
  "id": "4.3",
  "titulo": "Determinación del alcance del SGSI",
  "grupo": "4 · Contexto de la organización",
  "phva": "Planificar",
  "requisito": "Definir límites y aplicabilidad del SGSI considerando contexto, partes interesadas e interfaces y dependencias con terceros. El alcance debe estar disponible como información documentada.",
  "preguntas": [
   "¿El alcance documentado incluye procesos, sedes, tecnologías e interfaces?",
   "¿Las exclusiones están justificadas?",
   "¿Coincide con el alcance del certificado?"
  ],
  "evidencias": [
   "Documento de alcance del SGSI (información documentada obligatoria)",
   "Mapa de procesos e interfaces"
  ],
  "riesgos": [
   "Alcance artificialmente reducido que deja fuera activos críticos",
   "Interfaces con terceros no controladas"
  ],
  "controles": [
   "5.9",
   "5.19"
  ],
  "palabras_clave": [
   "alcance",
   "límites",
   "interfaces",
   "dependencias",
   "exclusiones"
  ],
  "documentada": true
 },
 {
  "id": "4.4",
  "titulo": "Sistema de gestión de seguridad de la información",
  "grupo": "4 · Contexto de la organización",
  "phva": "Planificar",
  "requisito": "Establecer, implementar, mantener y mejorar continuamente el SGSI, incluyendo los procesos necesarios y sus interacciones.",
  "preguntas": [
   "¿Están identificados los procesos del SGSI y sus interacciones?",
   "¿Hay evidencia de mejora continua?"
  ],
  "evidencias": [
   "Mapa de procesos del SGSI",
   "Manual o descripción del SGSI"
  ],
  "riesgos": [
   "SGSI documental sin operación real"
  ],
  "controles": [
   "5.1",
   "5.37"
  ],
  "palabras_clave": [
   "sgsi",
   "procesos",
   "sistema de gestión",
   "interacciones"
  ]
 },
 {
  "id": "5.1",
  "titulo": "Liderazgo y compromiso",
  "grupo": "5 · Liderazgo",
  "phva": "Planificar",
  "requisito": "La alta dirección demuestra liderazgo asegurando la política y objetivos, la integración en los procesos, los recursos, la comunicación y el apoyo a otros roles.",
  "preguntas": [
   "¿Cómo participa la alta dirección en el SGSI?",
   "¿Se asignan recursos presupuestales?",
   "¿La dirección comunica la importancia de la seguridad?"
  ],
  "evidencias": [
   "Actas de comité de seguridad o de dirección",
   "Presupuesto aprobado para seguridad",
   "Comunicados de la dirección"
  ],
  "riesgos": [
   "Falta de recursos",
   "SGSI percibido como tarea exclusiva de TI"
  ],
  "controles": [
   "5.4",
   "5.1"
  ],
  "palabras_clave": [
   "liderazgo",
   "alta dirección",
   "compromiso",
   "recursos",
   "gerencia"
  ]
 },
 {
  "id": "5.2",
  "titulo": "Política",
  "grupo": "5 · Liderazgo",
  "phva": "Planificar",
  "requisito": "Establecer una política de seguridad de la información adecuada al propósito, que incluya objetivos o el marco para fijarlos y compromisos de cumplir requisitos y mejorar continuamente; documentada, comunicada y disponible.",
  "preguntas": [
   "¿La política está aprobada por la alta dirección?",
   "¿Incluye compromiso de cumplimiento y mejora continua?",
   "¿Cómo se comunicó y a quién?"
  ],
  "evidencias": [
   "Política de seguridad firmada y vigente (información documentada obligatoria)",
   "Evidencia de divulgación (intranet, correos, capacitaciones)"
  ],
  "riesgos": [
   "Política desactualizada o desconocida por el personal"
  ],
  "controles": [
   "5.1"
  ],
  "palabras_clave": [
   "política",
   "politica de seguridad",
   "compromiso",
   "divulgación"
  ],
  "documentada": true
 },
 {
  "id": "5.3",
  "titulo": "Roles, responsabilidades y autoridades en la organización",
  "grupo": "5 · Liderazgo",
  "phva": "Planificar",
  "requisito": "La alta dirección asigna y comunica responsabilidades y autoridades para asegurar la conformidad del SGSI y para informar sobre su desempeño.",
  "preguntas": [
   "¿Quién es responsable del SGSI (p. ej. CISO, oficial de seguridad)?",
   "¿Las responsabilidades están formalizadas y comunicadas?"
  ],
  "evidencias": [
   "Manual de funciones o RACI",
   "Resolución o nombramiento del responsable del SGSI"
  ],
  "riesgos": [
   "Vacíos de responsabilidad",
   "Conflictos de interés entre roles"
  ],
  "controles": [
   "5.2",
   "5.3"
  ],
  "palabras_clave": [
   "roles",
   "responsabilidades",
   "autoridades",
   "ciso",
   "raci"
  ]
 },
 {
  "id": "6.1.1",
  "titulo": "Acciones para abordar riesgos y oportunidades — Generalidades",
  "grupo": "6 · Planificación",
  "phva": "Planificar",
  "requisito": "Al planificar el SGSI, considerar contexto y partes interesadas para determinar riesgos y oportunidades que deben abordarse, planificar acciones y evaluar su eficacia.",
  "preguntas": [
   "¿Se identificaron riesgos y oportunidades del propio SGSI?",
   "¿Cómo se evalúa la eficacia de las acciones?"
  ],
  "evidencias": [
   "Matriz de riesgos y oportunidades del SGSI",
   "Plan de acción"
  ],
  "riesgos": [
   "Acciones no integradas a los procesos"
  ],
  "controles": [],
  "palabras_clave": [
   "riesgos",
   "oportunidades",
   "planificación"
  ]
 },
 {
  "id": "6.1.2",
  "titulo": "Evaluación de riesgos de seguridad de la información",
  "grupo": "6 · Planificación",
  "phva": "Planificar",
  "requisito": "Definir y aplicar un proceso de evaluación de riesgos con criterios de aceptación, que produzca resultados coherentes, válidos y comparables; identificar riesgos de pérdida de confidencialidad, integridad y disponibilidad, sus dueños, y analizarlos y valorarlos.",
  "preguntas": [
   "¿Existe una metodología documentada con criterios de aceptación?",
   "¿Cada riesgo tiene un dueño asignado?",
   "¿Los resultados son repetibles y comparables?",
   "¿Cuándo se realizó la última evaluación?"
  ],
  "evidencias": [
   "Metodología de gestión de riesgos",
   "Matriz de riesgos (información documentada obligatoria)",
   "Criterios de aceptación aprobados"
  ],
  "riesgos": [
   "Riesgos subestimados",
   "Metodología subjetiva y no repetible"
  ],
  "controles": [
   "5.9",
   "5.7",
   "8.8"
  ],
  "palabras_clave": [
   "evaluación de riesgos",
   "matriz de riesgos",
   "probabilidad",
   "impacto",
   "dueño del riesgo",
   "criterios de aceptación"
  ],
  "documentada": true
 },
 {
  "id": "6.1.3",
  "titulo": "Tratamiento de riesgos de seguridad de la información",
  "grupo": "6 · Planificación",
  "phva": "Planificar",
  "requisito": "Seleccionar opciones de tratamiento, determinar los controles necesarios, compararlos con el Anexo A, elaborar la Declaración de Aplicabilidad (SoA), formular el plan de tratamiento y obtener la aprobación de los dueños de riesgo y la aceptación del riesgo residual.",
  "preguntas": [
   "¿Existe una SoA con justificación de inclusión y exclusión de los 93 controles?",
   "¿El plan de tratamiento tiene responsables y fechas?",
   "¿Los dueños aprobaron el riesgo residual?"
  ],
  "evidencias": [
   "Declaración de Aplicabilidad (SoA)",
   "Plan de tratamiento de riesgos",
   "Actas de aceptación de riesgo residual"
  ],
  "riesgos": [
   "Exclusiones de controles sin justificación",
   "Riesgo residual no aceptado formalmente"
  ],
  "controles": [],
  "palabras_clave": [
   "tratamiento",
   "soa",
   "declaración de aplicabilidad",
   "anexo a",
   "riesgo residual",
   "plan de tratamiento"
  ],
  "documentada": true
 },
 {
  "id": "6.2",
  "titulo": "Objetivos de seguridad de la información y planificación para lograrlos",
  "grupo": "6 · Planificación",
  "phva": "Planificar",
  "requisito": "Establecer objetivos coherentes con la política, medibles cuando sea posible, monitoreados, comunicados y actualizados, definiendo qué se hará, recursos, responsables, plazos y cómo se evaluarán.",
  "preguntas": [
   "¿Los objetivos son medibles?",
   "¿Se hace seguimiento y se reportan?"
  ],
  "evidencias": [
   "Objetivos e indicadores documentados",
   "Tablero o informe de seguimiento"
  ],
  "riesgos": [
   "Objetivos genéricos sin medición"
  ],
  "controles": [],
  "palabras_clave": [
   "objetivos",
   "indicadores",
   "kpi",
   "metas"
  ],
  "documentada": true
 },
 {
  "id": "6.3",
  "titulo": "Planificación de los cambios",
  "grupo": "6 · Planificación",
  "phva": "Planificar",
  "requisito": "Cuando sea necesario cambiar el SGSI, los cambios se llevan a cabo de forma planificada. (Requisito nuevo en la edición 2022.)",
  "preguntas": [
   "¿Cómo se planifican los cambios al SGSI (alcance, estructura, procesos)?"
  ],
  "evidencias": [
   "Plan de cambios del SGSI",
   "Registros de control de cambios del sistema de gestión"
  ],
  "riesgos": [
   "Cambios no controlados que degradan el SGSI"
  ],
  "controles": [
   "8.32"
  ],
  "palabras_clave": [
   "cambios",
   "planificación de cambios",
   "nuevo 2022"
  ]
 },
 {
  "id": "7.1",
  "titulo": "Recursos",
  "grupo": "7 · Soporte",
  "phva": "Hacer",
  "requisito": "Determinar y proporcionar los recursos necesarios para el SGSI.",
  "preguntas": [
   "¿Los recursos humanos, técnicos y financieros son suficientes?"
  ],
  "evidencias": [
   "Presupuesto",
   "Plan de recursos o de personal"
  ],
  "riesgos": [
   "Controles no implementados por falta de recursos"
  ],
  "controles": [],
  "palabras_clave": [
   "recursos",
   "presupuesto"
  ]
 },
 {
  "id": "7.2",
  "titulo": "Competencia",
  "grupo": "7 · Soporte",
  "phva": "Hacer",
  "requisito": "Determinar la competencia necesaria, asegurar que las personas sean competentes por educación, formación o experiencia, tomar acciones para adquirirla y conservar evidencia.",
  "preguntas": [
   "¿Están definidos los perfiles de competencia para roles de seguridad?",
   "¿Se conservan certificados y registros de formación?"
  ],
  "evidencias": [
   "Perfiles de cargo",
   "Hojas de vida y certificaciones",
   "Registros de capacitación (información documentada obligatoria)"
  ],
  "riesgos": [
   "Personal sin la competencia para operar controles críticos"
  ],
  "controles": [
   "6.3"
  ],
  "palabras_clave": [
   "competencia",
   "formación",
   "capacitación",
   "perfiles"
  ],
  "documentada": true
 },
 {
  "id": "7.3",
  "titulo": "Toma de conciencia",
  "grupo": "7 · Soporte",
  "phva": "Hacer",
  "requisito": "Las personas deben conocer la política, su contribución a la eficacia del SGSI y las consecuencias de no cumplir.",
  "preguntas": [
   "¿El personal conoce la política y cómo reportar incidentes?",
   "Entreviste a una muestra de empleados."
  ],
  "evidencias": [
   "Campañas de concienciación",
   "Resultados de simulacros de phishing",
   "Evaluaciones post-capacitación"
  ],
  "riesgos": [
   "Ingeniería social exitosa",
   "Incumplimiento por desconocimiento"
  ],
  "controles": [
   "6.3",
   "6.8"
  ],
  "palabras_clave": [
   "concienciación",
   "sensibilización",
   "awareness",
   "phishing"
  ]
 },
 {
  "id": "7.4",
  "titulo": "Comunicación",
  "grupo": "7 · Soporte",
  "phva": "Hacer",
  "requisito": "Determinar las comunicaciones internas y externas pertinentes: qué, cuándo, con quién y cómo comunicar.",
  "preguntas": [
   "¿Existe una matriz de comunicaciones del SGSI?"
  ],
  "evidencias": [
   "Matriz o plan de comunicaciones"
  ],
  "riesgos": [
   "Comunicación inadecuada en incidentes"
  ],
  "controles": [
   "5.5",
   "5.6"
  ],
  "palabras_clave": [
   "comunicación",
   "plan de comunicaciones"
  ]
 },
 {
  "id": "7.5",
  "titulo": "Información documentada",
  "grupo": "7 · Soporte",
  "phva": "Hacer",
  "requisito": "Incluir la información documentada requerida por la norma y la que la organización considere necesaria; controlar su creación, actualización, distribución, acceso, conservación y disposición.",
  "preguntas": [
   "¿Existe un procedimiento de control documental?",
   "¿Los documentos tienen versión, aprobación y fecha?",
   "¿Se controlan documentos de origen externo?"
  ],
  "evidencias": [
   "Listado maestro de documentos",
   "Procedimiento de control documental",
   "Historial de versiones"
  ],
  "riesgos": [
   "Uso de documentos obsoletos",
   "Pérdida de registros"
  ],
  "controles": [
   "5.33",
   "5.37"
  ],
  "palabras_clave": [
   "información documentada",
   "control documental",
   "registros",
   "versiones"
  ]
 },
 {
  "id": "8.1",
  "titulo": "Planificación y control operacional",
  "grupo": "8 · Operación",
  "phva": "Hacer",
  "requisito": "Planificar, implementar y controlar los procesos necesarios, establecer criterios, controlar cambios planificados y procesos, productos o servicios suministrados externamente.",
  "preguntas": [
   "¿Cómo se controlan los procesos tercerizados pertinentes al SGSI?",
   "¿Se revisan las consecuencias de cambios no previstos?"
  ],
  "evidencias": [
   "Procedimientos operativos",
   "Registros de control de cambios",
   "Evaluación de proveedores"
  ],
  "riesgos": [
   "Procesos externos fuera de control"
  ],
  "controles": [
   "5.19",
   "5.22",
   "8.32",
   "5.37"
  ],
  "palabras_clave": [
   "operación",
   "control operacional",
   "tercerización",
   "outsourcing"
  ],
  "documentada": true
 },
 {
  "id": "8.2",
  "titulo": "Evaluación de riesgos de seguridad de la información",
  "grupo": "8 · Operación",
  "phva": "Hacer",
  "requisito": "Realizar evaluaciones de riesgos a intervalos planificados y cuando ocurran cambios significativos, conservando los resultados.",
  "preguntas": [
   "¿Con qué frecuencia se repite la evaluación?",
   "¿Se reevaluó tras cambios significativos?"
  ],
  "evidencias": [
   "Resultados de evaluaciones de riesgo fechados"
  ],
  "riesgos": [
   "Matriz de riesgos desactualizada"
  ],
  "controles": [],
  "palabras_clave": [
   "evaluación de riesgos",
   "periodicidad",
   "cambios significativos"
  ],
  "documentada": true
 },
 {
  "id": "8.3",
  "titulo": "Tratamiento de riesgos de seguridad de la información",
  "grupo": "8 · Operación",
  "phva": "Hacer",
  "requisito": "Implementar el plan de tratamiento de riesgos y conservar los resultados.",
  "preguntas": [
   "¿Qué porcentaje del plan de tratamiento está ejecutado?",
   "¿Hay evidencias de los controles implementados?"
  ],
  "evidencias": [
   "Seguimiento del plan de tratamiento",
   "Evidencias de implementación de controles"
  ],
  "riesgos": [
   "Plan de tratamiento sin ejecución"
  ],
  "controles": [],
  "palabras_clave": [
   "tratamiento",
   "plan de tratamiento",
   "implementación"
  ],
  "documentada": true
 },
 {
  "id": "9.1",
  "titulo": "Seguimiento, medición, análisis y evaluación",
  "grupo": "9 · Evaluación del desempeño",
  "phva": "Verificar",
  "requisito": "Determinar qué medir, métodos, cuándo y quién mide y analiza, y evaluar el desempeño y la eficacia del SGSI.",
  "preguntas": [
   "¿Qué indicadores de seguridad existen?",
   "¿Los métodos producen resultados comparables y reproducibles?"
  ],
  "evidencias": [
   "Fichas de indicadores",
   "Informes de medición (información documentada obligatoria)"
  ],
  "riesgos": [
   "Decisiones sin datos",
   "Controles ineficaces no detectados"
  ],
  "controles": [
   "8.16"
  ],
  "palabras_clave": [
   "medición",
   "indicadores",
   "métricas",
   "seguimiento",
   "kpi"
  ],
  "documentada": true
 },
 {
  "id": "9.2",
  "titulo": "Auditoría interna",
  "grupo": "9 · Evaluación del desempeño",
  "phva": "Verificar",
  "requisito": "Realizar auditorías internas a intervalos planificados para verificar la conformidad con los requisitos propios y de la norma, y la implementación eficaz; con programa, criterios, alcance, auditores objetivos e informe a la dirección.",
  "preguntas": [
   "¿Existe un programa de auditoría que cubra todo el alcance?",
   "¿Los auditores son independientes del área auditada?",
   "¿Se reportan resultados a la dirección?"
  ],
  "evidencias": [
   "Programa de auditoría",
   "Planes e informes de auditoría (información documentada obligatoria)",
   "Perfiles de auditores"
  ],
  "riesgos": [
   "Auditorías superficiales o sin independencia"
  ],
  "controles": [
   "5.35",
   "5.36",
   "8.34"
  ],
  "palabras_clave": [
   "auditoría interna",
   "programa de auditoría",
   "auditor",
   "independencia",
   "19011",
   "27007"
  ],
  "documentada": true
 },
 {
  "id": "9.3",
  "titulo": "Revisión por la dirección",
  "grupo": "9 · Evaluación del desempeño",
  "phva": "Verificar",
  "requisito": "La alta dirección revisa el SGSI a intervalos planificados considerando estado de acciones previas, cambios, retroalimentación de desempeño, partes interesadas, riesgos y oportunidades de mejora; sus resultados incluyen decisiones de mejora y cambios.",
  "preguntas": [
   "¿El acta cubre todas las entradas exigidas?",
   "¿Qué decisiones se tomaron y se ejecutaron?"
  ],
  "evidencias": [
   "Acta de revisión por la dirección (información documentada obligatoria)"
  ],
  "riesgos": [
   "Dirección desconectada del desempeño real del SGSI"
  ],
  "controles": [
   "5.1",
   "5.4"
  ],
  "palabras_clave": [
   "revisión por la dirección",
   "alta dirección",
   "acta",
   "decisiones"
  ],
  "documentada": true
 },
 {
  "id": "10.1",
  "titulo": "Mejora continua",
  "grupo": "10 · Mejora",
  "phva": "Actuar",
  "requisito": "Mejorar continuamente la conveniencia, adecuación y eficacia del SGSI.",
  "preguntas": [
   "¿Qué mejoras se implementaron en el último ciclo?"
  ],
  "evidencias": [
   "Registro de mejoras",
   "Proyectos de mejora"
  ],
  "riesgos": [
   "SGSI estancado"
  ],
  "controles": [
   "5.27"
  ],
  "palabras_clave": [
   "mejora continua",
   "mejora",
   "phva"
  ]
 },
 {
  "id": "10.2",
  "titulo": "No conformidad y acción correctiva",
  "grupo": "10 · Mejora",
  "phva": "Actuar",
  "requisito": "Ante una no conformidad, reaccionar, evaluar la necesidad de eliminar sus causas, implementar acciones, revisar su eficacia y conservar evidencia.",
  "preguntas": [
   "¿Se hace análisis de causa raíz?",
   "¿Se verifica la eficacia de las acciones?",
   "Tome una muestra de no conformidades cerradas."
  ],
  "evidencias": [
   "Registro de no conformidades y acciones correctivas (información documentada obligatoria)",
   "Análisis de causa raíz (5 porqués, Ishikawa)"
  ],
  "riesgos": [
   "No conformidades recurrentes"
  ],
  "controles": [
   "5.27"
  ],
  "palabras_clave": [
   "no conformidad",
   "acción correctiva",
   "causa raíz",
   "hallazgo"
  ],
  "documentada": true
 }
];
