import React, { useCallback, useReducer, useRef, useState } from 'react';
import { ReactFlow } from '@xyflow/react';
import graph from '../data/graph.json';
import layout from '../data/layout.json';
import { MAX_ZOOM, MIN_ZOOM, useGraphCamera } from '../hooks/useGraphCamera.js';
import { explore, indexGraph, initialExploration, neighborsOf, nodeDiameter, visibleEdges } from '../utils/exploration.js';
import { readableRequirements, relationContext, relationLabels } from '../utils/relations.js';
import { GraphControls } from './GraphControls.jsx';
import { IndustrialEdge } from './IndustrialEdge.jsx';
import { MaterialNode } from './MaterialNode.jsx';

const index = indexGraph(graph);
const geometry = new Map(graph.nodes.map(({ id }) => [
  id, { ...layout[id], diameter: nodeDiameter(index.depths.get(id)) },
]));
const nodeTypes = { material: MaterialNode };
const edgeTypes = { industrial: IndustrialEdge };
const nodeOrigin = [0.5, 0.5];
const controlLabels = {
  'controls.ariaLabel': 'Controles del grafo',
  'controls.zoomIn.ariaLabel': 'Acercar',
  'controls.zoomOut.ariaLabel': 'Alejar',
};
const reduce = (state, action) => explore(state, action, index);
const neighbors = (id) => neighborsOf(index, id);

export function RootGraph() {
  const container = useRef(null);
  const [flow, setFlow] = useState(null);
  const [state, dispatch] = useReducer(reduce, index, initialExploration);
  const revealFocus = useGraphCamera(container, flow, state, geometry, neighbors);
  const changeView = useCallback((type, id) => {
    dispatch({ type, id, viewport: flow?.getViewport() });
  }, [flow]);
  const select = useCallback((id) => changeView('select', id), [changeView]);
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
        context: active ? relationContext(index, id) : [],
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
      data: { source, target, sourceRadius: source.diameter / 2, targetRadius: target.diameter / 2, summary },
    };
  });

  return (
    <section className="graph" aria-label="Grafo de materias primas" ref={container}>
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
        zoomOnDoubleClick={false}
        minZoom={MIN_ZOOM}
        maxZoom={MAX_ZOOM}
        forceColorMode="dark"
        ariaLabelConfig={controlLabels}
      >
        <GraphControls
          canGoBack={state.history.length > 0}
          onBack={() => changeView('back')}
          onOverview={() => changeView('overview')}
        />
      </ReactFlow>
      <p className="screen-reader-only" role="status">
        {state.selectedId ? `${index.nodes.get(state.selectedId).name}. ` : ''}
        {state.visible.size} de {graph.nodes.length} nodos descubiertos.
      </p>
    </section>
  );
}
