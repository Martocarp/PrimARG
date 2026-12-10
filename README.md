# PRIMARG

PRIMARG explora transformaciones industriales posibles de materias primas producidas en Argentina. La sesión empieza con petróleo, soja, maíz, madera y algodón. Desde esas cinco raíces se puede descubrir toda la red de 75 nodos y 79 conexiones.

## Instalación y ejecución

Instalá Node.js y npm. Usá Node.js 22.12 o superior de la serie 22, o Node.js 24 o superior, según el rango declarado en el proyecto. Los scripts de datos requieren Python 3.10 o superior. La prueba de interfaz usa una instalación local de Chrome, Edge o Chromium.

```sh
npm ci
npm run dev
```

Abrí la dirección que imprime Vite. Seleccioná una burbuja para ver su descripción y revelar sus antecedentes y derivados inmediatos. También podés usar Tab y activar el nodo con Enter o Espacio.

- Arrastrá el fondo del lienzo y usá la rueda, la pinza táctil o los botones para ajustar el zoom.
- **Retroceder** recupera la selección y la cámara previas. Los descubrimientos permanecen visibles.
- **Encuadrar vista general** quita el foco de rama y encuadra todos los descubrimientos. Volver a pulsar la raíz seleccionada tiene el mismo efecto.
- Recargar la página inicia una sesión nueva con las cinco raíces.

Si PowerShell restringe el script de npm, usá `npm.cmd` en los comandos.

| Tarea | Comando |
| --- | --- |
| Regenerar el catálogo desde Markdown | `python scripts/generate_graph.py` |
| Validar el JSON existente | `python scripts/validate_graph.py` |
| Ejecutar todas las pruebas | `npm test` |
| Ejecutar solo las pruebas de datos | `npm run test:data` |
| Ejecutar solo las pruebas de exploración | `npm run test:graph` |
| Ejecutar solo las pruebas de navegador | `npm run test:browser` |
| Compilar para producción en `dist/` | `npm run build` |
| Servir localmente la compilación | `npm run preview` |

La prueba de navegador busca un ejecutable local en ubicaciones habituales. Para una instalación en otra ruta, configurá `CHROME_PATH` con la ruta completa antes de correr la prueba. Puppeteer Core abre una sesión temporal y Vite sirve la aplicación en una dirección local.

Versiones instaladas durante el Encargo 01: Node.js 24.19.0, npm 11.17.0, Python 3.14.6, React y React DOM 19.3.1, Vite 8.4.2, React Flow 13.1.0 y Puppeteer Core 24.43.1. `package-lock.json` registra las dependencias resueltas para que `npm ci` reproduzca la instalación.

## Estructura

| Ruta | Responsabilidad |
| --- | --- |
| `docs/` | Documentación del proyecto. INFO mantiene las tablas maestras en `PRIMARG_CONTENT.md`. |
| `public/assets/images/` | Cinco imágenes WebP aprobadas, generadas con ChatGPT. Cada archivo se llama igual que el ID de su materia prima. |
| `scripts/` | Conversión y validación de datos con la biblioteca estándar de Python. |
| `src/data/graph.json` | Catálogo generado en UTF-8, con nodos, conexiones, grupos, fuentes y requisitos externos. |
| `src/data/layout.json` | Coordenadas fijas del centro de cada burbuja, por ID. |
| `src/main.jsx` | Punto de entrada de React y encabezado de la pantalla inicial. |
| `src/components/` | Lienzo de React Flow, burbujas, conexiones industriales y controles. |
| `src/utils/` | Índices, profundidad, transiciones del estado y texto de relaciones. |
| `src/hooks/` | Encuadre y movimientos de cámara de React Flow. |
| `src/styles/` | Paleta MATERIA y estilos de la pantalla preliminar. |
| `tests/` | Pruebas de datos, exploración e integración en Chromium. |

## De las tablas al navegador

**Python** lee las tablas de las secciones 10, 11, 12 y 15 por sus encabezados, traduce a listas los campos de códigos y conserva los textos en español. La matriz de la sección 12.3 queda en `externalRequirements` y los requisitos de cada conexión quedan en su campo `requirements`. Al encontrar una fila inválida, el generador indica la sección y la línea. Después de validar el catálogo, reemplaza el JSON completo en una sola operación. Podés ejecutar el validador por separado sobre el JSON generado o pasarle la ruta de otra copia.

**React** importa el JSON con Vite. Los índices de aristas entrantes y salientes permiten revelar los vecinos en ambos sentidos. Las aristas mantienen su dirección industrial y aparecen cuando están visibles sus dos extremos. El estado usa conjuntos de IDs para los nodos visibles y los expandidos, además de la selección, los orígenes activos y el historial. Cada nodo compartido tiene un solo ID, tamaño y posición, aunque se alcance desde varias ramas.

**React Flow** recibe los nodos visibles con su `id`, `position`, `type` y `data`. Los registros `nodeTypes` y `edgeTypes` conectan esa información con `MaterialNode` e `IndustrialEdge`. El layout ubica las raíces en el centro y los derivados en sectores exteriores. Una búsqueda en anchura desde las cinco raíces calcula, siguiendo la dirección industrial, la distancia mínima que determina los diámetros de 128, 100, 80, 64 o 52 px.

La cámara prioriza la burbuja, el nombre y la descripción activa. Incluye los vecinos cuando caben a una escala de lectura cómoda. El historial guarda la cámara antes de seleccionar o pasar a vista general. El zoom y el arrastre manuales no crean entradas. Si está activada la reducción de movimiento del sistema, los cambios de encuadre son inmediatos.

**Relaciones industriales.** Las rutas alternativas OR se dibujan con línea discontinua. Los nombres accesibles y los textos de las conexiones identifican el tipo de relación. El texto bajo un nodo AND enumera sus insumos conjuntos aun cuando alguno siga oculto. Bajo un nodo OR aparecen sus entradas alternativas. Por ejemplo, el MEG permite descubrir PET y su aclaración indica también el PTA requerido en la ruta.

## Actualizar el catálogo en futuras versiones

1. Agregá el registro con un ID estable en la sección 10 de INFO. Documentá las relaciones, grupos y referencias en las secciones 11, 12 y 15 según corresponda.
2. Revisá los recuentos esperados de la nueva versión en `V1_EXPECTED` antes de regenerar un catálogo ampliado. El validador también admite `--sin-perfil-v1` para comprobar la integridad de un JSON de trabajo sin comparar sus cifras con las de V1.
3. Regenerá el JSON desde Markdown y agregá las coordenadas del nuevo ID en `src/data/layout.json`. Ubicá la burbuja en el sector que corresponda y revisá el espacio de su etiqueta y descripción. Si cambia el conjunto de raíces, revisá también su orden, las imágenes y el encuadre inicial.
4. Repetí la validación, las pruebas y el build.

La validación comprueba estructura, referencias internas y recorridos dirigidos. La revisión científica y la vigencia de los enlaces siguen a cargo de la revisión de contenido.

## Repositorio

La rama `main` de [Martocarp/PrimARG](https://github.com/Martocarp/PrimARG) es el destino autorizado para el Encargo 02. El diseño definitivo, la iconografía de los 70 derivados y la revisión visual y de accesibilidad están previstos para encargos posteriores. Cada publicación o cambio remoto requiere la autorización correspondiente.
