<p align="center">
  <img src="./docs/media/primarg.png" alt="PRIMARG" width="420">
</p>

<p align="center"><strong>Todo tiene un origen.</strong></p>

PRIMARG es un atlas interactivo de transformaciones productivas. Partí de una materia prima argentina y seguí sus conexiones para descubrir cómo se relaciona con materiales, procesos y productos de uso cotidiano.

La red incluye **5 materias primas, 75 nodos, 79 conexiones industriales y 30 productos elaborados**. Representa rutas productivas posibles. La geografía y las fuentes de cada ruta indican qué etapas se documentan en Argentina y cuáles tienen alcance internacional.

![Inicio de PRIMARG con las cinco materias primas sobre el planisferio](./docs/media/inicio.webp)

## Explorá el grafo

Empezá por **petróleo, soja, maíz, madera o algodón**. Cada selección revela sus antecedentes y derivados inmediatos. Las flechas de la descripción permiten recorrer esas mismas relaciones. Algunas ramas convergen. El almidón de maíz y el papel para envases, por ejemplo, aparecen como insumos conjuntos del cartón corrugado.

- **Exploración bidireccional.** Recorre una relación hacia sus antecedentes o hacia sus derivados. Las aclaraciones distinguen insumos conjuntos, aportes parciales y rutas alternativas.
- **Historial y vista general.** Retrocedé a la selección y cámara anteriores o encuadrá todo lo descubierto. Los nodos se conservan durante la sesión.
- **Escritorio y móvil.** Usá la rueda o los controles de zoom, arrastrá el lienzo y hacé pinza en una pantalla táctil. Con Tab podés recorrer los controles y con Enter o Espacio activar las burbujas y las flechas.
- **Identidad MATERIA.** Las cinco imágenes originales y los 70 iconos SVG personalizados distinguen los nodos. La descripción, los nombres prioritarios y los controles se leen a escala de interfaz aunque cambie el zoom del grafo.

| Una rama en exploración | Convergencia de materias primas |
| --- | --- |
| ![Rama de petróleo en Nafta petroquímica, con antecedentes y derivados](./docs/media/rama.webp) | ![Alimento balanceado con maíz y harina de soja como insumos conjuntos](./docs/media/convergencia.webp) |

<details>
<summary>Vista móvil</summary>

<img src="./docs/media/movil.webp" alt="PRIMARG en móvil con la descripción del Maíz y las flechas de sus derivados" width="390">

</details>

## Ejecutalo localmente

Requiere Node.js 22.12 o superior de la serie 22, o Node.js 24 o superior. Los scripts de datos requieren Python 3.10 o superior. Las pruebas de interfaz usan Chrome, Edge o Chromium instalado. Podés indicarle al runner otra ruta con `CHROME_PATH`.

```sh
npm ci
npm run dev
```

Abrí la dirección que muestra Vite. En PowerShell podés usar `npm.cmd` si la política de ejecución restringe `npm`.

| Tarea | Comando |
| --- | --- |
| Regenerar el catálogo | `python scripts/generate_graph.py` |
| Validar el catálogo | `python scripts/validate_graph.py` |
| Ejecutar todas las pruebas | `npm test` |
| Ejecutar pruebas por separado | `npm run test:data`, `npm run test:graph`, `npm run test:browser` |
| Compilar la aplicación | `npm run build` |
| Previsualizar la compilación | `npm run preview` |

## Cómo está hecho

**React y JavaScript** manejan la sesión en memoria. Las burbujas y las flechas llaman a la misma acción de selección. **React Flow** dibuja los nodos y las aristas, procesa los gestos y controla la cámara. La capa de lectura usa las coordenadas del viewport para situar la tarjeta en escritorio. En móvil, la tarjeta ocupa una fila desplazable debajo del lienzo. **Vite** construye los archivos estáticos en `dist/`.

**Python** convierte las tablas maestras de INFO en `graph.json` y valida sus relaciones de forma offline. El modelo versionado guarda IDs de raíces, nodos, aristas dirigidas, grupos AND y OR, fuentes y requisitos externos. Las coordenadas fijas del lienzo y los trazados SVG se mantienen por ID, en archivos independientes. [Contenido educativo y fuentes](./docs/PRIMARG_CONTENT.md) · [Arquitectura](./docs/PRIMARG_ARCHITECTURE.md)

| Carpeta | Contenido |
| --- | --- |
| `src/components/`, `src/hooks/`, `src/utils/` | Presentación, gestos, cámara y lógica de exploración. |
| `src/data/` | Catálogo generado, layout e iconografía. |
| `src/styles/` | Estilos y estados visuales MATERIA. |
| `public/assets/` | Imágenes, tipografías con sus licencias y planisferio local. |
| `scripts/` | Generación y validación del catálogo, y generación del mapa. |
| `tests/` | Pruebas de datos, navegación y navegador. |
| `docs/` | Contenido, decisiones, guía visual y capturas del proyecto. |

### Créditos y recursos

- **Cabin** variable y **Montserrat 900** se sirven desde archivos WOFF2 locales. Las licencias SIL OFL 1.1 están incluidas. [Cabin](./public/assets/fonts/OFL-Cabin.txt) · [Montserrat](./public/assets/fonts/OFL-Montserrat.txt)
- **Mapamundi:** Natural Earth v5.1.2, dominio público. Usa *Admin 0 Countries, Argentina POV* y *Admin 0 Antarctic Claims*. La proyección Equal Earth y la generalización permiten usarlo como fondo. El sector antártico aparece con trazo discontinuo. Queda cotejar esta representación con el IGN antes de una publicación oficial. [Países](https://raw.githubusercontent.com/nvkelso/natural-earth-vector/v5.1.2/geojson/ne_10m_admin_0_countries_arg.geojson) · [Reclamos antárticos](https://raw.githubusercontent.com/nvkelso/natural-earth-vector/v5.1.2/geojson/ne_10m_admin_0_antarctic_claims.geojson) · [Términos de uso](https://www.naturalearthdata.com/about/terms-of-use/) · [Pautas del IGN](https://www.ign.gob.ar/descargas/geografia/instructivo_revision.pdf#page=20)
- **Imágenes de las raíces:** ilustraciones generadas con ChatGPT y aprobadas para el proyecto. **Iconografía:** trazados originales de PRIMARG. El logotipo sigue la guía escrita de MATERIA. Queda cotejarlo con la referencia gráfica original. [Guía visual](./docs/PRIMARG_DESIGN.md)

Para regenerar el mapa descargá los dos GeoJSON anteriores y ejecutá `python scripts/generate_map.py paises.geojson antartida.geojson` desde la raíz. La aplicación usa el SVG local.

### Ampliar la red

Para una futura versión, agregá los registros y sus fuentes en las tablas de INFO, actualizá el perfil de validación si cambian los recuentos, regenerá el catálogo y asigná coordenadas e iconos a los IDs nuevos. Las pruebas verifican la integridad estructural y la interacción. La revisión científica, las fuentes y la accesibilidad en dispositivos reales requieren su propia comprobación antes de publicar. [Documento maestro](./docs/PRIMARG_MASTER.md)
