import copy
from contextlib import contextmanager
import json
from pathlib import Path
import sys
from tempfile import NamedTemporaryFile
import unittest

TESTS = Path(__file__).resolve().parent
sys.path.insert(0, str(TESTS.parent / "scripts"))

from generate_graph import CONTENT, generate, parse_markdown
from validate_graph import IMAGES, OUTPUT, validate_graph


@contextmanager
def temporary_file():
    with NamedTemporaryFile(dir=TESTS, delete=False) as file:
        path = Path(file.name)
    try:
        yield path
    finally:
        path.unlink(missing_ok=True)


class ConversionTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.markdown = CONTENT.read_text(encoding="utf-8")

    def test_converts_master_tables_and_preserves_educational_fields(self):
        graph = parse_markdown(self.markdown)
        self.assertEqual(graph, json.loads(OUTPUT.read_text(encoding="utf-8")))
        self.assertEqual(graph["schemaVersion"], 1)
        self.assertEqual(graph["rootIds"], ["petroleo", "soja", "maiz", "madera", "algodon"])
        self.assertEqual(
            graph["nodes"][0],
            {
                "id": "petroleo", "name": "Petróleo", "type": "MP", "origins": ["P"],
                "description": "Mezcla natural de hidrocarburos extraída de yacimientos subterráneos. "
                               "Su composición varía y permite obtener combustibles, materiales de "
                               "pavimentación y materias primas para la industria química.",
                "sourceIds": ["P02", "P12"], "geography": "AR",
                "notes": "Petróleo crudo; no incluye gas natural como raíz.",
            },
        )
        pet_edge = next(edge for edge in graph["edges"] if edge["id"] == "e_016")
        self.assertEqual(pet_edge["groupId"], "J01")
        self.assertEqual(pet_edge["requirements"], "@acido_tereftalico; catalizador y condiciones de reacción y purificación.")
        self.assertIsNone(graph["edges"][0]["groupId"])
        self.assertEqual(graph["groups"][0]["inputIds"], ["etilenglicol", "acido_tereftalico"])
        self.assertEqual(graph["groups"][0]["sourceIds"], ["P09", "P10"])
        self.assertEqual(graph["groups"][-1]["mode"], "OR")
        self.assertEqual(len(graph["externalRequirements"]), 11)
        self.assertEqual(graph["externalRequirements"][-1]["sourceIds"], ["A06", "A07", "A08", "A09"])
        self.assertEqual(graph["sources"][0]["organization"], "U.S. Energy Information Administration (EIA)")

    def test_regeneration_produces_identical_utf8_bytes(self):
        with temporary_file() as output:
            generate(CONTENT, output)
            first = output.read_bytes()
            generate(CONTENT, output)
            self.assertEqual(first, output.read_bytes())
            self.assertEqual(first.decode("utf-8"), OUTPUT.read_text(encoding="utf-8"))
            self.assertIn("Petróleo".encode("utf-8"), first)

    def test_malformed_row_reports_section_and_leaves_output_intact(self):
        invalid = self.markdown.replace("| petroleo | Petróleo | MP |", "| petroleo | Petróleo MP |", 1)
        with temporary_file() as source, temporary_file() as output:
            source.write_text(invalid, encoding="utf-8")
            output.write_text("original", encoding="utf-8")
            with self.assertRaisesRegex(ValueError, r"sección 10, línea \d+: se esperaban 8"):
                generate(source, output)
            self.assertEqual(output.read_text(encoding="utf-8"), "original")


class ValidationTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.original = json.loads(OUTPUT.read_text(encoding="utf-8"))

    def setUp(self):
        self.graph = copy.deepcopy(self.original)

    def assert_error(self, message):
        errors, _ = validate_graph(self.graph)
        self.assertTrue(any(message in error for error in errors), errors)

    def test_valid_v1_and_graph_metrics(self):
        errors, stats = validate_graph(self.graph)
        self.assertEqual(errors, [])
        self.assertEqual(stats["nodos por tipo"], {"MP": 5, "PR": 10, "MI": 30, "PE": 30})
        self.assertEqual(stats["nodos alcanzables"], 75)
        self.assertEqual(stats["camino dirigido más largo"], 9)
        self.assertEqual(stats["distancia mínima máxima"], 7)
        self.assertEqual(stats["convergencias directas entre raíces"], 6)
        self.assertEqual(stats["descendientes que heredan el origen múltiple"], 2)

    def test_duplicate_ids_in_every_collection(self):
        for key in ("nodes", "edges", "groups", "sources"):
            with self.subTest(collection=key):
                self.graph[key].append(self.graph[key][0])
                self.assert_error(f"{key}: ID duplicado")
                self.graph[key].pop()

    def test_duplicate_connections_with_distinct_ids(self):
        self.graph["edges"].append({**self.graph["edges"][0], "id": "e_999"})
        self.assert_error("conexión duplicada")

    def test_invalid_edge_endpoints_and_type(self):
        self.graph["edges"][0].update(target="sin_nodo", relationType="inválida")
        self.assert_error("origen o destino inexistente")
        self.assert_error("tipo de conexión")

    def test_unknown_sources_and_inputs(self):
        self.graph["nodes"][0]["sourceIds"] = ["Z99"]
        self.graph["edges"][0]["requirements"] = "@sin_insumo; agua."
        self.assert_error("fuentes: referencias inexistentes Z99")
        self.assert_error("insumos: referencias inexistentes sin_insumo")

    def test_inconsistent_and_group(self):
        self.graph["groups"][0]["edgeIds"] = ["e_016"]
        self.assert_error("J01: grupo AND inconsistente")

    def test_inconsistent_or_group(self):
        edge = next(edge for edge in self.graph["edges"] if edge["id"] == "e_047")
        edge["requirements"] = "@tablero_particulas"
        self.assert_error("una alternativa de A01 figura como requisito")

    def test_unreachable_node(self):
        self.graph["edges"] = [edge for edge in self.graph["edges"] if edge["target"] != "asfalto"]
        self.assert_error("Nodos inaccesibles desde las raíces: asfalto")

    def test_directed_cycle(self):
        edge = {**self.graph["edges"][0], "id": "e_999", "source": "asfalto"}
        self.graph["edges"].append(edge)
        self.assert_error("Ciclo dirigido")

    def test_description_word_limits(self):
        for words in (14, 36):
            with self.subTest(words=words):
                self.graph["nodes"][0]["description"] = " ".join(["palabra"] * words)
                self.assert_error(f"descripción de {words} palabras")

    def test_root_images_exist_and_missing_files_are_reported(self):
        for root in self.graph["rootIds"]:
            self.assertTrue((IMAGES / f"{root}.webp").is_file())
        with temporary_file() as placeholder:
            errors, _ = validate_graph(self.graph, images=placeholder / "images")
        self.assertEqual(len(errors), 5)
        self.assertTrue(all("Falta la imagen principal" in error for error in errors), errors)

    def test_v1_counts_can_be_disabled_without_disabling_integrity(self):
        self.graph["sources"].append({
            "id": "Z99", "title": "Título de prueba", "organization": "Fixture",
            "url": "https://example.invalid/", "supports": "Prueba del perfil.",
        })
        self.assert_error("Perfil V1, fuentes: 67, esperado 66")
        self.assertEqual(validate_graph(self.graph, check_v1=False)[0], [])


if __name__ == "__main__":
    unittest.main()
