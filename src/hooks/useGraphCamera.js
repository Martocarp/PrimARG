import { useCallback, useEffect, useRef, useState } from 'react';
import { fitBoxes, fitSelection } from '../utils/camera.js';

function renderedBounds(container, geometry, id, active = false) {
  const { x, y, diameter } = geometry.get(id);
  const caption = container.querySelector(`[data-material="${id}"] figcaption`);
  const half = Math.max(diameter, active ? 0 : caption?.offsetWidth ?? 0) / 2;
  const top = y - diameter / 2;
  const captionBottom = active ? diameter : caption ? caption.offsetTop + caption.offsetHeight : diameter + 30;
  return { left: x - half, top, right: x + half, bottom: top + captionBottom };
}

export function useGraphCamera(container, flow, exploration, geometry, neighbors, docked) {
  const [size, setSize] = useState(null);
  const lastFit = useRef(null);
  const { camera, selectedId, visible } = exploration;
  const previousId = exploration.history.at(-1)?.selectedId;

  useEffect(() => {
    let frame;
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        setSize((old) => old?.width === width && old.height === height ? old : { width, height });
      });
    });
    observer.observe(container.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [container]);

  useEffect(() => {
    if (!flow || !size?.width || !size.height) return undefined;
    const frame = requestAnimationFrame(() => {
      const element = container.current;
      const frameSize = { width: element.clientWidth, height: element.clientHeight };
      if (!frameSize.width || !frameSize.height) return;
      const last = lastFit.current;
      if (last?.camera === camera && last.width === frameSize.width && last.height === frameSize.height) return;
      const boxFor = (id) => renderedBounds(container.current, geometry, id);
      const newCommand = last?.camera !== camera;
      const animate = newCommand && last && !matchMedia('(prefers-reduced-motion: reduce)').matches;
      lastFit.current = { camera, ...frameSize };
      let viewport;
      if (newCommand && camera.kind === 'restore' && camera.viewport) {
        viewport = camera.viewport;
      } else if (!selectedId) {
        viewport = fitBoxes([...visible].map(boxFor), frameSize, visible.size === 5 ? 0.96 : 1.12);
      } else {
        const previous = previousId && previousId !== selectedId ? boxFor(previousId) : null;
        const surroundings = neighbors(selectedId).filter((id) => visible.has(id) && id !== previousId).map(boxFor);
        const focus = renderedBounds(element, geometry, selectedId, true);
        if (!docked) focus.bottom += Math.min(150, frameSize.height * 0.23);
        viewport = fitSelection(focus, surroundings, previous, frameSize, flow.getZoom(), geometry.get(selectedId).diameter);
      }
      void flow.setViewport(viewport, { duration: animate ? 450 : 0, interpolate: 'linear' });
    });
    return () => cancelAnimationFrame(frame);
  }, [camera, container, docked, flow, geometry, neighbors, previousId, selectedId, size, visible]);

  const revealFocus = useCallback((id, button) => {
    if (!flow || !button.matches(':focus-visible')) return;
    const area = container.current.getBoundingClientRect();
    const box = button.getBoundingClientRect();
    if (
      box.width >= 44 && box.left >= area.left && box.right <= area.right
      && box.top >= area.top && box.bottom <= area.bottom - 62
    ) return;
    const { x, y, diameter } = geometry.get(id);
    const zoom = Math.max(flow.getZoom(), Math.min(1.06, 44 / diameter));
    void flow.setCenter(x, y, { zoom });
  }, [container, flow, geometry]);
  return { size, revealFocus };
}
