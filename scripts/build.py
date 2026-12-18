from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]

HTML_PATTERN = re.compile(
    r"<!--\s*partial:([a-zA-Z0-9_-]+)\s*-->"
)

CSS_PATTERN = re.compile(
    r"/\*\s*partial:([a-zA-Z0-9_-]+)\s*\*/"
)

HTML_BLOCK_PATTERN = re.compile(
    r"<!--\s*partial:([a-zA-Z0-9_-]+)\s*-->.*?"
    r"<!--\s*/partial:\1\s*-->",
    re.S,
)

CSS_BLOCK_PATTERN = re.compile(
    r"/\*\s*partial:([a-zA-Z0-9_-]+)\s*\*/.*?"
    r"/\*\s*/partial:\1\s*\*/",
    re.S,
)


def assemble(
    template_path: Path,
    partial_dirs: list[Path],
    extension: str,
    marker_pattern: re.Pattern,
    block_pattern: re.Pattern,
    open_tag: str,
    close_tag: str,
) -> None:
    if not template_path.exists():
        raise FileNotFoundError(template_path)

    content = template_path.read_text(encoding="utf-8")

    # Eliminar contenido previamente ensamblado.
    content = block_pattern.sub(
        lambda match: open_tag.format(name=match.group(1)),
        content,
    )

    def replace(match: re.Match) -> str:
        name = match.group(1)

        partial_file = next(
            (
                directory / f"{name}.{extension}"
                for directory in partial_dirs
                if (directory / f"{name}.{extension}").is_file()
            ),
            None,
        )

        if partial_file is None:
            raise FileNotFoundError(
                f"Partial no encontrado: {name}.{extension}"
            )

        partial_content = partial_file.read_text(
            encoding="utf-8"
        ).strip()

        return (
            f"{open_tag.format(name=name)}\n"
            f"{partial_content}\n"
            f"{close_tag.format(name=name)}"
        )

    assembled = marker_pattern.sub(replace, content)

    template_path.write_text(assembled, encoding="utf-8")


def main() -> None:
    # HTML Desktop.
    assemble(
        ROOT / "index.html",
        [
            ROOT / "src/partials/desktop",
            ROOT / "src/partials/shared",
        ],
        "html",
        HTML_PATTERN,
        HTML_BLOCK_PATTERN,
        "<!-- partial:{name} -->",
        "<!-- /partial:{name} -->",
    )

    # HTML Mobile.
    assemble(
        ROOT / "mobile.html",
        [
            ROOT / "src/partials/mobile",
            ROOT / "src/partials/shared",
        ],
        "html",
        HTML_PATTERN,
        HTML_BLOCK_PATTERN,
        "<!-- partial:{name} -->",
        "<!-- /partial:{name} -->",
    )

    # CSS Desktop.
    assemble(
        ROOT / "src/css/desktop/styles.css",
        [
            ROOT / "src/css/shared",
            ROOT / "src/css/desktop/partials",
        ],
        "css",
        CSS_PATTERN,
        CSS_BLOCK_PATTERN,
        "/* partial:{name} */",
        "/* /partial:{name} */",
    )

    # CSS Mobile.
    assemble(
        ROOT / "src/css/mobile/styles.css",
        [
            ROOT / "src/css/shared",
            ROOT / "src/css/mobile/partials",
        ],
        "css",
        CSS_PATTERN,
        CSS_BLOCK_PATTERN,
        "/* partial:{name} */",
        "/* /partial:{name} */",
    )

    print("OK: Desktop y Mobile ensamblados correctamente.")


if __name__ == "__main__":
    main()
