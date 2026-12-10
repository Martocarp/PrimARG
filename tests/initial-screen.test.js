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

test('pantalla inicial de PRIMARG en Chromium', { timeout: 45_000 }, async (t) => {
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
    await page.click('button[aria-label="Encuadrar materias primas"]');
    await waitForFraming(page);
    const fitted = await readViewport(page);
    assert.ok(Math.abs(fitted.x - initial.x) < 2 && Math.abs(fitted.y - initial.y) < 2);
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
  assert.deepEqual(errors, []);
});
