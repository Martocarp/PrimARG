# PRIMARG — Documento maestro

**Versión:** 0.5 · experiencia móvil y navegación textual

**Fecha:** 10 de diciembre de 2026

**Estado:** fundamentos, exploración, identidad visual, gestos y lectura desacoplada del zoom implementados. La entrega del Encargo 04 queda en la copia local.

**Responsable:** CONTROL. **Autoridad final:** propietario.

## 1. Propósito y alcance

PRIMARG es una experiencia web educativa e interactiva de portfolio profesional para descubrir cómo las materias primas producidas en Argentina pueden transformarse en materiales industriales y productos cotidianos. Prioridad: publicar una V1 funcional, atractiva, accesible y ampliable, sin sobreingeniería. Principio rector: **pequeño en arquitectura, rico en contenido y sobresaliente en estética**.

**CONFIRMADO:** cinco raíces: petróleo, soja, maíz, madera y algodón. Mantener el contenido de INFO v1.0: 75 nodos únicos, 79 relaciones dirigidas, 30 productos elaborados, 8 nodos de origen múltiple, 66 referencias registradas. Los objetivos originales (65–75 nodos, 25–30 productos, 5–8 conexiones compartidas y recorridos de distintas profundidades) eran orientativos. No añadir ni separar nodos en esta V1 sin autorización. La propuesta de separar papeles para envases no se aplica; preservar la distinción de grados en los textos.

## 2. Funcionamiento confirmado

- Grafo 2D con nodos circulares y conexiones finas y curvas; al iniciar una sesión nueva se ven solo las cinco raíces, sin conexiones ficticias.
- Seleccionar un nodo descubre sus vecinos inmediatos en ambos sentidos: antecedentes y derivados. Los descubrimientos permanecen visibles; varias ramas pueden explorarse simultáneamente.
- Identidad única por ID: no duplicar nodos compartidos ni conexiones. Un producto puede ser insumo de otro proceso.
- No exigir descubrir todos los componentes antes de acceder a un producto; los grupos de insumos conjuntos describen la industria, no bloquean la navegación. No confundir recorrer una conexión en sentido inverso con una transformación reversible.
- Marcha atrás: recuperar contexto y encuadre previos sin borrar descubrimientos. Seleccionar nuevamente la raíz activa vuelve a la vista general. Atenuar las ramas no activas sin impedir su selección.
- Zoom automático hacia la selección, zoom manual y desplazamiento libre; animaciones discretas. Sin cuestionarios, puntuaciones, caminos obligatorios ni objetivos predeterminados.
- Mostrar la descripción breve del nodo seleccionado debajo de su nombre; no usar grandes paneles laterales. Accesibilidad y responsive desde el inicio.

La persistencia entre visitas sigue siendo **PROPUESTA** (LocalStorage); no confundir con conservar los descubrimientos durante la sesión.

## 3. Contenido y criterios científicos

La fuente de contenido es `PRIMARG_CONTENT.md` v1.0, secciones 10, 11, 12 y 15 (tablas maestras de nodos, aristas, grupos y referencias). Conservar IDs, nombres, descripciones de 15–35 palabras, tipos MP/PR/MI/PE, orígenes, geografía, observaciones técnicas, fuentes y requisitos adicionales. Los diagramas son representaciones de esas tablas, no fuentes de datos independientes. La aprobación del catálogo para avanzar no certifica las 66 fuentes ni todas las relaciones; antes de publicar corresponde revisar las limitaciones señaladas por INFO.

Diferenciar transformación directa, rutas agrupadas, alternativas y aportes conjuntos. No presentar insumos parciales como recetas completas. No afirmar fabricación argentina sin evidencia. La introducción debe aclarar que se exploran transformaciones posibles de materias primas producidas en Argentina, no que todos los productos se fabrican allí. No inventar fuentes, información industrial ni enlaces. Recursos educativos adicionales son opcionales y solo si se verifican pertinencia y permisos.

## 4. Identidad visual

**CONFIRMADO:** dirección MATERIA, paleta cálida oscura, fondo `#161715`, selección marfil `#F2EDE3`, Cabin para la interfaz, logotipo PRIMARG grueso con ARG en franjas celeste/blanco/celeste y Sol de Mayo en R, eslogan «Todo tiene un origen.», mapamundi monocromático fijo con Argentina en celeste. Núcleo de cinco raíces y crecimiento radial orgánico, atenuación reversible, diámetros decrecientes con límite, cámara automática y marcha atrás. La guía `PRIMARG_DESIGN.md` v1.0 es la referencia de diseño; sus medidas son puntos de partida, ajustables mediante pruebas.

**Recursos aprobados:** cinco imágenes macro generadas para las materias primas, incluidas en `public/assets/images/` con nombres iguales a sus IDs y extensión `.webp`. Para los 70 nodos restantes, iconografía SVG simple, lineal, cálida y monocromática, a cargo de Codex; trazos uniformes, fondos transparentes y color adaptable a selección. No generar ni buscar 70 fotografías. Evitar iconos genéricos indistinguibles. Las cinco imágenes son ilustraciones generadas, no fotografías documentales; registrar procedencia en la documentación. La tipografía exacta del logo y el recurso cartográfico final siguen pendientes de validación; no inventar mapas ni afirmar licencias no comprobadas.

**Implementado en el Encargo 03.** Cabin y Montserrat se sirven en WOFF2 locales con sus licencias. El logotipo aproxima la guía escrita y queda pendiente de cotejo con la referencia gráfica exacta. Los 70 derivados tienen trazados propios. El planisferio fijo proviene de Natural Earth con perspectiva argentina y representa el reclamo antártico con una línea discontinua. La revisión cartográfica para publicación oficial sigue pendiente.

## 5. Arquitectura y tecnologías

**CONFIRMADO:** React, Vite, JavaScript, HTML y CSS; React Flow para el lienzo y Python como herramienta auxiliar de conversión y validación offline. No backend permanente, base de datos, cuentas, autenticación ni servicios pagos obligatorios. Separar contenido, lógica y presentación; código mantenible y comprensible para que el propietario pueda aprender React Flow y Python.

**CONFIRMADO e implementado:** JSON generado de las tablas maestras, coordenadas fijas por ID, tamaños por profundidad dirigida mínima, estado nativo de React, historial de selección y cámara, y pruebas de datos, lógica e interacción. La sesión empieza con las cinco raíces y se reinicia al recargar la página. LocalStorage sigue **PROPUESTO**. Ver `PRIMARG_ARCHITECTURE.md` para el funcionamiento y los ajustes pendientes.

La cámara del Encargo 03 mide la selección y su texto, incorpora el nodo anterior y los vecinos cuando cabe el contexto, y limita los saltos entre selecciones. Se acortaron tramos del layout con ajustes por ID.

El Encargo 04 incorpora flechas para todos los antecedentes y derivados inmediatos. Las flechas y las burbujas comparten selección, descubrimientos, historial y cámara. La descripción permanece a escala de lectura y ocupa una fila inferior desplazable en la vista compacta. El arrastre con un dedo y la pinza actúan en el lienzo. Un gesto que supera el umbral de arrastre o usa dos dedos conserva la selección previa.

## 6. Roles y metodología

| Rol | Responsabilidad |
| --- | --- |
| Propietario | Autoridad final sobre alcance, diseño, tecnologías y publicación. |
| CONTROL | Dirección, arquitectura, revisión, prompts para Codex, pruebas y registro de decisiones. |
| INFO | Investigación y verificación de contenido, fuentes y conexiones. |
| DISEÑO | Identidad, UI/UX, especificaciones y revisión visual de la implementación. |
| Codex | Implementación y pruebas de tareas autorizadas; no modifica alcance por su cuenta. |

No se requiere un chat independiente de imágenes. No asumir acceso actualizado a otros chats. Estados obligatorios: CONFIRMADO (aprobado), PROPUESTO (requiere aprobación), PENDIENTE (sin resolver), FUTURO (fuera de V1). Actualizar este documento cuando se aprueben cambios relevantes y sincronizar las copias del proyecto y repositorio. Ante contradicciones materiales, señalar el problema y no ampliar alcance unilateralmente.

Cada prompt de Codex debe indicar contexto, objetivo, alcance, requisitos funcionales y técnicos, restricciones, validaciones, pruebas, criterios de aceptación e informe final. Completar la tarea solicitada y sus pruebas en una ejecución sin aprobaciones intermedias; informar archivos, decisiones, resultados reales y pendientes. CONTROL aporta checklist manual después de cada prompt. **No realizar commits, push, merge ni despliegues sin autorización expresa.**

## 7. Roadmap actualizado

| Fase | Estado | Entregable / trabajo pendiente |
| --- | --- | --- |
| 0 — Organización | Completada operativamente | Contextualizar Codex mediante documentos y primer encargo. |
| 1 — Contenido | Aprobada para implementar | Mantener catálogo; revisión de fuentes y exactitud antes de publicar. |
| 2 — Arquitectura | Base implementada | Conversión y validación offline, datos locales, layout, estado de sesión y cámara. |
| 3 — Diseño | MATERIA implementada | Cotejar el logotipo, revisar la cartografía y completar la auditoría de accesibilidad. |
| 4 — Implementación | Grafo e identidad visual implementados | Revisar en dispositivos reales y afinar los recorridos de convergencia más dispersos. |
| 5 — Publicación | Aplicación pendiente de despliegue | La rama pública corresponde al Encargo 02. Una publicación posterior requiere autorización. |

El trabajo de INFO y DISEÑO se realizó en paralelo por decisión del propietario. No iniciar automáticamente tareas ajenas al encargo vigente.

## 8. Fuera de alcance y futuro

V2: nuevas materias primas y ramificaciones después de publicar el portfolio; fotografías para todos los nodos. Excluidos de V1: cuestionarios, puntuaciones, recorridos obligatorios, 3D, autenticación, cuentas, base de datos y backend permanente. No incorporar panel administrativo, edición del grafo por el usuario ni aplicación móvil nativa como parte del encargo inicial.

## 9. Registro de decisiones

| Fecha | Versión | Registro | Estado |
| --- | --- | --- | --- |
| 2026-12-09 | 0.1 | Objetivo, alcance, stack base y organización originales. | CONFIRMADO |
| 2026-12-09/10 | 0.2 | Catálogo de INFO: 75 nodos y 79 relaciones sin ampliación. | CONFIRMADO para avanzar |
| 2026-12-09/10 | 0.2 | Exploración bidireccional sin bloqueo por insumos, marcha atrás. | CONFIRMADO |
| 2026-12-09/10 | 0.2 | MATERIA, Cabin, logo, mapa y jerarquía; decisiones estéticas delegadas a DISEÑO. | CONFIRMADO |
| 2026-12-09/10 | 0.2 | React Flow y Python offline, implementación delegada a Codex. | CONFIRMADO |
| 2026-12-10 | 0.2 | Cinco imágenes generadas aprobadas y SVG para los 70 derivados. | CONFIRMADO |
| 2026-12-10 | 0.2 | JSON, estrategia de layout, historial, estado, persistencia, pruebas y despliegue. | PROPUESTO (ver arquitectura) |
| 2026-12-10 | 0.2 | Paquete inicial con documentos y recursos; conversión a WebP de las cinco imágenes. | Preparado por CONTROL |
| 2026-12-10 | 0.3 | Encargos 01 y 02. Fundamentos, datos generados y exploración progresiva de las 79 aristas con cámara e historial. | Implementado |
| 2026-12-10 | 0.3 | GitHub `Martocarp/PrimARG`, rama `main`. Autorización expresa para los commits y el push normal del Encargo 02, sin despliegue. | Autorización acotada al encargo |
| 2026-12-10 | 0.4 | Encargo 03. Identidad MATERIA, 70 iconos SVG, mapa, tipografías locales, cámara contextual y auditoría de exclusiones. | Implementado localmente |
| 2026-12-10 | 0.5 | Encargo 04. Gestos, lectura independiente del zoom, flechas industriales, capturas públicas y mantenimiento permanente de exclusiones. | Implementado localmente |

## 10. Próxima acción

Antes de publicar la V1, revisar el funcionamiento en dispositivos físicos y con lectores de pantalla, cotejar logotipo y cartografía, y completar la revisión editorial de fuentes. La publicación requiere autorización expresa.
