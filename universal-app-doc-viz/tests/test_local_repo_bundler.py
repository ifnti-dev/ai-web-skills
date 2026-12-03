import tempfile
import unittest
from pathlib import Path
from scripts.local_repo_bundler import build_bundle, redact_line, within_scope

class BundlerTests(unittest.TestCase):
    def test_secret_assignment_and_placeholder(self):
        self.assertIn("[SECRET MASQUÉ]", redact_line("API_KEY=abc123secret"))
        self.assertIn("your_api_key", redact_line("API_KEY=your_api_key"))

    def test_uri_jwt_and_token(self):
        line = "DB=postgres://user:pass@host/db token=ghp_" + "A" * 30
        result = redact_line(line)
        self.assertNotIn("pass@", result)
        self.assertIn("[SECRET MASQUÉ]", result)
        jwt = "eyJabcdefgh.abcdefgh.abcdefgh"
        self.assertIn("[JWT MASQUÉ]", redact_line(jwt))

    def test_scope_and_secret_files(self):
        with tempfile.TemporaryDirectory() as td:
            root = Path(td)
            (root / "app").mkdir()
            (root / "app" / "main.py").write_text("password = 'supersecret'\\n", encoding="utf-8")
            (root / "app" / ".env").write_text("PASSWORD=hidden", encoding="utf-8")
            bundle = build_bundle(root, "app", 10000)
            self.assertIn("main.py", bundle)
            self.assertNotIn("hidden", bundle)
            self.assertIn("[SECRET MASQUÉ]", bundle)

    def test_scope_escape_rejected(self):
        with tempfile.TemporaryDirectory() as td:
            root = Path(td)
            with self.assertRaises(ValueError):
                within_scope(root, "../outside")

    def test_excluded_directory(self):
        with tempfile.TemporaryDirectory() as td:
            root = Path(td)
            (root / "node_modules").mkdir()
            (root / "node_modules" / "bad.js").write_text("x=1", encoding="utf-8")
            (root / "good.py").write_text("print('ok')", encoding="utf-8")
            bundle = build_bundle(root, None, 10000)
            self.assertIn("good.py", bundle)
            self.assertNotIn("bad.js", bundle)

if __name__ == "__main__":
    unittest.main()
