from pathlib import Path
import re

root = Path(".")
template_path = root / "index.html"
partials_dir = root / "src" / "partials"
pattern = re.compile(r"<!--\s*partial:([a-zA-Z0-9_-]+)\s*-->")

html = template_path.read_text(encoding="utf-8")


def repl(match: re.Match) -> str:
    name = match.group(1)
    partial_file = partials_dir / f"{name}.html"
    if not partial_file.exists():
        return match.group(0)
    content = partial_file.read_text(encoding="utf-8").strip()
    return f"<!-- partial:{name} -->\n{content}\n      <!-- /partial:{name} -->"


html = re.sub(
    r"<!--\s*partial:([a-zA-Z0-9_-]+)\s*-->.*?<!--\s*/partial:\1\s*-->",
    r"<!-- partial:\1 -->",
    html,
    flags=re.S,
)
assembled = pattern.sub(repl, html)
template_path.write_text(assembled, encoding="utf-8")
print("OK: index.html ensamblado desde src/partials/")
