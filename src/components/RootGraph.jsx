import React, { useCallback, useEffect, useMemo, useReducer, useRef, useState } from 'react';
import { ReactFlow } from '@xyflow/react';
import graph from '../data/graph.json';
import layout from '../data/layout.json';
import { useGraphCamera } from '../hooks/useGraphCamera.js';
import { DRAG_THRESHOLD, useCanvasGestures } from '../hooks/useCanvasGestures.js';
import { MAX_ZOOM, MIN_ZOOM } from '../utils/camera.js';
import { explore, indexGraph, initialExploration, neighborsOf, nodeDiameter, visibleEdges } from '../utils/exploration.js';
import { readableRequirements, relationContext, relationLabels } from '../utils/relations.js';
import { GraphControls } from './GraphControls.jsx';
import { IndustrialEdge } from './IndustrialEdge.jsx';
import { MaterialNode } from './MaterialNode.jsx';
import { ReadingLayer } from './ReadingLayer.jsx';

const index = indexGraph(graph);
const geometry = new Map(graph.nodes.map(({ id, name, type }) => [
  id, { ...layout[id], diameter: nodeDiameter(index.depths.get(id)), labelRows: type === 'MP' ? 0 : Math.ceil(name.length / 18) },
]));
const nodeTypes = { material: MaterialNode };
const edgeTypes = { industrial: IndustrialEdge };
const nodeOrigin = [0.5, 0.5];
const reduce = (state, action) => explore(state, action, index);
const neighbors = (id) => neighborsOf(index, id);
const roots = index.rootIds.map((id) => index.nodes.get(id));
const compactQuery = '(max-width: 767px), (max-height: 520px)';

export function RootGraph() {
  const container = useRef(null);
  const readingFocus = useRef(false);
  const [flow, setFlow] = useState(null);
  const [outlet, setOutlet] = useState(null);
  const [compact, setCompact] = useState(() => matchMedia(compactQuery).matches);
  const [dockedId, setDockedId] = useState(null);
  const [state, dispatch] = useReducer(reduce, index, initialExploration);
  const docked = compact || (state.selectedId !== null && state.selectedId === dockedId);
  const { size, revealFocus } = useGraphCamera(container, flow, state, geometry, neighbors, docked);
  const gestures = useCanvasGestures();
  useEffect(() => {
    const media = matchMedia(compactQuery);
    const sync = () => setCompact(media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);

  const reading = useMemo(() => {
    const id = state.selectedId;
    return id ? {
      record: index.nodes.get(id),
      incoming: index.incoming.get(id).map(({ source }) => index.nodes.get(source)),
      outgoing: index.outgoing.get(id).map(({ target }) => index.nodes.get(target)),
      context: relationContext(index, id),
    } : null;
  }, [state.selectedId]);
  const changeView = useCallback((type, id) => {
    dispatch({ type, id, viewport: flow?.getViewport() });
  }, [flow]);
  const select = useCallback((id, keyboard = false) => {
    readingFocus.current = keyboard;
    changeView('select', id);
  }, [changeView]);
  const isDimmed = (id) => state.activeOrigins.length > 0
    && !index.nodes.get(id).origins.some((origin) => state.activeOrigins.includes(origin));

  const nodes = [...state.visible].map((id) => {
    const record = index.nodes.get(id);
    const { diameter } = geometry.get(id);
    const active = state.selectedId === id;
    return {
      id,
      type: 'material',
      position: layout[id],
      width: diameter,
      height: diameter,
      zIndex: active ? 2 : 1,
      data: {
        record,
        imageUrl: record.type === 'MP' ? `${import.meta.env.BASE_URL}assets/images/${id}.webp` : null,
        active,
        dimmed: isDimmed(id),
        expanded: state.expanded.has(id),
        select,
        revealFocus,
      },
    };
  });
  const edges = visibleEdges(index, state.visible).map((edge) => {
    const source = geometry.get(edge.source);
    const target = geometry.get(edge.target);
    const alternative = edge.relationType === 'ruta_alternativa';
    const active = edge.source === state.selectedId || edge.target === state.selectedId;
    const dimmed = !active && (isDimmed(edge.source) || isDimmed(edge.target));
    const relation = relationLabels[edge.relationType];
    const requirements = edge.requirements === '-' ? '' : ` ${readableRequirements(index, edge.requirements)}`;
    const summary = `${relation}. ${index.nodes.get(edge.source).name} → ${index.nodes.get(edge.target).name}. ${edge.explanation}${requirements}`;
    return {
      id: edge.id,
      source: edge.source,
      target: edge.target,
      type: 'industrial',
      className: [alternative && 'edge-alternative', active && 'edge-active', dimmed && 'edge-dimmed'].filter(Boolean).join(' '),
      ariaLabel: summary,
      data: {
        source, target,
        sourceRadius: source.diameter / 2,
        targetRadius: target.diameter / 2,
        activeEnd: edge.source === state.selectedId ? 'source' : edge.target === state.selectedId ? 'target' : null,
        summary,
      },
    };
  });

  return (
    <section className="graph-shell" aria-label="Grafo de materias primas" data-docked={docked}>
      <div className="graph" ref={container} {...gestures}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          edgeTypes={edgeTypes}
          nodeOrigin={nodeOrigin}
          onInit={setFlow}
          nodesDraggable={false}
          nodesConnectable={false}
          nodesFocusable={false}
          edgesFocusable={false}
          elementsSelectable={false}
          panOnDrag
          zoomOnPinch
          paneDragThreshold={DRAG_THRESHOLD}
          zoomOnDoubleClick={false}
          minZoom={MIN_ZOOM}
          maxZoom={MAX_ZOOM}
          forceColorMode="dark"
        >
          <ReadingLayer active={reading} roots={roots} geometry={geometry} visible={state.visible}
            size={size} docked={docked} outlet={outlet} select={select} readingFocus={readingFocus}
            requestDock={setDockedId} />
          <GraphControls
            canGoBack={state.history.length > 0}
            onBack={() => changeView('back')}
            onOverview={() => changeView('overview')}
          />
        </ReactFlow>
      </div>
      <div className="reading-outlet" ref={setOutlet} />
      <p className="screen-reader-only" role="status">
        {state.selectedId ? `${index.nodes.get(state.selectedId).name}. ` : ''}
        {state.visible.size} de {graph.nodes.length} nodos descubiertos.
      </p>
    </section>
  );
}
