import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';
import { createServer } from 'vite';

const graph = JSON.parse(await readFile(new URL('../src/data/graph.json', import.meta.url), 'utf8'));
const testsDir = fileURLToPath(new URL('.', import.meta.url));
const nodeSelector = '.react-flow__node';
const panSelector = '.react-flow__pane';

function browserPath() {
  const candidates = [process.env.CHROME_PATH];
  if (process.platform === 'win32') {
    for (const location of [process.env.ProgramFiles, process.env['ProgramFiles(x86)'], process.env.LOCALAPPDATA]) {
      if (location) {
        candidates.push(join(location, 'Google/Chrome/Application/chrome.exe'));
        candidates.push(join(location, 'Microsoft/Edge/Application/msedge.exe'));
      }
    }
  } else {
    candidates.push(
      '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
      '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
      '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser',
    );
  }
  const path = candidates.find((candidate) => candidate && existsSync(candidate));
  assert.ok(path, 'Se requiere Chrome, Edge o Chromium. Indicá su ejecutable en CHROME_PATH.');
  return path;
}

async function readViewport(page) {
  return page.$eval('.react-flow__viewport', (element) => {
    const matrix = new DOMMatrix(getComputedStyle(element).transform);
    return { x: matrix.e, y: matrix.f, zoom: matrix.a };
  });
}

async function waitForViewport(page, expected) {
  await page.waitForFunction(({ x, y, zoom }) => {
    const element = document.querySelector('.react-flow__viewport');
    const matrix = new DOMMatrix(getComputedStyle(element).transform);
    return Math.abs(matrix.e - x) < 2 && Math.abs(matrix.f - y) < 2 && Math.abs(matrix.a - zoom) < 0.005;
  }, { timeout: 5_000 }, expected);
}

async function waitForFraming(page) {
  await page.waitForFunction((selector, count) => {
    const graphBounds = document.querySelector('.graph').getBoundingClientRect();
    const controls = document.querySelector('.react-flow__controls').getBoundingClientRect();
    const figures = [...document.querySelectorAll(`${selector} figure`)];
    return figures.length === count && figures.every((figure) => {
      const box = figure.getBoundingClientRect();
      return box.width > 0 && box.left >= graphBounds.left && box.right <= graphBounds.right
        && box.top >= graphBounds.top && box.bottom <= graphBounds.bottom
        && (box.bottom <= controls.top || box.right <= controls.left);
    });
  }, { timeout: 5_000 }, nodeSelector, graph.rootIds.length);
}

const bubble = (id) => `[data-material="${id}"] button`;
const activeNode = '[data-material][data-active="true"]';
const edgeSelector = '.react-flow__edge';

async function waitForActive(page, id) {
  await page.waitForSelector(`[data-material="${id}"][data-active="true"] .material-detail`, { timeout: 5_000 });
}

async function choose(page, id) {
  // Permite recorrer toda la red aunque un nodo visible esté fuera del encuadre actual.
  await page.$eval(bubble(id), (button) => button.click());
  await waitForActive(page, id);
}

async function visibleIds(page) {
  return page.$$eval(nodeSelector, (elements) => elements.map((element) => element.dataset.id));
}

async function waitForOverview(page) {
  await page.waitForFunction(() => {
    const area = document.querySelector('.graph').getBoundingClientRect();
    const controls = document.querySelector('.react-flow__controls').getBoundingClientRect();
    return !document.querySelector('[data-active="true"]')
      && [...document.querySelectorAll('.material-bubble, .material-name')].every((element) => {
        const box = element.getBoundingClientRect();
        return box.width > 0 && box.left >= area.left - 1 && box.right <= area.right + 1
          && box.top >= area.top - 1 && box.bottom <= controls.top + 3;
      });
  }, { timeout: 5_000 });
}

async function collisions(page, includeDetail = false) {
  return page.evaluate((detail) => {
    const selectors = detail ? '.material-bubble, .material-name, .material-detail' : '.material-bubble, .material-name';
    const elements = [...document.querySelectorAll(selectors)].map((element) => ({
      id: element.closest('[data-material]').dataset.material,
      kind: element.className,
      box: element.getBoundingClientRect(),
    }));
    const zoom = new DOMMatrix(getComputedStyle(document.querySelector('.react-flow__viewport')).transform).a;
    const intersection = (a, b) => {
      const width = Math.min(a.box.right, b.box.right) - Math.max(a.box.left, b.box.left);
      const height = Math.min(a.box.bottom, b.box.bottom) - Math.max(a.box.top, b.box.top);
      return a.id !== b.id && width > zoom && height > zoom ? [`${a.id} (${a.kind}) / ${b.id} (${b.kind})`] : [];
    };
    if (detail) {
      const selection = elements.find(({ kind }) => kind.includes('material-detail'));
      const name = elements.find(({ id, kind }) => id === selection.id && kind === 'material-name');
      return elements.flatMap((element) => [...intersection(selection, element), ...intersection(name, element)]);
    }
    return elements.flatMap((a, index) => elements.slice(index + 1).flatMap((b) => intersection(a, b)));
  }, includeDetail);
}

async function waitForDetailFraming(page) {
  await page.waitForFunction(() => {
    const area = document.querySelector('.graph').getBoundingClientRect();
    const controls = document.querySelector('.react-flow__controls').getBoundingClientRect();
    const focus = document.querySelector('[data-material][data-active="true"]');
    if (!focus) return false;
    return [focus.querySelector('button'), focus.querySelector('figcaption')].every((element) => {
      const box = element.getBoundingClientRect();
      return box.left >= area.left && box.right <= area.right
        && box.top >= area.top && box.bottom <= controls.top + 3;
    });
  }, { timeout: 5_000 });
}

test('PRIMARG en Chromium', { timeout: 150_000 }, async (t) => {
  const executablePath = browserPath();
  const server = await createServer({ server: { host: '127.0.0.1', port: 0, watch: null } });
  t.after(() => server.close());
  await server.listen();
  const address = server.httpServer.address();

  const userDataDir = await mkdtemp(join(testsDir, '.browser-profile-'));
  let browser;
  t.after(async () => {
    await browser?.close();
    await rm(userDataDir, { recursive: true, force: true, maxRetries: 4 });
  });
  browser = await puppeteer.launch({ executablePath, userDataDir, pipe: true });
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.setViewport({ width: 1280, height: 800 });
  const response = await page.goto(`http://127.0.0.1:${address.port}/`, { waitUntil: 'networkidle0' });
  assert.equal(response.status(), 200);

  await t.test('React renderiza los cinco IDs, nombres e imágenes aprobadas del JSON', async () => {
    await waitForFraming(page);
    const actual = await page.$$eval(nodeSelector, (elements) => elements.map((element) => {
      const image = element.querySelector('img');
      return {
        id: element.dataset.id,
        name: element.querySelector('figcaption').textContent,
        path: new URL(image.currentSrc).pathname,
        loaded: image.complete && image.naturalWidth > 0,
        radius: getComputedStyle(image).borderRadius,
      };
    }));
    const expected = graph.rootIds.map((id) => ({
      id,
      name: graph.nodes.find((node) => node.id === id).name,
      path: `/assets/images/${id}.webp`,
      loaded: true,
      radius: '50%',
    }));
    assert.deepEqual(actual, expected);
    assert.equal(await page.$('.react-flow__edge'), null);
  });

  await t.test('los controles acercan, alejan y restauran la vista después de desplazarla', async () => {
    const initial = await readViewport(page);
    await page.click('button[aria-label="Acercar"]');
    await page.waitForFunction((zoom) => {
      const element = document.querySelector('.react-flow__viewport');
      return new DOMMatrix(getComputedStyle(element).transform).a > zoom + 0.05;
    }, {}, initial.zoom);
    const zoomed = await readViewport(page);
    await page.click('button[aria-label="Alejar"]');
    await page.waitForFunction((zoom) => {
      const element = document.querySelector('.react-flow__viewport');
      return new DOMMatrix(getComputedStyle(element).transform).a < zoom - 0.05;
    }, {}, zoomed.zoom);
    const beforePan = await readViewport(page);
    const pane = await page.$(panSelector);
    const bounds = await pane.boundingBox();
    await page.mouse.move(bounds.x + 32, bounds.y + 40);
    await page.mouse.down();
    await page.mouse.move(bounds.x + 122, bounds.y + 95, { steps: 6 });
    await page.mouse.up();
    const panned = await readViewport(page);
    assert.ok(panned.x - beforePan.x > 70 && panned.y - beforePan.y > 40);
    await page.click('button[aria-label="Encuadrar vista general"]');
    await waitForFraming(page);
    await waitForViewport(page, initial);
  });

  await t.test('las cinco materias primas siguen visibles al cambiar de tamaño', async () => {
    for (const viewport of [
      { width: 320, height: 568 },
      { width: 568, height: 320 },
      { width: 1280, height: 800 },
    ]) {
      await page.setViewport(viewport);
      await waitForFraming(page).catch((error) => {
        throw new Error(`No se encuadró el grafo a ${viewport.width}×${viewport.height}`, { cause: error });
      });
    }
  });

  await t.test('selección, teclado, historial de cámara y conservación de descubrimientos', async () => {
    await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
    assert.equal(await page.$eval('button[aria-label="Retroceder"]', (button) => button.disabled), true);
    await page.click(bubble('petroleo'));
    await waitForActive(page, 'petroleo');
    await waitForDetailFraming(page);
    assert.deepEqual(await visibleIds(page), [...graph.rootIds, 'refinacion']);
    assert.equal(await page.$eval('[data-material="soja"]', (figure) => figure.dataset.dimmed), 'true');
    await page.click('button[aria-label="Acercar"]');
    await page.focus(bubble('refinacion'));
    const camera = await readViewport(page);
    await page.keyboard.press('Enter');
    await waitForActive(page, 'refinacion');
    await waitForDetailFraming(page);
    const explored = await visibleIds(page);
    const edges = await page.$$eval(edgeSelector, (elements) => elements.map((element) => element.dataset.id));
    await page.click('button[aria-label="Retroceder"]');
    await waitForActive(page, 'petroleo');
    await waitForViewport(page, camera);
    assert.deepEqual(await visibleIds(page), explored);
    assert.deepEqual(await page.$$eval(edgeSelector, (elements) => elements.map((element) => element.dataset.id)), edges);
    await page.focus(bubble('petroleo'));
    await page.keyboard.press('Space');
    await waitForOverview(page);
    assert.equal(await page.$(activeNode), null);
    assert.deepEqual(await visibleIds(page), explored);
  });

  await t.test('AND, exploración inversa, cruce de ramas y estilo de rutas OR', async () => {
    await page.reload({ waitUntil: 'networkidle0' });
    for (const id of ['petroleo', 'refinacion', 'nafta_petroquimica', 'craqueo_vapor', 'etileno', 'etilenglicol']) {
      await choose(page, id);
    }
    assert.ok((await visibleIds(page)).includes('pet'));
    assert.ok(!(await visibleIds(page)).includes('acido_tereftalico'));
    await choose(page, 'pet');
    await waitForDetailFraming(page);
    assert.match(await page.$eval('.material-detail', (detail) => detail.textContent),
      /Insumos conjuntos \(AND\).*Etilenglicol \(MEG\).*Ácido tereftálico purificado \(PTA\)/);
    assert.ok((await visibleIds(page)).includes('acido_tereftalico'));
    await choose(page, 'fibra_poliester');
    await choose(page, 'tejido_mixto');
    assert.equal(await page.$eval('[data-material="algodon"]', (figure) => figure.dataset.dimmed), 'true');
    await choose(page, 'fibra_algodon');
    assert.equal(await page.$eval('[data-material="algodon"]', (figure) => figure.dataset.dimmed), 'false');
    assert.equal(await page.$eval('[data-material="petroleo"]', (figure) => figure.dataset.dimmed), 'true');
    await choose(page, 'madera');
    await choose(page, 'astillas_madera');
    assert.match(await page.$eval('.material-detail', (detail) => detail.textContent), /Rutas alternativas \(OR\)/);
    const alternatives = await page.$$eval('.edge-alternative', (edges) => edges.map((edge) => ({
      label: edge.getAttribute('aria-label'),
      dash: getComputedStyle(edge.querySelector('.react-flow__edge-path')).strokeDasharray,
    })));
    assert.equal(alternatives.length, 2);
    assert.ok(alternatives.every(({ label, dash }) => label.includes('Ruta alternativa (OR)') && dash !== 'none'));
  });

  await t.test('encuadre y geometría de 5, 15, 35 y 75 nodos en escritorio y móvil', async () => {
    await page.reload({ waitUntil: 'networkidle0' });
    const expanded = new Set();
    const positions = new Map();
    for (const count of [5, 15, 35, 75]) {
      let ids = await visibleIds(page);
      while (ids.length < count) {
        const visible = new Set(ids);
        const next = ids.filter((id) => !expanded.has(id)).map((id) => ({
          id,
          gain: graph.edges.filter(({ source, target }) =>
            (source === id && !visible.has(target)) || (target === id && !visible.has(source))).length,
        })).filter(({ gain }) => gain > 0 && gain <= count - ids.length).sort((a, b) => b.gain - a.gain)[0];
        assert.ok(next, `Sin un vecino para llegar a ${count} nodos`);
        await choose(page, next.id);
        expanded.add(next.id);
        ids = await visibleIds(page);
      }
      assert.equal(ids.length, count);
      assert.equal(new Set(ids).size, count);
      const expectedEdges = graph.edges.filter(({ source, target }) => ids.includes(source) && ids.includes(target));
      await page.waitForFunction((total) => document.querySelectorAll('.react-flow__edge-path').length === total, {}, expectedEdges.length);
      const edges = await page.$$eval(edgeSelector, (elements) => elements.map((element) => element.dataset.id));
      assert.deepEqual([...edges].sort(), expectedEdges.map(({ id }) => id).sort());
      const transforms = await page.$$eval(nodeSelector,
        (elements) => elements.map((element) => [element.dataset.id, element.style.transform]));
      for (const [id, transform] of transforms) {
        if (positions.has(id)) assert.equal(transform, positions.get(id), id);
        else positions.set(id, transform);
      }
      await page.click('button[aria-label="Encuadrar vista general"]');
      for (const viewport of [{ width: 1280, height: 800 }, { width: 320, height: 568 }]) {
        await page.setViewport(viewport);
        await waitForOverview(page);
        assert.deepEqual(await collisions(page), [], `${count} nodos a ${viewport.width}×${viewport.height}`);
      }
    }
    for (const id of ['acido_tereftalico', 'pet', 'tejido_mixto', 'prendas_mixtas', 'cajas_carton', 'carton_corrugado']) {
      await choose(page, id);
      await waitForDetailFraming(page);
      assert.deepEqual(await collisions(page, true), [], id);
    }
    await page.setViewport({ width: 1280, height: 800 });
    const detailCollisions = [];
    for (const { id } of graph.nodes) {
      await choose(page, id);
      detailCollisions.push(...(await collisions(page, true)).map((pair) => `${id}: ${pair}`));
    }
    assert.deepEqual(detailCollisions, []);
    await page.reload({ waitUntil: 'networkidle0' });
    await waitForFraming(page);
    assert.deepEqual(await visibleIds(page), graph.rootIds);
    assert.equal(await page.$(activeNode), null);
    assert.equal(await page.$(edgeSelector), null);
  });

  await t.test('toque sobre una materia prima a 360×640', async () => {
    const touch = await browser.newPage();
    await touch.setViewport({ width: 360, height: 640, hasTouch: true, isMobile: true });
    await touch.goto(`http://127.0.0.1:${address.port}/`, { waitUntil: 'networkidle0' });
    await waitForFraming(touch);
    await touch.tap(bubble('maiz'));
    await waitForActive(touch, 'maiz');
    await waitForDetailFraming(touch);
    assert.equal((await visibleIds(touch)).length, 8);
    await touch.close();
  });

  assert.deepEqual(errors, []);
});
