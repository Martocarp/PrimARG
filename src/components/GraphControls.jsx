import React from 'react';
import { ControlButton, Controls, useReactFlow, useViewport } from '@xyflow/react';
import { MAX_ZOOM, MIN_ZOOM } from '../utils/camera.js';

const controls = [
  { id: 'back', label: 'Retroceder', path: 'M20 12H5m6-6-6 6 6 6' },
  { id: 'in', label: 'Acercar', path: 'M5 12h14m-7-7v14' },
  { id: 'out', label: 'Alejar', path: 'M5 12h14' },
  { id: 'overview', label: 'Encuadrar vista general', path: 'M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5' },
];

export function GraphControls({ canGoBack, onBack, onOverview }) {
  const { zoomIn, zoomOut } = useReactFlow();
  const { zoom } = useViewport();
  const actions = { back: onBack, in: () => zoomIn(), out: () => zoomOut(), overview: onOverview };
  const disabled = { back: !canGoBack, in: zoom >= MAX_ZOOM, out: zoom <= MIN_ZOOM };
  return (
    <Controls
      ariaLabel="Controles del grafo"
      position="bottom-right"
      orientation="horizontal"
      showInteractive={false}
      showFitView={false}
      showZoom={false}
    >
      {controls.map(({ id, label, path }) => (
        <ControlButton key={id} aria-label={label} title={label} onClick={actions[id]} disabled={disabled[id]}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d={path} /></svg>
        </ControlButton>
      ))}
    </Controls>
  );
}
