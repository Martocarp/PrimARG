import React, { useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useViewport } from '@xyflow/react';
import { readingPosition, rootLabels, screenBubble } from '../utils/readingLayout.js';

const directionGlyph = {
  incoming: 'M18 12H5m5-5-5 5 5 5',
  outgoing: 'M6 12h13m-5-5 5 5-5 5',
};

function NeighborGroup({ label, direction, records, select }) {
  if (!records.length) return null;
  return (
    <section className="reading-neighbors" aria-label={label}>
      <h3>{label}</h3>
      <ul>
        {records.map(({ id, name }) => (
          <li key={id}>
            <button type="button" data-neighbor={id} data-direction={direction}
              onClick={(event) => select(id, event.detail === 0)}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d={directionGlyph[direction]} /></svg>
              <span>{name}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ReadingLayer({ active, roots, geometry, visible, size, docked, outlet, select, readingFocus, requestDock }) {
  const viewport = useViewport();
  const panelRef = useRef(null);
  const headingRef = useRef(null);
  const [panelSize, setPanelSize] = useState(null);
  const activeId = active?.record.id;
  useLayoutEffect(() => {
    const panel = panelRef.current;
    if (!panel) return undefined;
    const measure = () => {
      const { offsetWidth: width, offsetHeight: height } = panel;
      setPanelSize((old) => old?.width === width && old.height === height ? old : { width, height });
    };
    measure();
    let frame;
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    });
    observer.observe(panel);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [activeId, outlet]);

  useLayoutEffect(() => {
    if (panelRef.current) panelRef.current.scrollTop = 0;
  }, [activeId]);

  const screen = (id) => screenBubble(geometry.get(id), viewport);
  const onScreen = (bubble) => size && bubble.right > 0 && bubble.left < size.width
    && bubble.bottom > 0 && bubble.top < size.height;
  const rootBubbles = roots.map((record) => ({ record, bubble: screen(record.id) }));
  const visibleBubbles = [...visible].map(screen).filter(onScreen);
  const captions = viewport.zoom >= 0.74 ? [...visible].flatMap((id) => {
    const { labelRows } = geometry.get(id);
    if (!labelRows || id === activeId) return [];
    const bubble = screen(id);
    const half = 72 * viewport.zoom;
    const top = bubble.bottom + 8 * viewport.zoom;
    return [{ left: bubble.x - half, right: bubble.x + half, top, bottom: top + labelRows * 19 * viewport.zoom }];
  }).filter(onScreen) : [];
  const obstacles = [...visibleBubbles, ...captions];
  const ready = active && size && panelSize;
  const card = ready && !docked
    ? readingPosition(screen(activeId), panelSize, size, obstacles)
    : null;
  const positioned = docked || Boolean(card);
  useLayoutEffect(() => {
    if (ready && !positioned) requestDock(activeId);
  }, [activeId, positioned, ready, requestDock]);
  useLayoutEffect(() => {
    if (positioned && headingRef.current && readingFocus.current) {
      headingRef.current.focus({ preventScroll: true });
      readingFocus.current = false;
    }
  }, [activeId, positioned, readingFocus]);
  const occupied = card ? [...obstacles, card] : obstacles;
  const labels = size ? rootLabels(
    rootBubbles.filter(({ record, bubble }) => record.id !== activeId && onScreen(bubble)),
    size, occupied,
  ) : [];

  return (
    <>
      <div className="root-labels" data-small-labels={viewport.zoom < 0.74} aria-hidden="true">
        <svg className="root-leaders" width="100%" height="100%">
          {labels.map(({ record, bubble, box }) => {
            const x = Math.max(box.left + 8, Math.min(box.right - 8, bubble.x));
            const y = box.top > bubble.y ? box.top : box.bottom;
            if (box.top >= bubble.bottom && Math.hypot(x - bubble.x, y - bubble.bottom) <= 13) return null;
            const dx = x - bubble.x;
            const dy = y - bubble.y;
            const distance = Math.hypot(dx, dy) || 1;
            return <line key={record.id} x1={bubble.x + dx * bubble.radius / distance}
              y1={bubble.y + dy * bubble.radius / distance} x2={x} y2={y} />;
          })}
        </svg>
        {labels.map(({ record, box }) => (
          <span key={record.id} className="root-label" data-label-for={record.id}
            style={{ left: box.left, top: box.top }}>{record.name}</span>
        ))}
      </div>
      {outlet && active && createPortal(
        <section ref={panelRef} className="reading-card" aria-labelledby="reading-title"
          data-reading={activeId} data-positioned={positioned}
          style={card ? { left: card.left, top: card.top } : undefined}>
          <h2 id="reading-title" ref={headingRef} tabIndex={-1}>{active.record.name}</h2>
          <div key={activeId} id="active-description" className="material-detail">
            <p>{active.record.description}</p>
            {active.context.map(({ id, label, text }) => (
              <p key={id}><strong>{label}.</strong> {text}</p>
            ))}
          </div>
          <nav className="reading-navigation" aria-label="Relaciones industriales inmediatas">
            <NeighborGroup label="Antecedentes" direction="incoming" records={active.incoming} select={select} />
            <NeighborGroup label="Derivados" direction="outgoing" records={active.outgoing} select={select} />
          </nav>
        </section>,
        outlet,
      )}
    </>
  );
}
