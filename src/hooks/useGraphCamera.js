import { useCallback, useEffect, useRef, useState } from 'react';
import { getViewportForBounds } from '@xyflow/react';

// La vista general puede ser más lejana que una vista cómoda de lectura.
export const MIN_ZOOM = 0.04;
export const MAX_ZOOM = 3;
const PADDING = { x: '12px', top: '12px', bottom: '62px' };

function renderedBounds(container, geometry, id) {
  const { x, y, diameter } = geometry.get(id);
  const caption = container.querySelector(`[data-material="${id}"] figcaption`);
  const half = Math.max(diameter, caption?.offsetWidth ?? 0) / 2;
  const top = y - diameter / 2;
  const captionBottom = caption ? caption.offsetTop + caption.offsetHeight : diameter + 30;
  return { left: x - half, top, right: x + half, bottom: top + captionBottom };
}

function fit(boxes, size, maxZoom, anchor) {
  let x = Math.min(...boxes.map(({ left }) => left));
  let y = Math.min(...boxes.map(({ top }) => top));
  let width = Math.max(...boxes.map(({ right }) => right)) - x;
  let height = Math.max(...boxes.map(({ bottom }) => bottom)) - y;
  if (anchor) {
    // Incluye vecinos simétricamente para mantener centrado el nodo activo.
    const centerX = (anchor.left + anchor.right) / 2;
    const centerY = (anchor.top + anchor.bottom) / 2;
    const halfWidth = Math.max(centerX - x, x + width - centerX);
    const halfHeight = Math.max(centerY - y, y + height - centerY);
    x = centerX - halfWidth;
    y = centerY - halfHeight;
    width = halfWidth * 2;
    height = halfHeight * 2;
  }
  return getViewportForBounds({ x, y, width, height }, size.width, size.height, MIN_ZOOM, maxZoom, PADDING);
}

export function useGraphCamera(container, flow, exploration, geometry, neighbors) {
  const [size, setSize] = useState(null);
  const lastCommand = useRef(null);
  const { camera, selectedId, visible } = exploration;

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setSize({ width, height });
    });
    observer.observe(container.current);
    return () => observer.disconnect();
  }, [container]);

  useEffect(() => {
    if (!flow || !size?.width || !size.height) return undefined;
    const frame = requestAnimationFrame(() => {
      const boxFor = (id) => renderedBounds(container.current, geometry, id);
      const newCommand = lastCommand.current !== camera;
      const animate = newCommand && lastCommand.current && !matchMedia('(prefers-reduced-motion: reduce)').matches;
      lastCommand.current = camera;
      let viewport;
      if (newCommand && camera.kind === 'restore' && camera.viewport) {
        viewport = camera.viewport;
      } else if (!selectedId) {
        viewport = fit([...visible].map(boxFor), size, 1.12);
      } else {
        const primary = boxFor(selectedId);
        const readingZoom = 128 / geometry.get(selectedId).diameter;
        const detail = fit([primary], size, readingZoom);
        const surroundings = neighbors(selectedId).filter((id) => visible.has(id)).map(boxFor);
        const vicinity = fit([primary, ...surroundings], size, readingZoom, primary);
        viewport = vicinity.zoom >= Math.max(0.9, detail.zoom * 0.72) ? vicinity : detail;
      }
      void flow.setViewport(viewport, { duration: animate ? 450 : 0 });
    });
    return () => cancelAnimationFrame(frame);
  }, [camera, container, flow, geometry, neighbors, selectedId, size, visible]);

  return useCallback((id, button) => {
    if (!flow || !button.matches(':focus-visible')) return;
    const area = container.current.getBoundingClientRect();
    const box = button.getBoundingClientRect();
    if (
      box.width >= 44 && box.left >= area.left && box.right <= area.right
      && box.top >= area.top && box.bottom <= area.bottom - 62
    ) return;
    const { x, y, diameter } = geometry.get(id);
    void flow.setCenter(x, y, { zoom: Math.max(flow.getZoom(), 96 / diameter) });
  }, [container, flow, geometry]);
}
