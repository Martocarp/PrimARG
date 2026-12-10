import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Controls, getViewportForBounds, ReactFlow } from '@xyflow/react';
import graph from '../data/graph.json';
import { RawMaterialNode } from './RawMaterialNode.jsx';

const nodeTypes = { rawMaterial: RawMaterialNode };
const minZoom = 0.25;
const fitViewOptions = {
  padding: { x: '12px', top: '12px', bottom: '62px' },
  maxZoom: 1.12,
};
const noEdges = [];
const controlLabels = {
  'controls.ariaLabel': 'Controles del grafo',
  'controls.zoomIn.ariaLabel': 'Acercar',
  'controls.zoomOut.ariaLabel': 'Alejar',
  'controls.fitView.ariaLabel': 'Encuadrar materias primas',
};

// Las posiciones corresponden al orden de rootIds y solo a esta vista inicial.
const compactPositions = [
  { x: 0, y: 14 },
  { x: 174, y: 0 },
  { x: 83, y: 158 },
  { x: 0, y: 309 },
  { x: 172, y: 321 },
];
const widePositions = [
  { x: 0, y: 12 },
  { x: 181, y: 0 },
  { x: 360, y: 21 },
  { x: 82, y: 154 },
  { x: 271, y: 164 },
];
const recordsById = new Map(graph.nodes.map((node) => [node.id, node]));

function placeRoots(positions) {
  return graph.rootIds.map((id, index) => ({
    id,
    type: 'rawMaterial',
    position: positions[index],
    width: 128,
    height: 156,
    data: {
      name: recordsById.get(id).name,
      imageUrl: `${import.meta.env.BASE_URL}assets/images/${id}.webp`,
    },
    selectable: false,
    draggable: false,
    connectable: false,
    focusable: false,
  }));
}

const compactNodes = placeRoots(compactPositions);
const wideNodes = placeRoots(widePositions);

export function RootGraph() {
  const container = useRef(null);
  const [flow, setFlow] = useState(null);
  const [size, setSize] = useState(null);

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setSize({ width, height });
    });
    observer.observe(container.current);
    return () => observer.disconnect();
  }, []);

  const nodes = size?.width >= 520 ? wideNodes : compactNodes;
  useLayoutEffect(() => {
    if (!flow || !size?.width || !size.height) return;
    const { width, height } = size;
    const viewport = getViewportForBounds(
      flow.getNodesBounds(nodes), width, height, minZoom, fitViewOptions.maxZoom, fitViewOptions.padding,
    );
    flow.setViewport(viewport);
  }, [flow, nodes, size]);

  return (
    <section className="graph" aria-label="Grafo de materias primas" ref={container}>
      <ReactFlow
        nodes={nodes}
        edges={noEdges}
        nodeTypes={nodeTypes}
        onInit={setFlow}
        minZoom={minZoom}
        maxZoom={3}
        forceColorMode="dark"
        ariaLabelConfig={controlLabels}
      >
        <Controls
          position="bottom-right"
          orientation="horizontal"
          showInteractive={false}
          fitViewOptions={fitViewOptions}
        />
      </ReactFlow>
    </section>
  );
}
