# Instrucciones para Codex — PRIMARG

Antes de modificar el proyecto, leer `docs/PRIMARG_MASTER.md`, `docs/PRIMARG_ARCHITECTURE.md`, `docs/PRIMARG_DESIGN.md` y `docs/PRIMARG_CONTENT.md`. Las tablas maestras de INFO son la fuente del contenido; el maestro registra decisiones posteriores y la guía de DISEÑO define la identidad visual. La arquitectura distingue confirmaciones de propuestas. El prompt explícito del propietario/CONTROL autoriza el alcance concreto; no iniciar todas las fases por leer estos documentos.

- Respetar los 75 nodos y 79 conexiones; no cambiar IDs, inventar fuentes ni ampliar el contenido. Mantener la navegación bidireccional sin bloquear por insumos y la permanencia de descubrimientos al retroceder.
- React, Vite, JavaScript, React Flow y Python offline. Mantener datos, lógica y presentación separados. No crear backend ni añadir dependencias innecesarias. Explicar el uso de React Flow y Python en la documentación para facilitar el aprendizaje del propietario.
- Usar las cinco imágenes aprobadas en `public/assets/images/`; crear SVG simples para los 70 derivados cuando el encargo lo incluya. Respetar MATERIA. No sustituir recursos aprobados sin autorización.
- Completar cambios y pruebas del encargo en una ejecución, sin aprobaciones intermedias; informar limitaciones o decisiones técnicas necesarias. No iniciar trabajo fuera del prompt.
- No ejecutar commits, push, merge, despliegues ni acciones remotas de publicación sin autorización expresa. No sobrescribir trabajo existente ajeno al encargo.
- La autorización de GitHub del Encargo 02 alcanza sus commits y el push normal a `main` de `https://github.com/Martocarp/PrimARG.git`. El alcance acaba con ese encargo. Las operaciones futuras requieren su propia autorización. Mantener este repositorio separado de cualquier repositorio ancestro.
- Conservar las coordenadas por ID en `src/data/layout.json`. La exploración, la cámara y la presentación se mantienen en módulos separados. Mantener el estado en memoria mientras LocalStorage siga pendiente.
- Informe final: resumen, archivos creados/modificados, decisiones técnicas y motivo, comandos ejecutados, resultados reales de pruebas y build, pendientes y problemas. Si no se ejecutó una prueba, indicarlo.
