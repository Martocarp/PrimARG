# PRIMARG

PRIMARG explora transformaciones industriales posibles de materias primas producidas en Argentina. El Encargo 01 prepara el catálogo completo y una pantalla técnica que muestra petróleo, soja, maíz, madera y algodón.

## Instalación y ejecución

Instalá Node.js y npm. Usá Node.js 22.12 o superior de la serie 22, o Node.js 24 o superior, según el rango declarado en el proyecto. Los scripts de datos requieren Python 3.10 o superior. La prueba de interfaz usa una instalación local de Chrome, Edge o Chromium.

```sh
npm ci
npm run dev
```

Abrí la dirección que imprime Vite. Arrastrá el fondo del lienzo para desplazarlo y usá la rueda o los botones para cambiar el zoom. El botón de encuadre vuelve a centrar las cinco materias primas. Si PowerShell restringe el script de npm, usá `npm.cmd` en los comandos.

| Tarea | Comando |
| --- | --- |
| Regenerar el catálogo desde Markdown | `python scripts/generate_graph.py` |
| Validar el JSON existente | `python scripts/validate_graph.py` |
| Ejecutar las pruebas de datos y navegador | `npm test` |
| Ejecutar solo las pruebas de datos | `npm run test:data` |
| Ejecutar solo las pruebas de navegador | `npm run test:browser` |
| Compilar para producción en `dist/` | `npm run build` |
| Servir localmente la compilación | `npm run preview` |

La prueba de navegador busca un ejecutable local en ubicaciones habituales. Para una instalación en otra ruta, configurá `CHROME_PATH` con la ruta completa antes de correr la prueba. Puppeteer Core abre una sesión temporal y Vite sirve la aplicación en una dirección local.

Versiones instaladas durante el Encargo 01: Node.js 24.19.0, npm 11.17.0, Python 3.14.6, React y React DOM 19.3.1, Vite 8.4.2, React Flow 13.1.0 y Puppeteer Core 24.43.1. `package-lock.json` registra las dependencias resueltas para que `npm ci` reproduzca la instalación.

## Estructura

| Ruta | Responsabilidad |
| --- | --- |
| `docs/` | Documentación original. INFO mantiene las tablas maestras en `PRIMARG_CONTENT.md`. |
| `public/assets/images/` | Cinco imágenes WebP aprobadas, generadas con ChatGPT. Cada archivo se llama igual que el ID de su materia prima. |
| `scripts/` | Conversión y validación de datos con la biblioteca estándar de Python. |
| `src/data/graph.json` | Catálogo generado en UTF-8, con nodos, conexiones, grupos, fuentes y requisitos externos. |
| `src/main.jsx` | Punto de entrada de React y encabezado de la pantalla inicial. |
| `src/components/` | Configuración del lienzo y componente visual de la materia prima. |
| `src/styles/` | Paleta MATERIA y estilos de la pantalla preliminar. |
| `tests/` | Pruebas de conversión y validación, más una prueba de integración en Chromium. |

## De las tablas al navegador

**Python** lee las tablas de las secciones 10, 11, 12 y 15 por sus encabezados, traduce a listas los campos de códigos y conserva los textos en español. La matriz de la sección 12.3 queda en `externalRequirements` y los requisitos de cada conexión quedan en su campo `requirements`. Al encontrar una fila inválida, el generador indica la sección y la línea. Después de validar el catálogo, reemplaza el JSON completo en una sola operación. Podés ejecutar el validador por separado sobre el JSON generado o pasarle la ruta de otra copia.

**React** importa el JSON con Vite, busca en `nodes` los registros enumerados por `rootIds` y arma los datos de la vista inicial. El componente `RawMaterialNode` usa el nombre del registro y la imagen WebP correspondiente al ID. Vite empaqueta la aplicación y copia los recursos de `public/`. El navegador ejecuta la aplicación desde esos archivos estáticos. Python se usa durante el desarrollo.

**React Flow** recibe una lista de nodos para dibujar. Cada nodo tiene un `id`, una `position` en el lienzo, un `type` y los `data` que recibe su componente. El registro `nodeTypes` conecta ese tipo con `RawMaterialNode`. React Flow administra el zoom, el desplazamiento y la vista general, y el CSS recorta las imágenes en círculos. En esta etapa la vista le pasa una lista vacía de aristas.

## Actualizar el catálogo en futuras versiones

1. Agregá el registro con un ID estable en la sección 10 de INFO. Documentá las relaciones, grupos y referencias en las secciones 11, 12 y 15 según corresponda.
2. Revisá los recuentos esperados de la nueva versión en `V1_EXPECTED` antes de regenerar un catálogo ampliado. El validador también admite `--sin-perfil-v1` para comprobar la integridad de un JSON de trabajo sin comparar sus cifras con las de V1.
3. Regenerá el JSON desde Markdown y repetí la validación, las pruebas y el build. Si cambia el conjunto de materias primas iniciales, revisá también el orden, las imágenes y las posiciones de la pantalla de inicio.

La validación comprueba estructura, referencias internas y recorridos dirigidos. La revisión científica y la vigencia de los enlaces siguen a cargo de la revisión de contenido.
