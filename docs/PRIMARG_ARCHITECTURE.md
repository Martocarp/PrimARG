# PRIMARG — Arquitectura técnica

**Versión:** 0.4 · 10 de diciembre de 2026

**Estado:** fundamentos, grafo, MATERIA, cámara contextual y navegación táctil y textual implementados en los Encargos 01 a 04.

## 1. Stack y límites

Confirmado: React + Vite + JavaScript + HTML + CSS, React Flow para el lienzo, Python offline. Aplicación estática sin backend, base de datos, autenticación ni servicios pagos obligatorios. Preferir dependencias mínimas, la API documentada de la versión compatible de React Flow (registrar versión real instalada) y archivos locales. No introducir TypeScript u otras tecnologías sin autorización. Python no es un requisito de ejecución para el visitante.

Implementado con JSON local y estado nativo de React en memoria. LocalStorage sigue pendiente de aprobación. El README registra las versiones y los comandos. La elección de alojamiento y el despliegue siguen pendientes.

## 2. Organización

- `docs/`: maestro, contenido, diseño, arquitectura.
- `public/assets/` contiene las cinco imágenes WebP, dos WOFF2 con sus licencias y el planisferio SVG.
- `scripts/` contiene `generate_graph.py`, `validate_graph.py` y `generate_map.py`. Los archivos GeoJSON de entrada pueden conservarse en la caché local.
- `src/data/` contiene `graph.json`, las coordenadas estables de `layout.json` y el registro `nodeIcons.js`.
- `src/components/` contiene el lienzo de React Flow, los componentes de nodos, conexiones y controles, el registro visual compartido `NodeIcon` y el encabezado `BrandHeader`.
- `src/hooks/useGraphCamera.js` gestiona el viewport. `src/utils/camera.js` calcula sus encuadres. La exploración, el texto industrial y los estilos conservan sus módulos independientes.
- `ReadingLayer.jsx` muestra la ficha y los nombres prioritarios en coordenadas de pantalla. `readingLayout.js` proyecta las burbujas y busca espacio cercano para la ficha y las etiquetas. `useCanvasGestures.js` descarta activaciones accidentales al terminar un gesto táctil.
- `tests/`: pruebas de datos con Python, unidad con Node y navegador con Puppeteer Core. El README explica los comandos, fuentes de recursos y limitaciones.

No crear capas abstractas innecesarias. El `graph.json` es un artefacto derivado de INFO, no una segunda fuente de contenido mantenida a mano.

## 3. Contrato de datos

El generador usa las tablas maestras de las secciones 10, 11, 12 y 15 de `PRIMARG_CONTENT.md`. El catálogo conserva los 75 nodos, 79 aristas, 66 referencias y sus IDs exactos.

| Colección | Campos mínimos |
| --- | --- |
| Grafo | `schemaVersion`, `rootIds`, `nodes`, `edges`, `groups`, `sources`, `externalRequirements` |
| Nodo | `id`, `name`, `type` (MP/PR/MI/PE), `origins` (P/S/M/W/A), `description`, `sourceIds`, `geography`, `notes` |
| Arista | `id`, `source`, `target`, `relationType`, `groupId` (null si no hay grupo), `explanation`, `requirements`, `sourceIds`, `geography` |
| Grupo | `id`, `mode` (AND/OR), `target`, `inputIds`, `edgeIds`, `notes`, `sourceIds` (cuando consten) |
| Fuente | `id`, `title`, `organization`, `url`, `supports` |
| Layout separado | ID de nodo → coordenadas finitas x/y del centro de la burbuja. |

Raíces, en orden: `petroleo`, `soja`, `maiz`, `madera`, `algodon`. Mantener los siete tipos de relación originales; preservar las referencias `@id` y auxiliares en los requisitos. Mantener los siete grupos AND (J01–J07) y dos OR (A01–A02), sin convertirlos en nodos. Las imágenes de raíz se resuelven por ID; iconos por registro de ID → componente/archivo; nombres visuales abreviados solo si se conserva el nombre completo accesible. Evitar duplicar información derivable (p. ej. profundidad y adyacencia) salvo necesidad comprobada.

## 4. Python: conversión y validación offline

Leer UTF-8 y extraer las tablas por encabezado y sección, respetando los campos de texto y los separadores Markdown; no depender de números de línea. Si una fila o formato inesperado no puede interpretarse, fallar con diagnóstico, sin truncar ni inventar registros. Conservar IDs y referencias, representar listas de códigos de forma estructurada y generar JSON UTF-8 determinista. Preferir biblioteca estándar; documentar cualquier dependencia adicional. El comando de validación debe funcionar independientemente de la generación, salir con código distinto de cero ante errores y emitir un resumen legible.

Validar unicidad, formato de IDs, raíces exactas, extremos de aristas, duplicados origen-destino, referencias a fuentes y `@id`, tipos y geografía válidos, longitudes de descripciones, integridad AND/OR, orígenes y alcanzabilidad dirigida. Verificar que la red actual no contiene ciclos dirigidos y reportar estadísticas (profundidad máxima dirigida 9, distancia mínima máxima 7, 30 productos, 8 nodos multiorigen). Los recuentos fijos son comprobaciones del contenido V1, no límites universales para V2. Incluir pruebas con errores introducidos en copias/fixtures y comprobar que regenerar no altera datos sin cambios de fuente. La validación no certifica la exactitud científica ni la vigencia de enlaces.

## 5. Exploración, historial y cámara

El índice conserva la dirección industrial `source → target` y permite buscar entradas y salidas. El reductor agrega únicamente los vecinos inmediatos de los dos índices y almacena por ID los nodos visibles y expandidos. La vista deriva sus aristas del catálogo al filtrar por ambos extremos visibles. Los grupos se consultan por destino para aclarar la relación, con independencia de qué insumos ya se descubrieron.

Estado inicial: solo cinco raíces, ninguna seleccionada, vista general. Al seleccionar un nodo: expandir vecinos, seleccionar y mostrar descripción, actualizar foco visual y cámara. La selección de un nodo ya expandido no debe volver a animar sus descubrimientos. Los nodos descubiertos nunca se eliminan por navegación ni deselección. Al pulsar una raíz activa por segunda vez, quitar foco de rama y recuperar vista general de todo lo descubierto sin expandir nuevamente.

El historial guarda ID seleccionado, orígenes activos y transformación de cámara antes de un cambio explícito de selección o de salir al encuadre general. Retroceder restaura esos datos y conserva los conjuntos de descubrimiento y expansión. Los movimientos manuales se reflejan en la próxima captura de cámara. Un nodo compartido conserva los orígenes activos que comparte con el contexto previo. Si la intersección está vacía, toma sus orígenes del catálogo. Las ramas atenuadas conservan sus botones de selección. Recargar reinicia el estado.

## 6. Layout, conexiones y tamaños

El archivo `layout.json` ubica cada ID una vez. Las raíces forman una constelación central y los derivados ocupan sectores exteriores. Se eligieron coordenadas editables para conservar la posición al expandir, cambiar de rama o redimensionar. Una búsqueda en anchura multiorigen asigna la primera distancia alcanzada siguiendo la dirección industrial. De ella surgen los diámetros base de 128, 100, 80, 64 y 52 px desde nivel 4. Al añadir un nodo al catálogo, se le asigna un centro propio y se comprueba el espacio de la burbuja, la etiqueta y la descripción.

Las curvas conectan los contornos y se dibujan debajo de las burbujas. La curva habitual es cuadrática. Si una conexión activa desciende hacia la zona de la descripción, una curva cúbica pasa por el lateral de la etiqueta. Las aristas OR son discontinuas y llevan su tipo en el texto accesible. El nodo activo incorpora la descripción y aclara sus insumos necesarios, alternativas o requisitos adicionales con datos de INFO.

La cámara usa `getViewportForBounds` y `setViewport` de React Flow. Usa las dimensiones medidas de cada etiqueta y reúne la selección, su descripción, el nodo anterior y los vecinos visibles. Si el grupo exige reducir demasiado la escala, prueba primero el nodo de llegada y después agrega vecinos por cercanía. Los umbrales de referencia para incluir todo el grupo son 0,58× en escritorio y 0,77× en vistas compactas. La escala automática objetivo va de 0,94× a 1,06× en escritorio y de 1,00× a 1,12× en vistas compactas. Para suavizar la aproximación entre selecciones, conserva escalas cercanas y limita los aumentos consecutivos al 30 % cuando ya está en un recorrido. La escala manual admite de 0,04× a 3×.

La transición de cámara usa interpolación lineal de hasta 450 ms, cede a los gestos manuales y es inmediata con reducción de movimiento. El encuadre reserva margen para los controles. Al redimensionar se calcula con las nuevas dimensiones del lienzo. Retroceder restaura el viewport registrado.

La ficha de lectura vive fuera de la transformación de React Flow. En escritorio, busca sitio debajo de la burbuja y se desplaza hacia una posición cercana si las cajas se cruzan. Cuando el grafo ocupa todo el espacio disponible para la ficha, reserva una fila inferior desplazable para esa selección. Es la misma presentación de la vista compacta. La cámara usa la altura restante del lienzo. La descripción usa 16 px y los botones de navegación 15 px con una altura mínima de 44 px. Los nombres de las raíces se ubican fuera de la transformación y evitan las burbujas y otras etiquetas prioritarias. Por debajo de 0,74× se simplifican las etiquetas secundarias. El nombre accesible sigue en el botón de cada burbuja.

La navegación textual obtiene las entradas y salidas de los índices del grafo y llama a la acción de selección de las burbujas. El historial sigue registrando un solo cambio por selección. Con teclado, el foco pasa al título de la ficha para facilitar la próxima selección. React Flow procesa la pinza y el arrastre sobre el lienzo. El umbral de seis píxeles y el seguimiento de punteros distinguen el movimiento del toque breve. La tarjeta y la página conservan los gestos nativos fuera del lienzo.

## 7. Identidad y recursos

Aplicar `PRIMARG_DESIGN.md`, especialmente paleta, Cabin, logo, mapa fijo y estados. Las imágenes de raíz están aprobadas y preparadas en WebP cuadrado 512×512; recorte circular mediante CSS. Son imágenes generadas con ChatGPT, no fotografías documentales. No volver a generarlas sin autorización. Registrar su procedencia y verificar condiciones aplicables antes de publicación. Para 70 derivados, crear iconos SVG simples y apropiados (no emoji, no imágenes raster, no icono universal); preferir `currentColor` y trazos redondeados para adaptar selección, hover y atenuación. Reutilizar primitivas sin confundir conceptos.

El logotipo usa un subconjunto local de Montserrat 900 y franjas CSS. Cabin se sirve en WOFF2 latino variable. Ambas fuentes incluyen su licencia SIL OFL 1.1. La capa fija de Natural Earth combina la perspectiva argentina de países con un trazo discontinuo para el reclamo antártico. El README indica las fuentes, los términos y el límite de esta cartografía generalizada. Los trazados de nodos comparten un viewBox de 32 × 32 y se colorean mediante CSS. La suite comprueba que cada derivado tenga un icono propio.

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

El Encargo 02 autorizó los commits y el push normal a la rama pública. Los Encargos 03 y 04 quedan en la copia local. El mantenimiento permanente de exclusiones está en `AGENTS.md`. Las imágenes de `docs/media/` son evidencia pública para el README. Los perfiles y capturas de prueba se guardan en rutas excluidas.
