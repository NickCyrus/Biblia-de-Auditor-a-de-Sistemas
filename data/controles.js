/* Base de datos: controles. Edite el contenido respetando el formato JSON. */
window.BAS = window.BAS || {};
window.BAS.controles = [
 {
  "id": "5.1",
  "nombre": "Políticas de seguridad de la información",
  "en": "Policies for information security",
  "tema": "5",
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Identificar"
  ],
  "objetivo": "Contar con una política general y políticas temáticas aprobadas por la dirección, comunicadas y revisadas periódicamente, que orienten la seguridad según el negocio y los requisitos legales.",
  "procedimientos": [
   "Verificar aprobación formal y fecha de la última revisión de la política general y las temáticas.",
   "Comprobar que se comunicaron a personal y terceros pertinentes.",
   "Validar que existe un ciclo de revisión ante cambios significativos."
  ],
  "evidencias": [
   "Política general firmada",
   "Políticas temáticas (accesos, criptografía, backups, etc.)",
   "Registros de divulgación y aceptación",
   "Historial de versiones"
  ],
  "riesgos": [
   "Personal sin directrices claras",
   "Políticas obsoletas frente a nuevas amenazas"
  ],
  "tecnicas": [
   "DOC",
   "ENT",
   "MUE"
  ],
  "clausulas": [
   "5.2",
   "7.5"
  ],
  "palabras_clave": [
   "política",
   "politicas tematicas",
   "aprobación",
   "directrices"
  ]
 },
 {
  "id": "5.2",
  "nombre": "Roles y responsabilidades de seguridad de la información",
  "en": "Information security roles and responsibilities",
  "tema": "5",
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Identificar"
  ],
  "objetivo": "Definir y asignar las responsabilidades de seguridad según las necesidades de la organización, incluyendo dueños de activos y de riesgos.",
  "procedimientos": [
   "Revisar manual de funciones o matriz RACI de seguridad.",
   "Entrevistar a dueños de activos para confirmar que conocen su rol.",
   "Verificar que los roles críticos tienen suplente."
  ],
  "evidencias": [
   "Matriz RACI",
   "Manual de funciones",
   "Nombramiento del responsable de seguridad"
  ],
  "riesgos": [
   "Tareas de seguridad sin responsable",
   "Decisiones de riesgo tomadas por quien no tiene autoridad"
  ],
  "tecnicas": [
   "DOC",
   "ENT"
  ],
  "clausulas": [
   "5.3"
  ],
  "palabras_clave": [
   "roles",
   "responsabilidades",
   "raci",
   "dueño del activo",
   "ciso"
  ]
 },
 {
  "id": "5.3",
  "nombre": "Segregación de funciones",
  "en": "Segregation of duties",
  "tema": "5",
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Proteger"
  ],
  "objetivo": "Separar funciones y áreas de responsabilidad incompatibles para reducir fraude, error y elusión de controles.",
  "procedimientos": [
   "Obtener la matriz de funciones incompatibles (SoD).",
   "Cruzar usuarios y perfiles del sistema contra la matriz con CAAT.",
   "Revisar controles compensatorios donde no sea posible separar."
  ],
  "evidencias": [
   "Matriz SoD",
   "Reporte de conflictos de perfiles",
   "Controles compensatorios documentados"
  ],
  "riesgos": [
   "Fraude interno",
   "Un mismo usuario solicita, aprueba y ejecuta"
  ],
  "tecnicas": [
   "CAAT",
   "DOC",
   "ENT"
  ],
  "clausulas": [
   "5.3"
  ],
  "palabras_clave": [
   "segregación",
   "sod",
   "funciones incompatibles",
   "fraude",
   "separación de funciones"
  ]
 },
 {
  "id": "5.4",
  "nombre": "Responsabilidades de la dirección",
  "en": "Management responsibilities",
  "tema": "5",
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Identificar"
  ],
  "objetivo": "Que la dirección exija a todo el personal aplicar la seguridad conforme a las políticas y procedimientos establecidos.",
  "procedimientos": [
   "Revisar cómo la dirección comunica expectativas de seguridad.",
   "Verificar que los jefes refuerzan el cumplimiento (p. ej. evaluaciones de desempeño)."
  ],
  "evidencias": [
   "Comunicados de la dirección",
   "Actas de comité",
   "Objetivos de seguridad en evaluaciones de desempeño"
  ],
  "riesgos": [
   "Cultura de seguridad débil",
   "Incumplimiento tolerado"
  ],
  "tecnicas": [
   "ENT",
   "DOC"
  ],
  "clausulas": [
   "5.1"
  ],
  "palabras_clave": [
   "dirección",
   "gerencia",
   "liderazgo",
   "cultura"
  ]
 },
 {
  "id": "5.5",
  "nombre": "Contacto con las autoridades",
  "en": "Contact with authorities",
  "tema": "5",
  "tipo": [
   "Preventivo",
   "Correctivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Identificar",
   "Proteger",
   "Responder",
   "Recuperar"
  ],
  "objetivo": "Establecer y mantener contacto con autoridades pertinentes (policía, reguladores, CSIRT nacional, autoridad de protección de datos).",
  "procedimientos": [
   "Verificar el directorio de autoridades actualizado.",
   "Revisar procedimiento de quién y cuándo contacta a autoridades en un incidente."
  ],
  "evidencias": [
   "Directorio de contactos con fecha de actualización",
   "Procedimiento de notificación",
   "Registros de notificaciones previas"
  ],
  "riesgos": [
   "Notificación tardía de brechas",
   "Sanciones regulatorias"
  ],
  "tecnicas": [
   "DOC",
   "ENT"
  ],
  "clausulas": [
   "7.4"
  ],
  "palabras_clave": [
   "autoridades",
   "colcert",
   "policía",
   "sic",
   "notificación",
   "regulador"
  ]
 },
 {
  "id": "5.6",
  "nombre": "Contacto con grupos de interés especial",
  "en": "Contact with special interest groups",
  "tema": "5",
  "tipo": [
   "Preventivo",
   "Correctivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Proteger",
   "Responder",
   "Recuperar"
  ],
  "objetivo": "Mantener contacto con foros, asociaciones profesionales y grupos de seguridad para mejorar el conocimiento y recibir alertas tempranas.",
  "procedimientos": [
   "Identificar membresías y suscripciones vigentes.",
   "Verificar cómo se difunde internamente la información recibida."
  ],
  "evidencias": [
   "Membresías (ISACA, FIRST, CSIRT sectorial)",
   "Boletines recibidos",
   "Registros de difusión interna"
  ],
  "riesgos": [
   "Desconocimiento de amenazas emergentes"
  ],
  "tecnicas": [
   "ENT",
   "DOC"
  ],
  "clausulas": [
   "7.4"
  ],
  "palabras_clave": [
   "grupos de interés",
   "foros",
   "asociaciones",
   "alertas"
  ]
 },
 {
  "id": "5.7",
  "nombre": "Inteligencia de amenazas",
  "en": "Threat intelligence",
  "tema": "5",
  "nuevo": true,
  "tipo": [
   "Preventivo",
   "Detectivo",
   "Correctivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Identificar",
   "Detectar",
   "Responder"
  ],
  "objetivo": "Recopilar y analizar información sobre amenazas (estratégica, táctica y operativa) para producir inteligencia útil que oriente acciones de protección.",
  "procedimientos": [
   "Identificar las fuentes de inteligencia (feeds, CSIRT, proveedores).",
   "Verificar que la información se analiza y se convierte en acciones (reglas, bloqueos, riesgos).",
   "Tomar muestra de alertas y rastrear la acción tomada."
  ],
  "evidencias": [
   "Fuentes de threat intelligence contratadas",
   "Informes de inteligencia",
   "IOC cargados en SIEM/EDR",
   "Tickets de acción derivados"
  ],
  "riesgos": [
   "Ataques conocidos no anticipados",
   "Información recibida pero no utilizada"
  ],
  "tecnicas": [
   "ENT",
   "DOC",
   "CFG",
   "REC"
  ],
  "clausulas": [
   "6.1.2"
  ],
  "palabras_clave": [
   "inteligencia de amenazas",
   "threat intelligence",
   "ioc",
   "cti",
   "feeds",
   "nuevo 2022"
  ]
 },
 {
  "id": "5.8",
  "nombre": "Seguridad de la información en la gestión de proyectos",
  "en": "Information security in project management",
  "tema": "5",
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Identificar",
   "Proteger"
  ],
  "objetivo": "Integrar la seguridad en todas las fases de los proyectos, independientemente de su tipo.",
  "procedimientos": [
   "Revisar la metodología de proyectos y sus puntos de control de seguridad.",
   "Tomar muestra de proyectos y verificar evaluación de riesgos y requisitos de seguridad."
  ],
  "evidencias": [
   "Metodología de proyectos con hitos de seguridad",
   "Evaluaciones de riesgo de proyecto",
   "Actas de aprobación de seguridad"
  ],
  "riesgos": [
   "Sistemas nuevos con vulnerabilidades de diseño",
   "Costos altos de corrección tardía"
  ],
  "tecnicas": [
   "MUE",
   "DOC",
   "ENT"
  ],
  "clausulas": [
   "6.1.2",
   "8.1"
  ],
  "palabras_clave": [
   "proyectos",
   "pmo",
   "gestión de proyectos",
   "requisitos"
  ]
 },
 {
  "id": "5.9",
  "nombre": "Inventario de información y otros activos asociados",
  "en": "Inventory of information and other associated assets",
  "tema": "5",
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Identificar"
  ],
  "objetivo": "Mantener un inventario exacto y actualizado de información y activos asociados, con su propietario.",
  "procedimientos": [
   "Obtener el inventario y verificar campos mínimos (dueño, ubicación, clasificación).",
   "Prueba de doble vía: del inventario a lo físico y de lo físico al inventario.",
   "Cruzar inventario con herramientas de descubrimiento (CMDB, escaneo de red)."
  ],
  "evidencias": [
   "Inventario de activos / CMDB",
   "Asignación de propietarios",
   "Reportes de descubrimiento de red"
  ],
  "riesgos": [
   "Activos no protegidos por desconocimiento (shadow IT)",
   "Riesgos no evaluados"
  ],
  "tecnicas": [
   "INS",
   "CAAT",
   "MUE",
   "DOC"
  ],
  "clausulas": [
   "6.1.2",
   "4.3"
  ],
  "palabras_clave": [
   "inventario",
   "activos",
   "cmdb",
   "propietario",
   "dueño",
   "shadow it"
  ]
 },
 {
  "id": "5.10",
  "nombre": "Uso aceptable de la información y otros activos asociados",
  "en": "Acceptable use of information and other associated assets",
  "tema": "5",
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Proteger"
  ],
  "objetivo": "Definir, documentar e implementar reglas de uso aceptable y procedimientos de manejo de la información y activos.",
  "procedimientos": [
   "Revisar la política de uso aceptable.",
   "Verificar aceptación firmada por una muestra de usuarios."
  ],
  "evidencias": [
   "Política de uso aceptable",
   "Actas de aceptación firmadas"
  ],
  "riesgos": [
   "Uso indebido de recursos",
   "Fuga de información"
  ],
  "tecnicas": [
   "DOC",
   "MUE"
  ],
  "clausulas": [
   "7.3"
  ],
  "palabras_clave": [
   "uso aceptable",
   "reglas",
   "manejo de información"
  ]
 },
 {
  "id": "5.11",
  "nombre": "Devolución de activos",
  "en": "Return of assets",
  "tema": "5",
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Proteger"
  ],
  "objetivo": "Asegurar que personal y terceros devuelvan los activos de la organización al finalizar o cambiar su relación.",
  "procedimientos": [
   "Cruzar retiros de nómina del período con actas de devolución.",
   "Verificar el proceso de paz y salvo."
  ],
  "evidencias": [
   "Actas de entrega/devolución",
   "Paz y salvo de retiro",
   "Listado de retiros de RR.HH."
  ],
  "riesgos": [
   "Equipos con información en manos de exempleados"
  ],
  "tecnicas": [
   "CAAT",
   "MUE",
   "DOC"
  ],
  "clausulas": [
   "8.1"
  ],
  "palabras_clave": [
   "devolución",
   "retiro",
   "paz y salvo",
   "offboarding"
  ]
 },
 {
  "id": "5.12",
  "nombre": "Clasificación de la información",
  "en": "Classification of information",
  "tema": "5",
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Identificar"
  ],
  "objetivo": "Clasificar la información según necesidades de confidencialidad, integridad, disponibilidad y requisitos de partes interesadas.",
  "procedimientos": [
   "Revisar el esquema de clasificación (p. ej. pública, interna, confidencial, restringida).",
   "Verificar que los activos del inventario tienen clasificación asignada por su dueño."
  ],
  "evidencias": [
   "Esquema/guía de clasificación",
   "Inventario con nivel de clasificación"
  ],
  "riesgos": [
   "Información sensible tratada como pública"
  ],
  "tecnicas": [
   "DOC",
   "MUE",
   "ENT"
  ],
  "clausulas": [
   "6.1.2"
  ],
  "palabras_clave": [
   "clasificación",
   "confidencial",
   "reservada",
   "pública",
   "niveles"
  ]
 },
 {
  "id": "5.13",
  "nombre": "Etiquetado de la información",
  "en": "Labelling of information",
  "tema": "5",
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Proteger"
  ],
  "objetivo": "Etiquetar la información de acuerdo con el esquema de clasificación adoptado.",
  "procedimientos": [
   "Seleccionar documentos y correos de muestra y verificar etiqueta visible o metadatos.",
   "Revisar configuración de herramientas de etiquetado (p. ej. sensitivity labels)."
  ],
  "evidencias": [
   "Procedimiento de etiquetado",
   "Muestras etiquetadas",
   "Configuración de etiquetas en la herramienta"
  ],
  "riesgos": [
   "Manejo inadecuado por desconocer el nivel de sensibilidad"
  ],
  "tecnicas": [
   "MUE",
   "CFG",
   "INS"
  ],
  "clausulas": [
   "7.5"
  ],
  "palabras_clave": [
   "etiquetado",
   "etiquetas",
   "labels",
   "metadatos"
  ]
 },
 {
  "id": "5.14",
  "nombre": "Transferencia de información",
  "en": "Information transfer",
  "tema": "5",
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Proteger"
  ],
  "objetivo": "Contar con reglas, procedimientos o acuerdos para todo tipo de transferencia de información, interna y con terceros.",
  "procedimientos": [
   "Revisar reglas de transferencia electrónica, física y verbal.",
   "Verificar cifrado en canales de transferencia (SFTP, TLS).",
   "Revisar acuerdos de intercambio con terceros."
  ],
  "evidencias": [
   "Política de transferencia",
   "Acuerdos de intercambio",
   "Configuración de canales seguros"
  ],
  "riesgos": [
   "Intercepción de información",
   "Envío a destinatarios equivocados"
  ],
  "tecnicas": [
   "DOC",
   "CFG",
   "TEC"
  ],
  "clausulas": [
   "8.1"
  ],
  "palabras_clave": [
   "transferencia",
   "intercambio",
   "sftp",
   "correo",
   "mensajería"
  ]
 },
 {
  "id": "5.15",
  "nombre": "Control de acceso",
  "en": "Access control",
  "tema": "5",
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Proteger"
  ],
  "objetivo": "Establecer reglas de acceso físico y lógico basadas en requisitos de negocio y de seguridad (necesidad de saber, mínimo privilegio).",
  "procedimientos": [
   "Revisar la política de control de acceso y sus principios.",
   "Verificar que los perfiles de las aplicaciones críticas siguen mínimo privilegio."
  ],
  "evidencias": [
   "Política de control de acceso",
   "Matriz de perfiles por rol",
   "Reglas de acceso por sistema"
  ],
  "riesgos": [
   "Accesos excesivos",
   "Acceso no autorizado a información sensible"
  ],
  "tecnicas": [
   "DOC",
   "CFG",
   "CAAT"
  ],
  "clausulas": [
   "6.1.3"
  ],
  "palabras_clave": [
   "control de acceso",
   "mínimo privilegio",
   "necesidad de saber",
   "rbac",
   "perfiles"
  ]
 },
 {
  "id": "5.16",
  "nombre": "Gestión de identidades",
  "en": "Identity management",
  "tema": "5",
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Proteger"
  ],
  "objetivo": "Gestionar el ciclo de vida completo de las identidades (alta, cambio, baja), asegurando identidades únicas.",
  "procedimientos": [
   "Cruzar directorio activo contra nómina para detectar cuentas huérfanas.",
   "Revisar cuentas genéricas y compartidas y su justificación."
  ],
  "evidencias": [
   "Procedimiento de altas/bajas",
   "Reporte de cuentas activas vs. nómina",
   "Excepciones aprobadas de cuentas genéricas"
  ],
  "riesgos": [
   "Cuentas de exempleados activas",
   "Falta de trazabilidad por cuentas compartidas"
  ],
  "tecnicas": [
   "CAAT",
   "MUE",
   "DOC"
  ],
  "clausulas": [
   "8.1"
  ],
  "palabras_clave": [
   "identidad",
   "directorio activo",
   "cuentas",
   "iam",
   "huérfanas",
   "ciclo de vida"
  ]
 },
 {
  "id": "5.17",
  "nombre": "Información de autenticación",
  "en": "Authentication information",
  "tema": "5",
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Proteger"
  ],
  "objetivo": "Controlar la asignación y gestión de la información de autenticación (contraseñas, tokens) y orientar a los usuarios en su manejo.",
  "procedimientos": [
   "Revisar política de contraseñas y su configuración técnica.",
   "Verificar entrega segura de credenciales iniciales y cambio obligatorio."
  ],
  "evidencias": [
   "Política de contraseñas",
   "Configuración GPO / IdP",
   "Gestor de contraseñas corporativo"
  ],
  "riesgos": [
   "Contraseñas débiles o reutilizadas",
   "Robo de credenciales"
  ],
  "tecnicas": [
   "CFG",
   "DOC",
   "ENT"
  ],
  "clausulas": [
   "8.1"
  ],
  "palabras_clave": [
   "contraseñas",
   "password",
   "credenciales",
   "token",
   "autenticación"
  ]
 },
 {
  "id": "5.18",
  "nombre": "Derechos de acceso",
  "en": "Access rights",
  "tema": "5",
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Proteger"
  ],
  "objetivo": "Otorgar, revisar, modificar y retirar los derechos de acceso según la política, con revisiones periódicas.",
  "procedimientos": [
   "Muestrear solicitudes de acceso y verificar aprobación del dueño.",
   "Verificar la última recertificación de accesos y su cobertura.",
   "Comprobar retiro oportuno de accesos en retiros y traslados."
  ],
  "evidencias": [
   "Solicitudes aprobadas",
   "Actas de recertificación de accesos",
   "Reportes de bajas con fecha"
  ],
  "riesgos": [
   "Acumulación de privilegios",
   "Accesos vigentes tras un traslado o retiro"
  ],
  "tecnicas": [
   "MUE",
   "CAAT",
   "REC"
  ],
  "clausulas": [
   "8.1",
   "9.1"
  ],
  "palabras_clave": [
   "derechos de acceso",
   "recertificación",
   "revisión de accesos",
   "altas",
   "bajas"
  ]
 },
 {
  "id": "5.19",
  "nombre": "Seguridad de la información en las relaciones con proveedores",
  "en": "Information security in supplier relationships",
  "tema": "5",
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Identificar"
  ],
  "objetivo": "Definir procesos para gestionar los riesgos de seguridad asociados al uso de productos y servicios de proveedores.",
  "procedimientos": [
   "Revisar la política de proveedores y la clasificación por criticidad.",
   "Verificar evaluación de riesgos previa a la contratación en una muestra."
  ],
  "evidencias": [
   "Política de seguridad con proveedores",
   "Listado de proveedores críticos",
   "Evaluaciones de riesgo de proveedor"
  ],
  "riesgos": [
   "Brechas originadas en terceros",
   "Dependencia de proveedores sin controles"
  ],
  "tecnicas": [
   "DOC",
   "MUE",
   "ENT"
  ],
  "clausulas": [
   "8.1",
   "4.3"
  ],
  "palabras_clave": [
   "proveedores",
   "terceros",
   "third party",
   "outsourcing"
  ]
 },
 {
  "id": "5.20",
  "nombre": "Abordar la seguridad de la información en los acuerdos con proveedores",
  "en": "Addressing information security within supplier agreements",
  "tema": "5",
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Identificar"
  ],
  "objetivo": "Incluir en los contratos los requisitos de seguridad pertinentes según el tipo de relación con el proveedor.",
  "procedimientos": [
   "Revisar una muestra de contratos y verificar cláusulas de confidencialidad, derecho de auditoría, notificación de incidentes y devolución de información."
  ],
  "evidencias": [
   "Contratos con cláusulas de seguridad",
   "Acuerdos de nivel de servicio",
   "Anexos de tratamiento de datos"
  ],
  "riesgos": [
   "Imposibilidad de exigir controles al proveedor"
  ],
  "tecnicas": [
   "DOC",
   "MUE"
  ],
  "clausulas": [
   "8.1"
  ],
  "palabras_clave": [
   "contratos",
   "acuerdos",
   "sla",
   "cláusulas",
   "derecho de auditoría"
  ]
 },
 {
  "id": "5.21",
  "nombre": "Gestión de la seguridad de la información en la cadena de suministro de TIC",
  "en": "Managing information security in the ICT supply chain",
  "tema": "5",
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Identificar"
  ],
  "objetivo": "Gestionar los riesgos asociados a la cadena de suministro de productos y servicios TIC, incluidos subcontratistas.",
  "procedimientos": [
   "Verificar si se exige al proveedor transmitir requisitos a sus subcontratistas.",
   "Revisar controles sobre integridad de software y hardware adquirido (SBOM, firmas)."
  ],
  "evidencias": [
   "Requisitos de cadena de suministro",
   "Listado de subcontratistas",
   "Evidencia de verificación de integridad"
  ],
  "riesgos": [
   "Ataques a la cadena de suministro",
   "Componentes falsificados o alterados"
  ],
  "tecnicas": [
   "DOC",
   "ENT"
  ],
  "clausulas": [
   "8.1"
  ],
  "palabras_clave": [
   "cadena de suministro",
   "supply chain",
   "subcontratistas",
   "sbom"
  ]
 },
 {
  "id": "5.22",
  "nombre": "Seguimiento, revisión y gestión de cambios de los servicios de proveedores",
  "en": "Monitoring, review and change management of supplier services",
  "tema": "5",
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Identificar"
  ],
  "objetivo": "Monitorear, revisar, evaluar y gestionar los cambios en las prácticas de seguridad y la prestación del servicio de los proveedores.",
  "procedimientos": [
   "Revisar informes de cumplimiento de SLA y de seguridad de proveedores críticos.",
   "Verificar evaluaciones o auditorías periódicas a proveedores."
  ],
  "evidencias": [
   "Informes de SLA",
   "Actas de comités con proveedores",
   "Certificados ISO 27001 / informes SOC 2 del proveedor"
  ],
  "riesgos": [
   "Degradación del servicio no detectada"
  ],
  "tecnicas": [
   "DOC",
   "ENT",
   "MUE"
  ],
  "clausulas": [
   "8.1",
   "9.1"
  ],
  "palabras_clave": [
   "seguimiento de proveedores",
   "sla",
   "soc 2",
   "evaluación de proveedores"
  ]
 },
 {
  "id": "5.23",
  "nombre": "Seguridad de la información para el uso de servicios en la nube",
  "en": "Information security for use of cloud services",
  "tema": "5",
  "nuevo": true,
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Proteger"
  ],
  "objetivo": "Establecer procesos de adquisición, uso, gestión y salida de servicios en la nube según los requisitos de seguridad, considerando la responsabilidad compartida.",
  "procedimientos": [
   "Obtener el inventario de servicios cloud (IaaS, PaaS, SaaS).",
   "Revisar matriz de responsabilidad compartida y estrategia de salida.",
   "Revisar configuración con benchmarks (p. ej. CIS) o herramientas CSPM."
  ],
  "evidencias": [
   "Política de uso de nube",
   "Inventario de servicios cloud",
   "Matriz de responsabilidad compartida",
   "Reportes CSPM"
  ],
  "riesgos": [
   "Configuraciones erróneas que exponen datos",
   "Dependencia del proveedor (lock-in)"
  ],
  "tecnicas": [
   "DOC",
   "CFG",
   "TEC"
  ],
  "clausulas": [
   "8.1"
  ],
  "palabras_clave": [
   "nube",
   "cloud",
   "saas",
   "iaas",
   "responsabilidad compartida",
   "cspm",
   "nuevo 2022"
  ]
 },
 {
  "id": "5.24",
  "nombre": "Planificación y preparación de la gestión de incidentes",
  "en": "Information security incident management planning and preparation",
  "tema": "5",
  "tipo": [
   "Correctivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Responder",
   "Recuperar"
  ],
  "objetivo": "Planificar la gestión de incidentes definiendo procesos, roles y responsabilidades.",
  "procedimientos": [
   "Revisar el plan de respuesta a incidentes y su aprobación.",
   "Verificar la conformación del equipo de respuesta y su capacitación.",
   "Revisar resultados de simulacros."
  ],
  "evidencias": [
   "Plan de respuesta a incidentes",
   "Roles del CSIRT interno",
   "Informes de simulacros"
  ],
  "riesgos": [
   "Respuesta desorganizada que amplifica el impacto"
  ],
  "tecnicas": [
   "DOC",
   "ENT"
  ],
  "clausulas": [
   "8.1"
  ],
  "palabras_clave": [
   "incidentes",
   "plan de respuesta",
   "csirt",
   "simulacro"
  ]
 },
 {
  "id": "5.25",
  "nombre": "Evaluación y decisión sobre eventos de seguridad de la información",
  "en": "Assessment and decision on information security events",
  "tema": "5",
  "tipo": [
   "Detectivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Detectar",
   "Responder"
  ],
  "objetivo": "Evaluar los eventos y decidir si deben categorizarse como incidentes.",
  "procedimientos": [
   "Revisar criterios de clasificación y priorización.",
   "Muestrear eventos y verificar la decisión registrada."
  ],
  "evidencias": [
   "Matriz de categorización y prioridad",
   "Registros de triage en la mesa de servicio/SOC"
  ],
  "riesgos": [
   "Incidentes graves tratados como eventos menores"
  ],
  "tecnicas": [
   "MUE",
   "DOC",
   "REC"
  ],
  "clausulas": [
   "8.1"
  ],
  "palabras_clave": [
   "eventos",
   "triage",
   "clasificación de incidentes",
   "soc"
  ]
 },
 {
  "id": "5.26",
  "nombre": "Respuesta a incidentes de seguridad de la información",
  "en": "Response to information security incidents",
  "tema": "5",
  "tipo": [
   "Correctivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Responder",
   "Recuperar"
  ],
  "objetivo": "Responder a los incidentes de acuerdo con los procedimientos documentados.",
  "procedimientos": [
   "Tomar muestra de incidentes cerrados y recorrer contención, erradicación, recuperación y comunicación.",
   "Verificar tiempos de respuesta frente a los definidos."
  ],
  "evidencias": [
   "Tickets de incidentes",
   "Informes de incidente",
   "Comunicaciones a partes interesadas"
  ],
  "riesgos": [
   "Mayor daño por demora",
   "Pérdida de evidencia"
  ],
  "tecnicas": [
   "REC",
   "MUE",
   "DOC"
  ],
  "clausulas": [
   "8.1"
  ],
  "palabras_clave": [
   "respuesta a incidentes",
   "contención",
   "erradicación",
   "recuperación"
  ]
 },
 {
  "id": "5.27",
  "nombre": "Aprendizaje de los incidentes de seguridad de la información",
  "en": "Learning from information security incidents",
  "tema": "5",
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Identificar",
   "Proteger"
  ],
  "objetivo": "Usar el conocimiento obtenido de los incidentes para fortalecer y mejorar los controles.",
  "procedimientos": [
   "Revisar informes de lecciones aprendidas.",
   "Verificar que generaron acciones (cambios de control, actualización de riesgos)."
  ],
  "evidencias": [
   "Informes post-incidente",
   "Acciones de mejora derivadas",
   "Estadísticas de incidentes"
  ],
  "riesgos": [
   "Incidentes recurrentes por la misma causa"
  ],
  "tecnicas": [
   "DOC",
   "ENT"
  ],
  "clausulas": [
   "10.1",
   "10.2"
  ],
  "palabras_clave": [
   "lecciones aprendidas",
   "post mortem",
   "mejora",
   "causa raíz"
  ]
 },
 {
  "id": "5.28",
  "nombre": "Recolección de evidencias",
  "en": "Collection of evidence",
  "tema": "5",
  "tipo": [
   "Correctivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Detectar",
   "Responder"
  ],
  "objetivo": "Establecer procedimientos para identificar, recolectar, adquirir y preservar evidencia relacionada con eventos de seguridad.",
  "procedimientos": [
   "Revisar el procedimiento de cadena de custodia.",
   "Verificar herramientas forenses y competencia del personal."
  ],
  "evidencias": [
   "Procedimiento de cadena de custodia",
   "Formatos de custodia diligenciados",
   "Herramientas forenses"
  ],
  "riesgos": [
   "Evidencia inadmisible en procesos legales"
  ],
  "tecnicas": [
   "DOC",
   "ENT"
  ],
  "clausulas": [
   "7.5"
  ],
  "palabras_clave": [
   "evidencia",
   "forense",
   "cadena de custodia",
   "preservación"
  ]
 },
 {
  "id": "5.29",
  "nombre": "Seguridad de la información durante una disrupción",
  "en": "Information security during disruption",
  "tema": "5",
  "tipo": [
   "Preventivo",
   "Correctivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Proteger",
   "Responder"
  ],
  "objetivo": "Planificar cómo mantener la seguridad de la información en un nivel adecuado durante una disrupción.",
  "procedimientos": [
   "Verificar que los planes de continuidad incluyen controles de seguridad en modo contingencia.",
   "Revisar resultados de pruebas de continuidad."
  ],
  "evidencias": [
   "Plan de continuidad del negocio (BCP)",
   "Pruebas de continuidad",
   "Análisis de impacto (BIA)"
  ],
  "riesgos": [
   "Controles desactivados durante una crisis"
  ],
  "tecnicas": [
   "DOC",
   "ENT",
   "OBS"
  ],
  "clausulas": [
   "8.1"
  ],
  "palabras_clave": [
   "continuidad",
   "disrupción",
   "bcp",
   "crisis",
   "bia"
  ]
 },
 {
  "id": "5.30",
  "nombre": "Preparación de las TIC para la continuidad del negocio",
  "en": "ICT readiness for business continuity",
  "tema": "5",
  "nuevo": true,
  "tipo": [
   "Correctivo"
  ],
  "cia": [
   "D"
  ],
  "ciber": [
   "Responder"
  ],
  "objetivo": "Planificar, implementar, mantener y probar la preparación de las TIC según los objetivos de continuidad (RTO, RPO).",
  "procedimientos": [
   "Revisar el BIA y los RTO/RPO definidos.",
   "Verificar el plan de recuperación ante desastres (DRP) y sus pruebas.",
   "Comparar tiempos reales de la prueba vs. RTO."
  ],
  "evidencias": [
   "BIA",
   "DRP",
   "Informe de pruebas de recuperación",
   "Arquitectura de sitio alterno"
  ],
  "riesgos": [
   "Tiempos de recuperación superiores a los tolerables"
  ],
  "tecnicas": [
   "DOC",
   "OBS",
   "REE"
  ],
  "clausulas": [
   "8.1"
  ],
  "palabras_clave": [
   "drp",
   "rto",
   "rpo",
   "recuperación ante desastres",
   "continuidad tic",
   "nuevo 2022"
  ]
 },
 {
  "id": "5.31",
  "nombre": "Requisitos legales, estatutarios, reglamentarios y contractuales",
  "en": "Legal, statutory, regulatory and contractual requirements",
  "tema": "5",
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Identificar"
  ],
  "objetivo": "Identificar, documentar y mantener actualizados los requisitos legales, regulatorios y contractuales de seguridad.",
  "procedimientos": [
   "Revisar la matriz de requisitos legales y su fecha de actualización.",
   "Verificar responsables de su seguimiento."
  ],
  "evidencias": [
   "Normograma / matriz legal",
   "Evaluación de cumplimiento legal"
  ],
  "riesgos": [
   "Sanciones y multas",
   "Daño reputacional"
  ],
  "tecnicas": [
   "DOC",
   "ENT"
  ],
  "clausulas": [
   "4.2"
  ],
  "palabras_clave": [
   "legal",
   "normograma",
   "regulatorio",
   "contractual",
   "cumplimiento"
  ]
 },
 {
  "id": "5.32",
  "nombre": "Derechos de propiedad intelectual",
  "en": "Intellectual property rights",
  "tema": "5",
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Identificar"
  ],
  "objetivo": "Proteger los derechos de propiedad intelectual y el uso legal del software y contenidos.",
  "procedimientos": [
   "Cruzar software instalado contra licencias adquiridas.",
   "Verificar procedimiento para evitar software no autorizado."
  ],
  "evidencias": [
   "Inventario de licencias",
   "Reporte de software instalado",
   "Política de software"
  ],
  "riesgos": [
   "Sanciones por software ilegal",
   "Malware en software pirata"
  ],
  "tecnicas": [
   "CAAT",
   "DOC"
  ],
  "clausulas": [
   "4.2"
  ],
  "palabras_clave": [
   "propiedad intelectual",
   "licencias",
   "software ilegal",
   "derechos de autor"
  ]
 },
 {
  "id": "5.33",
  "nombre": "Protección de registros",
  "en": "Protection of records",
  "tema": "5",
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Identificar",
   "Proteger"
  ],
  "objetivo": "Proteger los registros contra pérdida, destrucción, falsificación, acceso y divulgación no autorizados.",
  "procedimientos": [
   "Revisar tablas de retención documental.",
   "Verificar protección y respaldo de registros críticos."
  ],
  "evidencias": [
   "Tabla de retención documental",
   "Controles de acceso a archivos",
   "Respaldo de registros"
  ],
  "riesgos": [
   "Pérdida de registros exigidos por ley"
  ],
  "tecnicas": [
   "DOC",
   "INS",
   "CFG"
  ],
  "clausulas": [
   "7.5"
  ],
  "palabras_clave": [
   "registros",
   "retención",
   "archivo",
   "trd"
  ]
 },
 {
  "id": "5.34",
  "nombre": "Privacidad y protección de datos personales (PII)",
  "en": "Privacy and protection of PII",
  "tema": "5",
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Identificar",
   "Proteger"
  ],
  "objetivo": "Cumplir los requisitos de privacidad y protección de datos personales aplicables (p. ej. Ley 1581 de 2012 en Colombia).",
  "procedimientos": [
   "Revisar política de tratamiento de datos y autorizaciones.",
   "Verificar registro de bases de datos ante la autoridad (RNBD en Colombia).",
   "Revisar procedimiento de atención a titulares."
  ],
  "evidencias": [
   "Política de tratamiento de datos",
   "Autorizaciones de titulares",
   "Registro de bases de datos",
   "Registro de PQR de titulares"
  ],
  "riesgos": [
   "Sanciones de la autoridad de protección de datos",
   "Daño a titulares"
  ],
  "tecnicas": [
   "DOC",
   "MUE",
   "ENT"
  ],
  "clausulas": [
   "4.2"
  ],
  "palabras_clave": [
   "datos personales",
   "privacidad",
   "pii",
   "habeas data",
   "ley 1581",
   "rnbd",
   "gdpr"
  ]
 },
 {
  "id": "5.35",
  "nombre": "Revisión independiente de la seguridad de la información",
  "en": "Independent review of information security",
  "tema": "5",
  "tipo": [
   "Preventivo",
   "Correctivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Identificar",
   "Proteger"
  ],
  "objetivo": "Revisar de forma independiente, a intervalos planificados o ante cambios, el enfoque de gestión de seguridad y su implementación.",
  "procedimientos": [
   "Revisar informes de auditorías independientes.",
   "Verificar independencia de quien revisa y seguimiento a hallazgos."
  ],
  "evidencias": [
   "Informes de auditoría interna/externa",
   "Plan de acción de hallazgos"
  ],
  "riesgos": [
   "Debilidades no detectadas por autoevaluación"
  ],
  "tecnicas": [
   "DOC",
   "ENT"
  ],
  "clausulas": [
   "9.2"
  ],
  "palabras_clave": [
   "revisión independiente",
   "auditoría",
   "independencia"
  ]
 },
 {
  "id": "5.36",
  "nombre": "Cumplimiento de políticas, reglas y normas de seguridad",
  "en": "Compliance with policies, rules and standards for information security",
  "tema": "5",
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Identificar",
   "Proteger"
  ],
  "objetivo": "Revisar periódicamente el cumplimiento de la política, políticas temáticas, reglas y estándares de seguridad.",
  "procedimientos": [
   "Verificar que los jefes de área revisan el cumplimiento.",
   "Revisar informes de revisiones técnicas de cumplimiento (hardening, configuración)."
  ],
  "evidencias": [
   "Informes de revisión de cumplimiento",
   "Reportes de cumplimiento técnico"
  ],
  "riesgos": [
   "Desviaciones prolongadas sin corrección"
  ],
  "tecnicas": [
   "DOC",
   "CFG",
   "MUE"
  ],
  "clausulas": [
   "9.1",
   "9.2"
  ],
  "palabras_clave": [
   "cumplimiento",
   "compliance",
   "revisión técnica"
  ]
 },
 {
  "id": "5.37",
  "nombre": "Procedimientos operativos documentados",
  "en": "Documented operating procedures",
  "tema": "5",
  "tipo": [
   "Preventivo",
   "Correctivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Proteger",
   "Recuperar"
  ],
  "objetivo": "Documentar y poner a disposición del personal los procedimientos de operación de las instalaciones de procesamiento de información.",
  "procedimientos": [
   "Revisar procedimientos operativos críticos (backups, arranque, monitoreo).",
   "Comparar lo documentado con lo que se observa en operación."
  ],
  "evidencias": [
   "Manuales y procedimientos operativos",
   "Control de versiones"
  ],
  "riesgos": [
   "Dependencia de personas clave",
   "Errores operativos"
  ],
  "tecnicas": [
   "DOC",
   "OBS"
  ],
  "clausulas": [
   "7.5",
   "8.1"
  ],
  "palabras_clave": [
   "procedimientos",
   "manuales",
   "operación",
   "runbooks"
  ]
 },
 {
  "id": "6.1",
  "nombre": "Selección (verificación de antecedentes)",
  "en": "Screening",
  "tema": "6",
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Proteger"
  ],
  "objetivo": "Verificar los antecedentes de los candidatos antes de vincularlos y de forma continua, de manera proporcional al riesgo y conforme a la ley.",
  "procedimientos": [
   "Muestrear ingresos del período y verificar estudios de seguridad/antecedentes.",
   "Verificar mayor profundidad para cargos críticos."
  ],
  "evidencias": [
   "Procedimiento de selección",
   "Verificación de referencias y antecedentes",
   "Estudios de seguridad"
  ],
  "riesgos": [
   "Contratación de personal no idóneo o malintencionado"
  ],
  "tecnicas": [
   "MUE",
   "DOC"
  ],
  "clausulas": [
   "7.2"
  ],
  "palabras_clave": [
   "selección",
   "antecedentes",
   "screening",
   "contratación",
   "referencias"
  ]
 },
 {
  "id": "6.2",
  "nombre": "Términos y condiciones del empleo",
  "en": "Terms and conditions of employment",
  "tema": "6",
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Proteger"
  ],
  "objetivo": "Incluir en los contratos laborales las responsabilidades de seguridad del empleado y de la organización.",
  "procedimientos": [
   "Revisar muestra de contratos y verificar cláusulas de seguridad y confidencialidad."
  ],
  "evidencias": [
   "Contratos laborales",
   "Reglamento interno de trabajo"
  ],
  "riesgos": [
   "Imposibilidad de exigir responsabilidades"
  ],
  "tecnicas": [
   "DOC",
   "MUE"
  ],
  "clausulas": [
   "7.3"
  ],
  "palabras_clave": [
   "contrato laboral",
   "términos",
   "condiciones",
   "empleo"
  ]
 },
 {
  "id": "6.3",
  "nombre": "Concienciación, educación y formación en seguridad",
  "en": "Information security awareness, education and training",
  "tema": "6",
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Proteger"
  ],
  "objetivo": "Que el personal reciba concienciación y formación adecuada y actualizada según su función.",
  "procedimientos": [
   "Revisar el plan anual de capacitación y su cobertura.",
   "Revisar métricas de simulaciones de phishing.",
   "Entrevistar a empleados al azar sobre conceptos básicos."
  ],
  "evidencias": [
   "Plan de capacitación",
   "Listas de asistencia / LMS",
   "Resultados de phishing simulado"
  ],
  "riesgos": [
   "Ingeniería social",
   "Errores humanos"
  ],
  "tecnicas": [
   "DOC",
   "ENT",
   "CAAT"
  ],
  "clausulas": [
   "7.2",
   "7.3"
  ],
  "palabras_clave": [
   "concienciación",
   "capacitación",
   "formación",
   "phishing",
   "sensibilización"
  ]
 },
 {
  "id": "6.4",
  "nombre": "Proceso disciplinario",
  "en": "Disciplinary process",
  "tema": "6",
  "tipo": [
   "Preventivo",
   "Correctivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Proteger",
   "Responder"
  ],
  "objetivo": "Formalizar y comunicar un proceso disciplinario para actuar ante violaciones de la política de seguridad.",
  "procedimientos": [
   "Revisar el reglamento o procedimiento disciplinario y su referencia a la seguridad.",
   "Verificar casos aplicados (si existen)."
  ],
  "evidencias": [
   "Reglamento disciplinario",
   "Casos documentados"
  ],
  "riesgos": [
   "Impunidad ante violaciones"
  ],
  "tecnicas": [
   "DOC",
   "ENT"
  ],
  "clausulas": [
   "7.3"
  ],
  "palabras_clave": [
   "disciplinario",
   "sanciones",
   "violaciones"
  ]
 },
 {
  "id": "6.5",
  "nombre": "Responsabilidades tras la terminación o cambio de empleo",
  "en": "Responsibilities after termination or change of employment",
  "tema": "6",
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Proteger"
  ],
  "objetivo": "Definir y comunicar las responsabilidades de seguridad que siguen vigentes tras la terminación o cambio de empleo.",
  "procedimientos": [
   "Verificar que el proceso de retiro recuerda obligaciones de confidencialidad vigentes."
  ],
  "evidencias": [
   "Formato de retiro",
   "Cláusulas de confidencialidad post-contractual"
  ],
  "riesgos": [
   "Divulgación por exempleados"
  ],
  "tecnicas": [
   "DOC",
   "MUE"
  ],
  "clausulas": [
   "7.3"
  ],
  "palabras_clave": [
   "terminación",
   "retiro",
   "cambio de cargo",
   "offboarding"
  ]
 },
 {
  "id": "6.6",
  "nombre": "Acuerdos de confidencialidad o no divulgación",
  "en": "Confidentiality or non-disclosure agreements",
  "tema": "6",
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "C"
  ],
  "ciber": [
   "Proteger"
  ],
  "objetivo": "Identificar, documentar, revisar y firmar acuerdos de confidencialidad con personal y terceros.",
  "procedimientos": [
   "Muestrear empleados y contratistas y verificar NDA firmado.",
   "Revisar vigencia y contenido mínimo de los acuerdos."
  ],
  "evidencias": [
   "NDA firmados",
   "Modelo de acuerdo aprobado por jurídica"
  ],
  "riesgos": [
   "Fuga de información sin consecuencia legal"
  ],
  "tecnicas": [
   "MUE",
   "DOC"
  ],
  "clausulas": [
   "7.3"
  ],
  "palabras_clave": [
   "confidencialidad",
   "nda",
   "no divulgación"
  ]
 },
 {
  "id": "6.7",
  "nombre": "Trabajo remoto",
  "en": "Remote working",
  "tema": "6",
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Proteger"
  ],
  "objetivo": "Implementar medidas de seguridad para proteger la información cuando el personal trabaja fuera de las instalaciones.",
  "procedimientos": [
   "Revisar la política de teletrabajo.",
   "Verificar VPN/ZTNA, MFA y cifrado en equipos remotos."
  ],
  "evidencias": [
   "Política de trabajo remoto",
   "Configuración VPN/MFA",
   "Acuerdos de teletrabajo"
  ],
  "riesgos": [
   "Acceso desde redes inseguras",
   "Robo de equipos en casa"
  ],
  "tecnicas": [
   "DOC",
   "CFG"
  ],
  "clausulas": [
   "8.1"
  ],
  "palabras_clave": [
   "teletrabajo",
   "trabajo remoto",
   "vpn",
   "home office",
   "trabajo en casa"
  ]
 },
 {
  "id": "6.8",
  "nombre": "Reporte de eventos de seguridad de la información",
  "en": "Information security event reporting",
  "tema": "6",
  "tipo": [
   "Detectivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Detectar"
  ],
  "objetivo": "Proveer un mecanismo para que el personal reporte de forma oportuna eventos de seguridad observados o sospechados.",
  "procedimientos": [
   "Verificar canales de reporte y su divulgación.",
   "Preguntar a empleados cómo reportarían un incidente."
  ],
  "evidencias": [
   "Canal de reporte (correo, botón de phishing, mesa de ayuda)",
   "Estadísticas de reportes"
  ],
  "riesgos": [
   "Incidentes no reportados"
  ],
  "tecnicas": [
   "ENT",
   "DOC",
   "CAAT"
  ],
  "clausulas": [
   "7.3",
   "7.4"
  ],
  "palabras_clave": [
   "reporte",
   "eventos",
   "notificar",
   "canal de reporte"
  ]
 },
 {
  "id": "7.1",
  "nombre": "Perímetros de seguridad física",
  "en": "Physical security perimeters",
  "tema": "7",
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Proteger"
  ],
  "objetivo": "Definir y usar perímetros de seguridad para proteger las áreas que contienen información y activos.",
  "procedimientos": [
   "Recorrer el perímetro e identificar puntos débiles (puertas, ventanas, accesos de carga)."
  ],
  "evidencias": [
   "Planos de zonas de seguridad",
   "Registro fotográfico del recorrido"
  ],
  "riesgos": [
   "Intrusión física"
  ],
  "tecnicas": [
   "INS",
   "OBS"
  ],
  "clausulas": [
   "8.1"
  ],
  "palabras_clave": [
   "perímetro",
   "física",
   "instalaciones",
   "zonas"
  ]
 },
 {
  "id": "7.2",
  "nombre": "Controles de entrada física",
  "en": "Physical entry",
  "tema": "7",
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Proteger"
  ],
  "objetivo": "Proteger las áreas seguras mediante controles de entrada y puntos de acceso adecuados.",
  "procedimientos": [
   "Observar el registro de visitantes.",
   "Cruzar listado de tarjetas activas contra personal vigente.",
   "Revisar logs del sistema de control de acceso."
  ],
  "evidencias": [
   "Bitácora de visitantes",
   "Listado de tarjetas/biométricos",
   "Logs de acceso físico"
  ],
  "riesgos": [
   "Acceso de personas no autorizadas"
  ],
  "tecnicas": [
   "OBS",
   "CAAT",
   "INS"
  ],
  "clausulas": [
   "8.1"
  ],
  "palabras_clave": [
   "acceso físico",
   "visitantes",
   "tarjetas",
   "biométrico",
   "recepción"
  ]
 },
 {
  "id": "7.3",
  "nombre": "Seguridad de oficinas, recintos e instalaciones",
  "en": "Securing offices, rooms and facilities",
  "tema": "7",
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Proteger"
  ],
  "objetivo": "Diseñar e implementar seguridad física para oficinas, salas e instalaciones.",
  "procedimientos": [
   "Inspeccionar oficinas sensibles y verificar cerraduras y señalización discreta."
  ],
  "evidencias": [
   "Inspección física",
   "Registro de llaves"
  ],
  "riesgos": [
   "Acceso a información en áreas no protegidas"
  ],
  "tecnicas": [
   "INS"
  ],
  "clausulas": [
   "8.1"
  ],
  "palabras_clave": [
   "oficinas",
   "salas",
   "recintos",
   "instalaciones"
  ]
 },
 {
  "id": "7.4",
  "nombre": "Seguimiento de la seguridad física",
  "en": "Physical security monitoring",
  "tema": "7",
  "nuevo": true,
  "tipo": [
   "Preventivo",
   "Detectivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Proteger",
   "Detectar"
  ],
  "objetivo": "Vigilar continuamente las instalaciones para detectar accesos físicos no autorizados.",
  "procedimientos": [
   "Verificar cobertura de CCTV y alarmas en áreas críticas.",
   "Revisar retención de grabaciones y su protección.",
   "Verificar respuesta a alarmas de prueba."
  ],
  "evidencias": [
   "Mapa de cámaras",
   "Política de retención de video",
   "Registros de alarmas"
  ],
  "riesgos": [
   "Intrusiones no detectadas"
  ],
  "tecnicas": [
   "INS",
   "OBS",
   "CFG"
  ],
  "clausulas": [
   "8.1"
  ],
  "palabras_clave": [
   "cctv",
   "cámaras",
   "alarmas",
   "vigilancia",
   "monitoreo físico",
   "nuevo 2022"
  ]
 },
 {
  "id": "7.5",
  "nombre": "Protección contra amenazas físicas y ambientales",
  "en": "Protecting against physical and environmental threats",
  "tema": "7",
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Proteger"
  ],
  "objetivo": "Diseñar e implementar protección contra desastres naturales, incendios, inundaciones y otras amenazas físicas.",
  "procedimientos": [
   "Inspeccionar sistemas de detección y extinción de incendios.",
   "Revisar mantenimiento y pruebas de estos sistemas."
  ],
  "evidencias": [
   "Certificados de mantenimiento",
   "Análisis de riesgo físico",
   "Planes de emergencia"
  ],
  "riesgos": [
   "Pérdida de instalaciones por desastre"
  ],
  "tecnicas": [
   "INS",
   "DOC"
  ],
  "clausulas": [
   "6.1.2"
  ],
  "palabras_clave": [
   "incendio",
   "inundación",
   "ambiental",
   "desastres",
   "extintores"
  ]
 },
 {
  "id": "7.6",
  "nombre": "Trabajo en áreas seguras",
  "en": "Working in secure areas",
  "tema": "7",
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Proteger"
  ],
  "objetivo": "Definir e implementar medidas de seguridad para trabajar en áreas seguras.",
  "procedimientos": [
   "Revisar reglas del centro de datos (acompañamiento, prohibición de fotos).",
   "Observar el cumplimiento durante la visita."
  ],
  "evidencias": [
   "Reglamento de área segura",
   "Bitácora del centro de datos"
  ],
  "riesgos": [
   "Actividades no autorizadas en áreas críticas"
  ],
  "tecnicas": [
   "OBS",
   "DOC"
  ],
  "clausulas": [
   "8.1"
  ],
  "palabras_clave": [
   "áreas seguras",
   "centro de datos",
   "data center"
  ]
 },
 {
  "id": "7.7",
  "nombre": "Escritorio limpio y pantalla limpia",
  "en": "Clear desk and clear screen",
  "tema": "7",
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "C"
  ],
  "ciber": [
   "Proteger"
  ],
  "objetivo": "Definir y aplicar reglas de escritorio limpio y bloqueo de pantalla.",
  "procedimientos": [
   "Hacer recorrido sorpresa fuera de horario.",
   "Verificar bloqueo automático por GPO."
  ],
  "evidencias": [
   "Política de escritorio limpio",
   "Informe de recorrido",
   "Configuración de bloqueo de sesión"
  ],
  "riesgos": [
   "Divulgación de información expuesta"
  ],
  "tecnicas": [
   "INS",
   "CFG"
  ],
  "clausulas": [
   "7.3"
  ],
  "palabras_clave": [
   "escritorio limpio",
   "pantalla limpia",
   "bloqueo de sesión"
  ]
 },
 {
  "id": "7.8",
  "nombre": "Ubicación y protección de equipos",
  "en": "Equipment siting and protection",
  "tema": "7",
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Proteger"
  ],
  "objetivo": "Ubicar y proteger los equipos de forma segura frente a amenazas ambientales y acceso no autorizado.",
  "procedimientos": [
   "Inspeccionar ubicación de servidores, impresoras y equipos de red."
  ],
  "evidencias": [
   "Inspección física",
   "Planos de ubicación"
  ],
  "riesgos": [
   "Daño o manipulación de equipos"
  ],
  "tecnicas": [
   "INS"
  ],
  "clausulas": [
   "8.1"
  ],
  "palabras_clave": [
   "equipos",
   "ubicación",
   "servidores",
   "racks"
  ]
 },
 {
  "id": "7.9",
  "nombre": "Seguridad de activos fuera de las instalaciones",
  "en": "Security of assets off-premises",
  "tema": "7",
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Proteger"
  ],
  "objetivo": "Proteger los activos que se usan o se trasladan fuera de las instalaciones.",
  "procedimientos": [
   "Revisar autorizaciones de salida de equipos.",
   "Verificar cifrado de portátiles."
  ],
  "evidencias": [
   "Autorizaciones de salida",
   "Reporte de cifrado de discos"
  ],
  "riesgos": [
   "Pérdida o robo de equipos con información"
  ],
  "tecnicas": [
   "DOC",
   "CFG",
   "MUE"
  ],
  "clausulas": [
   "8.1"
  ],
  "palabras_clave": [
   "fuera de instalaciones",
   "portátiles",
   "salida de equipos"
  ]
 },
 {
  "id": "7.10",
  "nombre": "Medios de almacenamiento",
  "en": "Storage media",
  "tema": "7",
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Proteger"
  ],
  "objetivo": "Gestionar los medios de almacenamiento durante su ciclo de vida (adquisición, uso, transporte, disposición).",
  "procedimientos": [
   "Verificar control de USB (bloqueo o cifrado).",
   "Revisar inventario y custodia de medios de respaldo."
  ],
  "evidencias": [
   "Política de medios removibles",
   "Configuración de bloqueo USB",
   "Inventario de cintas/discos"
  ],
  "riesgos": [
   "Fuga de información por USB",
   "Pérdida de medios"
  ],
  "tecnicas": [
   "CFG",
   "INS",
   "DOC"
  ],
  "clausulas": [
   "8.1"
  ],
  "palabras_clave": [
   "usb",
   "medios removibles",
   "cintas",
   "almacenamiento"
  ]
 },
 {
  "id": "7.11",
  "nombre": "Servicios de suministro (servicios de soporte)",
  "en": "Supporting utilities",
  "tema": "7",
  "tipo": [
   "Preventivo",
   "Detectivo"
  ],
  "cia": [
   "I",
   "D"
  ],
  "ciber": [
   "Proteger",
   "Detectar"
  ],
  "objetivo": "Proteger las instalaciones contra fallas de energía y otras interrupciones de servicios de soporte.",
  "procedimientos": [
   "Inspeccionar UPS, planta eléctrica y aire acondicionado.",
   "Revisar pruebas de transferencia y mantenimiento."
  ],
  "evidencias": [
   "Mantenimientos de UPS y planta",
   "Pruebas de autonomía",
   "Monitoreo ambiental"
  ],
  "riesgos": [
   "Caída de servicios por falla eléctrica"
  ],
  "tecnicas": [
   "INS",
   "DOC"
  ],
  "clausulas": [
   "8.1"
  ],
  "palabras_clave": [
   "ups",
   "planta eléctrica",
   "energía",
   "aire acondicionado",
   "servicios de soporte"
  ]
 },
 {
  "id": "7.12",
  "nombre": "Seguridad del cableado",
  "en": "Cabling security",
  "tema": "7",
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "C",
   "D"
  ],
  "ciber": [
   "Proteger"
  ],
  "objetivo": "Proteger el cableado de energía y datos contra intercepción, interferencia o daño.",
  "procedimientos": [
   "Inspeccionar cuartos de cableado y canaletas.",
   "Verificar etiquetado y separación de cableado eléctrico y de datos."
  ],
  "evidencias": [
   "Inspección física",
   "Planos de cableado estructurado"
  ],
  "riesgos": [
   "Intercepción",
   "Interrupción del servicio"
  ],
  "tecnicas": [
   "INS"
  ],
  "clausulas": [
   "8.1"
  ],
  "palabras_clave": [
   "cableado",
   "cuarto técnico",
   "patch panel"
  ]
 },
 {
  "id": "7.13",
  "nombre": "Mantenimiento de equipos",
  "en": "Equipment maintenance",
  "tema": "7",
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Proteger"
  ],
  "objetivo": "Mantener correctamente los equipos para asegurar su disponibilidad, integridad y confidencialidad.",
  "procedimientos": [
   "Revisar el plan de mantenimiento preventivo y su ejecución.",
   "Verificar control sobre técnicos externos."
  ],
  "evidencias": [
   "Plan y bitácoras de mantenimiento",
   "Contratos de soporte"
  ],
  "riesgos": [
   "Fallas de hardware",
   "Acceso de técnicos a información"
  ],
  "tecnicas": [
   "DOC",
   "MUE"
  ],
  "clausulas": [
   "8.1"
  ],
  "palabras_clave": [
   "mantenimiento",
   "preventivo",
   "soporte técnico"
  ]
 },
 {
  "id": "7.14",
  "nombre": "Eliminación o reutilización segura de equipos",
  "en": "Secure disposal or re-use of equipment",
  "tema": "7",
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "C"
  ],
  "ciber": [
   "Proteger"
  ],
  "objetivo": "Verificar que los equipos con medios de almacenamiento no contengan información sensible ni software licenciado antes de eliminarlos o reutilizarlos.",
  "procedimientos": [
   "Muestrear equipos dados de baja y verificar certificado de borrado seguro o destrucción."
  ],
  "evidencias": [
   "Certificados de borrado/destrucción",
   "Actas de baja de activos"
  ],
  "riesgos": [
   "Recuperación de información de equipos desechados"
  ],
  "tecnicas": [
   "MUE",
   "DOC"
  ],
  "clausulas": [
   "8.1"
  ],
  "palabras_clave": [
   "borrado seguro",
   "destrucción",
   "baja de equipos",
   "reutilización"
  ]
 },
 {
  "id": "8.1",
  "nombre": "Dispositivos finales de usuario",
  "en": "User endpoint devices",
  "tema": "8",
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Proteger"
  ],
  "objetivo": "Proteger la información almacenada, procesada o accesible a través de dispositivos de usuario (portátiles, móviles, BYOD).",
  "procedimientos": [
   "Revisar la consola MDM/UEM y el cumplimiento de políticas.",
   "Verificar cifrado, bloqueo y borrado remoto en una muestra."
  ],
  "evidencias": [
   "Política de endpoints/BYOD",
   "Reporte de cumplimiento MDM",
   "Configuración de cifrado"
  ],
  "riesgos": [
   "Pérdida de datos por robo de dispositivo"
  ],
  "tecnicas": [
   "CFG",
   "MUE",
   "DOC"
  ],
  "clausulas": [
   "8.1"
  ],
  "palabras_clave": [
   "endpoint",
   "mdm",
   "byod",
   "móviles",
   "portátiles"
  ]
 },
 {
  "id": "8.2",
  "nombre": "Derechos de acceso privilegiado",
  "en": "Privileged access rights",
  "tema": "8",
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Proteger"
  ],
  "objetivo": "Restringir y gestionar la asignación y uso de derechos de acceso privilegiado.",
  "procedimientos": [
   "Listar administradores de dominio, bases de datos y nube.",
   "Verificar justificación, cuentas separadas y uso de PAM.",
   "Revisar logs de actividad privilegiada."
  ],
  "evidencias": [
   "Listado de cuentas privilegiadas",
   "Configuración PAM",
   "Revisiones periódicas de privilegios"
  ],
  "riesgos": [
   "Abuso de privilegios",
   "Compromiso total de la infraestructura"
  ],
  "tecnicas": [
   "CAAT",
   "CFG",
   "DOC"
  ],
  "clausulas": [
   "8.1"
  ],
  "palabras_clave": [
   "privilegiado",
   "administrador",
   "pam",
   "root",
   "domain admin"
  ]
 },
 {
  "id": "8.3",
  "nombre": "Restricción de acceso a la información",
  "en": "Information access restriction",
  "tema": "8",
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Proteger"
  ],
  "objetivo": "Restringir el acceso a la información y a las funciones de las aplicaciones conforme a la política de control de acceso.",
  "procedimientos": [
   "Revisar permisos de carpetas compartidas y aplicaciones críticas.",
   "Probar con un usuario de prueba los accesos permitidos."
  ],
  "evidencias": [
   "Reportes de permisos",
   "Matriz de perfiles de aplicaciones"
  ],
  "riesgos": [
   "Acceso a información fuera de la necesidad de saber"
  ],
  "tecnicas": [
   "CFG",
   "REE",
   "CAAT"
  ],
  "clausulas": [
   "8.1"
  ],
  "palabras_clave": [
   "restricción de acceso",
   "permisos",
   "carpetas compartidas"
  ]
 },
 {
  "id": "8.4",
  "nombre": "Acceso al código fuente",
  "en": "Access to source code",
  "tema": "8",
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Proteger"
  ],
  "objetivo": "Gestionar adecuadamente el acceso de lectura y escritura al código fuente, herramientas y bibliotecas de desarrollo.",
  "procedimientos": [
   "Revisar permisos del repositorio (GitHub, GitLab).",
   "Verificar protección de ramas y revisión obligatoria."
  ],
  "evidencias": [
   "Configuración de repositorios",
   "Reglas de protección de ramas",
   "Listado de usuarios con escritura"
  ],
  "riesgos": [
   "Código malicioso insertado",
   "Robo de propiedad intelectual"
  ],
  "tecnicas": [
   "CFG",
   "CAAT"
  ],
  "clausulas": [
   "8.1"
  ],
  "palabras_clave": [
   "código fuente",
   "repositorio",
   "git",
   "branch protection"
  ]
 },
 {
  "id": "8.5",
  "nombre": "Autenticación segura",
  "en": "Secure authentication",
  "tema": "8",
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Proteger"
  ],
  "objetivo": "Implementar tecnologías y procedimientos de autenticación segura según las restricciones de acceso y la política.",
  "procedimientos": [
   "Verificar MFA en accesos remotos, nube y cuentas privilegiadas.",
   "Revisar bloqueo por intentos fallidos y protección de credenciales en tránsito."
  ],
  "evidencias": [
   "Configuración MFA",
   "Políticas de acceso condicional",
   "Configuración de bloqueo de cuentas"
  ],
  "riesgos": [
   "Robo de cuentas por fuerza bruta o phishing"
  ],
  "tecnicas": [
   "CFG",
   "TEC"
  ],
  "clausulas": [
   "8.1"
  ],
  "palabras_clave": [
   "mfa",
   "autenticación",
   "doble factor",
   "sso",
   "2fa"
  ]
 },
 {
  "id": "8.6",
  "nombre": "Gestión de la capacidad",
  "en": "Capacity management",
  "tema": "8",
  "tipo": [
   "Preventivo",
   "Detectivo"
  ],
  "cia": [
   "I",
   "D"
  ],
  "ciber": [
   "Identificar",
   "Proteger",
   "Detectar"
  ],
  "objetivo": "Monitorear y ajustar el uso de recursos según los requisitos actuales y proyectados de capacidad.",
  "procedimientos": [
   "Revisar herramientas de monitoreo de capacidad y umbrales.",
   "Verificar el plan de capacidad y proyecciones."
  ],
  "evidencias": [
   "Plan de capacidad",
   "Tableros de monitoreo",
   "Alertas de umbral"
  ],
  "riesgos": [
   "Caídas por saturación de recursos"
  ],
  "tecnicas": [
   "CFG",
   "DOC"
  ],
  "clausulas": [
   "8.1"
  ],
  "palabras_clave": [
   "capacidad",
   "rendimiento",
   "monitoreo",
   "umbrales"
  ]
 },
 {
  "id": "8.7",
  "nombre": "Protección contra el malware",
  "en": "Protection against malware",
  "tema": "8",
  "tipo": [
   "Preventivo",
   "Detectivo",
   "Correctivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Proteger",
   "Detectar"
  ],
  "objetivo": "Implementar protección contra malware apoyada en la concienciación de los usuarios.",
  "procedimientos": [
   "Comparar inventario de equipos vs. equipos con antivirus/EDR activo.",
   "Verificar actualización de firmas y alertas atendidas."
  ],
  "evidencias": [
   "Consola EDR/antivirus",
   "Reporte de cobertura",
   "Gestión de alertas"
  ],
  "riesgos": [
   "Ransomware",
   "Infección masiva"
  ],
  "tecnicas": [
   "CFG",
   "CAAT"
  ],
  "clausulas": [
   "8.1"
  ],
  "palabras_clave": [
   "malware",
   "antivirus",
   "edr",
   "ransomware",
   "virus"
  ]
 },
 {
  "id": "8.8",
  "nombre": "Gestión de vulnerabilidades técnicas",
  "en": "Management of technical vulnerabilities",
  "tema": "8",
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Identificar",
   "Proteger"
  ],
  "objetivo": "Obtener información sobre vulnerabilidades técnicas, evaluar la exposición y tomar medidas oportunas.",
  "procedimientos": [
   "Revisar escaneos de vulnerabilidades del período y su cobertura.",
   "Verificar tiempos de remediación por criticidad vs. lo definido.",
   "Revisar gestión de parches."
  ],
  "evidencias": [
   "Informes de escaneo",
   "Plan de remediación",
   "Reportes de parches aplicados",
   "Informes de pentest"
  ],
  "riesgos": [
   "Explotación de vulnerabilidades conocidas"
  ],
  "tecnicas": [
   "TEC",
   "CFG",
   "DOC"
  ],
  "clausulas": [
   "6.1.2",
   "8.1"
  ],
  "palabras_clave": [
   "vulnerabilidades",
   "parches",
   "escaneo",
   "cve",
   "pentest",
   "patch"
  ]
 },
 {
  "id": "8.9",
  "nombre": "Gestión de la configuración",
  "en": "Configuration management",
  "tema": "8",
  "nuevo": true,
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Proteger"
  ],
  "objetivo": "Establecer, documentar, implementar, monitorear y revisar configuraciones seguras de hardware, software, servicios y redes.",
  "procedimientos": [
   "Revisar líneas base de configuración (hardening, CIS Benchmarks).",
   "Comparar configuraciones reales contra la línea base en una muestra.",
   "Verificar detección de desviaciones."
  ],
  "evidencias": [
   "Líneas base de configuración",
   "Reportes de cumplimiento de hardening",
   "Registros de cambios de configuración"
  ],
  "riesgos": [
   "Configuraciones por defecto inseguras",
   "Desviaciones no detectadas"
  ],
  "tecnicas": [
   "CFG",
   "TEC",
   "MUE"
  ],
  "clausulas": [
   "8.1"
  ],
  "palabras_clave": [
   "configuración",
   "hardening",
   "línea base",
   "cis benchmark",
   "nuevo 2022"
  ]
 },
 {
  "id": "8.10",
  "nombre": "Eliminación de información",
  "en": "Information deletion",
  "tema": "8",
  "nuevo": true,
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "C"
  ],
  "ciber": [
   "Proteger"
  ],
  "objetivo": "Eliminar la información almacenada cuando ya no sea necesaria, para evitar exposición innecesaria y cumplir requisitos legales.",
  "procedimientos": [
   "Revisar procedimientos de eliminación según tabla de retención.",
   "Verificar evidencia de eliminación en sistemas y proveedores."
  ],
  "evidencias": [
   "Procedimiento de eliminación",
   "Registros/certificados de eliminación"
  ],
  "riesgos": [
   "Retención excesiva de datos personales"
  ],
  "tecnicas": [
   "DOC",
   "MUE"
  ],
  "clausulas": [
   "8.1"
  ],
  "palabras_clave": [
   "eliminación",
   "borrado",
   "retención",
   "supresión",
   "nuevo 2022"
  ]
 },
 {
  "id": "8.11",
  "nombre": "Enmascaramiento de datos",
  "en": "Data masking",
  "tema": "8",
  "nuevo": true,
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "C"
  ],
  "ciber": [
   "Proteger"
  ],
  "objetivo": "Enmascarar datos (anonimización, seudonimización) según la política de acceso y requisitos legales.",
  "procedimientos": [
   "Verificar enmascaramiento de datos sensibles en ambientes no productivos y reportes.",
   "Revisar técnicas utilizadas."
  ],
  "evidencias": [
   "Política de enmascaramiento",
   "Configuración de la herramienta",
   "Muestras de datos enmascarados"
  ],
  "riesgos": [
   "Exposición de datos personales en pruebas o reportes"
  ],
  "tecnicas": [
   "CFG",
   "INS"
  ],
  "clausulas": [
   "8.1"
  ],
  "palabras_clave": [
   "enmascaramiento",
   "anonimización",
   "seudonimización",
   "masking",
   "nuevo 2022"
  ]
 },
 {
  "id": "8.12",
  "nombre": "Prevención de fuga de datos",
  "en": "Data leakage prevention",
  "tema": "8",
  "nuevo": true,
  "tipo": [
   "Preventivo",
   "Detectivo"
  ],
  "cia": [
   "C"
  ],
  "ciber": [
   "Proteger",
   "Detectar"
  ],
  "objetivo": "Aplicar medidas de prevención de fuga de datos en sistemas, redes y dispositivos que procesan información sensible.",
  "procedimientos": [
   "Revisar reglas DLP y canales cubiertos (correo, web, USB, nube).",
   "Revisar gestión de alertas DLP."
  ],
  "evidencias": [
   "Políticas DLP",
   "Reportes de incidentes DLP"
  ],
  "riesgos": [
   "Exfiltración de información"
  ],
  "tecnicas": [
   "CFG",
   "DOC",
   "TEC"
  ],
  "clausulas": [
   "8.1"
  ],
  "palabras_clave": [
   "dlp",
   "fuga de datos",
   "exfiltración",
   "nuevo 2022"
  ]
 },
 {
  "id": "8.13",
  "nombre": "Copias de seguridad de la información",
  "en": "Information backup",
  "tema": "8",
  "tipo": [
   "Correctivo"
  ],
  "cia": [
   "I",
   "D"
  ],
  "ciber": [
   "Recuperar"
  ],
  "objetivo": "Mantener y probar regularmente copias de respaldo de información, software y sistemas según la política de respaldo.",
  "procedimientos": [
   "Revisar política (frecuencia, retención, copia fuera de sitio/inmutable).",
   "Verificar logs de éxito/fallo de respaldos.",
   "Solicitar una restauración de prueba (reejecución)."
  ],
  "evidencias": [
   "Política de backup",
   "Logs de la herramienta de respaldo",
   "Actas de pruebas de restauración"
  ],
  "riesgos": [
   "Pérdida irreversible de información",
   "Ransomware sin posibilidad de recuperación"
  ],
  "tecnicas": [
   "REE",
   "CFG",
   "DOC"
  ],
  "clausulas": [
   "8.1"
  ],
  "palabras_clave": [
   "backup",
   "copias de seguridad",
   "respaldo",
   "restauración",
   "3-2-1"
  ]
 },
 {
  "id": "8.14",
  "nombre": "Redundancia de las instalaciones de procesamiento",
  "en": "Redundancy of information processing facilities",
  "tema": "8",
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "D"
  ],
  "ciber": [
   "Proteger"
  ],
  "objetivo": "Implementar redundancia suficiente para cumplir los requisitos de disponibilidad.",
  "procedimientos": [
   "Revisar arquitectura de alta disponibilidad de servicios críticos.",
   "Verificar pruebas de conmutación (failover)."
  ],
  "evidencias": [
   "Diagramas de alta disponibilidad",
   "Pruebas de failover"
  ],
  "riesgos": [
   "Punto único de falla"
  ],
  "tecnicas": [
   "DOC",
   "OBS"
  ],
  "clausulas": [
   "8.1"
  ],
  "palabras_clave": [
   "redundancia",
   "alta disponibilidad",
   "failover",
   "cluster"
  ]
 },
 {
  "id": "8.15",
  "nombre": "Registro de eventos (logging)",
  "en": "Logging",
  "tema": "8",
  "tipo": [
   "Detectivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Detectar"
  ],
  "objetivo": "Producir, almacenar, proteger y analizar registros de actividades, excepciones y fallas.",
  "procedimientos": [
   "Verificar qué eventos se registran en sistemas críticos.",
   "Comprobar protección contra alteración y tiempo de retención.",
   "Verificar centralización en SIEM."
  ],
  "evidencias": [
   "Política de logs",
   "Configuración de auditoría",
   "Retención en SIEM"
  ],
  "riesgos": [
   "Imposibilidad de investigar incidentes"
  ],
  "tecnicas": [
   "CFG",
   "CAAT"
  ],
  "clausulas": [
   "9.1"
  ],
  "palabras_clave": [
   "logs",
   "registros",
   "bitácoras",
   "siem",
   "auditoría"
  ]
 },
 {
  "id": "8.16",
  "nombre": "Actividades de seguimiento (monitoreo)",
  "en": "Monitoring activities",
  "tema": "8",
  "nuevo": true,
  "tipo": [
   "Detectivo",
   "Correctivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Detectar",
   "Responder"
  ],
  "objetivo": "Monitorear redes, sistemas y aplicaciones en busca de comportamientos anómalos y actuar ante posibles incidentes.",
  "procedimientos": [
   "Revisar casos de uso del SOC/SIEM.",
   "Muestrear alertas y verificar atención oportuna.",
   "Verificar línea base de comportamiento normal."
  ],
  "evidencias": [
   "Casos de uso SIEM",
   "Tickets de alertas",
   "Informes del SOC"
  ],
  "riesgos": [
   "Ataques prolongados sin detección"
  ],
  "tecnicas": [
   "CFG",
   "MUE",
   "REC"
  ],
  "clausulas": [
   "9.1"
  ],
  "palabras_clave": [
   "monitoreo",
   "soc",
   "siem",
   "anomalías",
   "alertas",
   "nuevo 2022"
  ]
 },
 {
  "id": "8.17",
  "nombre": "Sincronización de relojes",
  "en": "Clock synchronization",
  "tema": "8",
  "tipo": [
   "Detectivo"
  ],
  "cia": [
   "I"
  ],
  "ciber": [
   "Proteger",
   "Detectar"
  ],
  "objetivo": "Sincronizar los relojes de los sistemas con fuentes de tiempo aprobadas.",
  "procedimientos": [
   "Verificar configuración NTP en servidores y dispositivos de red.",
   "Comparar marcas de tiempo de logs de distintos sistemas."
  ],
  "evidencias": [
   "Configuración NTP",
   "Fuente de tiempo oficial"
  ],
  "riesgos": [
   "Correlación de eventos imposible en una investigación"
  ],
  "tecnicas": [
   "CFG"
  ],
  "clausulas": [
   "8.1"
  ],
  "palabras_clave": [
   "ntp",
   "hora",
   "relojes",
   "sincronización"
  ]
 },
 {
  "id": "8.18",
  "nombre": "Uso de programas utilitarios privilegiados",
  "en": "Use of privileged utility programs",
  "tema": "8",
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Proteger"
  ],
  "objetivo": "Restringir y controlar estrictamente el uso de utilitarios capaces de eludir controles del sistema.",
  "procedimientos": [
   "Identificar utilitarios instalados y quién puede usarlos.",
   "Verificar registro de su uso."
  ],
  "evidencias": [
   "Listado de utilitarios autorizados",
   "Control de aplicaciones (allowlisting)"
  ],
  "riesgos": [
   "Elusión de controles de seguridad"
  ],
  "tecnicas": [
   "CFG",
   "DOC"
  ],
  "clausulas": [
   "8.1"
  ],
  "palabras_clave": [
   "utilitarios",
   "herramientas administrativas",
   "allowlisting"
  ]
 },
 {
  "id": "8.19",
  "nombre": "Instalación de software en sistemas operativos",
  "en": "Installation of software on operational systems",
  "tema": "8",
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Proteger"
  ],
  "objetivo": "Gestionar de forma segura la instalación de software en sistemas en producción.",
  "procedimientos": [
   "Verificar que los usuarios no tienen privilegios de instalación.",
   "Revisar software instalado contra la lista autorizada."
  ],
  "evidencias": [
   "Lista de software autorizado",
   "Reportes de inventario de software"
  ],
  "riesgos": [
   "Software no autorizado o malicioso"
  ],
  "tecnicas": [
   "CFG",
   "CAAT"
  ],
  "clausulas": [
   "8.1"
  ],
  "palabras_clave": [
   "instalación de software",
   "software autorizado",
   "producción"
  ]
 },
 {
  "id": "8.20",
  "nombre": "Seguridad de redes",
  "en": "Networks security",
  "tema": "8",
  "tipo": [
   "Preventivo",
   "Detectivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Proteger",
   "Detectar"
  ],
  "objetivo": "Asegurar, gestionar y controlar redes y dispositivos de red para proteger la información.",
  "procedimientos": [
   "Revisar diagramas de red actualizados.",
   "Revisar reglas de firewall (reglas any-any, obsoletas).",
   "Verificar administración segura de equipos de red."
  ],
  "evidencias": [
   "Diagramas de red",
   "Reglas de firewall y su revisión",
   "Configuración de switches/routers"
  ],
  "riesgos": [
   "Movimiento lateral",
   "Accesos no autorizados desde Internet"
  ],
  "tecnicas": [
   "CFG",
   "TEC",
   "DOC"
  ],
  "clausulas": [
   "8.1"
  ],
  "palabras_clave": [
   "redes",
   "firewall",
   "switch",
   "router",
   "perímetro de red"
  ]
 },
 {
  "id": "8.21",
  "nombre": "Seguridad de los servicios de red",
  "en": "Security of network services",
  "tema": "8",
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Proteger"
  ],
  "objetivo": "Identificar, implementar y monitorear mecanismos de seguridad y niveles de servicio de los servicios de red.",
  "procedimientos": [
   "Revisar contratos con ISP y proveedores de red.",
   "Verificar mecanismos de seguridad acordados (anti-DDoS, cifrado)."
  ],
  "evidencias": [
   "Contratos de servicios de red",
   "SLA",
   "Informes del proveedor"
  ],
  "riesgos": [
   "Indisponibilidad de enlaces"
  ],
  "tecnicas": [
   "DOC",
   "CFG"
  ],
  "clausulas": [
   "8.1"
  ],
  "palabras_clave": [
   "servicios de red",
   "isp",
   "ddos",
   "enlaces"
  ]
 },
 {
  "id": "8.22",
  "nombre": "Segregación de redes",
  "en": "Segregation of networks",
  "tema": "8",
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Proteger"
  ],
  "objetivo": "Separar grupos de servicios, usuarios y sistemas en redes o segmentos diferentes.",
  "procedimientos": [
   "Revisar VLAN y zonas (usuarios, servidores, DMZ, invitados, OT).",
   "Probar conectividad entre segmentos que deberían estar aislados."
  ],
  "evidencias": [
   "Diseño de segmentación",
   "Reglas entre zonas",
   "Resultados de pruebas de aislamiento"
  ],
  "riesgos": [
   "Propagación de ataques en red plana"
  ],
  "tecnicas": [
   "CFG",
   "TEC"
  ],
  "clausulas": [
   "8.1"
  ],
  "palabras_clave": [
   "segmentación",
   "vlan",
   "dmz",
   "red de invitados",
   "microsegmentación"
  ]
 },
 {
  "id": "8.23",
  "nombre": "Filtrado web",
  "en": "Web filtering",
  "tema": "8",
  "nuevo": true,
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Proteger"
  ],
  "objetivo": "Gestionar el acceso a sitios web externos para reducir la exposición a contenido malicioso.",
  "procedimientos": [
   "Revisar categorías bloqueadas en el proxy/SWG.",
   "Probar acceso a una categoría bloqueada desde un equipo de prueba."
  ],
  "evidencias": [
   "Política de navegación",
   "Configuración del filtro web",
   "Reportes de bloqueos"
  ],
  "riesgos": [
   "Descarga de malware",
   "Phishing"
  ],
  "tecnicas": [
   "CFG",
   "TEC"
  ],
  "clausulas": [
   "8.1"
  ],
  "palabras_clave": [
   "filtrado web",
   "proxy",
   "navegación",
   "swg",
   "nuevo 2022"
  ]
 },
 {
  "id": "8.24",
  "nombre": "Uso de la criptografía",
  "en": "Use of cryptography",
  "tema": "8",
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Proteger"
  ],
  "objetivo": "Definir e implementar reglas de uso eficaz de la criptografía, incluida la gestión de claves.",
  "procedimientos": [
   "Revisar política criptográfica (algoritmos, longitudes).",
   "Verificar protocolos TLS y certificados vigentes.",
   "Revisar gestión del ciclo de vida de claves."
  ],
  "evidencias": [
   "Política de criptografía",
   "Inventario de certificados",
   "Procedimiento de gestión de claves / HSM"
  ],
  "riesgos": [
   "Algoritmos débiles",
   "Certificados vencidos",
   "Claves comprometidas"
  ],
  "tecnicas": [
   "CFG",
   "TEC",
   "DOC"
  ],
  "clausulas": [
   "8.1"
  ],
  "palabras_clave": [
   "criptografía",
   "cifrado",
   "claves",
   "tls",
   "certificados",
   "encriptación"
  ]
 },
 {
  "id": "8.25",
  "nombre": "Ciclo de vida de desarrollo seguro",
  "en": "Secure development life cycle",
  "tema": "8",
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Proteger"
  ],
  "objetivo": "Establecer y aplicar reglas para el desarrollo seguro de software y sistemas.",
  "procedimientos": [
   "Revisar la metodología SDLC/DevSecOps.",
   "Verificar actividades de seguridad en cada fase para un proyecto de muestra."
  ],
  "evidencias": [
   "Metodología SDLC",
   "Evidencias de revisiones de seguridad por fase"
  ],
  "riesgos": [
   "Software con vulnerabilidades por diseño"
  ],
  "tecnicas": [
   "DOC",
   "MUE",
   "ENT"
  ],
  "clausulas": [
   "8.1"
  ],
  "palabras_clave": [
   "sdlc",
   "desarrollo seguro",
   "devsecops",
   "ciclo de vida"
  ]
 },
 {
  "id": "8.26",
  "nombre": "Requisitos de seguridad de las aplicaciones",
  "en": "Application security requirements",
  "tema": "8",
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Proteger"
  ],
  "objetivo": "Identificar, especificar y aprobar requisitos de seguridad al desarrollar o adquirir aplicaciones.",
  "procedimientos": [
   "Revisar especificaciones de requisitos de una muestra de aplicaciones.",
   "Verificar inclusión de requisitos (autenticación, logs, validación de entradas)."
  ],
  "evidencias": [
   "Documentos de requisitos",
   "Checklists (p. ej. OWASP ASVS)"
  ],
  "riesgos": [
   "Aplicaciones sin controles mínimos"
  ],
  "tecnicas": [
   "DOC",
   "MUE"
  ],
  "clausulas": [
   "8.1"
  ],
  "palabras_clave": [
   "requisitos de seguridad",
   "aplicaciones",
   "owasp asvs"
  ]
 },
 {
  "id": "8.27",
  "nombre": "Principios de arquitectura e ingeniería de sistemas seguros",
  "en": "Secure system architecture and engineering principles",
  "tema": "8",
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Proteger"
  ],
  "objetivo": "Establecer y aplicar principios de ingeniería segura (defensa en profundidad, confianza cero, mínimo privilegio) en el diseño de sistemas.",
  "procedimientos": [
   "Revisar principios de arquitectura documentados.",
   "Verificar su aplicación en diseños recientes."
  ],
  "evidencias": [
   "Principios de arquitectura segura",
   "Documentos de diseño revisados"
  ],
  "riesgos": [
   "Arquitecturas frágiles"
  ],
  "tecnicas": [
   "DOC",
   "ENT"
  ],
  "clausulas": [
   "8.1"
  ],
  "palabras_clave": [
   "arquitectura",
   "zero trust",
   "defensa en profundidad",
   "ingeniería segura"
  ]
 },
 {
  "id": "8.28",
  "nombre": "Codificación segura",
  "en": "Secure coding",
  "tema": "8",
  "nuevo": true,
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Proteger"
  ],
  "objetivo": "Aplicar principios de codificación segura en el desarrollo de software.",
  "procedimientos": [
   "Revisar estándar de codificación segura.",
   "Verificar uso de SAST/SCA en el pipeline y gestión de hallazgos.",
   "Revisar revisiones de código (pull requests)."
  ],
  "evidencias": [
   "Guía de codificación segura",
   "Reportes SAST/SCA",
   "Historial de code review"
  ],
  "riesgos": [
   "Inyección SQL, XSS y otras vulnerabilidades OWASP Top 10"
  ],
  "tecnicas": [
   "CFG",
   "DOC",
   "TEC"
  ],
  "clausulas": [
   "8.1"
  ],
  "palabras_clave": [
   "codificación segura",
   "sast",
   "sca",
   "owasp",
   "code review",
   "nuevo 2022"
  ]
 },
 {
  "id": "8.29",
  "nombre": "Pruebas de seguridad en el desarrollo y la aceptación",
  "en": "Security testing in development and acceptance",
  "tema": "8",
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Identificar"
  ],
  "objetivo": "Definir e implementar procesos de pruebas de seguridad en el ciclo de desarrollo.",
  "procedimientos": [
   "Verificar pruebas de seguridad (DAST, pentest) antes de paso a producción en una muestra."
  ],
  "evidencias": [
   "Plan de pruebas",
   "Informes DAST/pentest",
   "Actas de aceptación"
  ],
  "riesgos": [
   "Vulnerabilidades llevadas a producción"
  ],
  "tecnicas": [
   "DOC",
   "MUE"
  ],
  "clausulas": [
   "8.1"
  ],
  "palabras_clave": [
   "pruebas de seguridad",
   "dast",
   "pentest",
   "aceptación",
   "qa"
  ]
 },
 {
  "id": "8.30",
  "nombre": "Desarrollo externalizado",
  "en": "Outsourced development",
  "tema": "8",
  "tipo": [
   "Preventivo",
   "Detectivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Identificar",
   "Proteger",
   "Detectar"
  ],
  "objetivo": "Dirigir, monitorear y revisar las actividades de desarrollo externalizado.",
  "procedimientos": [
   "Revisar contratos con fábricas de software (propiedad del código, requisitos de seguridad).",
   "Verificar pruebas de aceptación de seguridad del entregable."
  ],
  "evidencias": [
   "Contratos de desarrollo",
   "Informes de pruebas del entregable"
  ],
  "riesgos": [
   "Código inseguro o con puertas traseras"
  ],
  "tecnicas": [
   "DOC",
   "MUE"
  ],
  "clausulas": [
   "8.1"
  ],
  "palabras_clave": [
   "desarrollo externalizado",
   "fábrica de software",
   "outsourcing"
  ]
 },
 {
  "id": "8.31",
  "nombre": "Separación de los entornos de desarrollo, prueba y producción",
  "en": "Separation of development, test and production environments",
  "tema": "8",
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Proteger"
  ],
  "objetivo": "Separar y proteger los entornos de desarrollo, pruebas y producción.",
  "procedimientos": [
   "Verificar separación física o lógica de ambientes.",
   "Verificar que desarrolladores no tienen acceso de escritura a producción."
  ],
  "evidencias": [
   "Diagrama de ambientes",
   "Listado de accesos a producción"
  ],
  "riesgos": [
   "Cambios no autorizados en producción"
  ],
  "tecnicas": [
   "CFG",
   "CAAT"
  ],
  "clausulas": [
   "8.1"
  ],
  "palabras_clave": [
   "ambientes",
   "desarrollo",
   "pruebas",
   "producción",
   "separación"
  ]
 },
 {
  "id": "8.32",
  "nombre": "Gestión de cambios",
  "en": "Change management",
  "tema": "8",
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Proteger"
  ],
  "objetivo": "Someter los cambios en instalaciones y sistemas a procedimientos de gestión de cambios.",
  "procedimientos": [
   "Extraer población de cambios del período y muestrear.",
   "Verificar solicitud, evaluación de impacto, aprobación (CAB), pruebas y plan de reversa.",
   "Cruzar cambios en producción contra tickets aprobados (cambios no autorizados)."
  ],
  "evidencias": [
   "Procedimiento de cambios",
   "Tickets de cambio",
   "Actas de CAB"
  ],
  "riesgos": [
   "Interrupciones por cambios no probados",
   "Cambios no autorizados"
  ],
  "tecnicas": [
   "MUE",
   "CAAT",
   "REC"
  ],
  "clausulas": [
   "6.3",
   "8.1"
  ],
  "palabras_clave": [
   "cambios",
   "cab",
   "control de cambios",
   "itil",
   "rfc"
  ]
 },
 {
  "id": "8.33",
  "nombre": "Información de prueba",
  "en": "Test information",
  "tema": "8",
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "C",
   "I"
  ],
  "ciber": [
   "Proteger"
  ],
  "objetivo": "Seleccionar, proteger y gestionar adecuadamente la información de prueba.",
  "procedimientos": [
   "Verificar si se usan datos productivos en pruebas y con qué autorización y enmascaramiento."
  ],
  "evidencias": [
   "Procedimiento de datos de prueba",
   "Autorizaciones de copia de datos"
  ],
  "riesgos": [
   "Exposición de datos reales en ambientes menos protegidos"
  ],
  "tecnicas": [
   "CFG",
   "DOC"
  ],
  "clausulas": [
   "8.1"
  ],
  "palabras_clave": [
   "datos de prueba",
   "test data",
   "ambiente de pruebas"
  ]
 },
 {
  "id": "8.34",
  "nombre": "Protección de los sistemas de información durante las pruebas de auditoría",
  "en": "Protection of information systems during audit testing",
  "tema": "8",
  "tipo": [
   "Preventivo"
  ],
  "cia": [
   "C",
   "I",
   "D"
  ],
  "ciber": [
   "Proteger"
  ],
  "objetivo": "Planificar y acordar las pruebas de auditoría que involucran sistemas operativos para minimizar su impacto.",
  "procedimientos": [
   "Verificar que existe acuerdo de alcance y horarios para pruebas técnicas.",
   "Verificar accesos de solo lectura para auditores y su retiro posterior."
  ],
  "evidencias": [
   "Carta de autorización / reglas de enfrentamiento",
   "Accesos temporales de auditor"
  ],
  "riesgos": [
   "Afectación de producción por pruebas de auditoría"
  ],
  "tecnicas": [
   "DOC",
   "ENT"
  ],
  "clausulas": [
   "9.2"
  ],
  "palabras_clave": [
   "pruebas de auditoría",
   "auditor",
   "autorización",
   "solo lectura"
  ]
 }
];
