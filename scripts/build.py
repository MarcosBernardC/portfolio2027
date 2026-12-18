from pathlib import Path
import re

root = Path(".")
template_path = root / "index.html"
partials_dir = root / "src" / "partials"
pattern = re.compile(r"<!--\s*partial:([a-zA-Z0-9_-]+)\s*-->")

css_template_path = root / "src" / "css" / "styles.css"
css_partials_dir = root / "src" / "css" / "partials"
css_pattern = re.compile(r"/\*\s*partial:([a-zA-Z0-9_-]+)\s*\*/")

html = template_path.read_text(encoding="utf-8")
css = css_template_path.read_text(encoding="utf-8")


def repl(
    match: re.Match,
    directory: Path,
    extension: str,
    open_tag: str,
    close_tag: str,
) -> str:
    name = match.group(1)
    partial_file = directory / f"{name}.{extension}"
    if not partial_file.exists():
        return match.group(0)
    content = partial_file.read_text(encoding="utf-8").strip()
    return f"{open_tag.format(name=name)}\n{content}\n{close_tag.format(name=name)}"


html = re.sub(
    r"<!--\s*partial:([a-zA-Z0-9_-]+)\s*-->.*?<!--\s*/partial:\1\s*-->",
    lambda match: f"<!-- partial:{match.group(1)} -->",
    html,
    flags=re.S,
)
assembled_html = pattern.sub(
    lambda match: repl(
        match,
        partials_dir,
        "html",
        "<!-- partial:{name} -->",
        "      <!-- /partial:{name} -->",
    ),
    html,
)
template_path.write_text(assembled_html, encoding="utf-8")

css = re.sub(
    r"/\*\s*partial:([a-zA-Z0-9_-]+)\s*\*/.*?/\*\s*/partial:\1\s*\*/",
    lambda match: f"/* partial:{match.group(1)} */",
    css,
    flags=re.S,
)
assembled_css = css_pattern.sub(
    lambda match: repl(
        match,
        css_partials_dir,
        "css",
        "/* partial:{name} */",
        "/* /partial:{name} */",
    ),
    css,
)
css_template_path.write_text(assembled_css, encoding="utf-8")

print("OK: index.html y styles.css ensamblados desde partials")
