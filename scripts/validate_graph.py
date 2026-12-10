"""Valida graph.json y calcula métricas del grafo industrial dirigido."""

import argparse
from collections import Counter, defaultdict, deque
from graphlib import CycleError, TopologicalSorter
import json
from pathlib import Path
import re
import sys


PROJECT = Path(__file__).resolve().parents[1]
OUTPUT = PROJECT / "src/data/graph.json"
IMAGES = PROJECT / "public/assets/images"
ROOT_ORIGINS = {
    "petroleo": "P", "soja": "S", "maiz": "M", "madera": "W", "algodon": "A",
}
NODE_TYPES = {"MP", "PR", "MI", "PE"}
RELATIONS = {
    "entrada_proceso", "salida_proceso", "transformacion", "ruta_agrupada",
    "aporte_insumo", "insumo_conjunto", "ruta_alternativa",
}
GROUP_RELATIONS = {"AND": "insumo_conjunto", "OR": "ruta_alternativa"}
GROUP_PREFIXES = {"AND": "J", "OR": "A"}
GEOGRAPHIES = {"AR", "AR-S", "I"}
INPUT_REFERENCE = re.compile(r"@([\w-]*)")

# Perfil editorial de V1. Las comprobaciones de integridad son independientes.
V1_EXPECTED = {
    "raíces": 5,
    "nodos": 75,
    "conexiones": 79,
    "productos elaborados": 30,
    "fuentes": 66,
    "nodos de origen múltiple": 8,
    "grupos AND": 7,
    "grupos OR": 2,
    "camino dirigido más largo": 9,
    "distancia mínima máxima": 7,
}


def is_text(value):
    return isinstance(value, str) and bool(value.strip())


def is_text_list(value):
    return isinstance(value, list) and bool(value) and all(map(is_text, value))


def index_records(graph, collection, pattern, text_keys, list_keys, errors):
    records = graph.get(collection)
    if not isinstance(records, list):
        errors.append(f"{collection}: se esperaba una lista de registros.")
        return {}
    result = {}
    for row, record in enumerate(records, 1):
        if not isinstance(record, dict):
            errors.append(f"{collection}, registro {row}: se esperaba un objeto.")
            continue
        identifier = record.get("id")
        if not is_text(identifier) or not re.fullmatch(pattern, identifier):
            errors.append(f"{collection}, registro {row}: ID inválido {identifier!r}.")
            continue
        if identifier in result:
            errors.append(f"{collection}: ID duplicado {identifier}.")
            continue
        for key in text_keys:
            if not is_text(record.get(key)):
                errors.append(f"{identifier}: falta texto válido en {key}.")
        for key in list_keys:
            if not is_text_list(record.get(key)):
                errors.append(f"{identifier}: falta una lista de texto válida en {key}.")
        result[identifier] = record
    return result


def validate_references(label, ids, known, errors):
    if len(set(ids)) != len(ids):
        errors.append(f"{label}: referencias duplicadas.")
    missing = set(ids) - known.keys()
    if missing:
        errors.append(f"{label}: referencias inexistentes {', '.join(sorted(missing))}.")


def validate_groups(groups, nodes, edges, edges_by_group, sources, errors):
    for group_id, group in groups.items():
        mode = group["mode"]
        if mode not in GROUP_PREFIXES or not group_id.startswith(GROUP_PREFIXES[mode]):
            errors.append(f"{group_id}: modo de grupo inválido {mode}.")
            continue
        if "sourceIds" in group:
            if is_text_list(group["sourceIds"]):
                validate_references(f"{group_id} fuentes", group["sourceIds"], sources, errors)
            else:
                errors.append(f"{group_id}: sourceIds inválido.")
        inputs = group["inputIds"]
        edge_ids = group["edgeIds"]
        validate_references(f"{group_id} entradas", inputs, nodes, errors)
        validate_references(f"{group_id} conexiones", edge_ids, edges, errors)
        members = edges_by_group[group_id]
        if (
            group["target"] not in nodes or len(set(inputs)) < 2
            or group["target"] in inputs
            or set(edge_ids) != {edge["id"] for edge in members}
            or set(inputs) != {edge["source"] for edge in members}
            or len(members) != len(inputs)
            or any(edge["target"] != group["target"] for edge in members)
            or any(edge["relationType"] != GROUP_RELATIONS[mode] for edge in members)
        ):
            errors.append(f"{group_id}: grupo {mode} inconsistente con sus conexiones o insumos.")
        for edge in members:
            references = set(INPUT_REFERENCE.findall(edge["requirements"]))
            if mode == "AND" and not (set(inputs) - {edge["source"]}) <= references:
                errors.append(f"{edge['id']}: faltan referencias recíprocas a los insumos de {group_id}.")
            if mode == "OR" and references & set(inputs):
                errors.append(f"{edge['id']}: una alternativa de {group_id} figura como requisito.")


def graph_statistics(nodes, roots, incoming, outgoing, errors):
    distances = {root: 0 for root in roots}
    queue = deque(roots)
    while queue:
        source = queue.popleft()
        for target in outgoing[source]:
            if target not in distances:
                distances[target] = distances[source] + 1
                queue.append(target)
    unreachable = nodes.keys() - distances.keys()
    if unreachable:
        errors.append(f"Nodos inaccesibles desde las raíces: {', '.join(sorted(unreachable))}.")

    shared = [node for node in nodes.values() if len(set(node["origins"])) > 1]
    statistics = {
        "nodos alcanzables": len(distances),
        "distancia mínima máxima": max(distances.values(), default=0),
        "nodos de origen múltiple": len(shared),
        "productos de origen múltiple": sum(node["type"] == "PE" for node in shared),
        "nodos compartidos": {node["id"]: node["origins"] for node in shared},
    }
    try:
        order = list(TopologicalSorter(incoming).static_order())
    except CycleError as error:
        errors.append("Ciclo dirigido: " + " → ".join(error.args[1]) + ".")
        return statistics

    depths = {}
    origins = {}
    direct = 0
    for node_id in order:
        parents = incoming[node_id]
        depths[node_id] = max((depths[parent] + 1 for parent in parents), default=0)
        origins[node_id] = set().union(*(origins[parent] for parent in parents))
        if node_id in roots:
            origins[node_id].add(ROOT_ORIGINS[node_id])
        if origins[node_id] != set(nodes[node_id]["origins"]):
            errors.append(f"{node_id}: orígenes declarados incompatibles con las rutas desde las raíces.")
        if len(origins[node_id]) > 1 and all(origins[parent] != origins[node_id] for parent in parents):
            direct += 1
    statistics.update({
        "camino dirigido más largo": max(depths.values(), default=0),
        "convergencias directas entre raíces": direct,
        "descendientes que heredan el origen múltiple": len(shared) - direct,
    })
    return statistics


def validate_graph(graph, images=IMAGES, *, check_v1=True):
    errors = []
    if not isinstance(graph, dict):
        return ["El JSON debe contener un objeto de grafo."], {}
    if type(graph.get("schemaVersion")) is not int or graph["schemaVersion"] != 1:
        errors.append("schemaVersion inválida: se esperaba el esquema 1.")
    nodes = index_records(
        graph, "nodes", r"[a-z][a-z0-9_]*",
        ("name", "type", "description", "geography", "notes"), ("origins", "sourceIds"), errors,
    )
    edges = index_records(
        graph, "edges", r"e_[0-9]+",
        ("source", "target", "relationType", "explanation", "requirements", "geography"),
        ("sourceIds",), errors,
    )
    groups = index_records(
        graph, "groups", r"[JA][0-9]+", ("mode", "target", "notes"), ("inputIds", "edgeIds"), errors,
    )
    sources = index_records(
        graph, "sources", r"[A-Z][0-9]{2}", ("title", "organization", "url", "supports"), (), errors,
    )
    if errors:
        return errors, {}

    declared_roots = graph.get("rootIds")
    if declared_roots != list(ROOT_ORIGINS):
        errors.append("rootIds debe contener las cinco raíces originales en el orden definido.")
    roots = [root for root in ROOT_ORIGINS if root in nodes]
    if {node["id"] for node in nodes.values() if node["type"] == "MP"} != ROOT_ORIGINS.keys():
        errors.append("Los nodos de tipo MP deben coincidir con las cinco raíces.")
    for root in ROOT_ORIGINS:
        if not (images / f"{root}.webp").is_file():
            errors.append(f"Falta la imagen principal {root}.webp.")

    external = graph.get("externalRequirements")
    if not isinstance(external, list):
        errors.append("externalRequirements: se esperaba la matriz de requisitos externos.")
    else:
        for index, item in enumerate(external, 1):
            label = f"requisitos externos, fila {index}"
            if (
                not isinstance(item, dict) or not is_text(item.get("operation"))
                or not is_text(item.get("requirements")) or not is_text_list(item.get("sourceIds"))
            ):
                errors.append(f"{label}: registro inválido.")
            else:
                validate_references(label, item["sourceIds"], sources, errors)

    for node_id, node in nodes.items():
        validate_references(f"{node_id} fuentes", node["sourceIds"], sources, errors)
        if node["type"] not in NODE_TYPES or node["geography"] not in GEOGRAPHIES:
            errors.append(f"{node_id}: tipo de nodo o geografía inválidos.")
        codes = node["origins"]
        if len(set(codes)) != len(codes) or not set(codes) <= set(ROOT_ORIGINS.values()):
            errors.append(f"{node_id}: códigos de origen inválidos o duplicados.")
        words = len(node["description"].split())
        if not 15 <= words <= 35:
            errors.append(f"{node_id}: descripción de {words} palabras, se esperaban entre 15 y 35.")

    incoming = {node_id: [] for node_id in nodes}
    outgoing = defaultdict(list)
    edges_by_group = defaultdict(list)
    pairs = set()
    for edge_id, edge in edges.items():
        source, target = edge["source"], edge["target"]
        relation = edge["relationType"]
        if (source, target) in pairs:
            errors.append(f"{edge_id}: conexión duplicada {source} → {target}.")
        pairs.add((source, target))
        if source not in nodes or target not in nodes:
            errors.append(f"{edge_id}: origen o destino inexistente ({source} → {target}).")
        else:
            incoming[target].append(source)
            outgoing[source].append(target)
        if relation not in RELATIONS or edge["geography"] not in GEOGRAPHIES:
            errors.append(f"{edge_id}: tipo de conexión o geografía inválidos.")
        validate_references(f"{edge_id} fuentes", edge["sourceIds"], sources, errors)
        validate_references(f"{edge_id} insumos", INPUT_REFERENCE.findall(edge["requirements"]), nodes, errors)
        group_id = edge.get("groupId")
        if "groupId" not in edge or (group_id is not None and (not is_text(group_id) or group_id not in groups)):
            errors.append(f"{edge_id}: groupId inválido o inexistente {group_id!r}.")
        elif (group_id is not None) != (relation in GROUP_RELATIONS.values()):
            errors.append(f"{edge_id}: tipo de conexión incompatible con su agrupación.")
        if is_text(group_id) and group_id in groups:
            edges_by_group[group_id].append(edge)

    for root in roots:
        if incoming[root]:
            errors.append(f"{root}: una materia prima inicial tiene conexiones entrantes.")
    validate_groups(groups, nodes, edges, edges_by_group, sources, errors)
    stats = graph_statistics(nodes, roots, incoming, outgoing, errors)
    node_types = Counter(node["type"] for node in nodes.values())
    modes = Counter(group["mode"] for group in groups.values())
    stats.update({
        "raíces": len(roots),
        "nodos": len(nodes),
        "conexiones": len(edges),
        "productos elaborados": node_types["PE"],
        "fuentes": len(sources),
        "grupos AND": modes["AND"],
        "grupos OR": modes["OR"],
        "nodos por tipo": dict(sorted(node_types.items())),
        "conexiones por tipo": dict(sorted(Counter(edge["relationType"] for edge in edges.values()).items())),
    })
    if check_v1:
        for label, expected in V1_EXPECTED.items():
            if label in stats and stats[label] != expected:
                errors.append(f"Perfil V1, {label}: {stats[label]}, esperado {expected}.")
    return errors, stats


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("archivo", nargs="?", type=Path, default=OUTPUT)
    parser.add_argument("--sin-perfil-v1", action="store_true", help="Omite los recuentos y profundidades de V1.")
    args = parser.parse_args()
    try:
        graph = json.loads(args.archivo.read_text(encoding="utf-8"))
    except (OSError, ValueError) as error:
        print(f"Error al leer {args.archivo}: {error}", file=sys.stderr)
        return 1
    errors, stats = validate_graph(graph, check_v1=not args.sin_perfil_v1)
    for label, value in stats.items():
        if isinstance(value, dict):
            print(f"- {label}:")
            for name, count in value.items():
                print(f"    {name}: {', '.join(count) if isinstance(count, list) else count}")
        else:
            print(f"- {label}: {value}")
    for error in errors:
        print(f"Error: {error}", file=sys.stderr)
    print("Validación estructural fallida." if errors else "Validación estructural correcta.")
    return int(bool(errors))


if __name__ == "__main__":
    sys.exit(main())
