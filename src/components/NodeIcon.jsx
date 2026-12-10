import React from 'react';
import { nodeIcons } from '../data/nodeIcons.js';

export function NodeIcon({ id }) {
  return (
    <svg className="material-icon" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <path d={nodeIcons[id]} />
    </svg>
  );
}
