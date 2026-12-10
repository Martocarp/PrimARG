# PRIMARG — Contenido educativo de la V1

**Archivo:** `PRIMARG_CONTENT.md`  
**Versión:** 1.0 de propuesta de contenido · **Fecha:** 9 de diciembre de 2026  
**Responsable:** INFO · **Destinatario:** CONTROL y propietario  
**Estado:** PROPUESTO — investigación y revisión estructural realizadas; selección pendiente de aprobación.  
**Referencia de alcance:** `PRIMARG_MASTER.md`, versión 0.1, secciones 1–3, 5–8, con la autorización posterior del propietario para investigar las cinco materias primas en una única ejecución. Este documento no modifica el maestro ni sustituye las decisiones de CONTROL.

## 1. Resumen ejecutivo

La propuesta representa cinco materias primas argentinas y sus transformaciones, con ramas energéticas, químicas, alimentarias, textiles, forestales, de envases y de cuidado personal. Prioriza objetos familiares, explica las operaciones agrupadas y diferencia insumos conjuntos de alternativas. No pretende ser un inventario de todas las instalaciones ni una receta industrial completa.

La investigación abarcó primero familias de aplicaciones de cada materia prima y luego seleccionó las rutas de V1, integrando convergencias y conservando alternativas para V2. La red mantiene la propuesta original del petróleo (20 nodos de origen exclusivamente petrolero), con una corrección semántica para las bases de combustibles. Se añadieron conexiones entre ramas sin duplicar productos compartidos.

| Indicador | Resultado |
| --- | --- |
| Raíces | 5 |
| Nodos únicos | 75 |
| Conexiones dirigidas | 79 |
| Productos elaborados (tipo PE) | 30 |
| Nodos de origen múltiple | 8 |
| Convergencias entre materias primas | 6 |
| Grupos de insumos conjuntos, incluyendo PET | 7 |
| Grupos alternativos | 2 |
| Referencias públicas consultadas/registradas | 66 |
| Mayor longitud de camino dirigido | 9 conexiones |
| Nodos alcanzables | 75/75 |

**CONFIRMADO:** materias primas, criterios educativos, restricciones y autorización de investigación. **PROPUESTO:** todos los nodos, conexiones, agrupaciones y nomenclatura de este archivo. **PENDIENTE:** revisión de CONTROL, aprobación del propietario y decisiones de presentación. **FUTURO:** las rutas de la sección 17. No se buscaron imágenes ni videos; no hay código de aplicación, bibliotecas seleccionadas ni cambios de arquitectura.

## 2. Metodología de investigación

1. **Exploración amplia:** identificar las familias de productos, operaciones y subproductos de cada materia prima antes de ajustar el tamaño de V1. Se revisaron fuentes sectoriales argentinas y documentación técnica internacional, con búsqueda complementaria de relaciones y grados de material.
2. **Selección:** priorizar variedad de aplicaciones, familiaridad, interés de exploración, relaciones documentadas, facilidad de explicación y potencial de convergencia. No se agregaron nodos únicamente para alargar recorridos.
3. **Verificación documental:** para cada relación se registraron referencias pertinentes y se distinguieron el mecanismo, los pasos resumidos, los insumos principales y auxiliares. Las referencias públicas fueron localizadas en esta ejecución y se empleó el contenido accesible de resultados y extractos; no se afirma haber leído íntegramente los 66 textos ni auditado plantas industriales. Las descripciones son síntesis en español, no citas literales.
4. **Normalización:** un identificador por concepto, productos de origen múltiple con un único registro, relaciones independientes y requisitos conjuntos con identificadores de grupo. La procedencia de un nodo significa las materias primas que aportan material en las rutas representadas, no todos los posibles orígenes comerciales ni los auxiliares de proceso.
5. **Comprobación:** revisión conceptual de cada enlace, y validación computacional de estructura (IDs, fuentes, duplicados, referencias, grupos, alcanzabilidad y profundidad). La validación no certifica químicamente los procesos ni sustituye una revisión humana.

### Convenciones de las tablas

- **MP:** materia prima inicial. **PR:** proceso industrial. **MI:** material intermedio o insumo. **PE:** producto elaborado/comercial reconocible; puede ser insumo de un nodo posterior. Los tipos son editoriales: algunos MI también se comercializan. En particular, el almidón y la harina de soja para alimentación animal se cuentan como MI; biodiésel y bioetanol se cuentan como PE aunque sean insumos. No confundir la abreviatura editorial PE con la sigla química PE de polietileno.
- **Origen:** P = petróleo; S = soja; M = maíz; W = madera; A = algodón. Los códigos separados por coma indican origen múltiple. Son códigos de referencia, no nuevos nodos.
- **Geografía:** AR = actividad o producto documentado en Argentina por las referencias citadas (no trazabilidad integral); AR-S = sector/etapa o capacidad histórica argentina documentada, pero variante específica, grado, planta, alimentación o vínculo concreto no comprobado; I = ruta/aplicación técnicamente documentada a nivel internacional, sin evidencia local específica recopilada. Estas etiquetas no representan certificaciones ni niveles de confianza cuantitativos.
- **Insumos:** `@id` referencia un insumo que también está en el grafo; el texto restante identifica requisitos externos, auxiliares o condiciones. No son listas completas de ingeniería, fórmulas ni cantidades. Los insumos externos no son nuevas materias primas iniciales.
- **Grupos:** `Jnn` = conjunto AND (todos los nodos de entrada del grupo se requieren en la ruta elegida); `Ann` = alternativas OR (cada entrada es una opción independiente para el destino). `-` = sin agrupación. Los grupos no cuentan como nodos.
- **Tipo de relación:** `entrada_proceso` (material alimenta operación), `salida_proceso` (resultado o coproducto), `transformacion` (conversión física/química identificable, puede incluir acondicionamiento), `ruta_agrupada` (varias operaciones resumidas), `aporte_insumo` (material parcial; otros insumos externos necesarios), `insumo_conjunto` (aporte al grupo AND), `ruta_alternativa` (opción OR). Los desvíos de una misma materia hacia productos distintos no son un grupo OR de entradas: son ramificaciones.
- Los procesos y materiales representados no constituyen una receta casera ni garantizan que cualquier grado sirva para todos los usos. No se codifican consumos, temperaturas, rendimientos ni proporciones; no se pretende simular la producción física.

## 3. Investigación del petróleo

**Panorama investigado.** Del crudo se obtienen fracciones por destilación y se aplican operaciones de conversión y tratamiento para valorizar cortes livianos, medios y pesados. Se consideraron naftas, gasoil, queroseno/combustibles de aviación, GLP, lubricantes, ceras, asfalto y coque; en petroquímica, olefinas, aromáticos, polímeros, solventes, cauchos, detergentes y fibras [P01–P04, P14–P16]. La actividad extractiva, de refino y petroquímica nacional está documentada [P12–P14]; esto no implica que todo monómero o producto del grafo provenga de una planta argentina alimentada con petróleo.

**Selección V1.** Refinación → bases fósiles, asfalto y nafta petroquímica. Desde cortes adecuados de nafta: craqueo con vapor → etileno y propileno; polimerización → PE y PP → bolsas y recipientes. En otra vía, reformado y separación de aromáticos → paraxileno → PTA. El etileno se oxida e hidrata hasta MEG. PTA + MEG → PET → botellas o fibras y prendas [P03–P11, P15].

**Puntos técnicos.** El vapor del craqueo no es el monómero; las condiciones rompen moléculas y después se recuperan productos. La nafta para reformado y para craqueo puede ser de distinto corte. No se equiparan nafta petroquímica y combustible automotor. La fabricación de PE y PP puede requerir comonómeros y aditivos. El PET necesita ambos monómeros en la vía elegida; sus grados de botella y fibra son distintos. Se selecciona fibra corta para el tejido mixto. En Argentina existe evidencia histórica de capacidad de PE, PP y PET [P16], no evidencia aquí de todas las rutas específicas del grafo ni de su vigencia actual.

**Candidatos no seleccionados:** lubricantes, velas de parafina, queroseno, PVC, caucho sintético y neumáticos, detergentes, pinturas; requieren más nodos o requisitos complementarios. Ver sección 17. La ruta corta al asfalto tiene dos enlaces; la de ropa de poliéster, ocho; la de prendas mixtas, nueve, incluyendo una convergencia externa.

## 4. Investigación de la soja

**Panorama investigado.** Se examinaron dos familias: extracción industrial de aceite y aprovechamiento de la semilla entera para alimentos. La primera separa aceite crudo de sólidos desgrasados; el aceite se refina, genera gomas recuperables como lecitina y puede destinarse a biodiésel. Los sólidos se acondicionan como harina para alimentación animal; existen rutas diferenciadas de harina alimentaria, concentrados, aislados y texturizados. La segunda incluye bebidas, tofu, tempeh, salsa de soja y otros alimentos fermentados [S01–S04, S08–S12]. El sector argentino de molienda y biodiésel tiene evidencia oficial [S10, X04].

**Selección V1.** Extracción → aceite crudo y harina proteica animal. Aceite crudo → aceite refinado, lecitina, o pretratamiento y transesterificación → biodiésel y glicerina; la glicerina purificada se incorpora a crema humectante. Soja → extracto acuoso → tofu o bebida. Harina de soja y maíz forman una ración de aves con otros nutrientes; biodiésel y base fósil convergen en gasoil mezclado [S03–S11, X01–X02].

**Puntos técnicos.** La harina de uso animal no se convierte directamente en proteína alimentaria para humanos sin controles y una ruta de grado apropiado. La lecitina se recupera del aceite crudo antes del refinado final; no se obtiene del aceite comestible terminado. Para la vía de biodiésel se requiere alcohol y catalizador, además del aceite acondicionado. La glicerina cruda necesita purificación para cosmética. El tofu parte de una base acuosa, no de una bebida comercial aromatizada. No se confunde el biodiésel con aceite de cocina.

**Candidatos no seleccionados:** okara, cascarilla, proteína texturizada, concentrados/aislados, salsa de soja, tempeh y otras rutas oleoquímicas. Ver sección 17. La rama hacia gasoil mezclado o crema alcanza cinco enlaces desde soja.

## 5. Investigación del maíz

**Panorama investigado.** Se compararon molienda seca alimentaria, molienda húmeda, producción de etanol por rutas húmeda y seca, almidones y derivados, aceite, sémolas y harinas, ingredientes para nutrición animal, jarabes y productos fermentados. La separación húmeda recupera germen, almidón, fracciones proteicas y fibra. La hidrólisis permite ajustar perfiles de azúcares para jarabes, fermentación u otros bioproductos. La molienda seca alimentaria clasifica fracciones granulométricas. También se evaluó la ruta de ácido láctico, lactida y PLA [M01–M05, M10–M11]. Existe documentación argentina de la industria y sus productos [M06–M09, X03].

**Selección V1.** Molienda húmeda → almidón y germen. Germen → aceite; almidón → hidrolizado → jarabe de glucosa o fermentación → bioetanol → nafta con bioetanol. Molienda seca → harina y sémola. Maíz + harina de soja → alimento balanceado; almidón + papeles aptos → cartón corrugado → cajas.

**Puntos técnicos.** No se debe mostrar el jarabe comercial como paso obligatorio del etanol. El hidrolizado es una familia de corrientes con distinto grado de sacarificación; se seleccionan azúcares fermentables para etanol y perfil adecuado para jarabes. La ruta de molienda seca para combustible difiere de la molienda seca alimentaria del grafo; no se conecta artificialmente con harina de góndola. El bioetanol se recupera y deshidrata. El jarabe de glucosa no equivale automáticamente a jarabe de alta fructosa. No se afirma que todas las plantas argentinas de etanol empleen la ruta húmeda.

**Candidatos no seleccionados:** gluten feed, gluten meal, burlanda/DDGS, dextrosa, maltodextrina, jarabe de alta fructosa, polenta precocida, ácido láctico y PLA. Ver sección 17. Nafta con bioetanol queda a seis enlaces por la rama del maíz.

## 6. Investigación de la madera

**Panorama investigado.** Se estudiaron productos de madera sólida (tablas, muebles, componentes constructivos), tableros reconstituidos, astillas y residuos, combustibles densificados, pasta celulósica, papel y envases. Se consideraron también fibras celulósicas regeneradas, que requieren pasta de disolución y procesos propios [W01–W04, W07–W09, W12]. La actividad forestal-industrial argentina, incluidos aserrado, tableros, muebles, celulosa/papel, pellets y envases, está documentada [W07–W08].

**Selección V1.** Madera → aserrado → piezas macizas y residuos. Madera aserrada o tablero de partículas → muebles (alternativas). Residuos → partículas de tablero o pellets; recortes gruesos adecuados o troncos → astillas (alternativas). Astillas → pasta → papel de impresión, papel higiénico o papeles/cartulina para envases. Estos últimos se combinan con almidón para cartón corrugado y cajas, o con PE de recubrimiento para vasos [W01–W06, W09–W11].

**Puntos técnicos.** Los tableros requieren ligante. No todo residuo es apto para pulpeo o combustible: evitar madera tratada/contaminada y separar corteza y aserrín fino. Papeles de impresión, tissue, liner/fluting y cartulina para vasos son grados distintos; el nodo de papeles/cartulina para envases es una agrupación funcional deliberada, no una identidad química o equivalencia de grados. La vía de pasta química para papel no representa la única forma de fabricar papel, ni es pasta de disolución para viscosa.

**Candidatos no seleccionados:** MDF, OSB, terciado, pallets, carpintería estructural, fibras de viscosa y derivados de lignina. Ver sección 17. La vía de cajas por recuperación de recortes alcanza siete enlaces desde madera; la alternativa de astillado directo es más corta. El aporte de almidón es indispensable en la ruta seleccionada.

## 7. Investigación del algodón

**Panorama investigado.** El desmotado separa fibra y semilla. La fibra se destina a preparación, hilatura, tejeduría, confección o productos absorbentes. La semilla puede destinarse a extracción de aceite; el deslintado recupera fibras cortas y existen coproductos proteicos y cascarillas. La mezcla de algodón con poliéster permite explorar productos compuestos [A01–A11]. Argentina posee actividad de desmote, hilatura, tejido y confección, y destina semilla a la industria aceitera [A01–A02, A09, X04].

**Selección V1.** Algodón → desmotado → fibra o semilla. Fibra → hilatura → hilo → tejido → prendas; o fibra → algodón absorbente. Semilla → aceite refinado. Fibra de algodón + fibra de poliéster → tejido mixto → prendas mixtas.

**Puntos técnicos.** El algodón absorbente requiere eliminar ceras e impurezas; no implica esterilidad. No se recomienda consumo de semilla cruda ni de aceite sin refinado apropiado: contiene gosipol. La mezcla íntima con poliéster se realiza con fibras cortas compatibles antes de tejer; otra ruta industrial usa hilos separados, no se añade como entrada obligatoria. No confundir algodón desmotado, hilo y tejido. La ruta pura al producto textil ofrece seis enlaces desde algodón.

**Candidatos no seleccionados:** linters, celulosa purificada, denim, toallas, gasas de grado médico, harina de semilla con controles de gosipol, y mezclas con fibras celulósicas regeneradas. Ver sección 17.

## 8. Diagramas individuales de las cinco redes

Los diagramas Mermaid se generan con los mismos IDs y relaciones de las tablas maestras. Cada nodo usa sintaxis circular `id(("Nombre"))`. Las flechas muestran sentido de transformación o aporte. `Jnn AND` indica requisitos conjuntos, `Ann OR` alternativas, `R` operaciones agrupadas e `I` aporte parcial de insumo. Las entradas externas a la rama se muestran con el sufijo «otro origen» solo en estos diagramas; conservan el mismo ID y no se duplican en la red global. Para inspección técnica, no son una propuesta de identidad visual. Los diagramas no muestran auxiliares externos sin nodo; consultar la tabla maestra.

### 8.1. Petróleo

```mermaid
flowchart TD
    petroleo(("Petróleo"))
    refinacion(("Refinación"))
    nafta_base(("Nafta base fósil"))
    gasoil_fosil(("Gasoil fósil"))
    asfalto(("Asfalto"))
    nafta_petroquimica(("Nafta petroquímica"))
    craqueo_vapor(("Craqueo con vapor"))
    etileno(("Etileno"))
    propileno(("Propileno"))
    polietileno(("Polietileno (PE)"))
    polipropileno(("Polipropileno (PP)"))
    bolsas_pe(("Bolsas de polietileno"))
    recipientes_pp(("Recipientes de polipropileno"))
    etilenglicol(("Etilenglicol (MEG)"))
    paraxileno(("Paraxileno"))
    acido_tereftalico(("Ácido tereftálico purificado (PTA)"))
    pet(("PET"))
    botellas_pet(("Botellas de PET"))
    fibra_poliester(("Fibra de poliéster"))
    prendas_poliester(("Prendas de poliéster"))
    biodiesel(("Biodiésel (otro origen)"))
    bioetanol(("Bioetanol de maíz (otro origen)"))
    papel_carton_envases(("Papel y cartulina para envases (otro origen)"))
    fibra_algodon(("Fibra de algodón (otro origen)"))
    nafta_automotriz(("Nafta con bioetanol"))
    gasoil(("Gasoil con biodiésel"))
    vasos_cartulina_pe(("Vasos de cartulina recubierta"))
    tejido_mixto(("Tejido de algodón y poliéster"))
    prendas_mixtas(("Prendas de algodón y poliéster"))
    petroleo --> refinacion
    refinacion --> nafta_base
    refinacion --> gasoil_fosil
    refinacion --> asfalto
    refinacion --> nafta_petroquimica
    nafta_petroquimica --> craqueo_vapor
    craqueo_vapor --> etileno
    craqueo_vapor --> propileno
    etileno --> polietileno
    propileno --> polipropileno
    polietileno --> bolsas_pe
    polipropileno --> recipientes_pp
    etileno -->|R| etilenglicol
    nafta_petroquimica -->|R| paraxileno
    paraxileno --> acido_tereftalico
    etilenglicol -->|J01 AND| pet
    acido_tereftalico -->|J01 AND| pet
    pet -->|R| botellas_pet
    pet --> fibra_poliester
    fibra_poliester -->|R| prendas_poliester
    nafta_base -->|J02 AND| nafta_automotriz
    bioetanol -->|J02 AND| nafta_automotriz
    gasoil_fosil -->|J03 AND| gasoil
    biodiesel -->|J03 AND| gasoil
    polietileno -->|J04 AND| vasos_cartulina_pe
    papel_carton_envases -->|J04 AND| vasos_cartulina_pe
    fibra_poliester -->|J05 AND| tejido_mixto
    fibra_algodon -->|J05 AND| tejido_mixto
    tejido_mixto --> prendas_mixtas
```

Nodos alcanzables desde esta raíz: 25 (incluye la raíz y los destinos compartidos); otros insumos dibujados como contexto: 4.

### 8.2. Soja

```mermaid
flowchart TD
    gasoil_fosil(("Gasoil fósil (otro origen)"))
    soja(("Soja"))
    extraccion_soja(("Extracción de aceite de soja"))
    aceite_crudo_soja(("Aceite crudo de soja"))
    aceite_soja(("Aceite refinado de soja"))
    harina_soja(("Harina de soja para alimentación animal"))
    lecitina_soja(("Lecitina de soja"))
    transesterificacion(("Transesterificación"))
    biodiesel(("Biodiésel"))
    glicerina(("Glicerina"))
    crema_humectante(("Crema humectante con glicerina"))
    extracto_soja(("Extracto acuoso de soja"))
    tofu(("Tofu"))
    bebida_soja(("Bebida de soja"))
    maiz(("Maíz (otro origen)"))
    gasoil(("Gasoil con biodiésel"))
    alimento_balanceado(("Alimento balanceado para aves"))
    soja --> extraccion_soja
    extraccion_soja --> aceite_crudo_soja
    extraccion_soja --> harina_soja
    aceite_crudo_soja -->|R| aceite_soja
    aceite_crudo_soja -->|R| lecitina_soja
    aceite_crudo_soja --> transesterificacion
    transesterificacion --> biodiesel
    transesterificacion --> glicerina
    glicerina -->|I| crema_humectante
    soja -->|R| extracto_soja
    extracto_soja -->|R| tofu
    extracto_soja -->|R| bebida_soja
    gasoil_fosil -->|J03 AND| gasoil
    biodiesel -->|J03 AND| gasoil
    harina_soja -->|J06 AND| alimento_balanceado
    maiz -->|J06 AND| alimento_balanceado
```

Nodos alcanzables desde esta raíz: 15 (incluye la raíz y los destinos compartidos); otros insumos dibujados como contexto: 2.

### 8.3. Maíz

```mermaid
flowchart TD
    nafta_base(("Nafta base fósil (otro origen)"))
    harina_soja(("Harina de soja para alimentación animal (otro origen)"))
    maiz(("Maíz"))
    molienda_humeda(("Molienda húmeda de maíz"))
    almidon_maiz(("Almidón de maíz"))
    germen_maiz(("Germen de maíz"))
    aceite_maiz(("Aceite de maíz"))
    hidrolizado_almidon(("Hidrolizado de almidón"))
    jarabe_glucosa(("Jarabe de glucosa"))
    fermentacion(("Fermentación alcohólica"))
    bioetanol(("Bioetanol de maíz"))
    molienda_seca(("Molienda seca de maíz"))
    semola_maiz(("Sémola de maíz"))
    harina_maiz(("Harina de maíz"))
    papel_carton_envases(("Papel y cartulina para envases (otro origen)"))
    cajas_carton(("Cajas de cartón corrugado"))
    nafta_automotriz(("Nafta con bioetanol"))
    alimento_balanceado(("Alimento balanceado para aves"))
    carton_corrugado(("Cartón corrugado"))
    maiz --> molienda_humeda
    molienda_humeda --> almidon_maiz
    molienda_humeda --> germen_maiz
    germen_maiz -->|R| aceite_maiz
    almidon_maiz --> hidrolizado_almidon
    hidrolizado_almidon --> jarabe_glucosa
    hidrolizado_almidon --> fermentacion
    fermentacion --> bioetanol
    maiz --> molienda_seca
    molienda_seca --> semola_maiz
    molienda_seca --> harina_maiz
    nafta_base -->|J02 AND| nafta_automotriz
    bioetanol -->|J02 AND| nafta_automotriz
    harina_soja -->|J06 AND| alimento_balanceado
    maiz -->|J06 AND| alimento_balanceado
    almidon_maiz -->|J07 AND| carton_corrugado
    papel_carton_envases -->|J07 AND| carton_corrugado
    carton_corrugado --> cajas_carton
```

Nodos alcanzables desde esta raíz: 16 (incluye la raíz y los destinos compartidos); otros insumos dibujados como contexto: 3.

### 8.4. Madera

```mermaid
flowchart TD
    polietileno(("Polietileno (PE) (otro origen)"))
    almidon_maiz(("Almidón de maíz (otro origen)"))
    madera(("Madera"))
    aserrado(("Aserrado"))
    madera_aserrada(("Madera aserrada"))
    muebles(("Muebles de madera"))
    residuos_madera(("Residuos de aserradero"))
    astillas_madera(("Astillas de madera"))
    tablero_particulas(("Tablero de partículas"))
    pasta_celulosa(("Pasta celulósica de madera"))
    papel_impresion(("Papel de impresión"))
    papel_carton_envases(("Papel y cartulina para envases"))
    cajas_carton(("Cajas de cartón corrugado"))
    papel_higienico(("Papel higiénico"))
    pellets_madera(("Pellets de madera"))
    vasos_cartulina_pe(("Vasos de cartulina recubierta"))
    carton_corrugado(("Cartón corrugado"))
    madera --> aserrado
    aserrado --> madera_aserrada
    aserrado --> residuos_madera
    madera_aserrada -->|A01 OR| muebles
    madera -->|A02 OR| astillas_madera
    residuos_madera -->|A02 OR| astillas_madera
    residuos_madera -->|I| tablero_particulas
    tablero_particulas -->|A01 OR| muebles
    astillas_madera -->|R| pasta_celulosa
    pasta_celulosa -->|R| papel_impresion
    pasta_celulosa -->|R| papel_carton_envases
    pasta_celulosa -->|R| papel_higienico
    residuos_madera --> pellets_madera
    polietileno -->|J04 AND| vasos_cartulina_pe
    papel_carton_envases -->|J04 AND| vasos_cartulina_pe
    almidon_maiz -->|J07 AND| carton_corrugado
    papel_carton_envases -->|J07 AND| carton_corrugado
    carton_corrugado --> cajas_carton
```

Nodos alcanzables desde esta raíz: 15 (incluye la raíz y los destinos compartidos); otros insumos dibujados como contexto: 2.

### 8.5. Algodón

```mermaid
flowchart TD
    fibra_poliester(("Fibra de poliéster (otro origen)"))
    algodon(("Algodón"))
    desmotado(("Desmotado"))
    fibra_algodon(("Fibra de algodón"))
    hilatura_algodon(("Hilatura de algodón"))
    hilo_algodon(("Hilo de algodón"))
    tejido_algodon(("Tejido de algodón"))
    prendas_algodon(("Prendas de algodón"))
    algodon_absorbente(("Algodón absorbente"))
    semilla_algodon(("Semilla de algodón"))
    aceite_algodon(("Aceite refinado de algodón"))
    tejido_mixto(("Tejido de algodón y poliéster"))
    prendas_mixtas(("Prendas de algodón y poliéster"))
    algodon --> desmotado
    desmotado --> fibra_algodon
    desmotado --> semilla_algodon
    fibra_algodon --> hilatura_algodon
    hilatura_algodon --> hilo_algodon
    hilo_algodon --> tejido_algodon
    tejido_algodon --> prendas_algodon
    fibra_algodon -->|R| algodon_absorbente
    semilla_algodon -->|R| aceite_algodon
    fibra_poliester -->|J05 AND| tejido_mixto
    fibra_algodon -->|J05 AND| tejido_mixto
    tejido_mixto --> prendas_mixtas
```

Nodos alcanzables desde esta raíz: 12 (incluye la raíz y los destinos compartidos); otros insumos dibujados como contexto: 1.

## 9. Diagrama de la red global integrada

Una declaración por cada nodo y una flecha por cada conexión de la tabla maestra. Los subgrafos solo agrupan orígenes para facilitar la inspección; no representan una propuesta de interfaz ni nuevos nodos. Las ramas pueden converger en el mismo destino sin que ello implique que una sola entrada sea suficiente.

```mermaid
flowchart TD
  subgraph grupo_P["Petróleo"]
    petroleo(("Petróleo"))
    refinacion(("Refinación"))
    nafta_base(("Nafta base fósil"))
    gasoil_fosil(("Gasoil fósil"))
    asfalto(("Asfalto"))
    nafta_petroquimica(("Nafta petroquímica"))
    craqueo_vapor(("Craqueo con vapor"))
    etileno(("Etileno"))
    propileno(("Propileno"))
    polietileno(("Polietileno (PE)"))
    polipropileno(("Polipropileno (PP)"))
    bolsas_pe(("Bolsas de polietileno"))
    recipientes_pp(("Recipientes de polipropileno"))
    etilenglicol(("Etilenglicol (MEG)"))
    paraxileno(("Paraxileno"))
    acido_tereftalico(("Ácido tereftálico purificado (PTA)"))
    pet(("PET"))
    botellas_pet(("Botellas de PET"))
    fibra_poliester(("Fibra de poliéster"))
    prendas_poliester(("Prendas de poliéster"))
  end
  subgraph grupo_S["Soja"]
    soja(("Soja"))
    extraccion_soja(("Extracción de aceite de soja"))
    aceite_crudo_soja(("Aceite crudo de soja"))
    aceite_soja(("Aceite refinado de soja"))
    harina_soja(("Harina de soja para alimentación animal"))
    lecitina_soja(("Lecitina de soja"))
    transesterificacion(("Transesterificación"))
    biodiesel(("Biodiésel"))
    glicerina(("Glicerina"))
    crema_humectante(("Crema humectante con glicerina"))
    extracto_soja(("Extracto acuoso de soja"))
    tofu(("Tofu"))
    bebida_soja(("Bebida de soja"))
  end
  subgraph grupo_M["Maíz"]
    maiz(("Maíz"))
    molienda_humeda(("Molienda húmeda de maíz"))
    almidon_maiz(("Almidón de maíz"))
    germen_maiz(("Germen de maíz"))
    aceite_maiz(("Aceite de maíz"))
    hidrolizado_almidon(("Hidrolizado de almidón"))
    jarabe_glucosa(("Jarabe de glucosa"))
    fermentacion(("Fermentación alcohólica"))
    bioetanol(("Bioetanol de maíz"))
    molienda_seca(("Molienda seca de maíz"))
    semola_maiz(("Sémola de maíz"))
    harina_maiz(("Harina de maíz"))
  end
  subgraph grupo_W["Madera"]
    madera(("Madera"))
    aserrado(("Aserrado"))
    madera_aserrada(("Madera aserrada"))
    muebles(("Muebles de madera"))
    residuos_madera(("Residuos de aserradero"))
    astillas_madera(("Astillas de madera"))
    tablero_particulas(("Tablero de partículas"))
    pasta_celulosa(("Pasta celulósica de madera"))
    papel_impresion(("Papel de impresión"))
    papel_carton_envases(("Papel y cartulina para envases"))
    papel_higienico(("Papel higiénico"))
    pellets_madera(("Pellets de madera"))
  end
  subgraph grupo_A["Algodón"]
    algodon(("Algodón"))
    desmotado(("Desmotado"))
    fibra_algodon(("Fibra de algodón"))
    hilatura_algodon(("Hilatura de algodón"))
    hilo_algodon(("Hilo de algodón"))
    tejido_algodon(("Tejido de algodón"))
    prendas_algodon(("Prendas de algodón"))
    algodon_absorbente(("Algodón absorbente"))
    semilla_algodon(("Semilla de algodón"))
    aceite_algodon(("Aceite refinado de algodón"))
  end
  subgraph grupo_compartido["Convergencias entre materias primas"]
    cajas_carton(("Cajas de cartón corrugado"))
    nafta_automotriz(("Nafta con bioetanol"))
    gasoil(("Gasoil con biodiésel"))
    vasos_cartulina_pe(("Vasos de cartulina recubierta"))
    tejido_mixto(("Tejido de algodón y poliéster"))
    prendas_mixtas(("Prendas de algodón y poliéster"))
    alimento_balanceado(("Alimento balanceado para aves"))
    carton_corrugado(("Cartón corrugado"))
  end
    petroleo --> refinacion
    refinacion --> nafta_base
    refinacion --> gasoil_fosil
    refinacion --> asfalto
    refinacion --> nafta_petroquimica
    nafta_petroquimica --> craqueo_vapor
    craqueo_vapor --> etileno
    craqueo_vapor --> propileno
    etileno --> polietileno
    propileno --> polipropileno
    polietileno --> bolsas_pe
    polipropileno --> recipientes_pp
    etileno -->|R| etilenglicol
    nafta_petroquimica -->|R| paraxileno
    paraxileno --> acido_tereftalico
    etilenglicol -->|J01 AND| pet
    acido_tereftalico -->|J01 AND| pet
    pet -->|R| botellas_pet
    pet --> fibra_poliester
    fibra_poliester -->|R| prendas_poliester
    soja --> extraccion_soja
    extraccion_soja --> aceite_crudo_soja
    extraccion_soja --> harina_soja
    aceite_crudo_soja -->|R| aceite_soja
    aceite_crudo_soja -->|R| lecitina_soja
    aceite_crudo_soja --> transesterificacion
    transesterificacion --> biodiesel
    transesterificacion --> glicerina
    glicerina -->|I| crema_humectante
    soja -->|R| extracto_soja
    extracto_soja -->|R| tofu
    extracto_soja -->|R| bebida_soja
    maiz --> molienda_humeda
    molienda_humeda --> almidon_maiz
    molienda_humeda --> germen_maiz
    germen_maiz -->|R| aceite_maiz
    almidon_maiz --> hidrolizado_almidon
    hidrolizado_almidon --> jarabe_glucosa
    hidrolizado_almidon --> fermentacion
    fermentacion --> bioetanol
    maiz --> molienda_seca
    molienda_seca --> semola_maiz
    molienda_seca --> harina_maiz
    madera --> aserrado
    aserrado --> madera_aserrada
    aserrado --> residuos_madera
    madera_aserrada -->|A01 OR| muebles
    madera -->|A02 OR| astillas_madera
    residuos_madera -->|A02 OR| astillas_madera
    residuos_madera -->|I| tablero_particulas
    tablero_particulas -->|A01 OR| muebles
    astillas_madera -->|R| pasta_celulosa
    pasta_celulosa -->|R| papel_impresion
    pasta_celulosa -->|R| papel_carton_envases
    pasta_celulosa -->|R| papel_higienico
    residuos_madera --> pellets_madera
    algodon --> desmotado
    desmotado --> fibra_algodon
    desmotado --> semilla_algodon
    fibra_algodon --> hilatura_algodon
    hilatura_algodon --> hilo_algodon
    hilo_algodon --> tejido_algodon
    tejido_algodon --> prendas_algodon
    fibra_algodon -->|R| algodon_absorbente
    semilla_algodon -->|R| aceite_algodon
    nafta_base -->|J02 AND| nafta_automotriz
    bioetanol -->|J02 AND| nafta_automotriz
    gasoil_fosil -->|J03 AND| gasoil
    biodiesel -->|J03 AND| gasoil
    polietileno -->|J04 AND| vasos_cartulina_pe
    papel_carton_envases -->|J04 AND| vasos_cartulina_pe
    fibra_poliester -->|J05 AND| tejido_mixto
    fibra_algodon -->|J05 AND| tejido_mixto
    tejido_mixto --> prendas_mixtas
    harina_soja -->|J06 AND| alimento_balanceado
    maiz -->|J06 AND| alimento_balanceado
    almidon_maiz -->|J07 AND| carton_corrugado
    papel_carton_envases -->|J07 AND| carton_corrugado
    carton_corrugado --> cajas_carton
```

## 10. Tabla maestra de todos los nodos

Cada fila es un registro completo; contiene un único identificador estable, nombre, tipo, orígenes, descripción (15–35 palabras), fuentes, contexto geográfico y observaciones. Las relaciones se registran independientemente en la sección 11. Los IDs no dependen de la posición visual. Los códigos de fuente se resuelven en la sección 15.

| ID | Nombre visible | Tipo | Origen | Descripción educativa | Fuentes | Geografía | Observaciones técnicas |
| --- | --- | --- | --- | --- | --- | --- | --- |
| petroleo | Petróleo | MP | P | Mezcla natural de hidrocarburos extraída de yacimientos subterráneos. Su composición varía y permite obtener combustibles, materiales de pavimentación y materias primas para la industria química. | P02,P12 | AR | Petróleo crudo; no incluye gas natural como raíz. |
| refinacion | Refinación | PR | P | El petróleo se calienta y se separa en fracciones según sus temperaturas de ebullición. Después, distintas operaciones transforman, purifican y mezclan componentes para obtener productos comerciales. | P01,P13 | AR | Incluye destilación, conversión y tratamiento; no es una operación única. |
| nafta_base | Nafta base fósil | MI | P | Mezcla de corrientes livianas de refinería acondicionadas para formular combustible de motores nafteros. Puede recibir componentes oxigenados para cumplir las especificaciones del producto terminado. | P01,X02 | AR-S | Base previa a la mezcla seleccionada; no confundir con nafta petroquímica. |
| gasoil_fosil | Gasoil fósil | MI | P | Fracción combustible obtenida y acondicionada a partir del petróleo. Se utiliza como base para formular gasoil comercial destinado a motores diésel de distintos vehículos. | P01,P02,X02 | AR-S | Base fósil; no equivale siempre a combustible comercial mezclado. |
| asfalto | Asfalto | PE | P | Ligante viscoso procedente de fracciones pesadas del petróleo. Puede combinarse con agregados minerales para construir pavimentos y emplearse en determinados sistemas de impermeabilización. | P02,P01 | I | Ligante asfáltico, no mezcla asfáltica completa. |
| nafta_petroquimica | Nafta petroquímica | MI | P | Corriente de hidrocarburos livianos obtenida en refinerías. Según su composición, puede alimentar procesos que producen olefinas o compuestos aromáticos para fabricar materiales industriales. | P01,P03,P07,P14 | AR | Familia de cortes; craqueo y reformado pueden requerir cortes diferentes. |
| craqueo_vapor | Craqueo con vapor | PR | P | Los hidrocarburos se calientan intensamente en presencia de vapor para romper moléculas grandes. La mezcla resultante se enfría y separa para recuperar distintas olefinas. | P03 | I | No se acredita alimentación con nafta de una planta argentina específica. |
| etileno | Etileno | MI | P | Hidrocarburo gaseoso de dos átomos de carbono que sirve como unidad básica para fabricar polietileno y como precursor de otros productos, entre ellos el etilenglicol. | P03,P04,P06 | I | También se obtiene de etano; ruta petrolera no exclusiva. |
| propileno | Propileno | MI | P | Hidrocarburo gaseoso de tres átomos de carbono que se obtiene por diversas rutas petroquímicas y puede unirse en cadenas largas para formar polipropileno. | P03,P15 | I | También puede provenir del craqueo catalítico u otras rutas. |
| polietileno | Polietileno (PE) | MI | P | Familia de plásticos fabricados al unir moléculas de etileno. Las diferencias entre sus grados permiten producir películas flexibles, envases rígidos y recubrimientos protectores. | P04,P15,P16 | AR-S | LDPE, LLDPE y HDPE no son intercambiables sin comprobar grado. Ecoplas registra capacidad local histórica (2017); no confirma la ruta de alimentación ni la operación actual. |
| polipropileno | Polipropileno (PP) | MI | P | Plástico obtenido al unir moléculas de propileno. Es ligero y puede moldearse en objetos resistentes, incluidos recipientes de uso doméstico y diversas piezas industriales. | P04,P05,P15,P16 | AR-S | Usar grado apto para la aplicación. Ecoplas registra capacidad local histórica (2017); no confirma la ruta de alimentación ni la operación actual. |
| bolsas_pe | Bolsas de polietileno | PE | P | Bolsas flexibles obtenidas al formar películas de polietileno y luego cortarlas y sellarlas. Sus propiedades dependen del tipo de resina y del espesor. | P04,P15 | I | No todas las bolsas son de PE. |
| recipientes_pp | Recipientes de polipropileno | PE | P | Envases moldeados a partir de polipropileno fundido. Algunos grados cumplen requisitos para estar en contacto con alimentos y permiten fabricar recipientes reutilizables o descartables. | P05,P15 | I | La aptitud alimentaria depende de formulación y regulación. |
| etilenglicol | Etilenglicol (MEG) | MI | P | Líquido industrial que suele producirse oxidando etileno y haciendo reaccionar el óxido resultante con agua. Es uno de los componentes químicos necesarios para fabricar PET. | P06,P09 | I | MEG, no mezcla indiscriminada de glicoles. |
| paraxileno | Paraxileno | MI | P | Compuesto aromático recuperado de corrientes petroquímicas ricas en xilenos. Su separación selectiva permite obtener una materia prima utilizada en la fabricación de ácido tereftálico. | P07,P08 | I | No se acredita aquí producción local de paraxileno puro. |
| acido_tereftalico | Ácido tereftálico purificado (PTA) | MI | P | Compuesto obtenido por oxidación del paraxileno y posterior purificación. Reacciona con etilenglicol para formar las cadenas características del tereftalato de polietileno, conocido como PET. | P08,P09 | I | PTA requiere calidad de polimerización. |
| pet | PET | MI | P | Poliéster termoplástico producido por reacciones entre etilenglicol y ácido tereftálico purificado. Sus diferentes grados se emplean para fabricar botellas, películas y fibras textiles. | P09,P10,P16 | AR-S | Ruta PTA+MEG; alternativa DMT no desplegada. Grados botella y fibra distintos. Ecoplas registra capacidad local histórica (2017); no confirma la ruta de alimentación ni la operación actual. |
| botellas_pet | Botellas de PET | PE | P | Envases obtenidos al moldear preformas de PET y expandirlas dentro de moldes. Se utilizan frecuentemente para envasar agua, bebidas y otros productos compatibles. | P10,P11 | I | Tapas y etiquetas no son necesariamente PET. |
| fibra_poliester | Fibra de poliéster | MI | P | Fibra sintética obtenida al hilar PET fundido de grado textil y orientar sus filamentos. Puede procesarse en hilos y combinarse con fibras naturales. | P09,A10 | I | Para mezcla íntima con algodón, usar fibra corta compatible. |
| prendas_poliester | Prendas de poliéster | PE | P | Ropa fabricada con tejidos de poliéster, obtenidos mediante hilatura o preparación de filamentos, tejido, acabado y confección. Suele ofrecer resistencia y secado relativamente rápido. | P09,A04,A05 | I | Prenda cuya fibra principal es poliéster; no implica exclusividad de accesorios. |
| soja | Soja | MP | S | Semilla oleaginosa rica en proteínas y aceite, cultivada en Argentina. Puede procesarse para obtener alimentos, ingredientes de alimentación animal, combustibles y otros materiales industriales. | S01,S10,X03 | AR | Grano; no harina desgrasada ni aceite. |
| extraccion_soja | Extracción de aceite de soja | PR | S | Los granos se limpian, preparan y laminan para liberar su aceite mediante prensado o extracción con solvente. El material sólido restante se acondiciona como harina. | S01,S02 | AR-S | Ruta industrial seleccionada por solvente; prensado es alternativa, no requisito simultáneo. |
| aceite_crudo_soja | Aceite crudo de soja | MI | S | Aceite separado de los granos mediante extracción. Contiene triglicéridos y componentes menores que deben retirarse o acondicionarse según su destino alimentario, químico o energético. | S01,S03 | AR-S | Antes de desgomado; no apto automáticamente para consumo ni biodiésel. |
| aceite_soja | Aceite refinado de soja | PE | S | Aceite vegetal acondicionado para consumo mediante eliminación de gomas, impurezas, pigmentos y olores. Se utiliza en preparaciones culinarias y como ingrediente de alimentos elaborados. | S01,S02,S03 | AR-S | Grado alimentario; existen otras calidades y refinaciones. |
| harina_soja | Harina de soja para alimentación animal | MI | S | Material rico en proteínas que permanece tras extraer el aceite de soja. Se trata térmicamente y se acondiciona para incorporarlo a raciones de animales. | S01,S02,S11 | AR | No confundir con harina alimentaria humana ni soja cruda molida. |
| lecitina_soja | Lecitina de soja | PE | S | Mezcla de fosfolípidos recuperada durante el desgomado del aceite de soja. Ayuda a estabilizar mezclas y modificar la fluidez de distintos productos alimentarios. | S03,S04 | I | La lecitina alimentaria requiere secado, purificación y especificaciones. |
| transesterificacion | Transesterificación | PR | S | Los triglicéridos de un aceite acondicionado reaccionan con un alcohol en presencia de un catalizador. Se forman ésteres combustibles y glicerol que después se separan. | S05 | AR-S | Ruta con metanol habitual; aceite previamente acondicionado; existen otros alcoholes. |
| biodiesel | Biodiésel | PE | S | Combustible formado por ésteres de ácidos grasos obtenidos a partir de aceites o grasas. Debe purificarse y cumplir especificaciones antes de mezclarse con gasoil. | S05,S10,X02 | AR | No es aceite vegetal sin transformar; producto también insumo. |
| glicerina | Glicerina | MI | S | Compuesto líquido también llamado glicerol, recuperable como coproducto de la producción de biodiésel. Puede destinarse a usos industriales después de eliminar impurezas y acondicionarlo. | S05,S06 | I | La corriente cruda no es apta para cosméticos; se requiere purificación. |
| crema_humectante | Crema humectante con glicerina | PE | S | Preparación cosmética que puede incorporar glicerina purificada para ayudar a retener agua en la piel. Su formulación incluye otros ingredientes y controles de calidad. | S06,S07 | I | Glicerina es un aporte funcional, no el único insumo ni origen de toda crema. |
| extracto_soja | Extracto acuoso de soja | MI | S | Líquido obtenido al hidratar, triturar y extraer componentes de los granos con agua, seguido de separación y calentamiento. Contiene proteínas y otros nutrientes dispersos. | S08,S09 | I | Base sin formular para bebida o tofu; no bebida comercial azucarada. |
| tofu | Tofu | PE | S | Alimento obtenido al coagular las proteínas del extracto de soja caliente y separar parte del líquido. El gel puede prensarse para alcanzar distintas consistencias. | S09 | I | Requiere coagulante apto, por ejemplo sales de calcio o magnesio. |
| bebida_soja | Bebida de soja | PE | S | Bebida vegetal elaborada con extracto de soja acondicionado, homogeneizado y tratado térmicamente. Puede incorporar otros ingredientes según la formulación y debe envasarse de manera higiénica. | S08 | I | No equivale a leche animal ni a base universal para tofu. |
| maiz | Maíz | MP | M | Cereal cultivado en Argentina cuyo grano aporta principalmente almidón, además de proteínas, aceite y fibra. Se aprovecha mediante distintos procesos alimentarios, energéticos e industriales. | M01,M04,X03 | AR | Grano de maíz; no toda variedad sirve igualmente para cada producto. |
| molienda_humeda | Molienda húmeda de maíz | PR | M | Los granos se ablandan por remojo y se muelen en agua. Operaciones de separación recuperan almidón, germen, proteínas y fibra como corrientes aprovechables industrialmente. | M01,M02,M06 | AR | Incluye separación por tamices y densidad; no equivale a molienda seca. |
| almidon_maiz | Almidón de maíz | MI | M | Carbohidrato de reserva del grano, formado por cadenas de glucosa. Se separa mediante molienda húmeda y puede utilizarse como espesante, precursor de azúcares o adhesivo. | M01,M06,M08 | AR | Puede venderse como fécula; se cuenta como intermedio por su función en el grafo. |
| germen_maiz | Germen de maíz | MI | M | Parte del grano que contiene el embrión y concentra buena parte de su aceite. Puede separarse durante la molienda y procesarse para recuperar ese aceite. | M01,M06 | AR | La ruta dibujada es húmeda; también hay germen de molienda seca. |
| aceite_maiz | Aceite de maíz | PE | M | Aceite vegetal obtenido principalmente del germen del maíz. Tras extraerlo y refinarlo para grado alimentario, se comercializa para cocinar y elaborar otros alimentos. | M01,M07 | AR | No se obtiene directamente del almidón. |
| hidrolizado_almidon | Hidrolizado de almidón | MI | M | Mezcla acuosa de azúcares obtenida al romper las cadenas del almidón mediante enzimas u otros tratamientos. Su composición se ajusta al producto que se desea fabricar. | M01,M02,M08 | AR-S | Para fermentación debe ser suficientemente rico en azúcares fermentables; no equivale siempre a glucosa pura. |
| jarabe_glucosa | Jarabe de glucosa | PE | M | Ingrediente dulce y viscoso fabricado al hidrolizar almidón, depurar la solución y concentrarla. Contiene glucosa y otros sacáridos en proporciones que dependen del proceso. | M02,M06,M08 | AR | No es necesariamente jarabe de alta fructosa ni dextrosa pura. |
| fermentacion | Fermentación alcohólica | PR | M | Las levaduras transforman azúcares fermentables en etanol y dióxido de carbono. El líquido resultante se procesa después para recuperar y concentrar el alcohol producido. | M01,M03 | AR-S | Incluye acondicionamiento del medio; destilación se explica en la salida. |
| bioetanol | Bioetanol de maíz | PE | M | Alcohol combustible obtenido al fermentar azúcares del maíz y recuperar el etanol por destilación y deshidratación. Puede incorporarse a la formulación de naftas. | M03,M09,X02 | AR | Grado combustible; no es una bebida ni alcohol farmacéutico por defecto. |
| molienda_seca | Molienda seca de maíz | PR | M | El grano limpio se acondiciona, tritura y clasifica por tamaños sin recurrir a la separación acuosa del almidón. Se obtienen distintas fracciones para alimentos. | M04,M05,M07 | AR | Puede incluir desgerminado; no es el mismo proceso que molienda seca para etanol. |
| semola_maiz | Sémola de maíz | PE | M | Fracción granulada del endospermo obtenida al moler y clasificar el maíz. Es una materia prima para preparaciones como la polenta y distintos alimentos procesados. | M04,M05,M07 | AR | Sémola cruda; polenta instantánea requiere precocción. |
| harina_maiz | Harina de maíz | PE | M | Producto de molienda de partículas finas del grano. Puede utilizarse en preparaciones alimenticias, con características que varían según la variedad y los tratamientos aplicados. | M04,M05,M07 | AR | No es fécula ni harina necesariamente nixtamalizada o precocida. |
| madera | Madera | MP | W | Material de origen vegetal compuesto principalmente por celulosa, hemicelulosas y lignina. Los troncos pueden transformarse en piezas sólidas, tableros, fibras para papel y combustibles. | W01,W03,W08 | AR | Madera de aprovechamiento forestal; no presupone procedencia certificada. |
| aserrado | Aserrado | PR | W | Los troncos se cortan con sierras para obtener tablas y otras piezas. La clasificación y el dimensionado generan también residuos aprovechables, como recortes y aserrín. | W01,W02,W08 | AR | El secado se explica en madera aserrada; residuos son coproductos. |
| madera_aserrada | Madera aserrada | MI | W | Piezas de madera obtenidas al cortar troncos en dimensiones aprovechables. Pueden secarse, clasificarse y mecanizarse para fabricar muebles, componentes constructivos y otros objetos. | W01,W03,W08 | AR | Secado adecuado al uso; no toda pieza sirve para muebles. |
| muebles | Muebles de madera | PE | W | Objetos como mesas o estantes fabricados al cortar, mecanizar y unir piezas de madera o tableros apropiados. Pueden recibir herrajes, adhesivos y acabados protectores. | W07,W08,W01 | AR | Dos rutas alternativas según diseño; no exige ambas materias a la vez. |
| residuos_madera | Residuos de aserradero | MI | W | Aserrín, virutas y recortes generados al procesar madera. Cuando se clasifican y acondicionan adecuadamente pueden aprovecharse en tableros, astillas o combustibles sólidos compactados. | W02,W03 | I | Seleccionar residuos limpios; no todos aptos para pulpa o combustible. |
| astillas_madera | Astillas de madera | MI | W | Pequeños fragmentos producidos al triturar troncos o recortes adecuados. Su tamaño y limpieza se controlan según su destino, como la fabricación de pasta celulósica. | W02,W03,W04 | I | No equiparar aserrín fino, corteza ni madera tratada con astillas para pasta. |
| tablero_particulas | Tablero de partículas | PE | W | Panel fabricado al combinar partículas de madera con un ligante y prensarlas con calor. Se utiliza en muebles y otras aplicaciones según sus características. | W01,W07 | AR | Requiere resina/ligante externo; no equivale a MDF o contrachapado. |
| pasta_celulosa | Pasta celulósica de madera | MI | W | Masa de fibras obtenida al separar componentes de la madera mediante procesos mecánicos o químicos. Puede lavarse, depurarse y acondicionarse según el papel que se fabricará. | W04,W09,W07 | AR-S | Para los productos escogidos se selecciona pasta química o mezcla adecuada; blanqueo según grado. |
| papel_impresion | Papel de impresión | PE | W | Lámina de fibras celulósicas formada sobre una malla, prensada y secada. Puede recibir tratamientos superficiales para mejorar su comportamiento al escribir o imprimir sobre ella. | W04,W07 | AR-S | Pasta y aditivos de grado apropiado; no se deriva del cartón. |
| papel_carton_envases | Papel y cartulina para envases | MI | W | Materiales celulósicos fabricados con fibras acondicionadas para obtener hojas resistentes o estructuras de varias capas. Distintos grados sirven para cartón corrugado o envases recubiertos. | W04,W05,W06 | AR-S | Familia funcional: papeles liner/fluting y cartulina para vasos son grados diferentes, no intercambiables. |
| cajas_carton | Cajas de cartón corrugado | PE | W,M | Embalajes fabricados al cortar, plegar y unir láminas de cartón corrugado. Su estructura de capas planas y onduladas protege productos durante transporte y almacenamiento. | W05,M06 | AR | Origen maíz heredado del adhesivo seleccionado; no todas usan exclusivamente almidón de maíz. |
| papel_higienico | Papel higiénico | PE | W | Producto de papel suave y absorbente obtenido al formar hojas delgadas de pasta celulósica adecuada, secarlas y convertir las bobinas en rollos perforados. | W04,W11 | I | También se fabrica con fibras recicladas; aquí ruta de pasta virgen adecuada. |
| pellets_madera | Pellets de madera | PE | W | Pequeños cilindros de biomasa obtenidos al secar, triturar y compactar residuos de madera adecuados. Se comercializan como combustible sólido para equipos diseñados para utilizarlos. | W02,W03,W08 | AR | No confundir con pellets de plástico ni de harina proteica. |
| algodon | Algodón | MP | A | Cultivo que produce fibras celulósicas alrededor de sus semillas. El algodón cosechado puede separarse en fibra para textiles y semilla con aplicaciones oleaginosas e industriales. | A01,A02,A09 | AR | Algodón bruto con semilla, antes de desmote. |
| desmotado | Desmotado | PR | A | El algodón cosechado pasa por equipos que retiran impurezas y separan mecánicamente las fibras de las semillas. La fibra limpia se acondiciona en fardos. | A01,A11 | AR | Separación física; no es hilatura. |
| fibra_algodon | Fibra de algodón | MI | A | Fibra natural compuesta principalmente por celulosa, separada de las semillas mediante desmotado. Puede hilarse para fabricar tejidos o acondicionarse para producir materiales absorbentes. | A01,A03,A06 | AR | Fibra desmotada no equivale a algodón absorbente purificado. |
| hilatura_algodon | Hilatura de algodón | PR | A | Las fibras se abren, limpian, cardan y estiran para ordenarlas. Mediante torsión u otras técnicas se forman hilos continuos de grosor y resistencia controlados. | A03,A02 | AR | Peinado opcional según calidad; hilatura de algodón puro seleccionada. |
| hilo_algodon | Hilo de algodón | MI | A | Conjunto continuo de fibras de algodón unidas mediante hilatura. Se utiliza en máquinas de tejer para fabricar telas, con características que dependen del título y acabado. | A03,A04 | AR | No equivale a tela ni a hilo mixto. |
| tejido_algodon | Tejido de algodón | MI | A | Tela obtenida al entrecruzar hilos de algodón en telares o formar mallas mediante tejido de punto. Puede teñirse y acabarse antes de la confección. | A04,A05,A02 | AR | Se selecciona tejido de fibra de algodón, no mezcla con poliéster. |
| prendas_algodon | Prendas de algodón | PE | A | Ropa confeccionada al cortar y coser tejidos de algodón previamente acondicionados. Se emplea en remeras, camisas y otras prendas por sus características de tacto y absorción. | A02,A05 | AR | Otros componentes como hilo de costura y botones pueden tener distinto origen. |
| algodon_absorbente | Algodón absorbente | PE | A | Fibra de algodón purificada mediante tratamientos que eliminan ceras e impurezas y mejoran su capacidad de absorber agua. Se presenta en formatos para higiene y cuidado. | A06 | I | No implica esterilidad ni uso clínico sin controles específicos. |
| semilla_algodon | Semilla de algodón | MI | A | Semilla separada durante el desmotado, que contiene aceite y proteínas. Puede acondicionarse para distintos destinos, entre ellos la extracción industrial de aceite de algodón. | A01,A07,A09 | AR | No recomendar consumo crudo; contiene gosipol. |
| aceite_algodon | Aceite refinado de algodón | PE | A | Aceite extraído de las semillas de algodón mediante preparación y separación de la fracción grasa. El refinado adecuado permite controlar impurezas y compuestos como el gosipol. | A07,A08,A09 | AR-S | Evidencia local de aceite; no se confirma grado alimentario de cada planta. |
| nafta_automotriz | Nafta con bioetanol | PE | P,M | Combustible para motores nafteros formulado mezclando componentes petroleros y bioetanol de grado combustible. La mezcla debe satisfacer requisitos de calidad, volatilidad y compatibilidad aplicables. | X01,X02,M09 | AR | Ruta elegida con mezcla directa y bioetanol de maíz; otras rutas y orígenes existen. |
| gasoil | Gasoil con biodiésel | PE | P,S | Combustible para motores diésel formulado con gasoil fósil y biodiésel que cumplen especificaciones. Sus proporciones se determinan según el destino y las normas correspondientes. | X01,X02,S10 | AR | No se fija porcentaje de corte; ruta seleccionada con biodiésel de soja. |
| vasos_cartulina_pe | Vasos de cartulina recubierta | PE | P,W | Vasos formados con cartulina a la que se aplica una capa de polietileno. El recubrimiento limita el paso de líquidos y facilita el sellado. | W06,W10 | I | Ejemplo de dos materiales; pueden existir adhesivos, tintas y recubrimientos alternativos. |
| tejido_mixto | Tejido de algodón y poliéster | MI | P,A | Tela fabricada combinando fibras cortas de algodón y poliéster durante la hilatura y tejiendo el hilo resultante. También existen tejidos que combinan hilos separados. | A10,A03,A04 | I | Se selecciona mezcla íntima; ambas fibras requeridas en esta ruta. |
| prendas_mixtas | Prendas de algodón y poliéster | PE | P,A | Ropa confeccionada con tejidos que combinan algodón y poliéster. La mezcla permite ajustar características como tacto, resistencia, absorción y facilidad de secado de la prenda. | A10,A02 | I | Composición y proporciones dependen del diseño; no se promete rendimiento universal. |
| alimento_balanceado | Alimento balanceado para aves | PE | S,M | Ración formulada con ingredientes como maíz para aportar energía y harina de soja para aportar proteínas. Requiere otros nutrientes y ajustes según las necesidades del animal. | S11 | I | Ejemplo de ración; no fórmula de alimentación ni proporciones prescritas. |
| carton_corrugado | Cartón corrugado | MI | W,M | Material de embalaje formado por papel ondulado entre capas planas. Un adhesivo, frecuentemente preparado con almidón, une las capas y aporta estabilidad a la estructura. | W05,M06 | AR | Ruta de adhesivo de almidón de maíz; papeles liner y fluting adecuados. |

## 11. Tabla maestra de todas las conexiones

Cada fila es una conexión dirigida independiente. Los IDs `e_001` a `e_079` identifican relaciones de esta propuesta; no deben renumerarse por reordenar el documento tras aprobarlo. Las dos entradas de un mismo grupo AND permanecen como registros separados. Las tablas son el registro autoritativo de contenido; los diagramas son sus representaciones.

| ID conexión | Origen (ID) | Destino (ID) | Tipo de relación | Grupo | Explicación técnica | Insumos adicionales / condiciones | Fuentes | Geografía |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| e_001 | petroleo | refinacion | entrada_proceso | - | El crudo acondicionado alimenta destilación y operaciones de conversión y tratamiento de refinería. | Energía, agua de proceso y, según operación, hidrógeno y catalizadores. | P01,P12,P13 | AR |
| e_002 | refinacion | nafta_base | salida_proceso | - | Se combinan corrientes de destilación y conversión, ajustadas mediante tratamiento y formulación de una base fósil. | Otras corrientes de refinería y aditivos según especificación. | P01,X02 | AR-S |
| e_003 | refinacion | gasoil_fosil | salida_proceso | - | Se recuperan destilados medios y corrientes de conversión, se tratan y se formula la base fósil. | Hidrógeno y catalizadores según tratamiento; otras corrientes compatibles. | P01,P02 | AR-S |
| e_004 | refinacion | asfalto | salida_proceso | - | Se seleccionan y acondicionan residuos pesados apropiados, por ejemplo de destilación al vacío. | Crudo y fracción adecuados; acondicionamiento según grado. | P01,P02 | I |
| e_005 | refinacion | nafta_petroquimica | salida_proceso | - | Se recuperan cortes livianos; la composición del corte determina su destino petroquímico. | Separación y tratamiento según uso. | P01,P14 | AR |
| e_006 | nafta_petroquimica | craqueo_vapor | entrada_proceso | - | Una nafta apropiada se vaporiza y alimenta el craqueador; es una ruta distinta de la destinada a aromáticos. | Vapor, energía y equipos de enfriamiento/separación. | P03 | I |
| e_007 | craqueo_vapor | etileno | salida_proceso | - | La ruptura térmica de hidrocarburos y el fraccionamiento posterior permiten recuperar etileno. | Purificación y separación de otras olefinas. | P03 | I |
| e_008 | craqueo_vapor | propileno | salida_proceso | - | El propileno se recupera de la mezcla de productos del craqueo; su rendimiento depende de la alimentación. | Separación y purificación. | P03 | I |
| e_009 | etileno | polietileno | transformacion | - | La polimerización une moléculas de etileno para formar cadenas de PE; condiciones y comonómeros definen el grado. | Iniciadores o catalizadores según tecnología; posibles comonómeros y aditivos. | P04,P15 | I |
| e_010 | propileno | polipropileno | transformacion | - | La polimerización catalítica de propileno genera PP, posteriormente acondicionado para su transformación. | Catalizadores; posibles comonómeros y aditivos. | P04,P15 | I |
| e_011 | polietileno | bolsas_pe | transformacion | - | Se extruye película con resina adecuada, se corta y se sella para formar bolsas. | Aditivos opcionales, grado para película y equipos de conversión. | P04,P15 | I |
| e_012 | polipropileno | recipientes_pp | transformacion | - | Se funde PP y se moldea, por ejemplo mediante inyección, para obtener recipientes. | Grado apto, aditivos y moldes; requisitos alimentarios si corresponde. | P05,P15 | I |
| e_013 | etileno | etilenglicol | ruta_agrupada | - | La oxidación catalítica produce óxido de etileno; su hidratación seguida de separación permite obtener monoetilenglicol. | Oxígeno, agua, catalizador de oxidación, purificación. | P06 | I |
| e_014 | nafta_petroquimica | paraxileno | ruta_agrupada | - | Un corte apto se hidrotrata y reforma catalíticamente; de los aromáticos se recuperan xilenos y se separa el paraxileno selectivamente. | Hidrógeno, catalizadores, separación por adsorción o cristalización; isomerización según instalación. | P01,P07 | I |
| e_015 | paraxileno | acido_tereftalico | transformacion | - | La oxidación del paraxileno genera ácido tereftálico crudo, que se purifica para uso en poliéster. | Oxígeno o aire, solvente y catalizadores; purificación. | P08 | I |
| e_016 | etilenglicol | pet | insumo_conjunto | J01 | El MEG aporta los segmentos glicólicos del PET en la esterificación y policondensación con PTA. | @acido_tereftalico; catalizador y condiciones de reacción y purificación. | P09,P10 | I |
| e_017 | acido_tereftalico | pet | insumo_conjunto | J01 | El PTA aporta los segmentos aromáticos de la cadena de PET; no se polimeriza solo para obtener el PET de esta ruta. | @etilenglicol; catalizador y condiciones de reacción y purificación. | P09,P10 | I |
| e_018 | pet | botellas_pet | ruta_agrupada | - | Se seca resina de grado botella, se inyecta una preforma y se moldea por estirado-soplado. | Resina apropiada, molde, aire y energía; tapa/etiqueta aparte. | P10,P11 | I |
| e_019 | pet | fibra_poliester | transformacion | - | El PET de grado textil se funde, extruye por hileras y estira; para mezcla íntima se corta en fibras discontinuas. | Resina de grado textil, acabados de hilatura y energía. | P09,A10 | I |
| e_020 | fibra_poliester | prendas_poliester | ruta_agrupada | - | Las fibras se hilan o se preparan como filamentos, se convierten en tejidos y se cortan y confeccionan. | Tintes/acabados según diseño, hilo de costura y avíos. | P09,A04,A05 | I |
| e_021 | soja | extraccion_soja | entrada_proceso | - | Se prepara el grano mediante limpieza, descascarado cuando procede, acondicionamiento y laminado. | Solvente como hexano en la vía elegida, energía, recuperación de solvente. | S01,S02 | AR-S |
| e_022 | extraccion_soja | aceite_crudo_soja | salida_proceso | - | Se separa la fracción oleosa de las láminas y se recupera el solvente para obtener aceite crudo. | Solvente y recuperación, filtrado y controles de calidad. | S01,S02 | AR-S |
| e_023 | extraccion_soja | harina_soja | salida_proceso | - | El sólido desgrasado se desolventiza, trata térmicamente y ajusta en tamaño y humedad para uso animal. | Energía y tratamiento térmico; control de factores antinutricionales. | S01,S02,S11 | AR |
| e_024 | aceite_crudo_soja | aceite_soja | ruta_agrupada | - | Desgomado, refinación, decoloración y desodorización eliminan componentes indeseados del aceite para grado comestible. | Agua, auxiliares de refinación, adsorbentes y vapor según ruta. | S01,S02,S03 | AR-S |
| e_025 | aceite_crudo_soja | lecitina_soja | ruta_agrupada | - | Se hidratan y separan fosfolípidos en el desgomado; las gomas se secan y acondicionan como lecitina. | Agua, separación y secado; controles para grado alimentario. | S03,S04 | I |
| e_026 | aceite_crudo_soja | transesterificacion | entrada_proceso | - | El aceite crudo se pretrata (desgomado, control de humedad y acidez) antes de alimentar la transesterificación. | Alcohol, habitualmente metanol, y catalizador; pretratamiento según calidad. | S01,S05 | AR-S |
| e_027 | transesterificacion | biodiesel | salida_proceso | - | Se separan los ésteres de ácidos grasos, se eliminan restos de alcohol y se purifica el combustible. | Alcohol/catalizador en el proceso y purificación hasta especificación. | S05,S10,X02 | AR |
| e_028 | transesterificacion | glicerina | salida_proceso | - | Se separa la fase rica en glicerol que se genera al transformar los triglicéridos; se recupera y acondiciona. | Remoción de metanol, sales y otras impurezas según calidad requerida. | S05,S06 | I |
| e_029 | glicerina | crema_humectante | aporte_insumo | - | Glicerina de grado cosmético se incorpora a una formulación como humectante. | Agua, fase oleosa, emulsificante y conservantes según formulación; purificación previa. | S06,S07 | I |
| e_030 | soja | extracto_soja | ruta_agrupada | - | Se hidratan y muelen granos con agua; la mezcla se filtra o separa y se calienta para obtener una base proteica. | Agua potable, calor y control microbiológico. | S08,S09 | I |
| e_031 | extracto_soja | tofu | ruta_agrupada | - | Se coagulan proteínas del extracto caliente y se escurre/prensa el gel según textura; se acondiciona para venta. | Coagulante alimentario, agua y controles de conservación. | S09 | I |
| e_032 | extracto_soja | bebida_soja | ruta_agrupada | - | Se ajusta y homogeneiza el extracto, se aplica tratamiento térmico y se envasa. | Agua, posibles saborizantes o fortificantes; envase y conservación según proceso. | S08 | I |
| e_033 | maiz | molienda_humeda | entrada_proceso | - | Se limpia y remoja el grano para facilitar la disgregación y separación de componentes. | Agua y agentes de remojo según proceso, energía. | M01,M02,M06 | AR |
| e_034 | molienda_humeda | almidon_maiz | salida_proceso | - | Se separan germen, fibra y proteínas mediante molienda, tamices y separación física; se obtiene suspensión de almidón. | Agua y separación; secado si se comercializa como polvo. | M01,M02,M06 | AR |
| e_035 | molienda_humeda | germen_maiz | salida_proceso | - | Se recupera la fracción germinal por separación de componentes del grano remojado. | Agua, equipos de separación y acondicionamiento. | M01,M06 | AR |
| e_036 | germen_maiz | aceite_maiz | ruta_agrupada | - | Se acondiciona el germen, se extrae su aceite y se refina para uso alimentario. | Prensado/solvente según tecnología, auxiliares de refinado y energía. | M01,M07 | AR-S |
| e_037 | almidon_maiz | hidrolizado_almidon | transformacion | - | La licuefacción y sacarificación rompen enlaces del almidón y forman azúcares en solución; el grado se ajusta al destino. | Agua, enzimas como amilasas/glucoamilasa o vía ácida según proceso. | M01,M02,M08 | AR-S |
| e_038 | hidrolizado_almidon | jarabe_glucosa | transformacion | - | Un hidrolizado de perfil adecuado se filtra, purifica y concentra para obtener jarabe comercial. | Filtración, tratamiento y evaporación; grado alimentario. | M02,M06,M08 | AR |
| e_039 | hidrolizado_almidon | fermentacion | entrada_proceso | - | El hidrolizado rico en azúcares fermentables se acondiciona e inocula para producir alcohol; no requiere jarabe comercial. | Levadura, nutrientes, agua y control de condiciones. | M01,M03 | AR-S |
| e_040 | fermentacion | bioetanol | salida_proceso | - | Se destila la corriente fermentada y se deshidrata el alcohol hasta grado combustible. | Energía, equipos de destilación/deshidratación, especificaciones y eventual desnaturalización. | M03,M09,X02 | AR-S |
| e_041 | maiz | molienda_seca | entrada_proceso | - | Se limpia, acondiciona y muele el grano para clasificar fracciones alimentarias por granulometría. | Equipos de molienda y clasificación; agua de acondicionamiento si corresponde. | M04,M05,M07 | AR |
| e_042 | molienda_seca | semola_maiz | salida_proceso | - | Se recuperan fracciones granulares del endospermo mediante clasificación de tamaños. | Tamices, separación y acondicionamiento. | M04,M05,M07 | AR |
| e_043 | molienda_seca | harina_maiz | salida_proceso | - | Se seleccionan fracciones finas de molienda o se reduce su tamaño adicionalmente. | Molienda fina y tamizado; tratamientos especiales si corresponden. | M04,M05,M07 | AR |
| e_044 | madera | aserrado | entrada_proceso | - | Se descortezan cuando procede y dimensionan troncos adecuados para alimentarlos a equipos de corte. | Equipos de corte, energía y acondicionamiento. | W01,W08 | AR |
| e_045 | aserrado | madera_aserrada | salida_proceso | - | El corte genera piezas dimensionadas que se clasifican y pueden secarse según el uso final. | Energía y secado natural o en cámara. | W01,W03,W08 | AR |
| e_046 | aserrado | residuos_madera | salida_proceso | - | Recortes, virutas y aserrín se generan junto con las piezas principales y pueden segregarse para valorización. | Selección por tamaño, humedad y ausencia de contaminantes. | W02,W03 | I |
| e_047 | madera_aserrada | muebles | ruta_alternativa | A01 | Ruta de muebles de madera maciza mediante mecanizado, ensamblaje y acabado. | Uniones, adhesivos/herrajes y acabados según diseño; no requiere tablero. | W01,W07,W08 | AR-S |
| e_048 | madera | astillas_madera | ruta_alternativa | A02 | Troncos o madera para pulpa se descortezan y astillan directamente. | Astilladora, clasificación y madera apta. | W03,W04 | I |
| e_049 | residuos_madera | astillas_madera | ruta_alternativa | A02 | Recortes gruesos limpios pueden triturarse y clasificarse como astillas de grado adecuado. | No se usa indistintamente todo aserrín ni corteza; clasificación. | W02,W03 | I |
| e_050 | residuos_madera | tablero_particulas | aporte_insumo | - | Se seleccionan partículas de madera, secan, mezclan con ligante y prensan en caliente para formar paneles. | Resina o ligante adecuado, posibles aditivos, calor y presión. | W01,W02,W07 | AR-S |
| e_051 | tablero_particulas | muebles | ruta_alternativa | A01 | Ruta de muebles de tableros mediante corte, canteado, ensamblaje y acabado. | Herrajes, adhesivos, cantos o recubrimientos según diseño; no requiere madera maciza. | W01,W07,W08 | AR-S |
| e_052 | astillas_madera | pasta_celulosa | ruta_agrupada | - | Se seleccionan astillas y se liberan fibras mediante pulpeo; la ruta química elimina parte de la lignina y acondiciona la pasta. | Agua, energía, reactivos de cocción y posible blanqueo; según grado. | W04,W09,W07 | AR-S |
| e_053 | pasta_celulosa | papel_impresion | ruta_agrupada | - | La pasta adecuada se prepara, forma en malla, prensa, seca y eventualmente estuca o calandra. | Agua, cargas/encolantes y posibles otras fibras según grado. | W04,W07 | AR-S |
| e_054 | pasta_celulosa | papel_carton_envases | ruta_agrupada | - | Se forman papeles liner/fluting o cartulinas de grados apropiados en máquinas papeleras; se secan y acondicionan. | Agua, aditivos y posibles fibras recicladas según producto. | W04,W05,W06 | I |
| e_055 | pasta_celulosa | papel_higienico | ruta_agrupada | - | Se prepara pasta de grado tissue, forma y seca una hoja delgada, convierte bobinas por enrollado y perforación. | Agua, energía, aditivos según grado y posible tubo de cartón. | W04,W11 | I |
| e_056 | residuos_madera | pellets_madera | transformacion | - | Se selecciona biomasa apta, tritura, seca, compacta y enfría para producir combustible densificado. | Energía y acondicionamiento de humedad; excluye madera contaminada. | W02,W03,W08 | AR-S |
| e_057 | algodon | desmotado | entrada_proceso | - | El algodón en bruto se limpia y alimenta a equipos que separan mecánicamente fibra y semilla. | Equipos, energía y control de humedad. | A01,A11 | AR |
| e_058 | desmotado | fibra_algodon | salida_proceso | - | La fibra separada se limpia y prensa en fardos para transporte y procesamiento textil. | Limpieza, clasificación y embalaje. | A01,A02,A11 | AR |
| e_059 | desmotado | semilla_algodon | salida_proceso | - | Se recuperan semillas o granos al separar la fibra; su destino industrial depende de la calidad y finalidad. | Limpieza y acondicionamiento. | A01,A09 | AR |
| e_060 | fibra_algodon | hilatura_algodon | entrada_proceso | - | Los fardos se abren y mezclan por calidad, limpian, cardan y preparan para hilar. | Equipos de apertura, cardado, estirado e hilatura; energía. | A03,A02 | AR |
| e_061 | hilatura_algodon | hilo_algodon | salida_proceso | - | Se estiran y unen fibras mediante torsión u otro sistema de hilatura para formar hilo de título definido. | Bobinado, acondicionamiento y controles de calidad. | A03 | AR-S |
| e_062 | hilo_algodon | tejido_algodon | transformacion | - | Los hilos se entrelazan en telar o mediante mallas de punto; se realizan acabados adecuados. | Otros hilos de algodón para urdimbre/trama, posibles encolantes, tintes y acabados. | A04,A05,A02 | AR |
| e_063 | tejido_algodon | prendas_algodon | transformacion | - | Se diseña, corta y cose la tela para obtener prendas, tras acabados apropiados. | Hilo de costura, cierres y otros avíos según diseño. | A02,A05 | AR |
| e_064 | fibra_algodon | algodon_absorbente | ruta_agrupada | - | Se eliminan ceras e impurezas mediante descrudado, lavado y blanqueo; se seca y acondiciona la fibra. | Agua, agentes de lavado/blanqueo; esterilización solo si se requiere y valida. | A06 | I |
| e_065 | semilla_algodon | aceite_algodon | ruta_agrupada | - | Se deslintan y preparan semillas, se descascaran y extrae el aceite; el refinado reduce impurezas y gosipol. | Prensado/solvente, reactivos de refinación, controles de calidad. | A07,A08,A09 | AR-S |
| e_066 | nafta_base | nafta_automotriz | insumo_conjunto | J02 | La base fósil aporta la fracción hidrocarbonada del combustible de mezcla directa seleccionado. | @bioetanol; especificaciones de mezcla, posibles aditivos. | P01,X01,X02 | AR |
| e_067 | bioetanol | nafta_automotriz | insumo_conjunto | J02 | El bioetanol combustible aporta componente oxigenado en la mezcla seleccionada. | @nafta_base; compatibilidad, especificaciones, dosificación y controles. | M09,X01,X02 | AR |
| e_068 | gasoil_fosil | gasoil | insumo_conjunto | J03 | La base fósil aporta la fracción principal de hidrocarburos del gasoil mezclado seleccionado. | @biodiesel; aditivos y especificaciones según destino. | X01,X02 | AR |
| e_069 | biodiesel | gasoil | insumo_conjunto | J03 | Se incorpora biodiésel conforme a especificación para formular el combustible diésel de mezcla. | @gasoil_fosil; dosificación y controles de calidad. | S05,S10,X01,X02 | AR |
| e_070 | polietileno | vasos_cartulina_pe | insumo_conjunto | J04 | El PE de grado para recubrimiento se extruye sobre cartulina; aporta barrera y capacidad de sellado. | @papel_carton_envases; cartulina apta para vasos, calor y equipos de conformado. | W06,W10 | I |
| e_071 | papel_carton_envases | vasos_cartulina_pe | insumo_conjunto | J04 | La cartulina de grado para vasos constituye el sustrato estructural recubierto, cortado y conformado. | @polietileno; posibles tintas y otros materiales según diseño. | W06,W10 | I |
| e_072 | fibra_poliester | tejido_mixto | insumo_conjunto | J05 | Fibras cortas de poliéster se mezclan íntimamente con algodón, se hilan y convierten en tejido. | @fibra_algodon; fibra corta compatible, hilatura y acabado. | A10,A03,A04 | I |
| e_073 | fibra_algodon | tejido_mixto | insumo_conjunto | J05 | La fibra de algodón aporta la fracción natural de la mezcla que se hila antes de tejer. | @fibra_poliester; preparación, hilatura, tejeduría y acabado. | A10,A03,A04 | I |
| e_074 | tejido_mixto | prendas_mixtas | transformacion | - | El tejido mixto se corta y cose para obtener una prenda de la composición seleccionada. | Hilo de costura, avíos y acabados según diseño. | A10,A02 | I |
| e_075 | harina_soja | alimento_balanceado | insumo_conjunto | J06 | La harina de soja tratada aporta proteína en la ración de aves seleccionada. | @maiz; vitaminas, minerales, aminoácidos y demás ingredientes definidos por formulador. | S01,S11 | I |
| e_076 | maiz | alimento_balanceado | insumo_conjunto | J06 | El maíz acondicionado y molido aporta energía a una formulación con harina de soja. | @harina_soja; otros nutrientes, formulación según especie/edad y controles. | S11 | I |
| e_077 | almidon_maiz | carton_corrugado | insumo_conjunto | J07 | El almidón de maíz se formula como adhesivo para unir papeles ondulados y planos de la estructura. | @papel_carton_envases; agua y aditivos del adhesivo, calor y equipos. | W05,M06 | AR-S |
| e_078 | papel_carton_envases | carton_corrugado | insumo_conjunto | J07 | Papeles liner y fluting de grados adecuados se ondulan y unen con adhesivo de almidón. | @almidon_maiz; formulación del adhesivo y calor; papeles de grado apropiado. | W05,M06 | AR-S |
| e_079 | carton_corrugado | cajas_carton | transformacion | - | Las láminas corrugadas se cortan, troquelan, pliegan y unen para formar embalajes. | Adhesivo o grapas según diseño, impresión opcional. | W05,M06 | AR-S |

## 12. Procesos que requieren múltiples insumos

### 12.1. Grupos AND de nodos representados

Todos los miembros de cada grupo son necesarios conjuntamente para la ruta descrita. La presencia de una arista significa «participa en la obtención de», no «produce por sí solo». Los requisitos externos continúan siendo necesarios.

| Grupo | Destino | Entradas obligatorias representadas | Conexiones | Requisitos y observaciones | Fuentes |
| --- | --- | --- | --- | --- | --- |
| J01 | pet | etilenglicol, acido_tereftalico | e_016, e_017 | Esterificación y policondensación; catalizador y condiciones apropiadas. La vía DMT es alternativa fuera del grafo. | P09, P10 |
| J02 | nafta_automotriz | nafta_base, bioetanol | e_066, e_067 | Mezcla directa de base petrolera y bioetanol combustible; especificaciones y aditivos según formulación. | M09, P01, X01, X02 |
| J03 | gasoil | gasoil_fosil, biodiesel | e_068, e_069 | Mezcla de gasoil fósil y biodiésel; especificaciones, aditivos y dosificación. | S05, S10, X01, X02 |
| J04 | vasos_cartulina_pe | polietileno, papel_carton_envases | e_070, e_071 | Extrusión del PE sobre cartulina apta y posterior conformado y sellado; posibles tintas y otros componentes. | W06, W10 |
| J05 | tejido_mixto | fibra_poliester, fibra_algodon | e_072, e_073 | Mezcla de fibras cortas compatibles, hilatura, tejeduría y acabado. | A03, A04, A10 |
| J06 | alimento_balanceado | harina_soja, maiz | e_075, e_076 | Formulación para especie y edad, otros nutrientes y procesamiento; no es una ración completa con solo dos insumos. | S01, S11 |
| J07 | carton_corrugado | almidon_maiz, papel_carton_envases | e_077, e_078 | Papeles liner y fluting de grado adecuado, adhesivo a base de almidón, agua y calor. | M06, W05 |

### 12.2. Grupos OR: rutas alternativas

Las entradas representan vías diferentes hacia un mismo concepto; no son requisitos simultáneos. Que existan muebles híbridos no obliga a combinar todas las vías de esta propuesta.

| Grupo | Destino | Entradas alternativas | Conexiones | Aclaración |
| --- | --- | --- | --- | --- |
| A01 | muebles | madera_aserrada, tablero_particulas | e_047, e_051 | Mueble de madera maciza o de tablero de partículas; ambos pueden emplearse en diseños híbridos, no requeridos aquí. |
| A02 | astillas_madera | madera, residuos_madera | e_048, e_049 | Astillado de troncos adecuados o recuperación de recortes gruesos limpios. |

### 12.3. Requisitos externos relevantes (sin crear nuevas raíces)

Esta matriz resume requisitos que pueden pasar inadvertidos en el grafo. El detalle de cada relación permanece íntegro en la sección 11. Agua, energía, reactivos, catalizadores, solventes, aditivos y equipos no se consideran raíces ni se presupone que provienen de alguna de las cinco materias primas.

| Operación/destino | Requisito externo relevante | Fuente |
| --- | --- | --- |
| Refinación, paraxileno | Hidrógeno según tratamiento, catalizadores, energía y recuperación selectiva. | P01,P07 |
| Etilenglicol | Oxígeno, agua, catalizador; óxido de etileno como intermedio no desplegado. | P06 |
| PTA | Oxígeno/aire, medio de reacción y catalizadores; purificación. | P08 |
| Extracción de aceite | Solvente recuperado o vía alternativa por prensa; pretratamientos y energía. | S01,S02 |
| Transesterificación | Alcohol (normalmente metanol) y catalizador; acondicionamiento del aceite y separación. | S05 |
| Crema humectante | Glicerina cosmética más fase acuosa, oleosa y otros formulantes; no receta. | S06,S07 |
| Tofu | Agua y coagulante alimentario apropiado. | S08,S09 |
| Hidrolizado y bioetanol | Agua, enzimas/auxiliares de hidrólisis; levaduras y nutrientes; destilación y deshidratación. | M01,M03,M11 |
| Tablero de partículas | Ligante/resina, calor y presión. | W01 |
| Pasta/papel | Agua, reactivos y aditivos de acuerdo con grado y proceso. | W04,W09 |
| Algodón absorbente y aceite de algodón | Agentes de limpieza y refinación apropiados; control de contaminantes y gosipol. | A06–A09 |

## 13. Nodos y conexiones compartidas

Se contabilizan ocho nodos de origen múltiple, seis de ellos destinos de una convergencia directa entre materias primas y dos productos descendientes que heredan el origen combinado. No se confunde esta cifra con las aristas individuales de entrada a cada convergencia. El PET es una convergencia interna del petróleo, no un nodo de múltiples materias primas iniciales.

| Nodo compartido (ID) | Orígenes | Mecanismo | Grupo o arista de herencia |
| --- | --- | --- | --- |
| cajas_carton | W,M | Producto descendiente de nodo compartido | e_079 |
| nafta_automotriz | P,M | Convergencia directa | J02 |
| gasoil | P,S | Convergencia directa | J03 |
| vasos_cartulina_pe | P,W | Convergencia directa | J04 |
| tejido_mixto | P,A | Convergencia directa | J05 |
| prendas_mixtas | P,A | Producto descendiente de nodo compartido | e_074 |
| alimento_balanceado | S,M | Convergencia directa | J06 |
| carton_corrugado | W,M | Convergencia directa | J07 |

### Pares de redes y aportes

| Redes | Convergencia | Aporte específico |
| --- | --- | --- |
| Petróleo + maíz | Nafta con bioetanol | Base fósil + bioetanol de maíz (J02). |
| Petróleo + soja | Gasoil con biodiésel | Gasoil fósil + biodiésel de soja (J03). |
| Petróleo + madera | Vasos de cartulina recubierta | PE de recubrimiento + cartulina adecuada (J04). |
| Petróleo + algodón | Tejido mixto y prendas mixtas | Fibras cortas de poliéster y algodón (J05). |
| Soja + maíz | Alimento balanceado para aves | Harina de soja + grano de maíz + otros nutrientes (J06). |
| Maíz + madera | Cartón corrugado y cajas | Adhesivo de almidón + papeles liner/fluting (J07). |

No se obliga a conectar directamente todos los pares de raíces. En particular, no se unifican aceites de soja, maíz y algodón porque son productos de composiciones y grados diferentes. Las bases fósiles y las mezclas comerciales se conservan como conceptos distintos. `papel_carton_envases` es un único nodo de familia con grados diferenciados y `pet` y `polietileno` son familias de grados; esta agrupación es una propuesta editorial revisable.

## 14. Estadísticas del grafo

Los recuentos se calcularon sobre las tablas maestras (no sobre declaraciones repetidas en diagramas individuales). Una conexión es una arista dirigida individual; los grupos AND y OR no son nodos. Se distingue alcance gráfico de disponibilidad lógica de insumos, asumiendo los auxiliares externos disponibles; no es una simulación física.

| Tipo | Cantidad |
| --- | --- |
| MP | 5 |
| PR | 10 |
| MI | 30 |
| PE | 30 |
| Total | 75 |

| Raíz | Nodos de origen exclusivo, incluida raíz | Productos exclusivos | Nodos alcanzables desde raíz, incluidos compartidos |
| --- | --- | --- | --- |
| Petróleo | 20 | 5 | 25 |
| Soja | 13 | 6 | 15 |
| Maíz | 12 | 5 | 16 |
| Madera | 12 | 5 | 15 |
| Algodón | 10 | 3 | 12 |
| Compartidos | 8 | 6 | No sumar a alcanzables por raíz |

| Tipo de conexión | Cantidad |
| --- | --- |
| aporte_insumo | 2 |
| entrada_proceso | 10 |
| insumo_conjunto | 14 |
| ruta_agrupada | 16 |
| ruta_alternativa | 4 |
| salida_proceso | 20 |
| transformacion | 13 |

| Geografía | Nodos | Conexiones |
| --- | --- | --- |
| AR | 34 | 23 |
| AR-S | 15 | 21 |
| I | 26 | 35 |

| Distancia gráfica mínima a alguna raíz (enlaces) | Nodos |
| --- | --- |
| 0 | 5 |
| 1 | 9 |
| 2 | 17 |
| 3 | 20 |
| 4 | 11 |
| 5 | 7 |
| 6 | 5 |
| 7 | 1 |

### Profundidad y recorridos

- **Camino dirigido más largo:** 9 conexiones, 10 nodos. Petróleo → Refinación → Nafta petroquímica → Craqueo con vapor → Etileno → Etilenglicol (MEG) → PET → Fibra de poliéster → Tejido de algodón y poliéster → Prendas de algodón y poliéster. Requiere además la rama de PTA para PET (J01) y fibra de algodón para tejido mixto (J05).
- **Máxima distancia mínima a alguna raíz:** 7 enlaces. Es distinta del camino más largo porque un nodo compartido puede alcanzarse gráficamente desde una raíz más cercana.
- **Capa lógica máxima AND/OR:** 9, considerando raíces en capa 0, máximo de capas de entradas AND y mínimo de entradas OR. No equivale al número real de clics, que depende de la futura implementación y de qué ramas ya estén visibles.

Ejemplos de caminos naturales, con recuento en enlaces (la raíz no cuenta como enlace):

| Camino | Enlaces | Requisito conjunto si aplica |
| --- | --- | --- |
| Petróleo → Refinación → Asfalto | 2 | — |
| Petróleo → Refinación → Nafta petroquímica → Craqueo con vapor → Etileno → Polietileno (PE) → Bolsas de polietileno | 6 | — |
| Petróleo → Refinación → Nafta petroquímica → Craqueo con vapor → Etileno → Etilenglicol (MEG) → PET → Botellas de PET | 7 | J01 (ver §12) |
| Soja → Extracción de aceite de soja → Aceite crudo de soja → Transesterificación → Glicerina → Crema humectante con glicerina | 5 | — |
| Soja → Extracción de aceite de soja → Aceite crudo de soja → Transesterificación → Biodiésel → Gasoil con biodiésel | 5 | J03 (ver §12) |
| Maíz → Molienda húmeda de maíz → Almidón de maíz → Hidrolizado de almidón → Fermentación alcohólica → Bioetanol de maíz → Nafta con bioetanol | 6 | J02 (ver §12) |
| Madera → Aserrado → Residuos de aserradero → Astillas de madera → Pasta celulósica de madera → Papel y cartulina para envases → Cartón corrugado → Cajas de cartón corrugado | 7 | J07 (ver §12) |
| Algodón → Desmotado → Fibra de algodón → Hilatura de algodón → Hilo de algodón → Tejido de algodón → Prendas de algodón | 6 | — |
| Petróleo → Refinación → Nafta petroquímica → Craqueo con vapor → Etileno → Etilenglicol (MEG) → PET → Fibra de poliéster → Tejido de algodón y poliéster → Prendas de algodón y poliéster | 9 | J01 (ver §12), J05 (ver §12) |

### Validación estructural realizada

| Comprobación | Resultado |
| --- | --- |
| IDs de nodos, conexiones y fuentes únicos | Correcto |
| IDs de nodos sin espacios, acentos ni caracteres especiales | Correcto |
| Conexiones sin pares origen-destino duplicados | Correcto |
| Orígenes y destinos existentes | Correcto |
| Referencias a fuentes y a otros nodos existentes | Correcto |
| Descripciones entre 15 y 35 palabras (conteo por separación de espacios) | Correcto |
| Cinco raíces exactamente, sin entradas | Correcto |
| Alcanzabilidad desde la unión de las cinco raíces | 75/75 |
| Orígenes declarados coinciden con alcanzabilidad por raíz | Correcto |
| Grupos AND y OR consistentes por destino; requisitos recíprocos de nodos AND | Correcto |
| Disponibilidad lógica bajo AND/OR, suponiendo insumos externos disponibles | 75/75 |
| Ciclos dirigidos | 0 |
| Diagramas generados a partir de las tablas | Correcto estructuralmente; renderizado Mermaid no comprobado en navegador |

## 15. Fuentes y referencias

Registro de referencias públicas localizadas y consultadas mediante búsqueda web en esta ejecución (9 de diciembre de 2026). Los enlaces directos identifican el material, no garantizan acceso integral futuro. Se citan instituciones, autores cuando se identificaron y revista/editor u organismo responsable en otros casos. Las fuentes sectoriales, patentes y trabajos científicos antiguos documentan mecanismos o casos, no capacidad actual, autorización comercial ni universalidad de una tecnología. La evidencia argentina se utiliza con el alcance indicado en cada fila. No se reproducen cifras productivas, precios ni porcentajes de mezcla vigentes.

| ID | Título | Organismo / autor / publicación | URL directa | Información respaldada |
| --- | --- | --- | --- | --- |
| P01 | Refining crude oil – the refining process | U.S. Energy Information Administration (EIA) | https://www.eia.gov/energyexplained/oil-and-petroleum-products/refining-crude-oil-the-refining-process.php | Destilación, conversión, tratamiento y mezcla. |
| P02 | Refining crude oil – inputs and outputs | EIA | https://www.eia.gov/energyexplained/oil-and-petroleum-products/refining-crude-oil-inputs-and-outputs.php | Crudo, naftas, destilados, asfalto y otros productos. |
| P03 | A Review on the Production of Light Olefins Using Steam Cracking of Hydrocarbons | Energies, 2021 | https://doi.org/10.3390/en14238190 | Craqueo de nafta, etileno y propileno; alternativas de alimentación. |
| P04 | Chemical Safety Training Modules: Plastics | International Training Centre of the ILO | https://training.itcilo.org/actrav_cdrom2/en/osh/kemi/ctm9.htm | Monómeros, PE, PP, aditivos, películas y bolsas. |
| P05 | Permeabilidad al Oxígeno en Envases para Alimentos Fabricados con Polipropileno Mediante Moldeo por Inyección | Revista científica alojada en SciELO Ecuador | https://scielo.senescyt.gob.ec/scielo.php?pid=S1390-01292024000200027&script=sci_arttext | Recipientes de PP obtenidos por inyección. |
| P06 | A comparative study of mono ethylene glycol economic production via different techniques | Scientific Reports, 2024 | https://www.nature.com/articles/s41598-024-77713-y | Oxidación del etileno, hidratación del óxido de etileno, MEG. |
| P07 | Paraxylene: Overview | Material Insights | https://www.materialinsights.org/chemicals/paraxylene/overview/ | Reformado, corrientes aromáticas, separación e isomerización de xilenos. |
| P08 | p-Xylene Oxidation to Terephthalic Acid: New Trends | H. M. Lapa y L. M. D. R. S. Martins, Molecules, 2023 | https://doi.org/10.3390/molecules28041922 | Oxidación y purificación del ácido tereftálico. |
| P09 | Poly (ethylene terephthalate) recycling for high value added textiles | Fashion and Textiles, 2014 | https://doi.org/10.1186/s40691-014-0001-x | PET, esterificación, policondensación, grados textiles y botellas. |
| P10 | Crystallization of Poly(ethylene terephthalate): A Review | Polymers, 2024 | https://www.mdpi.com/2073-4360/16/14/1975 | Aplicaciones de PET en envases y fibras; síntesis. |
| P11 | Plastic Degradation and Its Environmental Implications with Special Reference to Poly(ethylene terephthalate) | Polymers, 2013 | https://www.mdpi.com/2073-4360/5/1/1 | Transformación de PET por extrusión, inyección y soplado. |
| P12 | Producción de Petróleo y Gas | Secretaría de Energía, Argentina | https://www.argentina.gob.ar/economia/energia/hidrocarburos/produccion-de-petroleo-y-gas | Producción primaria nacional. |
| P13 | Elaboración de combustibles | Secretaría de Energía, Datos Argentina | https://www.datos.gob.ar/dataset/energia-elaboracion-combustibles | Actividad de las refinerías argentinas; series de cargas y elaboración. |
| P14 | YPF Química: productos y complejos | YPF Química | https://quimica.ypf.com/ | Petroquímica argentina integrada con refinería, nafta virgen y aromáticos; aplicaciones industriales. |
| P15 | Identification and Recycling of Polyolefins: Case Study of PE and PP | Industrial & Engineering Chemistry Research, ACS | https://pubs.acs.org/iecred/article/65/1/27/5083310 | Polimerización de olefinas, grados de PE/PP y usos. |
| S01 | Overview of the soybean process in the crushing industry | OCL, 2020 | https://doi.org/10.1051/ocl/2020047 | Preparación, extracción, harina, desgomado y lecitina. |
| S02 | Soybean Processing: Operations | National Oilseed Processors Association (NOPA) | https://www.nopa.org/soybean-processing-products | Flujo industrial de aceite, harina, lecitina, biodiésel y glicerina. |
| S03 | Introduction to Degumming | American Oil Chemists’ Society (AOCS) | https://www.aocs.org/resource/introduction-to-degumming/ | Hidratación y separación de gomas; lecitina. |
| S04 | Emulsions: making oil and water mix | AOCS | https://www.aocs.org/resource/emulsions-making-oil-and-water-mix/ | Función emulsificante de la lecitina de soja. |
| S05 | Biodiesel Production and Distribution | U.S. Department of Energy, AFDC | https://afdc.energy.gov/fuels/biodiesel-production | Aceites, alcohol, catalizador, ésteres y glicerol. |
| S06 | Safety Assessment of Glycerin as Used in Cosmetics | Cosmetic Ingredient Review, registro PubMed | https://pubmed.ncbi.nlm.nih.gov/31840548/ | Glicerina de calidad cosmética, función humectante. |
| S07 | The influence of a cream containing 20% glycerin and its vehicle on skin barrier properties | International Journal of Cosmetic Science, registro PubMed | https://pubmed.ncbi.nlm.nih.gov/18498456/ | Uso de glicerina en cremas, no implica fórmula completa. |
| S08 | Technology of production of edible flours and protein products from soybeans, chapter 8 | FAO | https://www.fao.org/4/t0532e/t0532e09.htm | Extracción acuosa y acondicionamiento de bebidas de soja; variantes. |
| S09 | Tofu – Food Source Information | Colorado State University | https://www.chhs.colostate.edu/fsi/food-articles/complex-food/tofu/ | Preparación de extracto, coagulación, prensado y envasado. |
| S10 | Indicadores de bioeconomía: soja y biodiésel | Secretaría de Agricultura, Ganadería y Pesca, Argentina | https://www.magyp.gob.ar/sitio/areas/observatorio_bioeconomia/indicadores/06/index.php | Cadena nacional soja, harinas, aceites y biodiésel. |
| S11 | Tips for Feeding Poultry Wisely | South Dakota State University Extension | https://extension.sdstate.edu/tips-feeding-poultry-wisely | Ejemplo de raciones con maíz y harina de soja; otros nutrientes. |
| M01 | Frequently Asked Questions | Corn Refiners Association | https://corn.org/about-cra/faq/ | Molienda húmeda, fracciones, hidrólisis y fermentación. |
| M02 | Product Safety and Quality | Corn Refiners Association | https://corn.org/policies/product-safety-quality/ | Separación por remojo; jarabes, enzimas y grados alimentarios. |
| M03 | OSHA Technical Manual, Section IV, Chapter 5 | OSHA | https://www.osha.gov/otm/section-4-safety-hazards/chapter-5 | Producción de etanol por rutas húmeda y seca; fermentación, destilación y coproductos. |
| M04 | Maize in human nutrition – Processing of whole maize | FAO | https://www.fao.org/4/t0395e/t0395e05.htm | Molienda seca y húmeda; sémola y harina. |
| M05 | Processing maize flour and corn meal food products | Annals of the New York Academy of Sciences | https://doi.org/10.1111/nyas.12299 | Fracciones de molienda seca y distintas harinas. |
| M06 | Arcor/Ingredion: la conformación de Ingrear fue subordinada al cumplimiento de medidas estructurales y conductuales | Comisión Nacional de Defensa de la Competencia, Argentina | https://www.argentina.gob.ar/node/440892 | Producción local de almidón, glucosa, jarabes, aceite, germen y adhesivos; cartón corrugado. |
| M07 | Agronegocios Hoy | Grupo Arcor | https://www.arcor.com/es/agronegocios-hoy | Producción declarada de harina, sémola, almidón, aceite y azúcares en Argentina. |
| M08 | Productos de Maíz | Alimentos Argentinos, Secretaría de Agricultura | https://alimentosargentinos.magyp.gob.ar/contenido/revista/ediciones/32/cadenas/farinaceos_maiz.htm | Hidrólisis parcial para jarabes y productos argentinos de molienda; documento histórico. |
| M09 | Resolución 611/2025 | Ministerio de Economía, Argentina | https://www.argentina.gob.ar/normativa/nacional/resolucion-611-2025-422073/texto | Evidencia documental de bioetanol de maíz destinado a mezcla; no se usan precios ni porcentajes vigentes. |
| M10 | Ingeo Technology | NatureWorks | https://natureworksllc.com/technologies-and-products/ingeo-technology | Ruta comercial internacional de almidón a ácido láctico, lactida y PLA; V2. |
| W01 | Descriptions of manufacturing processes | FAO | https://www.fao.org/4/t0269e/t0269e03.htm | Aserrado, madera, tableros y ligantes. |
| W02 | The potential use of wood residues for energy generation | FAO | https://www.fao.org/4/T0269E/t0269e08.htm | Residuos de aserradero, astillas, tableros y pellets. |
| W03 | Classifications and definitions | FAO | https://www.fao.org/4/x2101e/x2101e5c.htm | Madera en rollo, astillas, residuos y productos forestales. |
| W04 | Basics of Paper Manufacturing | Oklahoma State University Extension | https://extension.okstate.edu/fact-sheets/basics-of-paper-manufacturing | Preparación de pasta, formación, prensado y secado del papel; tissue. |
| W05 | Corrugated board production | FEFCO | https://www.fefco.org/node/1588 | Papeles liner y fluting, adhesivo de almidón y conversión a cajas. |
| W06 | Extrusion coating and lamination | Holmen Iggesund, Paperboard Manual | https://www.iggesund.com/insights/paperboard-know-how/paperboard-manual/paperboard-manual-publication/from-forest-to-market/extrusion-coating-and-lamination/ | Recubrimiento de papel/cartulina con PE y otros materiales. |
| W07 | Foresto Industria | INTI, Argentina | https://www.argentina.gob.ar/inti/servicios-inti/foresto-industria | Sectores nacionales de celulosa/papel, tableros y muebles. |
| W08 | El mundo del producto – productos forestales y madereros | Cancillería Argentina | https://chamb.cancilleria.gob.ar/es/el-mundo-del-producto-productos-forestales-y-madereros | Cadena nacional, aserrado, tableros, muebles, pellets y envases. |
| W09 | Glossary | Confederation of European Paper Industries (CEPI) | https://sustainability.cepi.org/glossary/ | Pasta, papel/cartón, residuos y biomasa. |
| W10 | A packaging material comprising a polymer coating (AU2022398519A1) | Solicitud de patente, registro Google Patents | https://patents.google.com/patent/AU2022398519A1/en | Ejemplo de vasos de cartulina con recubrimiento y termosellado; evidencia técnica, no prueba de mercado argentino. |
| W11 | Method for manufacturing a tissue paper web and tissue paper web product thus obtained (WO2026068474A1) | Solicitud de patente, registro Google Patents | https://patents.google.com/patent/WO2026068474A1/en | Conversión de bobinas tissue en rollos de papel higiénico; corroboración de operaciones. |
| A01 | Resolución 366/2024 – actividad de desmotadora de algodón | INASE, Argentina | https://www.argentina.gob.ar/normativa/nacional/resoluci%C3%B3n-366-2024-402918/texto | Separación de fibra y semilla; actividad local. |
| A02 | La cadena textil-indumentaria | Fundar, Argentina | https://fund.ar/publicacion/la-cadena-textil-indumentaria/ | Fibra, hilados, tejidos y confección nacionales. |
| A03 | Cotton: From Field to Fabric – Yarn Production | National Cotton Council of America | https://www.cotton.org/pubs/cottoncounts/fieldtofabric/yarn.cfm | Preparación, cardado, estirado e hilatura. |
| A04 | Cotton: From Field to Fabric – Fabric Manufacturing | National Cotton Council of America | https://www.cotton.org/pubs/cottoncounts/fieldtofabric/fabric.cfm | Tejeduría plana y de punto. |
| A05 | Cotton: From Field to Fabric – Cotton Fabrics | National Cotton Council of America | https://www.cotton.org/pubs/cottoncounts/fieldtofabric/fabrics.cfm | Preparación, tintura y acabado de tejidos. |
| A06 | A one bath chemo-enzymatic process for preparation of absorbent cotton | Publicación científica, ScienceDirect | https://www.sciencedirect.com/science/article/pii/S2213020916300659 | Eliminación de ceras e impurezas para algodón absorbente. |
| A07 | Cotton: From Field to Fabric – Cottonseed | National Cotton Council of America | https://www.cotton.org/pubs/cottoncounts/fieldtofabric/cottonseed.cfm?renderforprint=1 | Deslintado, descascarado y extracción de aceite de semilla. |
| A08 | Cottonseed Oil | PubChem, National Library of Medicine | https://pubchem.ncbi.nlm.nih.gov/compound/Cottonseed-Oil | Aceite refinado y control de gosipol. |
| A09 | Algodón – semillas destino industrial | Datos Argentina, Agroindustria | https://www.datos.gob.ar/dataset/agroindustria-algodon---semillas-destino-industrial | Destino industrial de semilla de algodón; aceite y subproductos nacionales. |
| A10 | Towards polycotton waste valorisation: depolymerisation of cotton to glucose with polyester preservation | RSC Sustainability, 2025 | https://pubs.rsc.org/en/content/articlehtml/2025/su/d5su00230c | Mezcla de algodón y poliéster por hilatura o combinación de hilos en tejido. |
| A11 | SEMILLA SEGURA: una forma de control sobre OVGM no autorizados en semilla de algodón | INASE, Argentina | https://www.argentina.gob.ar/node/302560 | Desmote y deslintado; linter como candidato V2. |
| X01 | Ley 27.640 – Biocombustibles | Congreso de la Nación Argentina | https://www.argentina.gob.ar/normativa/nacional/ley-27640-352587/texto | Marco documentado de mezcla de bioetanol con nafta y biodiésel con gasoil; texto original. |
| X02 | Resolución 689/2022, texto actualizado | Ministerio de Economía, Argentina | https://www.argentina.gob.ar/normativa/nacional/resoluci%C3%B3n-689-2022-372895/actualizacion | Definiciones, requisitos de calidad y mezclas; sin fijar porcentajes. |
| X03 | La producción de granos alcanzó una cosecha récord que superó las 163 millones de toneladas en la campaña 2025/26 | Secretaría de Agricultura, Argentina | https://www.argentina.gob.ar/noticias/la-produccion-de-granos-alcanzo-una-cosecha-record-que-supero-las-163-millones-de-toneladas | Existencia de producción de soja y maíz; no se reproducen cifras. |
| X04 | Evolución de la molienda mensual de granos oleaginosos, producción de aceites, pellets y expellers | Secretaría de Agricultura, Argentina | https://magyp.gob.ar/sitio/areas/ss_mercados_agropecuarios/areas/granos/_archivos/000058_Estad%C3%ADsticas/000032_Evolucion%20de%20la%20Molienda%20%28Cereales%20y%20Oleaginosas%29/000002_Evoluci%C3%B3n%20de%20la%20Molienda%20Mensual%20-%20Oleaginosas/000002_Evoluci%C3%B3n%20de%20la%20Molienda%20Mensual%20-%20Oleaginosas.php | Molienda y producción oleaginosa argentina (soja y algodón). |
| P16 | Datos de mercado – Productores de materias primas plásticas | Ecoplas, Argentina | https://ecoplas.org.ar/datos-de-mercado/ | Capacidades históricas de PE, PP, PVC, PS y PET (tabla de 2017); no prueba de suministro petrolero ni operación actual. |
| S12 | Technology of production of edible flours and protein products from soybeans | FAO | https://www.fao.org/4/t0532e/t0532e00.htm | Rutas de harinas alimentarias, concentrados, aislados, texturizados y fermentados; V2. |
| M11 | Ethanol Production | U.S. Department of Energy, AFDC | https://afdc.energy.gov/fuels/ethanol-production | Rutas seca y húmeda; coproductos y etanol celulósico; V2. |
| W12 | Dissolving-grade pulp: a sustainable source for fiber production | Wood Science and Technology | https://link.springer.com/article/10.1007/s00226-023-01519-w | Pasta de disolución y fibras regeneradas de celulosa; V2. |

## 16. Información pendiente de verificar

Las rutas V1 cuentan con respaldo documental técnico; quedan límites de evidencia que deben permanecer explícitos en cualquier publicación. No se incorporaron conexiones cuya existencia industrial esencial no pudiera respaldarse. Los siguientes aspectos no están confirmados:

| Tema | Alcance de lo comprobado | Pendiente / cautela |
| --- | --- | --- |
| Trazabilidad petrolera argentina | Extracción/refinación y petroquímica nacional; capacidad histórica de polímeros [P12–P16]. | Cadena específica nafta → etileno/propileno → MEG/PTA/PET y transformación en producto de una planta nacional. No asumir que PE argentino procede de nafta y no de gas. |
| Aromáticos | Ruta de reformado y recuperación de paraxileno técnicamente documentada [P07–P08]. | Producción local de paraxileno puro y PTA no comprobada. |
| Soja | Industria aceitera y biodiésel locales [S10,X04]. | Planta/grado local de lecitina, glicerina cosmética, crema, tofu y bebida no verificados individualmente. |
| Maíz | Molienda, derivados y bioetanol de maíz documentados localmente [M06–M09]. | La variante exacta de etanol a partir de hidrolizado de molienda húmeda no acreditada en una planta nacional; ruta seca frecuente a nivel internacional [M11]. |
| Madera | Aserrado, tableros, muebles, papel y pellets nacionales [W07–W08]. | Grados específicos de pasta, papel tissue, cartulina para vasos y origen local del almidón adhesivo usado por cada planta. |
| Algodón | Desmote, hilatura, tejido, confección y uso aceitero [A01,A02,A09]. | Planta argentina y grado particular de algodón absorbente, aceite alimentario refinado y tejido mixto por la vía elegida. |
| Mezclas de combustibles | Marco documentado de mezclas [X01,X02,M09]. | Porcentajes vigentes, exenciones, categorías y actualizaciones regulatorias no revisados exhaustivamente; no se publican cifras ni obligatoriedad actual. |
| Familias de materiales | Aplicaciones industriales de grados diferentes verificadas [P09,P15,W05,W06]. | Decidir si una futura edición necesita separar PE/PET por grado y papeles de envases por aplicación; no asumir intercambiabilidad. |
| Fuentes | Títulos, URLs y referencias registradas; extractos accesibles revisados. | Comprobación página por página y de accesibilidad en publicación, datos de autoría completos si CONTROL los exige, revisión experta independiente. |
| Diagramas | Aristas y declaraciones generadas desde tablas. | Inspeccionar renderizado Mermaid y legibilidad; no se realizó prueba gráfica en navegador. |
| Multimedia | Fuera del alcance autorizado. | Selección, licencias y atribución pendientes. |

## 17. Ramificaciones descartadas o reservadas para futuras versiones

**FUTURO — banco de candidatos**, no forma parte del grafo ni de las estadísticas. Las rutas resumidas indican oportunidades documentadas; antes de incorporarlas debe definirse una cadena completa y validar cada arista, grados, insumos y evidencia nacional. Los candidatos más generales se señalan como preliminares. Se priorizó la V1 compacta, no una exclusión por inviabilidad industrial.

| Materia prima | Ruta o candidato | Valor educativo / motivo de reserva | Evidencia / estado |
| --- | --- | --- | --- |
| Petróleo | Refinación → queroseno → combustible de aviación; GLP; lubricantes; ceras y coque | Más productos de refinería; se eligió contraste con petroquímica. | P02; familias documentadas; verificar acondicionamiento por grado. |
| Petróleo | Olefinas/aromáticos → otros polímeros (PVC, PS), elastómeros y cauchos → tuberías, envases, neumáticos | Nuevos polímeros y formulaciones; requieren cloro, estireno o butadieno según rama y otros insumos. | P04,P14,P16; candidatos preliminares, no cadena completa. |
| Petróleo | Aromáticos/otros intermedios → resinas, solventes, pinturas y detergentes | Química cotidiana más diversa; evitar fórmulas engañosas de un solo insumo. | P04,P14; verificación de mecanismos específicos pendiente. |
| Petróleo | Etileno → óxido de etileno → glicoles / otros derivados; PET usado → reciclado | Explicitar etapas y circularidad; se mantiene V1 sin ciclos. | P06,P09,P10; rutas documentadas, selección de reciclado pendiente. |
| Soja | Láminas desgrasadas de grado alimentario → harina alimentaria → concentrado/aislado → proteína texturizada | Alimentos proteicos; distinguir del grado animal y no convertir harina forrajera directamente. | S12; ruta documentada. |
| Soja | Semilla/extracto → okara; fermentación → tempeh, miso, salsa | Coproductos y biotecnología alimentaria; ingredientes y microorganismos específicos. | S08,S12; familias documentadas. |
| Soja | Aceite → más derivados oleoquímicos, formulaciones y emulsificantes | Aprovechar glicerol y lecitina; añadir química y productos con insumos externos. | S02,S04,S05; ramas específicas preliminares. |
| Maíz | Molienda húmeda → gluten feed, gluten meal; molienda para etanol → burlanda/DDGS y CO₂ | Coproductos y aprovechamiento integral; no confundir coproductos de rutas húmeda y seca. | M01,M03,M06,M11; documentado. |
| Maíz | Almidón → maltodextrina, dextrosa, jarabe de alta fructosa | Transformaciones enzimáticas y usos alimentarios; grado de hidrólisis y conversión diferentes. | M01,M02,M06; documentado. |
| Maíz | Sémola → polenta precocida; fracciones → alimentos de desayuno | Ampliar variedad de alimentos; requiere procesos adicionales por producto. | M04,M05; candidatos, pasos particulares por verificar. |
| Maíz | Hidrolizado → fermentación láctica → ácido láctico → lactida → PLA → envases | Ruta industrial comercial alternativa a polímeros fósiles; compostabilidad depende de condiciones. | M10; documentado internacionalmente; sin evidencia nacional de cadena completa. |
| Maíz | Molienda seca para alcohol → sacarificación → fermentación → bioetanol | Ruta alternativa natural al mismo bioetanol; sería un grupo OR, no la harina alimentaria. | M03,M11; documentado. |
| Madera | Troncos → chapa → contrachapado/terciado; partículas/fibras → otros tableros | Comparar laminados, fibras y partículas; requieren ligantes adecuados. | W01,W07,W09; familias documentadas. |
| Madera | Madera aserrada → pallets, aberturas, sistemas constructivos | Objetos familiares y arquitectura; clasificación estructural y tratamientos específicos. | W07,W08; familias documentadas. |
| Madera | Madera → pasta de disolución → viscosa → tejido/prenda | Convergencia futura con fibras textiles; no es la pasta papelera sin más. | W12; ruta documentada internacionalmente. |
| Madera | Biomasa lignocelulósica → pretratamiento/hidrólisis → azúcares → etanol | Ruta potencial alternativa con bioetanol de maíz; más compleja y no acreditada localmente. | M11; documentada técnicamente, condiciones comerciales/locales pendientes. |
| Algodón | Semilla → deslintado → linters → celulosa purificada / derivados | Valorizar fibras cortas; diferenciar fibra textil y pasta de alta pureza. | A07,A11; linters documentados, derivados específicos pendientes. |
| Algodón | Hilo/tejido → denim, toallas, ropa de cama | Diversificar textiles; exige distinguir tejidos, tinturas y acabados. | A04,A05; familias de aplicación, verificación específica pendiente. |
| Algodón | Algodón absorbente → gasas o formatos sanitarios | Distinguir tejido de gasa y algodón no tejido; especificaciones y esterilidad cuando corresponda. | A06; candidato preliminar, no arista directa propuesta. |
| Algodón | Semilla → cascarilla, harina desgrasada y otros subproductos | Aprovechamiento integral; controles de gosipol y especie animal. | A07,A08,A09; destino y seguridad específicos pendientes. |
| Conexión futura | Aceites de maíz/algodón → biodiésel (alternativas a soja) | Posible convergencia OR de aceites acondicionados; no unificar aceites comestibles. | S05; ruta genérica documentada, comprobar materias específicas y viabilidad local. |
| Conexión futura | Almidón de maíz como auxiliar de encolado textil; ligantes de origen soja para tableros | Nuevas relaciones funcionales; deben documentarse tecnología y formulación concreta. | Preliminar; no incorporado ni considerado verificado. |

## 18. Observaciones y recomendaciones para CONTROL

1. **Revisar el catálogo como propuesta, no como aprobación.** La red tiene el tamaño previsto, pero el criterio principal sigue siendo educativo. Se conservaron las ramas petroleras anteriores y se añadieron las otras cuatro redes. Se cambiaron los conceptos `nafta_automotriz` y `gasoil` de salidas exclusivamente petroleras a mezclas compartidas, reservando IDs nuevos para las bases `nafta_base` y `gasoil_fosil`. Es una corrección de la propuesta inicial, no una migración de datos ya publicada.
2. **Mantener semántica explícita.** Las aristas de grupos J deben comunicar que ambas entradas son necesarias; las de grupos A que son alternativas. La navegación puede seguir siendo libre: descubrir un producto desde un único insumo no debe afirmar que ese insumo basta. No es una propuesta de bloquear al usuario hasta encontrar todos los insumos. La presentación de esta distinción corresponde a CONTROL/DISEÑO.
3. **Conservar grados y requisitos.** PE, PET, pasta celulósica y papeles/cartulina para envases agrupan grados por economía editorial. En particular, si CONTROL considera demasiado amplia la agrupación de papeles de envases, separar liner/fluting y cartulina para vasos añadiría un nodo neto y requeriría modificar las conexiones J04/J07. Sería preferible recortar una rama menor antes que insinuar equivalencia física. No se modifica la V1 sin aprobación.
4. **Transferencia posterior a datos.** Las tablas contienen IDs, registros independientes, fuentes y grupos; permiten transcribir sin repetir la investigación básica. Los códigos de geografía y relación son convenciones de contenido propuestas, no esquema de implementación aprobado. Los IDs son estables dentro de esta propuesta; tras aprobación no renumerar ni reutilizar los eliminados sin revisión.
5. **Precisión geográfica.** La raíz es argentina; cada relación puede describir una tecnología internacional. Evitar etiquetas de fabricación local o trazabilidad en nodos AR-S/I. Revalidar referencias, particularmente leyes, capacidad histórica y grados específicos, antes de publicación si se desea afirmar situación actual.
6. **Pruebas efectuadas y límites.** Se comprobó estructura y consistencia de las tablas; no se desarrolló código de la aplicación, no se eligió tecnología, no se probaron diagramas en navegador y no se hizo auditoría de plantas o revisión científica externa. Las fuentes respaldan mecanismos y aplicaciones, con limitaciones consignadas en la sección 16. Las relaciones agrupadas son síntesis explicativas, no instrucciones de fabricación.
7. **Siguiente decisión de CONTROL:** revisar y aprobar (o corregir) las redes, los grupos de insumos y la selección de productos. A partir de esa revisión puede acordarse el modelo de datos y la conversión posterior. La selección multimedia continúa aplazada por instrucción expresa.

**Cierre de INFO:** propuesta de contenido integrada y validada estructuralmente; pendiente de revisión y aprobación formal. No se modificó `PRIMARG_MASTER.md` ni se implementó ningún componente de la aplicación.

