const INSET = 12;
const CONTROLS_SPACE = 62;
const ROOT_LABEL_WIDTH = 76;
const ROOT_LABEL_HEIGHT = 20;
const labelOffsets = Array.from({ length: 9 }, (_, index) => (index - 4) * 32)
  .flatMap((x) => Array.from({ length: 9 }, (_, index) => (index - 4) * 22).map((y) => [x, y]))
  .sort((a, b) => Math.hypot(...a) - Math.hypot(...b));

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

export function screenBubble(point, viewport) {
  const x = point.x * viewport.zoom + viewport.x;
  const y = point.y * viewport.zoom + viewport.y;
  const radius = point.diameter * viewport.zoom / 2;
  return { x, y, radius, left: x - radius, right: x + radius, top: y - radius, bottom: y + radius };
}

function intersection(left, right) {
  const width = Math.min(left.right, right.right) - Math.max(left.left, right.left);
  const height = Math.min(left.bottom, right.bottom) - Math.max(left.top, right.top);
  return Math.max(0, width) * Math.max(0, height);
}

function rectangle(left, top, width, height) {
  return { left, top, right: left + width, bottom: top + height };
}

function fitRectangle(x, y, width, height, size) {
  return rectangle(
    clamp(x, INSET, size.width - width - INSET),
    clamp(y, INSET, size.height - height - CONTROLS_SPACE),
    width, height,
  );
}

function findClearRectangle(preferred, panel, size, obstacles) {
  const { width, height } = panel;
  const min = INSET;
  const maxX = size.width - width - INSET;
  const maxY = size.height - height - CONTROLS_SPACE;
  const positionsY = new Set([min, maxY, preferred.top]);
  for (const obstacle of obstacles) {
    positionsY.add(clamp(obstacle.top - height - 3, min, maxY));
    positionsY.add(clamp(obstacle.bottom + 3, min, maxY));
  }

  let best = null;
  for (const y of positionsY) {
    const blocked = obstacles.filter((box) => box.top - 2 < y + height && box.bottom + 2 > y)
      .map((box) => [box.left - width - 3, box.right + 3])
      .sort((a, b) => a[0] - b[0]);
    let start = min;
    for (const [left, right] of [...blocked, [maxX, maxX]]) {
      const end = Math.min(left, maxX);
      if (start <= end) {
        const x = clamp(preferred.left, start, end);
        const distance = Math.hypot(x - preferred.left, y - preferred.top);
        if (!best || distance < best.distance) best = { box: rectangle(x, y, width, height), distance };
      }
      start = Math.max(start, right);
      if (start > maxX) break;
    }
  }
  return best?.box;
}

export function readingPosition(active, panel, size, obstacles) {
  const { width, height } = panel;
  const below = active.bottom + 12;
  const centered = active.x - width / 2;
  const candidates = [
    [centered, below],
    [active.left - width, below],
    [active.right, below],
    [active.right + 14, active.y - height / 2],
    [active.left - width - 14, active.y - height / 2],
    [centered, active.top - height - 12],
    [size.width - width - INSET, size.height - height - CONTROLS_SPACE],
    [INSET, size.height - height - CONTROLS_SPACE],
    [size.width - width - INSET, INSET],
    [INSET, INSET],
  ];
  const options = candidates.map(([x, y], order) => {
    const box = fitRectangle(x, y, width, height, size);
    const overlap = obstacles.reduce((sum, obstacle) => sum + intersection(box, obstacle), 0);
    return { box, overlap, score: overlap * 3 + intersection(box, active) * 10 + order * 8 };
  });
  const best = options.reduce((current, next) => next.score < current.score ? next : current);
  return best.overlap ? findClearRectangle(options[0].box, panel, size, obstacles) : best.box;
}

export function rootLabels(roots, size, occupied) {
  const placements = [];
  for (const root of roots) {
    const { x, bottom } = root.bubble;
    const centered = x - ROOT_LABEL_WIDTH / 2;
    const candidates = [
      [centered, bottom + 5],
      [root.bubble.right + 6, bottom + 5],
      [root.bubble.left - ROOT_LABEL_WIDTH - 6, bottom + 5],
      [centered, root.bubble.top - ROOT_LABEL_HEIGHT - 5],
      [centered, bottom + 29],
      [root.bubble.right + 18, bottom + 29],
      [root.bubble.left - ROOT_LABEL_WIDTH - 18, bottom + 29],
      [centered, bottom + 53],
    ];
    const obstacles = [...occupied, ...placements.map(({ box }) => box)];
    const pick = (positions) => positions.map(([left, top], order) => {
      const box = fitRectangle(left, top, ROOT_LABEL_WIDTH, ROOT_LABEL_HEIGHT, size);
      const overlap = obstacles.reduce((sum, obstacle) => sum + intersection(box, obstacle), 0);
      return { box, overlap, score: overlap * 100 + order };
    }).reduce((best, next) => next.score < best.score ? next : best);
    let position = pick(candidates);
    if (position.overlap) {
      const alternative = pick(labelOffsets.map(([dx, dy]) => [centered + dx, bottom + 5 + dy]));
      if (alternative.overlap < position.overlap) position = alternative;
    }
    placements.push({ ...root, box: position.box });
  }
  return placements;
}
