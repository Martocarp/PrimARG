# PRIMARG — Guía de diseño y experiencia de usuario

**Versión:** 1.0 · V1 · Fase 3  
**Dirección artística:** MATERIA  
**Destinatarios:** CONTROL y Codex  
**Estado:** decisiones visuales consolidadas; validación en implementación pendiente.

## 1. Alcance y autoridad

Esta guía recoge las decisiones explícitas del propietario y las decisiones estéticas restantes delegadas a DISEÑO. No cambia la arquitectura, el modelo de datos ni el alcance de PRIMARG. CONTROL coordinará su integración con el documento maestro y con INFO; Codex implementará los requisitos de diseño que CONTROL incorpore a su encargo.

Se trabaja con las cinco materias primas de la V1: petróleo, soja, maíz, madera y algodón. El contenido industrial, las conexiones y las descripciones definitivas corresponden a INFO. Las dimensiones de esta guía son valores iniciales de implementación, no restricciones inflexibles frente a pruebas de legibilidad y accesibilidad.

## 2. Dirección artística

MATERIA: estética editorial, cálida, orgánica, contemporánea y minimalista. El grafo ocupa el centro de la experiencia. La interfaz sugiere un atlas de transformaciones productivas, no un dashboard, organigrama, juego ni lámina escolar.

- Lienzo 2D a pantalla completa, con amplio espacio negativo.
- Materias primas reconocibles mediante imágenes circulares.
- Ramificaciones multidireccionales, conexiones finas y curvas.
- Contraste luminoso de selección, sin neón, rebotes, partículas ni animaciones permanentes.
- Sin grandes paneles laterales, tarjetas informativas ni encabezados que compitan con el grafo.

## 3. Identidad de marca

### Logotipo

Conservar la apariencia aprobada del logotipo tipográfico PRIMARG: mayúsculas, peso grueso, letras compactas. PRIM en marfil; ARG con tres franjas horizontales celeste, blanco y celeste, aplicadas mediante CSS. Sol de Mayo pequeño en la R, centrado verticalmente en la franja blanca, en la posición más baja aprobada en la última referencia. No sustituir el logotipo por Cabin ni alterar sus proporciones por cambiar la tipografía general.

Sin sombra, bisel ni brillo. Para una reproducción inicial se puede usar una sans geométrica gruesa (peso 800) que se aproxime a la referencia; la familia exacta del logotipo no quedó identificada en las imágenes generadas. Verificar el resultado visual con la lámina aprobada antes de darlo por finalizado. El sol puede ser un SVG decorativo independiente y debe permanecer legible sin deformarse ni invadir las otras letras.

Eslogan elegido por DISEÑO: **Todo tiene un origen.**

Texto introductorio: «Descubrí cómo las materias primas argentinas se transforman en los productos que utilizamos todos los días.»

## 4. Paleta cromática

| Uso | HEX |
|---|---|
| Fondo principal | `#161715` |
| Superficie de nodos derivados | `#292B26` |
| Conexión normal | `#887F67` |
| Contornos y acento cálido | `#BAA588` |
| Texto principal y selección | `#F2EDE3` |
| Texto secundario | `#B8B8AD` |
| Celeste argentino | `#74B9E6` |
| Blanco de las franjas | `#F5F5F5` |
| Sol de Mayo | `#E9AD38` |
| Contorno hover | `#E0C9A6` |
| Texto/icono sobre selección clara | `#292B26` |
| Divisor discreto, si se necesita | `#393B34` |

Mantener colores naturales en las imágenes. El celeste se reserva principalmente para la identidad argentina y el foco accesible. Evitar categorías de nodos con colores arbitrarios.

## 5. Tipografía

Cabin para toda la interfaz, excepto el logotipo. Usar archivos web optimizados y su licencia correspondiente; fallback: system-ui, sans-serif. Cargar solo los pesos necesarios.

| Elemento | Tamaño a escala base | Peso | Interlineado |
|---|---:|---:|---:|
| Logotipo (escritorio) | 36 px | según referencia, aprox. 800 | 1.1 |
| Eslogan | 18 px | 700 | 1.3 |
| Introducción | 15–16 px | 400 | 1.5 |
| Nombre de materia prima | 16 px | 600 | 1.3 |
| Nombre de nodo derivado | 14 px | 500–600 | 1.3 |
| Descripción | 14 px | 400 | 1.5 |
| Texto auxiliar | 12–13 px | 400 | 1.4 |

Los tamaños de las etiquetas se ajustan a la escala de cámara. Evitar mostrar texto ilegible en una vista demasiado alejada; mantener los nombres de las raíces y del nodo activo legibles y recuperar las demás etiquetas al acercarse. No perder el nombre accesible de un nodo aunque su etiqueta visual esté simplificada a baja escala.

## 6. Fondo

Mapamundi monocromático oscuro, sin nombres, rellenos de países ni etiquetas. Fronteras internacionales finas en gris cálido y contorno de Argentina en celeste `#74B9E6`. Argentina permanece reconocible pero subordinada al grafo.

- Fondo base sólido `#161715`; sin desenfoque, video, animación ni efecto parallax.
- Mapa centrado, ajustado al viewport manteniendo proporciones; no estirar.
- Capa independiente, fija respecto de la pantalla; no se desplaza ni escala con el grafo.
- Propuesta de partida: contorno mundial `#B8B8AD` al 10–14 % de opacidad; contorno argentino al 25–35 %, aproximadamente 1.5–2 veces el grosor del resto. Ajustar si reduce la legibilidad.
- No asignar significado geográfico a la posición de las burbujas sobre el mapa.
- La referencia generada por IA es una guía estética, no cartografía verificada. Antes de publicar, usar un recurso cartográfico vectorial con geometría precisa, límites y representación territorial apropiados y licencia comprobada. CONTROL debe validar la fuente. El mapa es decorativo y no debe recibir foco ni interceptar eventos.

## 7. Pantalla inicial

Lienzo a pantalla completa. Logo y eslogan en el extremo superior izquierdo con margen de 32 px en escritorio; una línea introductoria breve en la misma zona, sin barra de navegación independiente. No convertir la introducción en un bloque dominante.

Cinco materias primas agrupadas en el centro visual, a modo de constelación compacta y ligeramente irregular. Tomar como referencia la disposición aprobada por el propietario; no fijar coordenadas definitivas para las redes completas. Las raíces no deben unirse entre sí con líneas que no representen relaciones reales.

Controles discretos en la esquina inferior derecha. El resto del lienzo queda libre para el descubrimiento. El primer estado muestra únicamente las cinco raíces; no precargar ramas visibles ni descripción extensa.

## 8. Burbujas y jerarquía

| Nivel desde materia prima | Diámetro base |
|---|---:|
| 0 — materia prima | 128 px |
| 1 | 100 px |
| 2 | 80 px |
| 3 | 64 px |
| 4 y posteriores | 52 px |

La dimensión base es propia del nodo; el zoom cambia su tamaño aparente. Al avanzar, las burbujas derivadas son menores; al retroceder, la cámara vuelve a encuadrar las burbujas anteriores de mayor tamaño base. No disminuir indefinidamente ni cambiar el diámetro de un nodo ya descubierto por acceder a él desde otra rama. Para nodos compartidos, CONTROL definirá una profundidad canónica estable compatible con el modelo de datos; sugerencia visual: nivel mínimo entre sus rutas válidas desde las raíces.

- Materias primas: fotografías realistas, cuadradas y recortadas en círculo, sin textos ni marcas, iluminación natural y coherente con MATERIA.
- Dirección de recursos para V1 según la decisión reciente de CONTROL: cinco raíces con imagen propia; nodos derivados mediante SVG sencillos y reconocibles, de estilo lineal cálido, sin depender de conseguir decenas de fotografías. Las imágenes adicionales quedan opcionales si se aprueban y aportan valor.
- Iconos: trazos redondeados, grosor uniforme, color marfil o arena; en selección, tinta oscura sobre superficie marfil. Evitar dibujos genéricos repetidos para conceptos distintos.
- No usar un código de color por cada tipo de nodo. Diferenciar su naturaleza mediante icono, nombre y, cuando aporte claridad, un rótulo de tipo en la descripción activa.
- Nombres siempre debajo de la burbuja, centrados; separación inicial 8–10 px. Admitir dos líneas para nombres largos, sin cortar palabras de forma arbitraria.

## 9. Estados e interacción

| Estado | Tratamiento |
|---|---|
| Normal/disponible | Superficie oscura, borde arena apagado de 1.5 px; nombre marfil |
| Hover | Borde `#E0C9A6`, escala visual 1.05 sin alterar la distribución ni solapar texto |
| Foco de teclado | Anillo exterior celeste de 2 px con separación de 3 px; distinguir de la selección |
| Seleccionado | Superficie marfil y/o anillo marfil de 3 px; imagen interior conservada o icono oscuro; descripción visible |
| Descubierto | Apariencia normal, permanece visible |
| Expandido | Borde arena y marcador pequeño discreto (punto con marca), sin confundirse con selección; accesible mediante texto de estado |
| Segundo plano | Atenuar imagen/superficie y conexiones al 60 % aproximadamente; conservar texto suficientemente contrastado y permitir interacción |

Los estados pueden coexistir. Prioridad: foco visible sobre cualquier estado, selección por encima de hover, atenuación solo si no pertenece al contexto activo. No atenuar un nodo que recibe foco ni impedir su clic. El marcador de expansión no implica puntuación ni progreso obligatorio.

### Selección y retorno

1. Al pulsar una materia prima se activa su rama, se descubren sus vecinos inmediatos todavía ocultos y se atenúan las otras ramas.
2. Al pulsar otro nodo se centra el foco de cámara, se muestran su descripción y sus conexiones inmediatas todavía no descubiertas. No exigir haber descubierto todos los insumos para ver un elemento. La visualización de una relación parcial debe seguir identificándose como parcial.
3. Se puede explorar en ambos sentidos por conexiones válidas y cambiar directamente de rama. Un nodo compartido no se duplica; permanece destacado cuando forma parte del contexto activo.
4. Al pulsar otra vez la materia prima activa se desactiva el foco de rama y se restaura la vista general de los nodos ya descubiertos. No ocultar descubrimientos ni reordenar innecesariamente el grafo.
5. Retroceder recupera el encuadre del nodo anterior; no implica borrar nodos, conexiones ni deshacer conocimiento descubierto. CONTROL definirá la semántica exacta del historial y del foco en rutas con ciclos o nodos compartidos.

## 10. Conexiones y organización espacial

Conexiones curvas continuas, sin flechas grandes. Grosor inicial 1.25–1.5 px a escala normal; 2 px para recorrido relacionado con la selección. Color normal `#887F67`; activo `#BAA588`; otros recorridos atenuados sin desaparecer. Los extremos terminan en el contorno de las burbujas, no atraviesan sus imágenes. Dibujar bajo los nodos.

Las relaciones deben conservar el significado definido por INFO. Propuesta de representación: línea continua para transformación/relación directa, discontinua para ruta alternativa cuando el modelo la distinga; pequeños indicadores o texto contextual para insumos conjuntos. No usar la línea discontinua como única señal del significado: la descripción accesible debe expresar el tipo de relación, y el texto activo puede indicar «requiere también…». La notación final depende de las relaciones aprobadas por INFO y CONTROL. Navegar en ambos sentidos no implica que una transformación industrial sea reversible.

El crecimiento se distribuye hacia sectores exteriores disponibles; conservar el centro inicial como referencia. Evitar una cuadrícula rígida y simetría forzada. Las ramificaciones deben tener espacio para nombres y descripciones y evitar cruces siempre que sea posible. Dejar inicialmente 40–64 px libres entre contornos de nodos cercanos (más si hay texto); reservar un espacio inferior para la descripción activa. Mantener posiciones de nodos existentes; no reacomodar toda la red ante cada clic. Cruces de líneas en redes densas pueden ser inevitables; destacar el recorrido relevante y evitar cruces sobre texto. CONTROL elige estrategia y biblioteca, no esta guía.

## 11. Descripciones y multimedia

Mostrar una sola descripción extensa: la del nodo seleccionado, justo debajo de su nombre. 15–35 palabras, ancho objetivo 200–260 px a escala de lectura, centrada, color `#B8B8AD`, Cabin Regular 14 px, interlineado 1.5. Separación de 6–8 px respecto del nombre. No abrir tarjetas flotantes grandes ni paneles laterales. El encuadre debe incluir el texto completo y reservar espacio para que no tape otras burbujas. En selección, usar texto principal más claro si la lectura lo necesita.

Si INFO incorpora un video educativo o recurso externo aprobado, mostrar un enlace discreto debajo de la descripción («Ver video»), con nombre accesible, sin reproducción automática ni videos embebidos persistentes. No mostrar enlaces si no hay recurso. Comprobar licencias de imágenes, cartografía y multimedia; optimizar las imágenes y utilizar el nombre del nodo como alternativa accesible cuando corresponda.

## 12. Cámara y navegación

- Cada selección debe desplazar y acercar/alejar suavemente la cámara hacia la burbuja, atendiendo al tamaño de su etiqueta, descripción y conexiones inmediatas.
- La escala compensa la jerarquía de tamaños sin un incremento acumulativo infinito. Referencia inicial: si 128 px corresponden a 1×, 52 px podrían corresponder a ~2.46×, siempre que entren el contexto y los textos.
- Zoom manual y desplazamiento libre se mantienen; no reajustar la cámara repetidamente sin acción del usuario. Si el usuario interrumpe una transición con una interacción manual, ceder el control.
- Propuesta de límites iniciales: 0.35× a 3×, ajustables a las dimensiones reales de la red y del viewport. El encuadre general debe mostrar el grafo descubierto; permitir que el ajuste general baje del mínimo manual si fuera imprescindible para abarcarlo todo, con etiquetas simplificadas cuando corresponda.
- Controles: retroceder (cuando exista historial), acercar, alejar y encuadrar vista general. Sin minimapa ni menús extra en V1. Los controles no borran descubrimientos; «encuadrar» no equivale a reiniciar.
- Escritorio: clic para seleccionar, rueda/gesto para zoom según el comportamiento aprobado por CONTROL y arrastre sobre el lienzo para desplazamiento. No confundir arrastre con clic. Mantener accesible el zoom del navegador.
- Móvil: toque para seleccionar, arrastre para pan, pinza para zoom. Los controles de pantalla y las alternativas de teclado no deben depender de gestos complejos.

## 13. Animaciones

| Transición | Duración inicial | Criterio |
|---|---:|---|
| Hover | 150 ms | suave, sin modificar layout |
| Selección y atenuación | 250 ms | cambios de color/opacidad |
| Aparición de nodos | 300 ms | opacidad y escala de 0.92 a 1 |
| Aparición de conexiones | 300–350 ms | fundido o revelado simple |
| Descripción | 200 ms | fundido sin desplazamientos bruscos |
| Cámara / zoom | 450 ms | aceleración y desaceleración suaves |

Coordinar transiciones en paralelo, sin encadenar esperas largas. Nuevos nodos y conexiones deben aparecer juntos y permanecer comprensibles. No repetir animaciones de entrada al volver a un nodo descubierto. No animar permanentemente el mapa ni las burbujas.

Con `prefers-reduced-motion`, desactivar escalados, paneos/zooms animados y revelados de líneas; aplicar el cambio de cámara de forma inmediata, manteniendo el foco y el estado. Evitar flashes.

## 14. Responsive

| Pantalla | Adaptación |
|---|---|
| Escritorio ≥ 1024 px | Composición amplia; margen 32 px; mapa entero cuando sea posible; controles inferiores derechos |
| Tablet 600–1023 px | Márgenes 24 px; núcleo centrado; introducción más breve si es necesario; controles táctiles |
| Móvil < 600 px | Márgenes 16 px más áreas seguras; logo de aprox. 28–30 px; introducción compacta; encuadre inicial adaptado; mapa centrado con recorte permitido; controles inferiores con áreas de toque amplias |

En móvil, encuadrar las cinco raíces y sus nombres sin ocultarlos detrás del encabezado. No reducir toda la interfaz como una imagen de escritorio. Los tamaños base del grafo se conservan; se adapta la cámara, el espacio y la presentación del texto. Reservar un margen visual entre el foco y los controles fijos. En orientación vertical, priorizar el nodo activo, su descripción y los vecinos inmediatos; permitir desplazarse para el resto. Si no entra el contexto completo, preservar una vista legible y dejar el encuadre general disponible. Probar desde 320 px de ancho, con orientación horizontal/vertical y zoom del navegador al 200 %.

## 15. Accesibilidad

Objetivo de diseño: WCAG 2.2 AA como criterio de revisión, no certificación ya realizada.

- Texto normal con contraste mínimo 4.5:1; texto grande 3:1. Elementos interactivos y estados relevantes con 3:1 cuando corresponda. Atenuar principalmente la imagen y el borde de la rama; no reducir indiscriminadamente la opacidad de sus textos.
- Nodos y controles operables mediante teclado, con foco evidente, sin trampas de foco. Enter/Espacio activan el nodo; una estrategia de navegación por vecinos y/o Tab debe ser acordada con CONTROL y probada con lectores de pantalla. No exigir ratón ni gestos.
- Mantener nombre, tipo, estados de selección/expansión y relaciones accesibles. Anunciar nuevos descubrimientos de forma breve, sin leer toda la red en cada clic. Conservar foco lógico cuando cambie el encuadre.
- Objetivo práctico de interacción táctil 44×44 px CSS; a zoom muy bajo, proveer encuadre/zoom accesible y no solapar áreas de toque. No depender del color, hover ni imagen para identificar acciones.
- Respetar reducción de movimiento, zoom del navegador y ajustes de tamaño de texto; permitir leer la descripción completa sin recorte. Mapa decorativo excluido del árbol accesible.

## 16. Criterios de aceptación visual

- [ ] En escritorio y móvil se ven cinco raíces al iniciar, con composición orgánica, sin conexiones ficticias.
- [ ] Logo mantiene la referencia aprobada, con ARG celeste/blanco y sol correctamente ubicado; Cabin en el resto.
- [ ] Mapamundi fijo, sin etiquetas, con Argentina diferenciada; no dificulta leer el grafo.
- [ ] Los tamaños se reducen hasta nivel 4 y se mantienen después; nodos compartidos estables.
- [ ] Seleccionar centra y encuadra, revela solo vecinos correspondientes y atenúa el resto sin bloquearlo.
- [ ] Retroceder recupera escala y contexto; deseleccionar raíz restaura vista general sin borrar descubrimientos.
- [ ] Nodos, etiquetas y descripción activa no se superponen en recorridos de prueba; comprobar casos densos y nombres largos.
- [ ] Explorar varias ramas, convergencias y relaciones de múltiples insumos no genera duplicados ni representaciones industriales engañosas.
- [ ] Conexiones finas, curvas y trazables; iconografía reconocible y consistente.
- [ ] Controles discretos, funcionales y accesibles; zoom, pan, encuadre y marcha atrás probados.
- [ ] Contraste, foco, teclado, lector de pantalla y reducción de movimiento comprobados; no depender solo del color.
- [ ] Pruebas visuales con 5, 15, 35 y todos los nodos definitivos en escritorio, tablet y móvil.
- [ ] Recursos gráficos optimizados y licencias verificadas; sin cartografía generada por IA como fuente final de precisión.
- [ ] Capturas finales de inicio, rama activa, múltiples ramas y móvil revisadas por DISEÑO antes de publicar.

## 17. Estado y coordinación

**Confirmado por el propietario:** MATERIA, paleta original, logotipo con Sol de Mayo, Cabin para textos, mapamundi monocromático con Argentina en celeste, núcleo central de cinco raíces, crecimiento radial, atenuación reversible de ramas, tamaños decrecientes hasta límite y zoom automático con retroceso.

**Definido por DISEÑO por delegación:** tamaños iniciales de la interfaz, pesos tipográficos, eslogan, estados, bordes, opacidades, conexiones, criterios de espaciado, animaciones, tratamiento de descripciones, controles, responsive y accesibilidad según esta guía. Estos detalles pueden afinarse con pruebas, sin alterar la identidad aprobada.

**Pendiente de coordinación/validación:** documento maestro actualizado; red industrial definitiva de INFO y sus tipos de relaciones; comportamiento exacto de historial y nodos compartidos; cartografía precisa con licencia y recursos visuales finales; reproducción fiel del logotipo; mockups integrales de escritorio y móvil sobre el contenido definitivo; validación real de contraste, accesibilidad y rendimiento en la aplicación. La decisión de CONTROL sobre SVG derivados debe quedar registrada en el maestro para reemplazar la propuesta fotográfica inicial de todos los nodos.

**Fuera de alcance:** elegir biblioteca, algoritmos de disposición o arquitectura, escribir código de aplicación, añadir funcionalidades, hacer commits, push, merge o despliegue. Ninguna de estas acciones se realizó al preparar esta guía.
