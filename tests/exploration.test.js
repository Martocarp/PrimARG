import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import {
  explore, indexGraph, initialExploration, neighborsOf, nodeDiameter, visibleEdges,
} from '../src/utils/exploration.js';
import { relationContext } from '../src/utils/relations.js';

const graph = JSON.parse(await readFile(new URL('../src/data/graph.json', import.meta.url), 'utf8'));
const layout = JSON.parse(await readFile(new URL('../src/data/layout.json', import.meta.url), 'utf8'));
const index = indexGraph(graph);
const initial = () => initialExploration(index);
const select = (state, id, viewport) => explore(state, { type: 'select', id, viewport }, index);
const follow = (ids) => ids.reduce((state, id) => select(state, id), initial());
const pathToMeg = ['petroleo', 'refinacion', 'nafta_petroquimica', 'craqueo_vapor', 'etileno', 'etilenglicol'];

test('inicio con cinco raíces y expansión de exactamente un salto', () => {
  assert.deepEqual([...initial().visible], graph.rootIds);
  assert.equal(initial().selectedId, null);
  assert.deepEqual(visibleEdges(index, initial().visible), []);
  const state = select(initial(), 'petroleo');
  assert.deepEqual([...state.visible], [...graph.rootIds, 'refinacion']);
  assert.deepEqual([...state.expanded], ['petroleo']);
  const hiddenPet = initial();
  assert.equal(select(hiddenPet, 'pet'), hiddenPet);
});

test('PET aparece desde MEG y al seleccionarlo revela PTA y sus salidas inmediatas', () => {
  const fromMeg = follow(pathToMeg);
  assert.ok(fromMeg.visible.has('pet'));
  assert.ok(!fromMeg.visible.has('acido_tereftalico'));
  assert.deepEqual(visibleEdges(index, fromMeg.visible).filter(({ target }) => target === 'pet').map(({ source }) => source), ['etilenglicol']);
  assert.deepEqual(relationContext(index, 'pet')[0], {
    id: 'J01', label: 'Insumos conjuntos (AND)',
    text: 'Se requieren Etilenglicol (MEG) + Ácido tereftálico purificado (PTA) en esta ruta.',
  });
  const fromPet = select(fromMeg, 'pet');
  assert.deepEqual([...fromPet.visible].filter((id) => !fromMeg.visible.has(id)),
    ['acido_tereftalico', 'botellas_pet', 'fibra_poliester']);
  assert.deepEqual(visibleEdges(index, fromPet.visible).filter(({ target }) => target === 'pet').map(({ source }) => source),
    ['etilenglicol', 'acido_tereftalico']);
});

test('un nodo compartido conserva el origen activo y permite llegar a otra rama', () => {
  const fromCotton = follow(['algodon', 'desmotado', 'fibra_algodon', 'tejido_mixto']);
  assert.deepEqual(fromCotton.activeOrigins, ['A']);
  assert.ok(fromCotton.visible.has('fibra_poliester'));
  assert.ok(fromCotton.visible.has('prendas_mixtas'));
  const polyester = select(fromCotton, 'fibra_poliester');
  assert.deepEqual(polyester.activeOrigins, ['P']);
  assert.ok(polyester.visible.has('pet'));
  const corn = select(polyester, 'maiz');
  assert.deepEqual(corn.activeOrigins, ['M']);
  assert.ok(corn.visible.has('tejido_mixto'));
  assert.ok(corn.visible.has('fibra_poliester'));
  assert.deepEqual([...corn.visible].filter((id) => id === 'tejido_mixto'), ['tejido_mixto']);
});

test('atrás restaura cámara y contexto sin expandir de nuevo ni descartar descubrimientos', () => {
  const camera = { x: 32, y: -14, zoom: 1.6 };
  const state = select(select(initial(), 'madera'), 'astillas_madera', camera);
  const back = explore(state, { type: 'back' }, index);
  assert.equal(back.selectedId, 'madera');
  assert.deepEqual(back.activeOrigins, ['W']);
  assert.deepEqual(back.camera, { kind: 'restore', viewport: camera });
  assert.equal(back.visible, state.visible);
  assert.equal(back.expanded, state.expanded);
  const again = select(back, 'astillas_madera');
  assert.equal(again.visible, state.visible);
  assert.equal(again.expanded, state.expanded);
  assert.deepEqual(visibleEdges(index, back.visible), visibleEdges(index, state.visible));
});

test('vista general y segunda pulsación de una raíz conservan nodos y conexiones', () => {
  const state = follow(['soja', 'extraccion_soja', 'maiz']);
  for (const overview of [select(state, 'maiz'), explore(state, { type: 'overview' }, index)]) {
    assert.equal(overview.selectedId, null);
    assert.deepEqual(overview.activeOrigins, []);
    assert.equal(overview.visible, state.visible);
    assert.equal(overview.expanded, state.expanded);
    assert.deepEqual(visibleEdges(index, overview.visible), visibleEdges(index, state.visible));
    assert.equal(explore(overview, { type: 'back' }, index).selectedId, 'maiz');
  }
});

test('los ocho nodos compartidos, 75 nodos y 79 conexiones aparecen una sola vez', () => {
  let state = initial();
  const queue = [...state.visible];
  for (let step = 0; step < queue.length; step += 1) {
    const before = state.visible;
    state = select(state, queue[step]);
    for (const visible of state.visible) {
      if (!before.has(visible)) queue.push(visible);
    }
  }
  assert.equal(state.visible.size, 75);
  assert.equal(state.expanded.size, 75);
  assert.equal(visibleEdges(index, state.visible).length, 79);
  assert.equal(new Set(visibleEdges(index, state.visible).map(({ id }) => id)).size, 79);
  assert.deepEqual(graph.nodes.filter(({ origins }) => origins.length > 1).map(({ id }) => id).sort(), [
    'alimento_balanceado', 'cajas_carton', 'carton_corrugado', 'gasoil',
    'nafta_automotriz', 'prendas_mixtas', 'tejido_mixto', 'vasos_cartulina_pe',
  ]);
});

test('profundidad dirigida común y una posición finita y única por ID', () => {
  assert.deepEqual(Object.keys(layout).sort(), graph.nodes.map(({ id }) => id).sort());
  assert.equal(new Set(Object.values(layout).map(({ x, y }) => `${x},${y}`)).size, 75);
  assert.ok(Object.values(layout).every(({ x, y }) => Number.isFinite(x) && Number.isFinite(y)));
  const byDepth = Array.from({ length: 8 }, (_, depth) => [...index.depths.values()].filter((d) => d === depth).length);
  assert.deepEqual(byDepth, [5, 9, 17, 20, 11, 7, 5, 1]);
  assert.deepEqual([0, 1, 2, 3, 4, 7].map(nodeDiameter), [128, 100, 80, 64, 52, 52]);
  assert.equal(index.depths.get('astillas_madera'), 1);
  assert.deepEqual(neighborsOf(index, 'astillas_madera'), ['madera', 'residuos_madera', 'pasta_celulosa']);
});

test('las alternativas, los procesos agrupados y los aportes parciales conservan texto propio', () => {
  assert.deepEqual(relationContext(index, 'muebles')[0], {
    id: 'A01', label: 'Rutas alternativas (OR)', text: 'Madera aserrada o Tablero de partículas',
  });
  const partial = relationContext(index, 'crema_humectante')[0];
  assert.equal(partial.label, 'Aporte parcial');
  assert.equal(partial.text, graph.edges.find(({ id }) => id === partial.id).requirements);
  assert.equal(relationContext(index, 'etilenglicol')[0].label, 'Proceso agrupado');
});
