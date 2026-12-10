import React from 'react';
import { ControlButton, Controls } from '@xyflow/react';

export function GraphControls({ canGoBack, onBack, onOverview }) {
  return (
    <Controls
      position="bottom-right"
      orientation="horizontal"
      showInteractive={false}
      showFitView={false}
    >
      <ControlButton aria-label="Retroceder" title="Retroceder" disabled={!canGoBack} onClick={onBack}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20 12H5m6-6-6 6 6 6" />
        </svg>
      </ControlButton>
      <ControlButton aria-label="Encuadrar vista general" title="Encuadrar vista general" onClick={onOverview}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5" />
        </svg>
      </ControlButton>
    </Controls>
  );
}
