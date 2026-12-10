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
  await page.waitForSelector(`.reading-card[data-reading="${id}"][data-positioned="true"]`, { timeout: 5_000 });
}

async function choose(page, id) {
  // Permite recorrer toda la red aunque un nodo visible esté fuera del encuadre actual.
  await page.$eval(bubble(id), (button) => button.click());
  await waitForActive(page, id);
  await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
}

async function visibleIds(page) {
  return page.$$eval(nodeSelector, (elements) => elements.map((element) => element.dataset.id));
}

async function waitForOverview(page) {
  await page.waitForFunction(() => {
    const area = document.querySelector('.graph').getBoundingClientRect();
    const controls = document.querySelector('.react-flow__controls').getBoundingClientRect();
    return !document.querySelector('[data-active="true"]')
      && [...document.querySelectorAll('.material-bubble, .material-name, .root-label')]
      .filter((element) => getComputedStyle(element).visibility === 'visible').every((element) => {
        const box = element.getBoundingClientRect();
        return box.width > 0 && box.left >= area.left - 1 && box.right <= area.right + 1
          && box.top >= area.top - 1 && box.bottom <= controls.top + 3;
      });
  }, { timeout: 5_000 });
}

async function collisions(page, includeDetail = false) {
  return page.evaluate((detail) => {
    const canvas = document.querySelector('.graph').getBoundingClientRect();
    const selectors = detail ? '.material-bubble, .material-name, .root-label, .reading-card' : '.material-bubble, .material-name, .root-label';
    const elements = [...document.querySelectorAll(selectors)]
    .filter((element) => getComputedStyle(element).visibility === 'visible').map((element) => {
      const rect = element.getBoundingClientRect();
      // El lienzo recorta los nodos fuera de su viewport, incluso junto a la ficha inferior.
      const box = element.matches('.reading-card') ? rect : {
        left: Math.max(rect.left, canvas.left), top: Math.max(rect.top, canvas.top),
        right: Math.min(rect.right, canvas.right), bottom: Math.min(rect.bottom, canvas.bottom),
      };
      return {
        id: element.closest('[data-material]')?.dataset.material ?? element.dataset.labelFor ?? element.dataset.reading,
        kind: element.className,
        box,
      };
    });
    const zoom = new DOMMatrix(getComputedStyle(document.querySelector('.react-flow__viewport')).transform).a;
    const intersection = (a, b) => {
      const width = Math.min(a.box.right, b.box.right) - Math.max(a.box.left, b.box.left);
      const height = Math.min(a.box.bottom, b.box.bottom) - Math.max(a.box.top, b.box.top);
      return a.id !== b.id && width > zoom && height > zoom ? [`${a.id} (${a.kind}) / ${b.id} (${b.kind})`] : [];
    };
    if (detail) {
      const selection = elements.find(({ kind }) => kind === 'reading-card');
      return elements.flatMap((element) => intersection(selection, element));
    }
    return elements.flatMap((a, index) => elements.slice(index + 1).flatMap((b) => intersection(a, b)));
  }, includeDetail);
}

async function waitForDetailFraming(page) {
  await page.waitForFunction(() => {
    const area = document.querySelector('.graph').getBoundingClientRect();
    const controls = document.querySelector('.react-flow__controls').getBoundingClientRect();
    const focus = document.querySelector('[data-material][data-active="true"]');
    const reading = document.querySelector('.reading-card[data-positioned="true"]');
    if (!focus || !reading) return false;
    const bubble = focus.querySelector('button').getBoundingClientRect();
    const box = reading.getBoundingClientRect();
    const shell = document.querySelector('.graph-shell').getBoundingClientRect();
    return bubble.left >= area.left && bubble.right <= area.right
      && bubble.top >= area.top && bubble.bottom <= controls.top + 3
      && box.left >= shell.left && box.right <= shell.right && box.top >= shell.top && box.bottom <= shell.bottom;
  }, { timeout: 5_000 });
}

async function waitForContext(page, ids) {
  await page.waitForFunction((context) => {
    const area = document.querySelector('.graph').getBoundingClientRect();
    const controls = document.querySelector('.react-flow__controls').getBoundingClientRect();
    return context.every((id) => {
      const node = document.querySelector('[data-material="' + id + '"]');
      if (!node) return false;
      const rootLabel = document.querySelector('[data-label-for="' + id + '"]');
      return [node.querySelector('button'), rootLabel ?? node.querySelector('.material-name')].every((element) => {
        if (getComputedStyle(element).visibility !== 'visible') return true;
        const box = element.getBoundingClientRect();
        return box.left >= area.left && box.right <= area.right && box.top >= area.top
          && box.bottom <= controls.top + 3;
      });
    });
  }, { timeout: 5_000 }, ids);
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
      { width: 390, height: 844 },
      { width: 430, height: 932 },
      { width: 768, height: 1024 },
      { width: 1024, height: 768 },
      { width: 1366, height: 768 },
      { width: 1920, height: 1080 },
      { width: 1280, height: 800 },
    ]) {
      await page.setViewport(viewport);
      await waitForFraming(page).catch((error) => {
        throw new Error(`No se encuadró el grafo a ${viewport.width}×${viewport.height}`, { cause: error });
      });
    }
  });

  await t.test('las flechas comparten selección, vecinos, convergencias e historial con las burbujas', async () => {
    const state = () => page.evaluate(() => ({
      id: document.querySelector('.reading-card').dataset.reading,
      description: document.querySelector('.material-detail').textContent,
      nodes: [...document.querySelectorAll('.react-flow__node')].map((node) => node.dataset.id).sort(),
      edges: [...document.querySelectorAll('.react-flow__edge-path')].map((edge) => edge.id).sort(),
    }));
    const arrow = (id) => `[data-neighbor="${id}"]`;
    const route = ['petroleo', 'refinacion', 'nafta_petroquimica', 'craqueo_vapor', 'etileno', 'etilenglicol', 'pet'];
    await page.reload({ waitUntil: 'networkidle0' });
    for (const id of route) await choose(page, id);
    const viaNodes = await state();
    await page.reload({ waitUntil: 'networkidle0' });
    await page.focus(bubble(route[0]));
    await page.keyboard.press('Enter');
    await waitForActive(page, route[0]);
    assert.equal(await page.evaluate(() => document.activeElement.id), 'reading-title');
    await page.keyboard.press('Tab');
    assert.equal(await page.evaluate(() => document.activeElement.dataset.neighbor), 'refinacion');
    for (const id of route.slice(1)) {
      await page.focus(arrow(id));
      await page.keyboard.press('Enter');
      await waitForActive(page, id);
    }
    assert.deepEqual(await state(), viaNodes);
    assert.equal(await page.evaluate(() => document.activeElement.id), 'reading-title');
    const context = await page.$$eval('[data-neighbor]',
      (buttons) => buttons.map((button) => [button.dataset.neighbor, button.dataset.direction]));
    assert.deepEqual(context, [
      ['etilenglicol', 'incoming'], ['acido_tereftalico', 'incoming'],
      ['botellas_pet', 'outgoing'], ['fibra_poliester', 'outgoing'],
    ]);
    await page.click(arrow('acido_tereftalico'));
    await waitForActive(page, 'acido_tereftalico');
    await page.click('button[aria-label="Retroceder"]');
    await waitForActive(page, 'pet');
    assert.ok((await visibleIds(page)).includes('paraxileno'));
    await page.click(arrow('fibra_poliester'));
    await waitForActive(page, 'fibra_poliester');
    await page.click(arrow('tejido_mixto'));
    await waitForActive(page, 'tejido_mixto');
    await page.click(arrow('fibra_algodon'));
    await waitForActive(page, 'fibra_algodon');
    assert.equal((await visibleIds(page)).filter((id) => id === 'tejido_mixto').length, 1);
  });

  await t.test('recursos MATERIA locales y mapa fijo al mover la cámara', async () => {
    await page.reload({ waitUntil: 'networkidle0' });
    const assets = await page.evaluate(async () => {
      await document.fonts.ready;
      const map = document.querySelector('.atlas-map');
      return {
        cabin: document.fonts.check('600 16px Cabin'),
        logo: document.fonts.check('900 36px "Montserrat PRIMARG"', 'PRIMARG'),
        loaded: map.complete && map.naturalWidth > 0,
        pointer: getComputedStyle(map).pointerEvents,
        sources: performance.getEntriesByType('resource').map((resource) => new URL(resource.name).pathname),
      };
    });
    assert.equal(assets.cabin && assets.logo && assets.loaded, true);
    assert.equal(assets.pointer, 'none');
    for (const path of ['/assets/map/world.svg', '/assets/fonts/cabin-latin.woff2', '/assets/fonts/montserrat-primarg-900.woff2']) {
      assert.ok(assets.sources.includes(path), path);
    }
    const before = await page.$eval('.atlas-map', (map) => map.getBoundingClientRect().toJSON());
    await page.click('button[aria-label="Acercar"]');
    assert.deepEqual(await page.$eval('.atlas-map', (map) => map.getBoundingClientRect().toJSON()), before);
    await page.click('button[aria-label="Encuadrar vista general"]');
    await waitForFraming(page);
  });

  await t.test('selección, teclado, historial de cámara y conservación de descubrimientos', async () => {
    await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
    await page.reload({ waitUntil: 'networkidle0' });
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

  await t.test('la cámara conserva origen y siguientes nodos en el recorrido petrolero', async () => {
    await page.reload({ waitUntil: 'networkidle0' });
    const route = [
      ['petroleo', ['refinacion']],
      ['refinacion', ['petroleo', 'nafta_petroquimica', 'asfalto', 'gasoil_fosil', 'nafta_base']],
      ['nafta_petroquimica', ['refinacion', 'craqueo_vapor', 'paraxileno']],
      ['craqueo_vapor', ['nafta_petroquimica', 'etileno', 'propileno']],
    ];
    const scales = [];
    for (const [id, neighbors] of route) {
      await page.click(bubble(id));
      await waitForActive(page, id);
      await waitForContext(page, [id, ...neighbors]);
      await waitForDetailFraming(page);
      scales.push((await readViewport(page)).zoom);
    }
    for (const id of ['etileno', 'etilenglicol', 'pet', 'fibra_poliester', 'prendas_poliester']) {
      await choose(page, id);
      await waitForDetailFraming(page);
      scales.push((await readViewport(page)).zoom);
    }
    t.diagnostic('Zoom de la ruta a Prendas de poliéster: ' + scales.map((zoom) => zoom.toFixed(2)).join(' → '));
    assert.ok(scales.every((zoom) => zoom <= 1.061));
    assert.ok(scales.slice(1).every((zoom, step) => Math.abs(zoom - scales[step]) < 0.34));
    assert.equal(await page.$eval('[data-material="prendas_poliester"]', (node) => getComputedStyle(node).animationName), 'none');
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
    const icons = await page.$$eval('.material-icon path', (paths) => paths.map((path) => path.getAttribute('d')));
    assert.equal(icons.length, 70);
    assert.equal(new Set(icons).size, 70);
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

  await t.test('arrastre táctil, pinza, interrupción de cámara y lectura independiente del zoom', async () => {
    const touch = await browser.newPage();
    const session = await touch.createCDPSession();
    await touch.setViewport({ width: 390, height: 844, hasTouch: true, isMobile: true });
    await touch.goto(`http://127.0.0.1:${address.port}/`, { waitUntil: 'networkidle0' });
    await waitForFraming(touch);
    assert.equal(await touch.$eval('.root-label', (element) => getComputedStyle(element).fontSize), '14px');
    const before = await readViewport(touch);
    const box = await (await touch.$(bubble('petroleo'))).boundingBox();
    const x = Math.round(box.x + box.width / 2);
    const y = Math.round(box.y + box.height / 2);
    const point = (x, y, id = 0) => ({ x, y, id });
    const gesture = async (start, moves) => {
      await session.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: start });
      for (const touchPoints of moves) await session.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints });
      await session.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    };
    await gesture([point(x, y)], [[point(x + 15, y + 10)], [point(x + 55, y + 35)], [point(x + 85, y + 45)]]);
    const dragged = await readViewport(touch);
    assert.ok(dragged.x - before.x > 65 && dragged.y - before.y > 30);
    assert.equal(await touch.$(activeNode), null);
    assert.equal((await visibleIds(touch)).length, 5);
    const pane = await touch.$eval(panSelector, (element) => element.getBoundingClientRect().toJSON());
    const cy = Math.round(pane.top + pane.height * 0.45);
    await gesture([point(148, cy), point(242, cy, 1)], [
      [point(130, cy), point(260, cy, 1)], [point(90, cy), point(300, cy, 1)],
    ]);
    assert.ok((await readViewport(touch)).zoom > dragged.zoom * 1.5);
    assert.equal(await touch.$(activeNode), null);
    await touch.tap('button[aria-label="Encuadrar vista general"]');
    await waitForViewport(touch, before);
    await touch.tap(bubble('petroleo'));
    await waitForActive(touch, 'petroleo');
    const currentCanvas = await touch.$eval('.graph', (element) => element.getBoundingClientRect().toJSON());
    const py = Math.round(currentCanvas.top + 35);
    await gesture([point(28, py)], [[point(45, py + 10)], [point(94, py + 30)]]);
    const interrupted = await readViewport(touch);
    await touch.evaluate(() => new Promise((resolve) => setTimeout(resolve, 490)));
    await waitForViewport(touch, interrupted);
    assert.equal(await touch.$eval('.reading-card', (card) => card.dataset.reading), 'petroleo');
    const getSizes = () => touch.evaluate(() => {
      const desc = document.querySelector('.material-detail p');
      const control = document.querySelector('button[aria-label="Acercar"]');
      return { font: getComputedStyle(desc).fontSize, width: control.getBoundingClientRect().width };
    });
    const sizes = await getSizes();
    assert.deepEqual(sizes, { font: '16px', width: 44 });
    await touch.tap('button[aria-label="Alejar"]');
    await touch.tap('button[aria-label="Alejar"]');
    assert.deepEqual(await getSizes(), sizes);
    await touch.$eval('.reading-card', (card) => { card.scrollTop = card.scrollHeight; });
    await touch.tap('[data-neighbor="refinacion"]');
    await waitForActive(touch, 'refinacion');
    assert.ok((await visibleIds(touch)).includes('nafta_petroquimica'));
    await touch.setViewport({ width: 844, height: 390, hasTouch: true, isMobile: true, isLandscape: true });
    await waitForDetailFraming(touch);
    assert.deepEqual(await getSizes(), sizes);
    await touch.close();
  });

  assert.deepEqual(errors, []);
});
