export function indexGraph(graph) {
  const nodes = new Map(graph.nodes.map((node) => [node.id, node]));
  const incoming = new Map(graph.nodes.map(({ id }) => [id, []]));
  const outgoing = new Map(graph.nodes.map(({ id }) => [id, []]));
  const groupsByTarget = new Map(graph.nodes.map(({ id }) => [id, []]));
  for (const edge of graph.edges) {
    incoming.get(edge.target).push(edge);
    outgoing.get(edge.source).push(edge);
  }
  for (const group of graph.groups) groupsByTarget.get(group.target).push(group);

  // BFS multiorigen en el sentido industrial. La primera visita es la ruta más corta.
  const depths = new Map(graph.rootIds.map((id) => [id, 0]));
  const queue = [...graph.rootIds];
  for (let step = 0; step < queue.length; step += 1) {
    const id = queue[step];
    for (const { target } of outgoing.get(id)) {
      if (depths.has(target)) continue;
      depths.set(target, depths.get(id) + 1);
      queue.push(target);
    }
  }
  return { nodes, incoming, outgoing, groupsByTarget, depths, rootIds: graph.rootIds, edges: graph.edges };
}

export function neighborsOf(index, id) {
  return [...new Set([
    ...index.incoming.get(id).map(({ source }) => source),
    ...index.outgoing.get(id).map(({ target }) => target),
  ])];
}

export function visibleEdges(index, visible) {
  return index.edges.filter(({ source, target }) => visible.has(source) && visible.has(target));
}

export function initialExploration(index) {
  return {
    visible: new Set(index.rootIds),
    expanded: new Set(),
    selectedId: null,
    activeOrigins: [],
    history: [],
    camera: { kind: 'overview' },
  };
}

function saveContext(state, viewport) {
  return [...state.history, { selectedId: state.selectedId, activeOrigins: state.activeOrigins, viewport }];
}

export function explore(state, action, index) {
  if (action.type === 'back') {
    const previous = state.history.at(-1);
    if (!previous) return state;
    return {
      ...state,
      selectedId: previous.selectedId,
      activeOrigins: previous.activeOrigins,
      history: state.history.slice(0, -1),
      camera: { kind: 'restore', viewport: previous.viewport },
    };
  }

  const { id, viewport } = action;
  const activeRootPressed = action.type === 'select' && id === state.selectedId && index.rootIds.includes(id);
  if (action.type === 'overview' || activeRootPressed) {
    return {
      ...state,
      selectedId: null,
      activeOrigins: [],
      history: state.selectedId ? saveContext(state, viewport) : state.history,
      camera: { kind: 'overview' },
    };
  }

  if (action.type !== 'select' || !state.visible.has(id)) return state;
  if (id === state.selectedId) return { ...state, camera: { kind: 'focus' } };

  const { origins } = index.nodes.get(id);
  const retained = state.activeOrigins.filter((origin) => origins.includes(origin));
  const alreadyExpanded = state.expanded.has(id);
  return {
    visible: alreadyExpanded ? state.visible : new Set([...state.visible, ...neighborsOf(index, id)]),
    expanded: alreadyExpanded ? state.expanded : new Set([...state.expanded, id]),
    selectedId: id,
    activeOrigins: retained.length ? retained : origins,
    history: saveContext(state, viewport),
    camera: { kind: 'focus' },
  };
}

export function nodeDiameter(depth) {
  return [128, 100, 80, 64, 52][Math.min(depth, 4)];
}
