import React from 'react';
import { BaseEdge } from '@xyflow/react';

export function IndustrialEdge({ id, data }) {
  const { source, target, sourceRadius, targetRadius, summary } = data;
  const dx = target.x - source.x;
  const dy = target.y - source.y;
  const length = Math.hypot(dx, dy);
  const ux = dx / length;
  const uy = dy / length;
  const start = { x: source.x + ux * sourceRadius, y: source.y + uy * sourceRadius };
  const end = { x: target.x - ux * targetRadius, y: target.y - uy * targetRadius };
  const bend = Math.min(46, (length - sourceRadius - targetRadius) * 0.14);
  const middle = { x: (start.x + end.x) / 2 - uy * bend, y: (start.y + end.y) / 2 + ux * bend };
  const path = `M ${start.x},${start.y} Q ${middle.x},${middle.y} ${end.x},${end.y}`;
  return (
    <>
      <title>{summary}</title>
      <BaseEdge id={id} path={path} interactionWidth={12} />
    </>
  );
}
