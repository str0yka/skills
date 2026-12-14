import argparse
import json
import re
import subprocess
from pathlib import Path
from urllib.request import urlopen

from jsonschema import ValidationError, validate
from semver import Version


PACKAGE_NAME = "str0yka"
PREPARE_SKILLS = ["prepare", "prepare-approach", "prepare-requirements", "prepare-tasks"]
SKILL_NAMES = sorted(["implement", *PREPARE_SKILLS] + [f"{name}-v2" for name in PREPARE_SKILLS])
PLUGIN_SCHEMA_URL = "https://agent-plugins.org/schemas/1.0.0/plugin.schema.json"

# See https://developers.openai.com/plugins/build/plugins#marketplace-metadata
MARKETPLACE_SCHEMA = {
    "type": "object",
    "required": ["name", "plugins"],
    "properties": {
        "name": {"const": PACKAGE_NAME},
        "interface": {
            "type": "object",
            "properties": {"displayName": {"type": "string"}},
        },
        "plugins": {
            "type": "array",
            "minItems": 1,
            "maxItems": 1,
            "items": {
                "type": "object",
                "required": ["name", "source", "policy", "category"],
                "properties": {
                    "name": {"const": PACKAGE_NAME},
                    "source": {"const": {"source": "local", "path": "./"}},
                    "policy": {
                        "const": {"installation": "AVAILABLE", "authentication": "ON_INSTALL"}
                    },
                    "category": {"const": "Productivity"},
                    "version": {"type": "string"},
                },
            },
        },
    },
}


def read_manifest(path: str, schema: dict) -> dict:
    try:
        manifest = json.loads(Path(path).read_text(encoding="utf-8"))
        validate(manifest, schema)
    except (OSError, ValueError) as error:
        raise SystemExit(f"{path}: {error}") from None
    except ValidationError as error:
        raise SystemExit(f"{path} {error.json_path}: {error.message}") from None
    return manifest


def validate_manifests() -> None:
    with urlopen(PLUGIN_SCHEMA_URL, timeout=30) as response:
        plugin = read_manifest("plugin.json", json.load(response))

    if plugin["name"] != PACKAGE_NAME:
        raise SystemExit(f"plugin.json name must be {PACKAGE_NAME}")
    version = plugin.get("version", "")
    if not Version.is_valid(version):
        raise SystemExit("plugin.json version must be a semantic version")
    if not plugin.get("description", "").strip():
        raise SystemExit("plugin.json description must be non-empty")

    marketplace = read_manifest(".agents/plugins/marketplace.json", MARKETPLACE_SCHEMA)
    entry = marketplace["plugins"][0]
    if entry.get("version", version) != version:
        raise SystemExit("marketplace.json plugin version must match plugin.json")
    print("Both manifests are valid.")


def validate_discovery(path: Path) -> None:
    output = path.read_text(encoding="utf-8")
    # skills@1.10.1 indents names by four spaces and descriptions by six.
    names = re.findall(r"^[│|] {4}(\S.*)$", output, re.MULTILINE)
    if sorted(names) != SKILL_NAMES:
        raise SystemExit(f"Expected skills {SKILL_NAMES}, discovered {names}")


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--discovery", type=Path, help="check the captured skills CLI listing")
    args = parser.parse_args()

    if args.discovery:
        validate_discovery(args.discovery)
        return

    for manifest in sorted(Path("skills").rglob("SKILL.md")):
        result = subprocess.run(["skills-ref", "validate", str(manifest.parent)])
        if result.returncode:
            raise SystemExit(result.returncode)
    validate_manifests()


if __name__ == "__main__":
    main()
