// Datos de Repaso Pre-Simulador: Mapas Mentales (basados en FICHAS DE ESTUDIO ISTQB) y Juegos de Aparea por Capítulo

window.ISTQB_REPASO_DATA = {
  mindmaps: [
    {
      id: "mm-1-testware",
      chapter: 1,
      isWeakness: true,
      title: "Actividades de Prueba y Testware (1 al 7)",
      subtitle: "Basado en tu Ficha de Estudio (Debilidades.docx)",
      rootLabel: "Proceso de Prueba (7 Actividades)",
      branches: [
        {
          title: "1. Planificación",
          desc: "Definir enfoque, objetivos, recursos y cronograma.",
          items: [
            "Testware: Plan de pruebas",
            "Testware: Cronograma de pruebas",
            "Testware: Registro de riesgos",
            "Testware: Criterios de entrada y salida (DoR / DoD)"
          ]
        },
        {
          title: "2. Monitoreo y Control",
          desc: "Recopilar progreso (Monitoreo) y tomar acciones correctivas (Control).",
          items: [
            "Testware: Informes de progreso",
            "Testware: Directivas de control",
            "Testware: Informe / actualización de riesgos"
          ]
        },
        {
          title: "3. Análisis → «¿Qué probar?»",
          desc: "Analizar base de prueba y definir condiciones priorizadas.",
          items: [
            "Testware: Condiciones de prueba (priorizadas)",
            "Testware: Informes de defectos en la base de prueba"
          ]
        },
        {
          title: "4. Diseño → «¿Cómo probar?»",
          desc: "Transformar condiciones en casos de prueba y definir requisitos.",
          items: [
            "Testware: Casos de prueba (priorizados)",
            "Testware: Cartas de prueba (exploratorias)",
            "Testware: Ítems de cobertura",
            "Testware: REQUISITOS de datos y entorno (¡no los datos aún!)"
          ]
        },
        {
          title: "5. Implementación → «Preparar/Adquirir»",
          desc: "Crear o adquirir todo lo necesario para poder ejecutar.",
          items: [
            "Testware: Procedimientos de prueba (secuencias)",
            "Testware: Scripts de prueba automatizados",
            "Testware: DATOS DE PRUEBA reales (¡clave!)",
            "Testware: Cronograma de ejecución"
          ]
        },
        {
          title: "6. Ejecución",
          desc: "Correr pruebas, comparar resultado real vs esperado y reportar fallos.",
          items: [
            "Testware: Registros de prueba (test logs)",
            "Testware: Informes de defecto"
          ]
        },
        {
          title: "7. Finalización de Pruebas",
          desc: "Cierre del entorno, archivo de testware y lecciones aprendidas.",
          items: [
            "Testware: Informe de finalización de prueba",
            "Testware: Lecciones aprendidas y mejoras futuras"
          ]
        }
      ]
    },
    {
      id: "mm-1-principios",
      chapter: 1,
      isWeakness: false,
      title: "Fundamentos, 7 Principios y Roles",
      subtitle: "Esencial del Capítulo 1 antes del simulador",
      rootLabel: "Fundamentos ISTQB Cap. 1",
      branches: [
        {
          title: "7 Principios Clave",
          desc: "Reglas base que suelen aparecer como escenarios.",
          items: [
            "1. Muestra presencia de defectos, NO ausencia",
            "2. Prueba exhaustiva es imposible (usar riesgos/técnicas)",
            "3. Pruebas tempranas ahorran tiempo y dinero (Shift-Left)",
            "4. Agrupación de defectos (Pareto: 80% en 20% módulos)",
            "5. Paradoja de las pruebas (si repites igual, no hallas nuevos)",
            "6. Dependen del contexto (banca ≠ juego)",
            "7. Falacia de ausencia de defectos (sin fallos ≠ útil al usuario)"
          ]
        },
        {
          title: "Rol de Gestión vs. Rol de Prueba",
          desc: "Diferencia frecuente en preguntas de examen.",
          items: [
            "Gestión de Pruebas: Planificación, Monitoreo, Control, Finalización (Informe de finalización)",
            "Pruebas (Tester): Análisis, Diseño, Implementación, Ejecución (evaluar base/objeto de prueba)"
          ]
        }
      ]
    },
    {
      id: "mm-2-sdlc",
      chapter: 2,
      isWeakness: false,
      title: "Niveles, Tipos de Prueba y SDLC",
      subtitle: "Mapa mental rápido del Capítulo 2",
      rootLabel: "Pruebas en el SDLC",
      branches: [
        {
          title: "5 Niveles de Prueba",
          desc: "De lo más pequeño al usuario final.",
          items: [
            "1. Componentes (Unitarias)",
            "2. Integración de Componentes",
            "3. Sistema (end-to-end funcional y no funcional)",
            "4. Integración de Sistemas (APIs, terceros)",
            "5. Aceptación (UAT, OAT, Alfa/Beta, Regulatoria)"
          ]
        },
        {
          title: "4 Tipos de Prueba",
          desc: "Se pueden aplicar en cualquier nivel.",
          items: [
            "Funcional (qué hace el sistema)",
            "No Funcional (cómo de bien: rendimiento, usabilidad, seguridad)",
            "Caja Blanca (estructura interna, sentencias/ramas)",
            "Relacionadas con Cambios (Confirmación = bug corregido; Regresión = no rompió lo demás)"
          ]
        },
        {
          title: "Prácticas Clave",
          desc: "Conceptos modernos del Syllabus v4.0.",
          items: [
            "Shift-Left: Probar y revisar lo antes posible",
            "Retrospectivas: Al final de iteración para mejorar el proceso",
            "TDD (código), ATDD (criterios aceptación), BDD (Given/When/Then)"
          ]
        }
      ]
    },
    {
      id: "mm-3-revisiones",
      chapter: 3,
      isWeakness: true,
      title: "Retroalimentación y Revisión (Cap. 3)",
      subtitle: "Basado en tu Ficha de Estudio (Debilidades.docx)",
      rootLabel: "Pruebas Estáticas y Revisiones",
      branches: [
        {
          title: "5 Actividades del Proceso de Revisión",
          desc: "¡Memoriza el orden exacto!",
          items: [
            "1. Planificación (alcance, criterios de salida, características)",
            "2. Inicio de revisión (dar acceso al producto de trabajo)",
            "3. Revisión individual (cada revisor halla anomalías)",
            "4. Comunicación y análisis (deliberar anomalías, decidir estado)",
            "5. Reparación e informes (corregir y registrar antes de aceptar)"
          ]
        },
        {
          title: "6 Roles en Revisiones",
          desc: "Pregunta fija de emparejamiento en los simuladores.",
          items: [
            "Director / Gerente: Decide qué revisar y asigna recursos/tiempo",
            "Autor: Crea y corrige el producto de trabajo",
            "Moderador / Facilitador: Asegura reuniones eficaces y entorno seguro",
            "Escriba / Registrador: Registra decisiones y nuevas anomalías",
            "Revisor: Evalúa el producto buscando anomalías",
            "Líder de revisión: Responsabilidad general (cuándo y dónde)"
          ]
        },
        {
          title: "4 Tipos de Revisión",
          desc: "De menor a mayor formalidad.",
          items: [
            "Informal: Rápida, sin documentación (ej. entre pares)",
            "Guiada (Walkthrough): Dirigida por el AUTOR; educar y obtener feedback",
            "Técnica: Dirigida por moderador con pares técnicos; consenso",
            "Inspección: La MÁS rigurosa; roles definidos, métricas y reglas formales"
          ]
        }
      ]
    },
    {
      id: "mm-4-estados",
      chapter: 4,
      isWeakness: true,
      title: "Transición de Estados y Técnicas (Cap. 4)",
      subtitle: "Basado en tu Ficha de Estudio (Debilidades.docx)",
      rootLabel: "Técnicas de Análisis y Diseño",
      branches: [
        {
          title: "Transición de Estados (Caja Negra)",
          desc: "Modela el comportamiento del sistema ante eventos.",
          items: [
            "Estados: Situaciones donde se encuentra el sistema",
            "Eventos: Acciones que provocan una transición",
            "Transiciones: Cambios de estado (pueden tener condiciones guarda)",
            "Diagrama: Muestra transiciones VÁLIDAS",
            "Tabla de Estados: Muestra transiciones válidas E INVÁLIDAS (-)"
          ]
        },
        {
          title: "Criterios de Cobertura en Estados",
          desc: "Orden creciente de rigor.",
          items: [
            "Todos los estados (más débil)",
            "Transiciones válidas / 0-switch (cubre cada flecha única Estado+Evento)",
            "Todas las transiciones (válidas e inválidas de la tabla)"
          ]
        },
        {
          title: "Otras Técnicas Esenciales",
          desc: "Resumen relámpago antes del examen.",
          items: [
            "Partición Equivalente (PE) y Valores Límite (BVA 2 vs 3 valores)",
            "Tablas de Decisión: Combinaciones de condiciones → acciones",
            "Caja Blanca: Sentencias (líneas) vs Ramas (decisiones True/False)",
            "Experiencia: Predicción de errores, Exploratorias, Listas de comprobación",
            "3C (Tarjeta, Conversación, Confirmación) y ATDD"
          ]
        }
      ]
    },
    {
      id: "mm-5-monitoreo",
      chapter: 5,
      isWeakness: true,
      title: "Monitoreo, Control y Finalización (Cap. 5)",
      subtitle: "Basado en tu Ficha de Estudio (Debilidades.docx)",
      rootLabel: "Gestión del Ciclo de Prueba",
      branches: [
        {
          title: "1. Monitoreo",
          desc: "Recopilar información sobre el estado de las pruebas.",
          items: [
            "Evaluar progreso del testing",
            "Medir si se cumplen criterios de salida",
            "Verificar avance en cobertura (riesgos, requisitos, aceptación)"
          ]
        },
        {
          title: "2. Control",
          desc: "Usar el monitoreo para dirigir y corregir el proceso.",
          items: [
            "Repriorizar pruebas si un riesgo se vuelve problema real",
            "Evaluar si un elemento sigue cumpliendo criterios de entrada/salida",
            "Ajustar cronograma si hay demoras",
            "Agregar recursos cuando sea necesario"
          ]
        },
        {
          title: "3. Finalización",
          desc: "Consolidar todo en hitos (fin nivel, cierre sprint, entrega, cancelación).",
          items: [
            "Documentar resultados en Informe de Finalización",
            "Extraer lecciones aprendidas",
            "Consolidar artefactos, archivar testware y métricas"
          ]
        }
      ]
    },
    {
      id: "mm-5-defectos-cm",
      chapter: 5,
      isWeakness: true,
      title: "Gestión de Defectos y Configuración (Cap. 5)",
      subtitle: "Basado en tu Ficha de Estudio (Debilidades.docx)",
      rootLabel: "Defectos, Configuración y Riesgos",
      branches: [
        {
          title: "Informe de Defecto (Contenido Clave)",
          desc: "No toda anomalía es defecto (puede ser falso positivo o cambio).",
          items: [
            "Identificador único, título y descripción clara",
            "Objeto y ENTORNO de prueba (si falta, ¡no se puede reproducir!)",
            "Pasos para reproducir la falla",
            "Resultado esperado vs. resultado real",
            "Gravedad (impacto técnico), Prioridad (urgencia negocio), Estado y Evidencias"
          ]
        },
        {
          title: "Gestión de la Configuración (CM)",
          desc: "Sin CM no hay trazabilidad confiable ni reproducibilidad.",
          items: [
            "Identificación y versionado (qué se probó, cuándo y con qué versión)",
            "Líneas base (baselines): Versiones aprobadas con control de cambios",
            "Integración con CI/CD: Pruebas repetibles y confiables"
          ]
        },
        {
          title: "Riesgos y Estimación",
          desc: "Fórmulas rápidas Cap. 5.",
          items: [
            "Nivel de Riesgo = Probabilidad × Impacto (¡despejar dividiendo!)",
            "Riesgo de Proyecto (costes, plazos) vs Producto (calidad, arquitectura)",
            "3 Puntos: E = (a + 4m + b)/6 (¡multiplicar por N casos si lo pide!)"
          ]
        }
      ]
    },
    {
      id: "mm-6-herramientas",
      chapter: 6,
      isWeakness: true,
      title: "Soporte de Herramientas para Pruebas (Cap. 6)",
      subtitle: "Basado en tu Ficha de Estudio (Debilidades.docx)",
      rootLabel: "Herramientas de Prueba Cap. 6",
      branches: [
        {
          title: "Gestión y Pruebas Estáticas",
          desc: "Organización y análisis sin ejecutar código.",
          items: [
            "Gestión: SDLC, requisitos, pruebas, defectos, configuración",
            "Estáticas: Revisiones y análisis estático de código/documentos"
          ]
        },
        {
          title: "Diseño, Implementación y Ejecución",
          desc: "¡Cuidado con la trampa de examen!",
          items: [
            "Diseño e Implementación: Generación de casos, DATOS DE PRUEBA, procedimientos",
            "Ejecución y Cobertura: Ejecución automatizada y medición de cobertura",
            "Nota Examen: Preparación de datos apoya a Implementación y Ejecución"
          ]
        },
        {
          title: "Especializadas y Entorno",
          desc: "Automatización moderna y rendimiento.",
          items: [
            "No Funcionales: Carga, rendimiento, imposibles de hacer manualmente",
            "DevOps: CI/CD, seguimiento de flujo, compilaciones automatizadas",
            "Colaboración: Comunicación y coordinación de equipos",
            "Escalabilidad: Máquinas virtuales y contenedores",
            "Otras: Cualquier herramienta de apoyo (ej. hoja de cálculo)"
          ]
        }
      ]
    }
  ],

  matchingGames: [
    {
      id: "match-1-testware",
      chapter: 1,
      isWeakness: true,
      title: "Aparea: Actividad de Prueba ↔ Su Testware Exacto",
      desc: "Une cada actividad del proceso de prueba (izquierda) con el testware que produce (derecha).",
      pairs: [
        { id: "p1", left: "Planificación de pruebas", right: "Plan de pruebas, cronograma, registro de riesgos y criterios entrada/salida" },
        { id: "p2", left: "Monitoreo y Control", right: "Informes de progreso y directivas de control" },
        { id: "p3", left: "Análisis de pruebas", right: "Condiciones de prueba (priorizadas) e informes de defectos en base de prueba" },
        { id: "p4", left: "Diseño de pruebas", right: "Casos de prueba, cartas de prueba y REQUISITOS de datos y entorno" },
        { id: "p5", left: "Implementación de pruebas", right: "Procedimientos, scripts automatizados, DATOS DE PRUEBA y cronograma de ejecución" },
        { id: "p6", left: "Ejecución de pruebas", right: "Registros de prueba (test logs) e informes de defecto" },
        { id: "p7", left: "Finalización de pruebas", right: "Informe de finalización y lecciones aprendidas" }
      ]
    },
    {
      id: "match-2-sdlc",
      chapter: 2,
      isWeakness: false,
      title: "Aparea: Niveles, Tipos y Enfoques del SDLC",
      desc: "Relaciona cada concepto del Capítulo 2 con su descripción correcta.",
      pairs: [
        { id: "p1", left: "Prueba de Confirmación", right: "Verifica que un defecto reportado fue corregido exitosamente" },
        { id: "p2", left: "Prueba de Regresión", right: "Verifica que un cambio no introdujo fallos en áreas no modificadas" },
        { id: "p3", left: "Shift-Left", right: "Realizar revisiones y pruebas lo más temprano posible en el SDLC" },
        { id: "p4", left: "Retrospectiva", right: "Reunión al final de una iteración para mejorar el proceso del equipo" },
        { id: "p5", left: "Prueba de Aceptación (UAT)", right: "Valida el sistema frente a necesidades del negocio y usuarios reales" },
        { id: "p6", left: "Integración de Sistemas", right: "Prueba interfaces con servicios externos, APIs o sistemas de terceros" }
      ]
    },
    {
      id: "match-3-roles",
      chapter: 3,
      isWeakness: true,
      title: "Aparea: Roles de Revisión ↔ Responsabilidad Exacta",
      desc: "Domina la pregunta clásica del Capítulo 3 que apareció en tus capturas.",
      pairs: [
        { id: "p1", left: "Director / Gerente", right: "Decide qué se revisa y proporciona recursos (personal y tiempo)" },
        { id: "p2", left: "Líder de revisión", right: "Asume la responsabilidad general: organiza cuándo y dónde se hará" },
        { id: "p3", left: "Moderador / Facilitador", right: "Asegura reuniones eficaces y un entorno seguro para hablar libremente" },
        { id: "p4", left: "Escriba / Registrador", right: "Registra decisiones y nuevas anomalías durante la reunión" },
        { id: "p5", left: "Autor", right: "Crea el producto de trabajo y corrige los defectos hallados" },
        { id: "p6", left: "Revisor", right: "Evalúa el producto de trabajo aplicando técnicas para hallar anomalías" }
      ]
    },
    {
      id: "match-3-tipos",
      chapter: 3,
      isWeakness: true,
      title: "Aparea: Tipos y Actividades de Revisión",
      desc: "Distingue los 4 tipos de revisión y las 5 actividades en orden.",
      pairs: [
        { id: "p1", left: "Revisión Informal", right: "Rápida y sin documentación formal (ej. revisión entre pares)" },
        { id: "p2", left: "Revisión Guiada (Walkthrough)", right: "Dirigida por el AUTOR para educar revisores y recibir feedback" },
        { id: "p3", left: "Revisión Técnica", right: "Estructurada por pares técnicos, dirigida por moderador, busca consenso" },
        { id: "p4", left: "Inspección", right: "La más rigurosa: roles definidos, métricas, listas y registro formal" },
        { id: "p5", left: "Actividad 1: Planificación", right: "Define objetivo, alcance, características de calidad y criterios de salida" },
        { id: "p6", left: "Actividad 2: Inicio", right: "Proporciona acceso al producto de trabajo a todos los participantes" },
        { id: "p7", left: "Actividad 4: Comunicación y análisis", right: "Delibera sobre las anomalías detectadas y decide su estado" }
      ]
    },
    {
      id: "match-4-tecnicas",
      chapter: 4,
      isWeakness: true,
      title: "Aparea: Transición de Estados y Técnicas de Diseño",
      desc: "Relaciona cada concepto de Caja Negra, Caja Blanca y Colaborativas.",
      pairs: [
        { id: "p1", left: "Diagrama de Transición", right: "Representación gráfica que muestra estados y transiciones VÁLIDAS" },
        { id: "p2", left: "Tabla de Estados", right: "Matriz Estados × Eventos que muestra transiciones válidas e INVÁLIDAS (-)" },
        { id: "p3", left: "Valores Límite (BVA 3 valores)", right: "Prueba cada límite y sus dos vecinos inmediatos (dentro y fuera)" },
        { id: "p4", left: "Tabla de Decisión", right: "Modela combinaciones complejas de condiciones lógicas y sus acciones" },
        { id: "p5", left: "Cobertura de Ramas", right: "Caja Blanca que evalúa todas las salidas Verdadero/Falso de decisiones" },
        { id: "p6", left: "3C (Conversación)", right: "Diálogo entre negocio, dev y QA para lograr comprensión colectiva" }
      ]
    },
    {
      id: "match-5-monitoreo",
      chapter: 5,
      isWeakness: true,
      title: "Aparea: Monitoreo, Control, Defectos y Configuración",
      desc: "Basado directamente en tus Fichas de Estudio del Capítulo 5.",
      pairs: [
        { id: "p1", left: "Monitoreo de pruebas", right: "Recopilar información, medir criterios de salida y verificar avance" },
        { id: "p2", left: "Control de pruebas", right: "Repriorizar pruebas, ajustar cronograma o agregar recursos ante desvíos" },
        { id: "p3", left: "Finalización de pruebas", right: "Documentar resultados, extraer lecciones aprendidas y cerrar entorno" },
        { id: "p4", left: "Gestión de Configuración (CM)", right: "Versionado, líneas base (baselines) y trazabilidad para reproducir pruebas" },
        { id: "p5", left: "Informe de Defecto", right: "Incluye objeto/entorno de prueba, pasos para reproducir y esperado vs real" },
        { id: "p6", left: "Cuadrantes de Prueba (Q1–Q4)", right: "Agrupan tipos de prueba (Tecnología/Negocio × Apoyo/Crítica)" }
      ]
    },
    {
      id: "match-6-herramientas",
      chapter: 6,
      isWeakness: true,
      title: "Aparea: Categorías de Herramientas de Prueba (Cap. 6)",
      desc: "Basado exactamente en la lámina del Capítulo 6 de tus Fichas de Estudio.",
      pairs: [
        { id: "p1", left: "Herramientas de Gestión", right: "Apoyan gestión del SDLC, requisitos, pruebas, defectos y configuración" },
        { id: "p2", left: "Herramientas Estáticas", right: "Apoyan revisiones y análisis estáticos" },
        { id: "p3", left: "Diseño e Implementación", right: "Generación de casos, datos de prueba y procedimientos" },
        { id: "p4", left: "Ejecución y Cobertura", right: "Ejecución automatizada de pruebas y medición de cobertura" },
        { id: "p5", left: "Herramientas DevOps", right: "CI/CD, seguimiento del flujo de trabajo y compilaciones automatizadas" },
        { id: "p6", left: "Escalabilidad", right: "Máquinas virtuales y contenedores para entornos de prueba" }
      ]
    }
  ]
};
