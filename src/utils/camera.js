import { getViewportForBounds } from '@xyflow/react';

export const MIN_ZOOM = 0.04;
export const MAX_ZOOM = 3;
const PADDING = { x: '14px', top: '12px', bottom: '62px' };

export function fitBoxes(boxes, size, maxZoom) {
  const x = Math.min(...boxes.map(({ left }) => left));
  const y = Math.min(...boxes.map(({ top }) => top));
  const width = Math.max(...boxes.map(({ right }) => right)) - x;
  const height = Math.max(...boxes.map(({ bottom }) => bottom)) - y;
  return getViewportForBounds({ x, y, width, height }, size.width, size.height, MIN_ZOOM, maxZoom, PADDING);
}

function centerDistance(box, active) {
  return Math.hypot(box.left + box.right - active.left - active.right, box.top + box.bottom - active.top - active.bottom);
}

export function fitSelection(active, neighbors, previous, size, currentZoom, diameter) {
  const compact = size.width < 720 || size.height < 410;
  const preferred = (compact ? 1.0 : 0.94) + ((128 - diameter) / 76) * 0.12;
  const readingFloor = compact ? 0.77 : 0.58;
  const previousFloor = compact ? 0.70 : 0.51;
  const activeFit = fitBoxes([active], size, preferred);
  const sortedNeighbors = neighbors.filter((box) => box !== previous)
    .sort((left, right) => centerDistance(left, active) - centerDistance(right, active));
  const context = [active, ...(previous ? [previous] : []), ...sortedNeighbors];
  const fullFit = fitBoxes(context, size, preferred);

  let boxes = context;
  if (fullFit.zoom < Math.min(readingFloor, activeFit.zoom * 0.96)) {
    // Primero el trayecto de llegada, luego los vecinos inmediatos por cercanía.
    boxes = [active];
    if (previous && fitBoxes([...boxes, previous], size, preferred).zoom >= Math.min(previousFloor, activeFit.zoom * 0.96)) {
      boxes.push(previous);
    }
    const contextualFloor = Math.min(readingFloor, fitBoxes(boxes, size, preferred).zoom * 0.96);
    for (const box of sortedNeighbors) {
      if (fitBoxes([...boxes, box], size, preferred).zoom >= contextualFloor) boxes.push(box);
    }
  }

  const stepLimit = previous && currentZoom >= 0.51 ? currentZoom * 1.30 : preferred;
  const target = fitBoxes(boxes, size, Math.min(preferred, stepLimit));
  // Mantener la escala si la cámara ya está cerca y todo el contexto sigue entrando.
  return currentZoom >= target.zoom * 0.91 && currentZoom < target.zoom
    ? fitBoxes(boxes, size, currentZoom)
    : target;
}
