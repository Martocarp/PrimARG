import React from 'react';
import { Handle, Position } from '@xyflow/react';

export function MaterialNode({ id, data }) {
  const { record, imageUrl, active, dimmed, expanded, context, select, revealFocus } = data;
  const detailId = `detail-${id}`;
  return (
    <figure
      className="material-node"
      data-material={id}
      data-active={active}
      data-dimmed={dimmed}
      data-expanded={expanded}
    >
      <Handle type="source" position={Position.Right} className="material-handle" />
      <Handle type="target" position={Position.Left} className="material-handle" />
      <button
        type="button"
        className="material-bubble nodrag nopan"
        aria-label={record.name}
        aria-pressed={active}
        aria-describedby={active ? detailId : undefined}
        onClick={() => select(id)}
        onFocus={(event) => revealFocus(id, event.currentTarget)}
      >
        {imageUrl && <img src={imageUrl} alt="" draggable={false} />}
        {expanded && <span className="material-expanded" aria-hidden="true">✓</span>}
      </button>
      <figcaption>
        <span className="material-name">{record.name}</span>
        {active && (
          <div id={detailId} className="material-detail nopan">
            <p>{record.description}</p>
            {context.map(({ id: key, label, text }) => (
              <p key={key}><strong>{label}.</strong> {text}</p>
            ))}
          </div>
        )}
      </figcaption>
    </figure>
  );
}
