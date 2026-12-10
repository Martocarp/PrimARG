# PRIMARG — Arquitectura técnica

**Versión:** 0.1 · 10 de diciembre de 2026  
**Estado:** especificación propuesta de CONTROL para concretar con los prompts de implementación. Las decisiones confirmadas se identifican explícitamente. No es autorización para iniciar código por sí sola.

## 1. Stack y límites

Confirmado: React + Vite + JavaScript + HTML + CSS, React Flow para el lienzo, Python offline. Aplicación estática sin backend, base de datos, autenticación ni servicios pagos obligatorios. Preferir dependencias mínimas, la API documentada de la versión compatible de React Flow (registrar versión real instalada) y archivos locales. No introducir TypeScript u otras tecnologías sin autorización. Python no es un requisito de ejecución para el visitante.

Propuesto: usar JSON local y estado nativo de React; LocalStorage se deja pendiente de aprobación, por lo que la implementación base debe funcionar íntegramente en memoria. Despliegue estático; Vercel es candidato, no decisión cerrada. Registrar instrucciones de instalación, versiones reales y lockfile al inicializar el proyecto.

## 2. Organización propuesta

- `docs/`: maestro, contenido, diseño, arquitectura.
- `public/assets/images/`: cinco WebP entregados; `public/assets/icons/` si se usan archivos SVG externos; `public/assets/map/` si se aprueba cartografía vectorial local.
- `scripts/`: `generate_graph.py`, `validate_graph.py` (o un módulo común y dos comandos sencillos).
- `src/data/`: `graph.json` generado, `layout.json` con posiciones estables y editable de forma independiente.
- `src/components/`: lienzo, nodos personalizados, iconografía, marca/introducción, controles y mapa decorativo.
- `src/hooks/`, `src/utils/`, `src/styles/`: lógica de exploración y cámara, funciones puras y estilos; crear solo cuando exista una necesidad real.
- `tests/`: pruebas de datos y de interacción según herramientas elegidas. `README.md`: instrucciones de ejecución, scripts, arquitectura breve, fuentes de recursos y limitaciones.

No crear capas abstractas innecesarias. El `graph.json` es un artefacto derivado de INFO, no una segunda fuente de contenido mantenida a mano.

## 3. Contrato de datos propuesto

Usar las tablas maestras de las secciones 10, 11, 12 y 15 de `PRIMARG_CONTENT.md`. No usar diagramas Mermaid para reconstruir datos. Mantener los 75 nodos, 79 aristas, 66 referencias y sus IDs exactos; no modificar la selección editorial ni inventar contenido. Las claves técnicas de abajo son propuestas, no cambios en el contenido.

| Colección | Campos mínimos |
| --- | --- |
| Grafo | `schemaVersion`, `rootIds`, `nodes`, `edges`, `groups`, `sources` |
| Nodo | `id`, `name`, `type` (MP/PR/MI/PE), `origins` (P/S/M/W/A), `description`, `sourceIds`, `geography`, `notes` |
| Arista | `id`, `source`, `target`, `relationType`, `groupId` (null si no hay grupo), `explanation`, `requirements`, `sourceIds`, `geography` |
| Grupo | `id`, `mode` (AND/OR), `target`, `inputIds`, `edgeIds`, `notes`, `sourceIds` (cuando consten) |
| Fuente | `id`, `title`, `organization`, `url`, `supports` |
| Layout separado | ID de nodo → coordenadas finitas x/y en el lienzo; no inferir geografía del layout. |

Raíces, en orden: `petroleo`, `soja`, `maiz`, `madera`, `algodon`. Mantener los siete tipos de relación originales; preservar las referencias `@id` y auxiliares en los requisitos. Mantener los siete grupos AND (J01–J07) y dos OR (A01–A02), sin convertirlos en nodos. Las imágenes de raíz se resuelven por ID; iconos por registro de ID → componente/archivo; nombres visuales abreviados solo si se conserva el nombre completo accesible. Evitar duplicar información derivable (p. ej. profundidad y adyacencia) salvo necesidad comprobada.

## 4. Python: conversión y validación offline

Leer UTF-8 y extraer las tablas por encabezado y sección, respetando los campos de texto y los separadores Markdown; no depender de números de línea. Si una fila o formato inesperado no puede interpretarse, fallar con diagnóstico, sin truncar ni inventar registros. Conservar IDs y referencias, representar listas de códigos de forma estructurada y generar JSON UTF-8 determinista. Preferir biblioteca estándar; documentar cualquier dependencia adicional. El comando de validación debe funcionar independientemente de la generación, salir con código distinto de cero ante errores y emitir un resumen legible.

Validar unicidad, formato de IDs, raíces exactas, extremos de aristas, duplicados origen-destino, referencias a fuentes y `@id`, tipos y geografía válidos, longitudes de descripciones, integridad AND/OR, orígenes y alcanzabilidad dirigida. Verificar que la red actual no contiene ciclos dirigidos y reportar estadísticas (profundidad máxima dirigida 9, distancia mínima máxima 7, 30 productos, 8 nodos multiorigen). Los recuentos fijos son comprobaciones del contenido V1, no límites universales para V2. Incluir pruebas con errores introducidos en copias/fixtures y comprobar que regenerar no altera datos sin cambios de fuente. La validación no certifica la exactitud científica ni la vigencia de enlaces.

## 5. Exploración, historial y cámara

Mantener el sentido industrial `source → target` original; construir índices de entradas y salidas para navegar en ambos sentidos. Una selección añade a los visibles el propio nodo y sus vecinos inmediatos de ambos índices, sin depender de grupos AND/OR. No realizar expansión recursiva. Mantener conjuntos por ID de visibles y expandidos; selección e historial son independientes. Propuesta: mostrar las aristas reales cuyos dos extremos ya están visibles, sin duplicarlas. No usar nodos fantasma como requisitos de desbloqueo.

Estado inicial: solo cinco raíces, ninguna seleccionada, vista general. Al seleccionar un nodo: expandir vecinos, seleccionar y mostrar descripción, actualizar foco visual y cámara. La selección de un nodo ya expandido no debe volver a animar sus descubrimientos. Los nodos descubiertos nunca se eliminan por navegación ni deselección. Al pulsar una raíz activa por segunda vez, quitar foco de rama y recuperar vista general de todo lo descubierto sin expandir nuevamente.

Propuesta de historial: guardar selección, contexto activo y viewport antes de cada cambio explícito de selección/vista; retroceder restaura ese contexto y cámara sin deshacer descubrimientos ni reexpandir. Los movimientos manuales no crean entradas de historial independientes. En un nodo compartido, mantener el contexto de la raíz desde la que se llegó si el nodo pertenece a ella; si no, destacar los orígenes del nodo seleccionado. Al seleccionar otra raíz, cambiar contexto a esa raíz. No atenuar la selección ni bloquear ramas secundarias. Encuadrar vista general no borra nodos; distinguir del botón retroceder. Si se autoriza LocalStorage después, versionar su contenido, validar IDs al restaurar y tolerar datos corruptos o almacenamiento no disponible.

## 6. Layout, conexiones y tamaños

Propuesta: layout determinista predefinido/semiautomático generado una vez y ajustado visualmente, no simulación física continua. Cinco raíces en constelación orgánica central, expansión hacia sectores exteriores, posiciones únicas para nodos compartidos. No desplazar nodos ya descubiertos al expandir. Usar distancia mínima **dirigida** desde cualquiera de las cinco raíces para profundidad canónica (no distancia de navegación bidireccional ni longitud del historial). Diámetros de referencia de DISEÑO: 128, 100, 80, 64 y 52 px desde nivel 4. Reservar espacio de etiquetas y descripción activa; ajustar layout si se detectan solapamientos, no sacrificar legibilidad para encajar todos los elementos. Verificar con 5, 15, 35 y 75 nodos, incluidos nombres largos y convergencias.

Dibujar conexiones bajo los nodos, con curvas que terminan en sus contornos. Mantener significado industrial aunque se recorran en ambos sentidos. Propuesta: líneas continuas para relaciones normales, discontinuas para alternativas; indicar explícitamente en contexto y texto accesible los requisitos conjuntos y auxiliares, incluso cuando aún no se descubrieron todos. No confundir aportes parciales con producción suficiente. Mostrar el nombre completo y la descripción activa bajo la burbuja, más aclaración breve de insumos si corresponde. No añadir panel lateral.

Cámara: utilizar las capacidades de React Flow para pan, zoom y encuadre, adaptadas a nodos circulares personalizados. Encuadrar selección, etiqueta, descripción y vecinos si cabe sin perder legibilidad; evitar zoom acumulativo infinito. Usar los límites, duraciones y reglas responsive de DISEÑO como valores iniciales, con ajustes justificados por pruebas. Respetar interacción manual, zoom del navegador y reducción de movimiento. En móviles, no esconder contenido bajo encabezado/controles.

## 7. Identidad y recursos

Aplicar `PRIMARG_DESIGN.md`, especialmente paleta, Cabin, logo, mapa fijo y estados. Las imágenes de raíz están aprobadas y preparadas en WebP cuadrado 512×512; recorte circular mediante CSS. Son imágenes generadas con ChatGPT, no fotografías documentales. No volver a generarlas sin autorización. Registrar su procedencia y verificar condiciones aplicables antes de publicación. Para 70 derivados, crear iconos SVG simples y apropiados (no emoji, no imágenes raster, no icono universal); preferir `currentColor` y trazos redondeados para adaptar selección, hover y atenuación. Reutilizar primitivas sin confundir conceptos.

La cartografía definitiva no está incluida: requiere fuente precisa, representación territorial apropiada y licencia comprobada. No sustituirla por cartografía inventada o generada por IA. La referencia exacta del logo tampoco está incluida; reproducir la guía y señalar que la validación visual sigue pendiente. Verificar licencia de Cabin y de cualquier recurso externo incorporado. No incorporar videos no aprobados.

## 8. Pruebas y criterios de aceptación

- Datos: comprobar conversión reproducible, validación de errores, correspondencia con tablas maestras, counts y recursos de raíz.
- Lógica: inicio con cinco raíces; expandir en ambos sentidos y solo un salto; múltiples ramas y convergencias sin duplicados; descubrir PET desde un solo precursor y luego revelar el otro; madera desde papel mediante sus antecedentes; alternativas y AND distinguibles; marcha atrás y vista general sin pérdida de descubrimientos.
- Interfaz: zoom/pan, foco de rama, atenuación reversible, iconos/selección, posición estable, etiquetas y descripción activa sin solapamientos en recorridos probados; responsive desde 320 px.
- Accesibilidad: operación por teclado y táctil, foco visible, contraste WCAG 2.2 AA como objetivo, nombres y estados accesibles, anuncio breve de descubrimientos, reducción de movimiento y zoom del navegador al 200 %. No declarar cumplimiento completo sin pruebas reales.
- Construcción: scripts Python, pruebas JS elegidas y build Vite deben ejecutarse y reportar resultados reales. Probar manualmente flujos representativos en navegador si el entorno lo permite; señalar los que no se pudieron realizar.

## 9. Secuencia recomendada de encargos

1. Inicializar React/Vite y repositorio local de trabajo; preparar conversión y validación, datos JSON y pruebas de estructura. No desplegar.
2. Implementar lienzo, exploración, posiciones, historial, cámara y pruebas de interacción.
3. Aplicar MATERIA y recursos SVG, responsive y accesibilidad; revisar contra guía visual.
4. Refinar, revisar contenido/fuentes, cartografía y permisos, documentar y probar producción. Publicar solo con autorización expresa.

Cada encargo de CONTROL puede combinar tareas cuando sea conveniente, pero debe tener alcance explícito. No efectuar commits, push, merge ni despliegues sin autorización. El propietario delega implementación, no decisiones de alcance.
