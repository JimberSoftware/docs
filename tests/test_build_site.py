import json
import tempfile
import unittest
from pathlib import Path

from scripts.build_site import build, normalize_base_path


class BuildSiteTests(unittest.TestCase):
    def test_normalizes_documentation_base_path(self) -> None:
        self.assertEqual(normalize_base_path("documentation/"), "/documentation")
        self.assertEqual(normalize_base_path("/"), "")

    def test_shared_interface_keeps_each_language_under_its_own_prefix(self) -> None:
        with tempfile.TemporaryDirectory() as temporary_directory:
            repository = Path(temporary_directory)
            shared = repository / "shared"
            (shared / "images/signal").mkdir(parents=True)
            for asset in (
                "docs.js",
                "article.css",
                "home.css",
                "article-pdf.js",
                "images/signal/share.svg",
            ):
                (shared / asset).touch()
            (shared / "index.html").write_text(
                '<html lang="en"><link href="/docs/article.css">'
                '<a href="/api/docs">API reference</a><!-- docs-localization -->'
                '<script src="/docs/docs.js"></script></html>',
                encoding="utf-8",
            )
            interface = repository / "translation/interface"
            interface.mkdir(parents=True)
            (interface.parent / "config.json").write_text(
                '{"languages":{"fr":{"name":"Français"}}}', encoding="utf-8"
            )
            (interface.parent / "localize.js").touch()
            (interface / "fr.json").write_text(
                json.dumps({"Share": "Partager", "Label": "</script>"}), encoding="utf-8"
            )
            with self.assertRaisesRegex(ValueError, "last-updated.json"):
                build(repository)
            (shared / "last-updated.json").write_text('{"guide.md":"2026-09-10"}')
            output = build(repository, "/documentation")
            for code in ("en", "fr"):
                folder = output / code
                html = (folder / "index.html").read_text(encoding="utf-8")
                self.assertIn(f'<html lang="{code}">', html)
                self.assertIn(f'/documentation/{code}/docs.js', html)
                self.assertIn(f'/documentation/{code}/localize.js', html)
                self.assertIn(f'/documentation/{code}/article.css', html)
                self.assertIn('href="/api/docs"', html)
                self.assertEqual("Partager" in html, code == "fr")
                self.assertNotIn('"Label": "</script>"', html)
                self.assertTrue((folder / "images/signal/share.svg").exists())
                self.assertIn("2026-09-10", (folder / "last-updated.json").read_text())

    def test_build_uses_deployment_prefix(self) -> None:
        with tempfile.TemporaryDirectory() as temporary_directory:
            repository = Path(temporary_directory)
            (repository / "translation").mkdir()
            (repository / "translation/config.json").write_text(
                '{"languages":{"fr":{"name":"Français"}}}',
                encoding="utf-8",
            )
            (repository / "content/en").mkdir(parents=True)
            (repository / "content/fr").mkdir(parents=True)
            (repository / "content/en/README.md").write_text("English", encoding="utf-8")
            (repository / "content/fr/README.md").write_text("Français", encoding="utf-8")

            output = build(repository, "/documentation")

            root_index = (output / "index.html").read_text(encoding="utf-8")
            french_index = (output / "fr/index.html").read_text(encoding="utf-8")
            self.assertIn("'/documentation/' + language", root_index)
            self.assertIn("const documentationBasePath = '/documentation'", french_index)
            self.assertIn("documentationBasePath + '/fr/'", french_index)
            self.assertIn('class="sidebar-header"', french_index)
            self.assertIn("sidebar.insertBefore(header, sidebar.firstChild)", french_index)
            self.assertIn("namespace: 'jimber-sase-documentation-fr'", french_index)
            self.assertIn("Rechercher dans la documentation", french_index)
            self.assertIn("new MutationObserver(cleanSearchResults)", french_index)
            self.assertIn("if (cleanedText !== element.textContent)", french_index)
            self.assertIn(".matching-post h2, .matching-post p", french_index)


if __name__ == "__main__":
    unittest.main()
