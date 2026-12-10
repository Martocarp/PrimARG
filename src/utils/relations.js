export const relationLabels = {
  entrada_proceso: 'Entrada a proceso',
  salida_proceso: 'Salida de proceso',
  transformacion: 'Transformación directa',
  ruta_agrupada: 'Proceso agrupado',
  aporte_insumo: 'Aporte parcial',
  insumo_conjunto: 'Insumo conjunto (AND)',
  ruta_alternativa: 'Ruta alternativa (OR)',
};

export function readableRequirements(index, requirements) {
  return requirements.replace(/@([a-z0-9_]+)/g, (_, id) => index.nodes.get(id).name);
}

export function relationContext(index, id) {
  const groupStatements = index.groupsByTarget.get(id).map((group) => {
    const names = group.inputIds.map((input) => index.nodes.get(input).name);
    return group.mode === 'AND'
      ? { id: group.id, label: 'Insumos conjuntos (AND)', text: `Se requieren ${names.join(' + ')} en esta ruta.` }
      : { id: group.id, label: 'Rutas alternativas (OR)', text: names.join(' o ') };
  });

  const incomingStatements = index.incoming.get(id)
    .filter((edge) => !edge.groupId && (edge.requirements !== '-' || edge.relationType === 'ruta_agrupada'))
    .map((edge) => ({
      id: edge.id,
      label: relationLabels[edge.relationType],
      text: edge.requirements === '-' ? edge.explanation : readableRequirements(index, edge.requirements),
    }));

  return [...groupStatements, ...incomingStatements];
}
