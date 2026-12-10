"""Convierte las capas GeoJSON de Natural Earth en el fondo vectorial local."""

import argparse
import json
import math
from pathlib import Path


def project(longitude, latitude):
    """Proyección Equal Earth en el viewBox del SVG."""
    a1, a2, a3, a4 = 1.340264, -0.081106, 0.000893, 0.003796
    theta = math.asin(math.sqrt(3) * math.sin(math.radians(latitude)) / 2)
    t2 = theta**2
    t6 = theta**6
    x = 2 * math.sqrt(3) * math.radians(longitude) * math.cos(theta)
    x /= 3 * (a1 + 3 * a2 * t2 + t6 * (7 * a3 + 9 * a4 * t2))
    y = theta * (a1 + a2 * t2 + t6 * (a3 + a4 * t2))
    return 620 + 225 * x, 305 - 225 * y


def distance_to_segment(point, start, end):
    dx, dy = end[0] - start[0], end[1] - start[1]
    length = dx**2 + dy**2
    px, py = point[0] - start[0], point[1] - start[1]
    fraction = min(1, max(0, (px * dx + py * dy) / length)) if length else 0
    return math.hypot(px - fraction * dx, py - fraction * dy)


def simplify(points, tolerance):
    """Conserva los vértices que se apartan del segmento más de la tolerancia."""
    keep = {0, len(points) - 1}
    pending = [(0, len(points) - 1)]
    while pending:
        first, last = pending.pop()
        distance, index = max(
            ((distance_to_segment(points[i], points[first], points[last]), i)
             for i in range(first + 1, last)),
            default=(0, first),
        )
        if distance > tolerance:
            keep.add(index)
            pending.extend(((first, index), (index, last)))
    return [points[index] for index in sorted(keep)]


def polygons(geometry):
    if geometry["type"] == "Polygon":
        return [geometry["coordinates"]]
    if geometry["type"] == "MultiPolygon":
        return geometry["coordinates"]
    raise ValueError(f"Geometría inesperada: {geometry['type']}")


def path(geometry, highlighted=False):
    segments = []
    for polygon in polygons(geometry):
        for ring in polygon:
            points = [project(*pair) for pair in ring]
            simplified = simplify(points, 0.18 if highlighted else 0.48)
            if len(simplified) < 4:
                if not highlighted:
                    continue
                simplified = points  # Conserva los islotes de la capa argentina.
            coords = " ".join(f"{x:.2f},{y:.2f}" for x, y in simplified[:-1])
            segments.append(f"M{coords}Z")
    return "".join(segments)


def features(file):
    return json.loads(file.read_text(encoding="utf-8"))["features"]


def generate(countries_file, claims_file, output):
    countries = features(countries_file)
    argentina, = (feature for feature in countries if feature["properties"]["ADM0_A3"] == "ARG")
    claim, = (feature for feature in features(claims_file) if feature["properties"]["sov_a3"] == "ARG")
    world_path = "".join(path(item["geometry"]) for item in countries)
    argentina_path = path(argentina["geometry"], highlighted=True)
    claim_path = path(claim["geometry"], highlighted=True)
    svg = [
        '<svg xmlns="http://www.w3.org/2000/svg" width="1240" height="610" viewBox="0 0 1240 610" fill="none" stroke-linecap="round" stroke-linejoin="round">',
        '  <metadata>Made with Natural Earth v5.1.2 (public domain). Admin 0 Countries Argentina POV and Antarctic Claims. Equal Earth projection and generalized outlines for PRIMARG.</metadata>',
        f'  <path id="world-boundaries" stroke="#B8B8AD" stroke-opacity=".14" stroke-width=".75" d="{world_path}"/>',
        f'  <path id="argentina-outline" stroke="#74B9E6" stroke-opacity=".35" stroke-width="1.25" d="{argentina_path}"/>',
        f'  <path id="argentina-antarctic-claim" stroke="#74B9E6" stroke-opacity=".30" stroke-width=".9" stroke-dasharray="2 2.5" d="{claim_path}"/>',
        '</svg>',
    ]
    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_text("\n".join(svg) + "\n", encoding="utf-8", newline="\n")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("countries", type=Path, help="GeoJSON Admin 0 Countries, Argentina POV.")
    parser.add_argument("claims", type=Path, help="GeoJSON Admin 0 Antarctic Claims.")
    parser.add_argument("--output", type=Path, default=Path("public/assets/map/world.svg"))
    args = parser.parse_args()
    generate(args.countries, args.claims, args.output)
