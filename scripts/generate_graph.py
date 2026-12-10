"""Convierte las tablas maestras de INFO en el JSON local de PRIMARG."""

import json
import re
import sys
from pathlib import Path
from tempfile import NamedTemporaryFile

from validate_graph import OUTPUT, PROJECT, ROOT_ORIGINS, validate_graph

CONTENT = PROJECT / "docs/PRIMARG_CONTENT.md"


def cells(line):
    if not (line.startswith("|") and line.endswith("|")):
        raise ValueError("se esperaba una fila delimitada por barras verticales")
    return [part.strip().replace(r"\|", "|") for part in re.split(r"(?<!\\)\|", line[1:-1])]


def read_table(lines, section, header, keys, convert):
    """Lee una sola tabla de la sección indicada y conserva el número de línea."""
    heading = re.compile(rf"^#{{2,3}} {re.escape(section)}\. ")
    sections = [index for index, line in enumerate(lines) if heading.match(line)]
    if len(sections) != 1:
        raise ValueError(f"sección {section}: se esperaba un encabezado único")
    start = sections[0]
    end = next(
        (index for index in range(start + 1, len(lines)) if re.match(r"^#{1,3} ", lines[index])),
        len(lines),
    )
    section_lines = lines[start + 1:end]
    table_start = next(
        (index for index, line in enumerate(section_lines) if line.strip().startswith("|")),
        len(section_lines),
    )
    table_lines = section_lines[table_start:]
    while table_lines and not table_lines[-1].strip():
        table_lines.pop()
    if len(table_lines) < 3:
        raise ValueError(f"sección {section}: falta la tabla o sus datos")

    records = []
    for index, line in enumerate(table_lines):
        try:
            values = cells(line.strip())
            if len(values) != len(keys) or not all(values):
                raise ValueError(f"se esperaban {len(keys)} celdas no vacías")
            if index == 0:
                if values != header.split("|"):
                    raise ValueError(f"encabezado inesperado: {line}")
            elif index == 1:
                if not all(re.fullmatch(r":?-{3,}:?", value) for value in values):
                    raise ValueError("separador Markdown inválido")
            else:
                records.append(convert(dict(zip(keys, values, strict=True))))
        except ValueError as error:
            raise ValueError(
                f"sección {section}, línea {start + table_start + index + 2}: {error}"
            ) from error
    return records


def split_codes(value):
    return [code.strip() for code in value.split(",")]


def source_codes(value):
    ids = []
    for code in split_codes(value):
        single = re.fullmatch(r"[A-Z][0-9]{2}", code)
        interval = re.fullmatch(r"([A-Z])([0-9]{2})[–-]\1([0-9]{2})", code)
        if single:
            ids.append(code)
        elif interval and interval[2] <= interval[3]:
            ids.extend(f"{interval[1]}{index:02}" for index in range(int(interval[2]), int(interval[3]) + 1))
        else:
            raise ValueError(f"referencia a fuente inválida: {code!r}")
    return ids


def with_sources(record):
    if "sourceIds" in record:
        record["sourceIds"] = source_codes(record["sourceIds"])
    return record


def parse_node(record):
    record["origins"] = split_codes(record["origins"])
    return with_sources(record)


def parse_edge(record):
    if record["groupId"] == "-":
        record["groupId"] = None
    return with_sources(record)


def parse_group(record, mode):
    record["mode"] = mode
    for key in ("inputIds", "edgeIds"):
        record[key] = split_codes(record[key])
    return with_sources(record)


def parse_markdown(markdown):
    lines = markdown.splitlines()
    nodes = read_table(
        lines, "10", "ID|Nombre visible|Tipo|Origen|Descripción educativa|Fuentes|Geografía|Observaciones técnicas",
        ("id", "name", "type", "origins", "description", "sourceIds", "geography", "notes"), parse_node,
    )
    edges = read_table(
        lines, "11", "ID conexión|Origen (ID)|Destino (ID)|Tipo de relación|Grupo|Explicación técnica|Insumos adicionales / condiciones|Fuentes|Geografía",
        ("id", "source", "target", "relationType", "groupId", "explanation", "requirements", "sourceIds", "geography"),
        parse_edge,
    )
    and_groups = read_table(
        lines, "12.1", "Grupo|Destino|Entradas obligatorias representadas|Conexiones|Requisitos y observaciones|Fuentes",
        ("id", "target", "inputIds", "edgeIds", "notes", "sourceIds"), lambda record: parse_group(record, "AND"),
    )
    or_groups = read_table(
        lines, "12.2", "Grupo|Destino|Entradas alternativas|Conexiones|Aclaración",
        ("id", "target", "inputIds", "edgeIds", "notes"), lambda record: parse_group(record, "OR"),
    )
    external_requirements = read_table(
        lines, "12.3", "Operación/destino|Requisito externo relevante|Fuente",
        ("operation", "requirements", "sourceIds"), with_sources,
    )
    sources = read_table(
        lines, "15", "ID|Título|Organismo / autor / publicación|URL directa|Información respaldada",
        ("id", "title", "organization", "url", "supports"), dict,
    )
    return {
        "schemaVersion": 1,
        "rootIds": list(ROOT_ORIGINS),
        "nodes": nodes,
        "edges": edges,
        "groups": and_groups + or_groups,
        "sources": sources,
        "externalRequirements": external_requirements,
    }


def generate(source=CONTENT, output=OUTPUT):
    graph = parse_markdown(source.read_text(encoding="utf-8"))
    errors, _ = validate_graph(graph)
    if errors:
        raise ValueError("\n".join(errors))
    output.parent.mkdir(parents=True, exist_ok=True)
    # Reemplaza el archivo solo después de convertir y validar todo el catálogo.
    temporary_path = None
    try:
        with NamedTemporaryFile(dir=output.parent, delete=False) as temporary:
            temporary_path = Path(temporary.name)
            temporary.write((json.dumps(graph, ensure_ascii=False, indent=2) + "\n").encode("utf-8"))
        temporary_path.replace(output)
    finally:
        if temporary_path is not None:
            temporary_path.unlink(missing_ok=True)
    return graph


if __name__ == "__main__":
    try:
        graph = generate()
        print(f"Generado {OUTPUT.relative_to(PROJECT)} ({len(graph['nodes'])} nodos, {len(graph['edges'])} conexiones).")
    except (OSError, ValueError) as error:
        print(f"Error al generar el grafo: {error}", file=sys.stderr)
        sys.exit(1)
