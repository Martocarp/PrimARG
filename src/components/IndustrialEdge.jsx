import React from 'react';
import { BaseEdge } from '@xyflow/react';

function pointOnBubble(center, radius, towards) {
  const distance = Math.hypot(towards.x - center.x, towards.y - center.y);
  return {
    x: center.x + radius * (towards.x - center.x) / distance,
    y: center.y + radius * (towards.y - center.y) / distance,
  };
}

function pathAroundCaption(active, other, activeRadius, otherRadius, reverse) {
  const dx = other.x - active.x;
  const dy = other.y - active.y;
  if (dy < 100 || Math.abs(dx) / dy >= 0.93) return null;
  const side = Math.sign(dx) || 1;
  const outerX = active.x + side * 226;
  const from = { x: active.x + side * activeRadius, y: active.y };
  const first = { x: outerX, y: active.y + 12 };
  const second = { x: outerX, y: other.y - 20 };
  const to = pointOnBubble(other, otherRadius, second);
  const points = reverse ? [to, second, first, from] : [from, first, second, to];
  return `M ${points[0].x},${points[0].y} C ${points.slice(1).map(({ x, y }) => `${x},${y}`).join(' ')}`;
}

export function IndustrialEdge({ id, data }) {
  const { source, target, sourceRadius, targetRadius, summary, activeEnd } = data;
  const dx = target.x - source.x;
  const dy = target.y - source.y;
  const length = Math.hypot(dx, dy);
  const ux = dx / length;
  const uy = dy / length;
  const start = { x: source.x + ux * sourceRadius, y: source.y + uy * sourceRadius };
  const end = { x: target.x - ux * targetRadius, y: target.y - uy * targetRadius };
  const bend = Math.min(46, (length - sourceRadius - targetRadius) * 0.14);
  const middle = { x: (start.x + end.x) / 2 - uy * bend, y: (start.y + end.y) / 2 + ux * bend };
  const detour = activeEnd === 'source' ? pathAroundCaption(source, target, sourceRadius, targetRadius, false)
    : activeEnd === 'target' ? pathAroundCaption(target, source, targetRadius, sourceRadius, true) : null;
  const path = detour ?? `M ${start.x},${start.y} Q ${middle.x},${middle.y} ${end.x},${end.y}`;
  return (
    <>
      <title>{summary}</title>
      <BaseEdge id={id} path={path} interactionWidth={12} />
    </>
  );
}
