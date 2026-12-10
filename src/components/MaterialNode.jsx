import React from 'react';
import { Handle, Position } from '@xyflow/react';
import { NodeIcon } from './NodeIcon.jsx';

export function MaterialNode({ id, data }) {
  const { record, imageUrl, active, dimmed, expanded, select, revealFocus } = data;
  return (
    <figure
      className="material-node"
      data-material={id}
      data-root={Boolean(imageUrl)}
      data-active={active}
      data-dimmed={dimmed}
      data-expanded={expanded}
    >
      <Handle type="source" position={Position.Right} className="material-handle" />
      <Handle type="target" position={Position.Left} className="material-handle" />
      <button
        type="button"
        className="material-bubble nodrag"
        aria-label={record.name}
        aria-pressed={active}
        aria-describedby={active ? 'active-description' : undefined}
        onClick={(event) => select(id, event.detail === 0)}
        onFocus={(event) => revealFocus(id, event.currentTarget)}
      >
        {imageUrl
          ? <img src={imageUrl} alt="" draggable={false} />
          : <NodeIcon id={id} />}
        {expanded && <span className="material-expanded" aria-hidden="true">✓</span>}
      </button>
      <figcaption><span className="material-name">{record.name}</span></figcaption>
    </figure>
  );
}
